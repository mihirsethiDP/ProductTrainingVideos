-- Wake the Content Studio workflow the moment a job becomes ready.
--
-- Without this, an upload waits for the next */15 cron tick — and GitHub
-- delays scheduled runs under load, so that can be 25 minutes. This fires a
-- repository_dispatch at GitHub as soon as the row lands, so pickup is usually
-- within seconds. The cron stays as the backstop for a dispatch that never
-- arrives; it is not the mechanism any more.
--
-- Written as a hand-rolled trigger rather than a Supabase Database Webhook on
-- purpose: the webhook UI sends its own fixed {type, table, record} body, and
-- GitHub's /dispatches endpoint rejects anything without an `event_type`.
--
-- Run this ONCE in the SQL editor, AFTER storing the token (step 1 below).

-- ---------------------------------------------------------------- step 0
-- pg_net lets Postgres make outbound HTTP calls. Supabase ships it; enabling
-- is idempotent. The call it makes is queued and asynchronous, so a slow or
-- failing GitHub never blocks or fails the insert the CSM is waiting on.
create extension if not exists pg_net with schema extensions;

-- ---------------------------------------------------------------- step 1
-- Store the GitHub token in Vault, NOT in this file and NOT in a table column.
-- Run this separately, once, with your own token pasted in — then never commit
-- it anywhere:
--
--   select vault.create_secret(
--     'github_pat_xxxxxxxx',             -- the fine-grained PAT
--     'github_dispatch_token',           -- the name this trigger looks up
--     'Fine-grained PAT, Actions:write on ProductTrainingVideos'
--   );
--
-- To rotate later:
--   select vault.update_secret(
--     (select id from vault.secrets where name = 'github_dispatch_token'),
--     'github_pat_newvalue'
--   );

-- ---------------------------------------------------------------- step 2
-- "Ready" has to mean exactly what studio.mjs means by it, or the workflow
-- will be woken for jobs it then refuses to take. Demos publish straight
-- through; lesson content only once an admin has approved it.
create or replace function public.job_is_ready(j public.generation_jobs)
returns boolean
language sql
immutable
as $$
  select j.status = 'queued'
     and (
       (j.kind = 'demo'    and j.approval_status = 'not_required')
       or
       (j.kind = 'content' and j.approval_status = 'approved')
     );
$$;

-- ---------------------------------------------------------------- step 3
create or replace function public.notify_github_of_job()
returns trigger
language plpgsql
security definer
set search_path = public, extensions, vault
as $$
declare
  tok text;
begin
  -- nothing to wake GitHub for
  if not public.job_is_ready(new) then
    return new;
  end if;

  -- On UPDATE, fire only on the transition INTO ready. A processing run
  -- refreshes updated_at as its heartbeat, so firing on every update would
  -- dispatch continuously for the whole length of a job.
  if tg_op = 'UPDATE' and public.job_is_ready(old) then
    return new;
  end if;

  select decrypted_secret into tok
    from vault.decrypted_secrets
   where name = 'github_dispatch_token';

  -- Never fail the insert over a missing token: the CSM's upload must still
  -- land, and the cron will pick the job up within 15 minutes regardless.
  if tok is null then
    raise warning 'github_dispatch_token missing from vault — falling back to the cron';
    return new;
  end if;

  perform net.http_post(
    url     := 'https://api.github.com/repos/mihirsethiDP/ProductTrainingVideos/dispatches',
    body    := jsonb_build_object('event_type', 'studio-job'),
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || tok,
      'Accept',        'application/vnd.github+json',
      'Content-Type',  'application/json',
      -- GitHub rejects requests with no User-Agent
      'User-Agent',    'digitalpaani-studio'
    )
  );

  return new;
end;
$$;

drop trigger if exists notify_github_of_job on public.generation_jobs;
create trigger notify_github_of_job
  after insert or update on public.generation_jobs
  for each row
  execute function public.notify_github_of_job();

-- ---------------------------------------------------------------- verify
-- pg_net records every call it makes. After an upload, the newest row here
-- should show 204 — GitHub's success code for /dispatches (it returns no body).
-- A 401/403 means the token is wrong or lacks Actions:write; 422 means the
-- body shape is wrong; 404 usually means the token cannot see the repo.
--
--   select id, status_code, error_msg, created
--     from net._http_response
--    order by created desc
--    limit 5;
