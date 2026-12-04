# Content Studio — generation playbook

Path B (hybrid): CSMs/admins upload in the app (`/admin/studio`); the
**Claude Code agent** turns each ready job into a deployed demo or lesson. The
app never runs AI — generation happens here, by the agent, using `studio.mjs`
for the mechanical glue and authoring the lesson by hand (high quality).

## One-time setup
1. Run `supabase/schema.sql` (creates `generation_jobs`, roles, RLS, storage policy).
2. Create a **private** Storage bucket named `uploads`.
3. Get the project **service-role key** (Supabase → Settings → API). Keep it secret:
   - PowerShell: `$env:SUPABASE_SERVICE_ROLE = "<key>"`, or
   - put it in `scripts/service.local` (gitignored).

## Processing a job
```
node scripts/studio.mjs list                 # what's ready (approved content + all demos)
node scripts/studio.mjs pickup <jobId>        # downloads the file + extracts frames, marks "processing"
```
**Stalled jobs:** `list` also re-offers a job stuck in `processing` for more
than 6 h (a run picked it up, then died before `done`/`fail` — the Studio shows
it as "Generating…" forever). It's tagged `STALLED`; before re-picking it up,
check `git log` for a commit already adding that demo — if it's there, only
finish the missing tail (`done`, the MP4) instead of re-authoring.

`pickup` writes to `.studio-work/<jobId>/` (gitignored). A job can carry ANY mix
of context files — screen recordings, PDFs, Word docs, text notes, spreadsheets,
images (`job.files` manifest; legacy single-file jobs still work). Every file is
downloaded (byte-chunked uploads are concatenated back to the exact original);
videos additionally get `frames-<name>/f###.jpg` extracted. The agent then:
- **Reads the frames** to watch each recording,
- **Reads PDFs/docs/text directly** (pdf & docx skills for those formats),
and decides how each piece of context maps onto the system's capabilities —
plant terminology from docs, metrics/layout from the recording, priorities from
the notes field — before authoring.

Then author the lesson, following the existing patterns:
- **A demo** (`kind: demo`): create a lesson file under a hidden module so it is
  reachable by URL but never listed in anyone's nav. Use `module-demos` (register
  it in `catalog.ts` once; do NOT add it to any role's home list). Route =
  `internal/module-demos/<lessonId>`.

  **Demo style (Mihir's feedback — follow strictly):**
  - **Cover EVERYTHING in the context.** Every page/feature that appears in the
    recordings or documents gets covered. Nothing the uploader provided is skipped.
  - **Honor `job.demo_style`:**
    - `overview` (default): brisk page-by-page tour — one step per dashboard page
      or feature area, sweep several widgets in one breath, voices ≈ 2–3 short
      sentences, total ≈ 2–3 minutes.
    - `detailed`: a deeper walkthrough — 2–4 steps per page, opening up that
      page's key widgets/sections individually (interactive widget recreations
      welcome here), voices can run 3–4 sentences, total ≈ 5–8 minutes. Still no
      monotonous one-widget-per-step crawl across identical cards.
  - **The notes field is an AI instruction layer, not a caption.** Parse the
    uploader's notes into individual intents and MAP each one onto the product
    module/page of the demo it concerns — e.g. "they care most about compliance"
    → expand and lead with the quality/analytics steps; "skip inventory" → omit
    it; "operator audience, keep it simple" → adjust tone and depth of every
    step. Where a note conflicts with the default style, the note wins.
  - **Teach navigation know-how first**: page selector, granularity + time range
    driving all widgets, refresh/download — as step 1, then a wrap step mapping
    which page serves which job.
  - **Say how to get there, for EVERY page/feature mentioned** (Mihir, 2026-12-02):
    step 1 shows the sidebar (menu icon, top left) and lists its entries; then
    the first step on each page gives its path in BOTH body and voice, all 4
    languages — one short clause like "From the sidebar, open **Dashboard**",
    "sidebar → **Inventory**", "sidebar → **<plant>** → **<plant> Analytics**".
    Use the exact menu labels from the recording's nav-drawer frame. Pages only
    named from the menu (Maintenance, Task List…) still get their path. Don't
    repeat the path on every widget step of the same page.
  - **Use REAL frames from the recordings as screenshots** (`mode: 'detail'`,
    copy chosen frames to `public/screenshots/<lessonId>/`, 1280px wide) so the
    client sees their own screens; in `overview` reserve interactive widget
    recreations for the read-a-widget step. Reference model: `demo-hindalco`.
  - **Stamp the 30-day expiry** in the lesson file — demos are purged 30 days
    after the job's `created_at` (see Retention below):
    `expiresAt: '<created_at + 30 days, YYYY-MM-DD>',`
- **A lesson** (`kind: content`, already admin-approved): honor `job.content_mode`:
  - `enhance` — add the lesson(s) to `job.target_module` in `catalog.ts`: next
    `lessonNumber` in that module, matching its tag scheme and tone. If the
    upload clearly revises an existing lesson rather than adding one, update
    that lesson instead and say so in the commit message.
  - `new` — create a brand-new module: next module number, a fitting tag (M12…),
    name/description in 4 languages, sensible `roles` for the audience, then the
    lesson(s) inside it. Remember to refresh the two persona shorts afterwards
    (standing rule: they must reflect current capabilities).
  General lessons stay generic (no client-specific data), all 4 languages.
  The notes field works the same as for demos: parse it and apply each intent
  to the parts of the content it concerns.

Generate its audio and deploy:
```
npm run gen:audio -- --lesson=<lessonId>      # edge-tts clips + word timings
npm run build                                  # sanity
git add ... && git commit && git push          # GitHub Pages deploys
```

Finalize the job so the Studio shows it as Ready (with an Open link):
```
node scripts/studio.mjs done <jobId> internal/module-demos/<lessonId>
# or on failure:
node scripts/studio.mjs fail <jobId> "couldn't read the recording — re-upload at higher resolution"
```

**For demos, also render the downloadable MP4** (after the push — it plays the
built lesson headless and uploads to the public `demo-media` bucket, which is
what the app's "Download video" buttons point at):
```
node scripts/record-demo.mjs <lessonId>        # defaults: --lang=en --gender=f
```

## Sharing & retention (demos)
- **Share links are zero-auth**: `…/#/internal/module-demos/<lessonId>` opens
  for anyone with the link — no sign-in (the route is exempted in App.tsx's
  LessonGate, like the persona shorts). The Studio row has a "Copy share link"
  button; demos are unlisted (module-demos never appears in any nav).
- **30-day retention**: demos live for 30 days after the job's `created_at`.
  The app shows an "expired" notice past the lesson's `expiresAt` stamp; the
  hourly task runs `node scripts/cleanup-demos.mjs`, which purges everything
  (lesson file + catalog entry + audio + screenshots, committed & pushed; the
  uploads in storage; the MP4 in `demo-media`) and marks the job row Expired.
  Run with `--dry-run` to preview. If its post-removal `tsc` gate fails it
  aborts without committing — restore with `git checkout -- .` and fix by hand.
- **Downloads**: `record-demo.mjs` uploads `<lessonId>.mp4` to the public
  `demo-media` bucket; the demo page and Studio row show download buttons only
  when that object exists (HEAD-checked).

## Notes
- Demos publish straight through; lesson content only appears in `list` once an
  admin has approved it (Admin page → approval queue).
- `done`'s route path is stored in `result_lesson_id`; the Studio renders it as
  an **Open** link, so admins can view the finished demo from the job list.
- **Rejections carry a reason** (`reviewer_note`): the admin types it in the
  approval queue; the CSM sees it under the "Rejected" badge and can "Revise &
  resubmit" (the form re-populates for a fresh upload). Demos never gate on
  approval, so a CSM can always ship a personalized demo without waiting.
- **Approval bottleneck:** lesson content needs *an* admin online to approve it.
  If a company's only admin is unavailable, those uploads sit "Awaiting
  approval". Mitigations: keep **more than one admin** so there's a backup
  approver, or (future) wire an edge-function email that pings admins when a job
  enters `pending`. Until then, the CSM's Studio shows the pending state plainly
  so they know it's blocked on review, not on generation.
