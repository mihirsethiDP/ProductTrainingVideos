import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-gitam-dashboard`;

/**
 * Demo — Gitam University, the campus water network (hidden module-demos)
 *
 * Built from the 4:34 recording uploaded 2026-12-03 (Content Studio job
 * 2c145314, demo_style=overview, no notes). Not a rework: the earlier
 * demo-gitam-dashboard (Sept 2026, a different recording) was purged by
 * retention; this one reuses only the id.
 *
 * The recording, in order: Dashboard scrolled top to bottom (Water Supplied
 * to Individual Building → underground tanks → Individual Borewell → UG Sump
 * Input → STP Treated Water and its flushing / irrigation usage → Input &
 * Balance → Tanker Water → Custom Widget28 → Tickets History) → sidebar →
 * Tickets (counts, list, one ticket opened) → sidebar → Gitam University →
 * Gitam University Analytics (Plant Summary, Flow at each point, the widget
 * hover tools, Borewell Flow in Expanded View with legend toggles and Reset
 * Zoom, Choose chart, flow-rate charts, Level of each tank, Automation
 * Status, trip status, then Granularity, the preset list → Last 7 Days, and
 * the calendar window → Last 3 Months / Weeks) → sidebar → Visualisation →
 * ScadaView - GITAM Workspace (the live campus diagram).
 *
 * Style: `overview` — one step per section or feature, short voices; 21
 * steps (~3.5 min) because every recorded screen is kept.
 *
 * Judgement calls:
 *  - The nav step uses the same client's clean side-menu frame from the
 *    borewell recording (identical menu, Gitam University expanded); this
 *    recording's own drawer frames have the pointer on the menu text.
 *  - Clicking Gitam University Analytics briefly shows a generic "Analytics"
 *    page reading "You don't have any analytics page configured…" before the
 *    real page loads — a loading flash, skipped.
 *  - The Gitam University Analytics frame is taken while the first Plant
 *    Summary tile is still loading; the copy quotes only tiles that loaded.
 *  - After Apply (Last 3 Months, Weeks) the tiles were still filling in, so
 *    no three-month figures are quoted.
 *  - Inventory and Maintenance appear in the menu only — named with their
 *    paths, not shown.
 *  - The Scada diagram's icon colours aren't explained in the recording, so
 *    the copy doesn't interpret them.
 * Real 1280px frames; the baked OS cursor is erased (temporal median over
 * static-page neighbours, donor-frame patches, or delogo on flat ground).
 */
const lesson: Lesson = {
  id: 'demo-gitam-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 23,
  estimatedMinutes: 4,
  expiresAt: '2027-01-02', // 30 days after the job's upload (2026-12-03) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    buildings: `${BASE}/buildings.jpg`,
    tanks: `${BASE}/tanks.jpg`,
    sump: `${BASE}/sump.jpg`,
    stpuse: `${BASE}/stpuse.jpg`,
    balance: `${BASE}/balance.jpg`,
    custom: `${BASE}/custom.jpg`,
    tickhist: `${BASE}/tickhist.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    flowtools: `${BASE}/flowtools.jpg`,
    expanded: `${BASE}/expanded.jpg`,
    choose: `${BASE}/choose.jpg`,
    levels: `${BASE}/levels.jpg`,
    automation: `${BASE}/automation.jpg`,
    presets: `${BASE}/presets.jpg`,
    window: `${BASE}/window.jpg`,
    visnav: `${BASE}/visnav.jpg`,
    scada: `${BASE}/scada.jpg`,
  },
  layouts: [
    // S1 — the sidebar
    {
      mode: 'detail', screenshot: 'nav', caption: 'The sidebar',
      spotlight: { top: '10%', left: '0%', width: '15.8%', height: '47.3%' },
      cursor: [
        { at: 0, x: 3.5, y: 13.5 },
        { at: 0.2, x: 3, y: 27 },
        { at: 0.4, x: 5, y: 34 },
        { at: 0.6, x: 8, y: 47.3 },
        { at: 0.8, x: 4, y: 54.4 },
      ],
    },
    // S2 — Dashboard: water supplied to each building
    {
      mode: 'detail', screenshot: 'buildings', caption: 'Water supplied to each building',
      spotlight: { top: '13.5%', left: '1.6%', width: '80.5%', height: '74.5%' },
      cursor: [
        { at: 0, x: 8.6, y: 33.4 },
        { at: 0.25, x: 25, y: 33.4 },
        { at: 0.45, x: 41.2, y: 68.4 },
        { at: 0.7, x: 6.6, y: 48.6 },
        { at: 0.85, x: 14.2, y: 49 },
      ],
    },
    // S3 — underground tanks + individual borewells
    {
      mode: 'detail', screenshot: 'tanks', caption: 'Underground tanks and every borewell',
      spotlight: { top: '9.3%', left: '1.6%', width: '31.6%', height: '90.5%' },
      cursor: [
        { at: 0, x: 5, y: 14.2 },
        { at: 0.25, x: 6.6, y: 33.8 },
        { at: 0.45, x: 8, y: 49.7 },
        { at: 0.65, x: 31, y: 60.3 },
        { at: 0.85, x: 31, y: 86.3 },
      ],
    },
    // S4 — UG Sump Input + STP Treated Water
    {
      mode: 'detail', screenshot: 'sump', caption: 'Sump intake and treated water',
      spotlight: { top: '18.6%', left: '1.6%', width: '80.5%', height: '81.4%' },
      cursor: [
        { at: 0, x: 8.6, y: 38.5 },
        { at: 0.2, x: 25, y: 38.5 },
        { at: 0.4, x: 41, y: 39 },
        { at: 0.65, x: 8.6, y: 82 },
        { at: 0.85, x: 41, y: 82 },
      ],
    },
    // S5 — STP treated water usage: flushing + irrigation
    {
      mode: 'detail', screenshot: 'stpuse', caption: 'Where treated water is reused',
      spotlight: { top: '13.5%', left: '1.6%', width: '64.1%', height: '84%' },
      cursor: [
        { at: 0, x: 8.6, y: 33.4 },
        { at: 0.25, x: 25, y: 33.4 },
        { at: 0.45, x: 41.2, y: 33.4 },
        { at: 0.75, x: 8.6, y: 77 },
      ],
    },
    // S6 — Input & Balance + Tanker Water
    {
      mode: 'detail', screenshot: 'balance', caption: 'Input & Balance, and tankers',
      spotlight: { top: '28%', left: '1.6%', width: '80.5%', height: '72%' },
      cursor: [
        { at: 0, x: 8.6, y: 49 },
        { at: 0.2, x: 25, y: 49 },
        { at: 0.4, x: 57.5, y: 49 },
        { at: 0.65, x: 8.6, y: 92 },
        { at: 0.85, x: 73.8, y: 92 },
      ],
    },
    // S7 — Custom Widget28
    {
      mode: 'detail', screenshot: 'custom', caption: 'A custom trend widget',
      spotlight: { top: '19.4%', left: '1.6%', width: '47.7%', height: '67.6%' },
      cursor: [
        { at: 0, x: 14.5, y: 37.7 },
        { at: 0.3, x: 35.2, y: 36 },
        { at: 0.55, x: 39.6, y: 61.8 },
        { at: 0.8, x: 42.6, y: 54.2 },
      ],
    },
    // S8 — Tickets History widget
    {
      mode: 'detail', screenshot: 'tickhist', caption: 'Tickets History on the Dashboard',
      spotlight: { top: '30.9%', left: '1.6%', width: '64%', height: '67.7%' },
      cursor: [
        { at: 0, x: 12.5, y: 44.8 },
        { at: 0.3, x: 40.2, y: 44.8 },
        { at: 0.5, x: 50, y: 44.8 },
        { at: 0.8, x: 11.7, y: 95.9 },
      ],
    },
    // S9 — Tickets page
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets — counts and list',
      spotlight: { top: '18.2%', left: '1.6%', width: '96.5%', height: '16.2%' },
      cursor: [
        { at: 0, x: 15.6, y: 23.5 },
        { at: 0.2, x: 42, y: 23.5 },
        { at: 0.4, x: 63.3, y: 23.6 },
        { at: 0.55, x: 86.6, y: 20.6 },
        { at: 0.7, x: 93.1, y: 14.5 },
        { at: 0.88, x: 21, y: 43.2, click: true },
      ],
    },
    // S10 — one ticket opened
    {
      mode: 'detail', screenshot: 'ticket', caption: 'Inside a ticket',
      spotlight: { top: '12.5%', left: '9.2%', width: '81.4%', height: '74.7%' },
      cursor: [
        { at: 0, x: 12.1, y: 25.3 },
        { at: 0.15, x: 29.9, y: 25.3 },
        { at: 0.3, x: 23.4, y: 47.3 },
        { at: 0.45, x: 13.3, y: 71 },
        { at: 0.6, x: 54.7, y: 31 },
        { at: 0.75, x: 66, y: 69.3 },
        { at: 0.9, x: 86.9, y: 82.1 },
      ],
    },
    // S11 — Gitam University Analytics: controls + Plant Summary
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Gitam University Analytics',
      spotlight: { top: '10.1%', left: '1.6%', width: '97.3%', height: '22.3%' },
      cursor: [
        { at: 0, x: 11, y: 26 },
        { at: 0.15, x: 46.6, y: 26 },
        { at: 0.27, x: 55, y: 26 },
        { at: 0.4, x: 68.4, y: 26 },
        { at: 0.5, x: 95.3, y: 26 },
        { at: 0.62, x: 80.9, y: 14.5 },
        { at: 0.72, x: 85.8, y: 14.5 },
        { at: 0.82, x: 90.9, y: 14.5 },
        { at: 0.93, x: 52, y: 55 },
      ],
    },
    // S12 — Flow at each point + hover tools
    {
      mode: 'detail', screenshot: 'flowtools', caption: 'Flow at each point — hover for tools',
      spotlight: { top: '18.2%', left: '16.7%', width: '7.7%', height: '8.1%' },
      cursor: [
        { at: 0, x: 17.7, y: 20.4 },
        { at: 0.2, x: 19.1, y: 20.4 },
        { at: 0.35, x: 20.6, y: 20.4 },
        { at: 0.5, x: 22, y: 20.4 },
        { at: 0.62, x: 23.5, y: 20.4 },
        { at: 0.82, x: 19.8, y: 20.6, click: true },
      ],
    },
    // S13 — the expanded view
    {
      mode: 'detail', screenshot: 'expanded', caption: 'Expanded View',
      spotlight: { top: '14.5%', left: '4.8%', width: '90.2%', height: '71%' },
      cursor: [
        { at: 0, x: 28.9, y: 25.2 },
        { at: 0.2, x: 28.9, y: 25.2, click: true },
        { at: 0.45, x: 40, y: 55 },
        { at: 0.6, x: 60, y: 55 },
        { at: 0.85, x: 88.6, y: 16.9, click: true },
      ],
    },
    // S14 — Choose chart
    {
      mode: 'detail', screenshot: 'choose', caption: 'Choose chart',
      spotlight: { top: '22%', left: '20.2%', width: '6.8%', height: '11%' },
      cursor: [
        { at: 0, x: 23.9, y: 20.3 },
        { at: 0.25, x: 23.9, y: 20.3, click: true },
        { at: 0.5, x: 22.4, y: 24.8 },
        { at: 0.75, x: 23.4, y: 30 },
      ],
    },
    // S15 — Level of each tank
    {
      mode: 'detail', screenshot: 'levels', caption: 'Level of each tank',
      spotlight: { top: '22%', left: '1.9%', width: '95.8%', height: '51.2%' },
      cursor: [
        { at: 0, x: 16, y: 50 },
        { at: 0.3, x: 49, y: 50 },
        { at: 0.6, x: 81, y: 50 },
        { at: 0.85, x: 8.5, y: 77.9 },
      ],
    },
    // S16 — Automation Status + trip status
    {
      mode: 'detail', screenshot: 'automation', caption: 'Automation and trip status',
      spotlight: { top: '48%', left: '1.9%', width: '86.9%', height: '51.5%' },
      cursor: [
        { at: 0, x: 30, y: 20 },
        { at: 0.25, x: 62, y: 20 },
        { at: 0.5, x: 12, y: 50.7 },
        { at: 0.7, x: 52, y: 50.7 },
        { at: 0.88, x: 87, y: 62.8 },
      ],
    },
    // S17 — Granularity + preset list
    {
      mode: 'detail', screenshot: 'presets', caption: 'Granularity and presets',
      spotlight: { top: '21.6%', left: '43.4%', width: '16.8%', height: '43.9%' },
      cursor: [
        { at: 0, x: 46.6, y: 26 },
        { at: 0.25, x: 46.6, y: 26, click: true },
        { at: 0.5, x: 55, y: 26, click: true },
        { at: 0.8, x: 53.9, y: 52, click: true },
      ],
    },
    // S18 — the calendar window
    {
      mode: 'detail', screenshot: 'window', caption: 'The calendar window',
      spotlight: { top: '6.4%', left: '14%', width: '71.9%', height: '84.8%' },
      cursor: [
        { at: 0, x: 63.6, y: 22.6 },
        { at: 0.2, x: 63.6, y: 22.6, click: true },
        { at: 0.4, x: 31.1, y: 31.1 },
        { at: 0.6, x: 18.8, y: 61.8, click: true },
        { at: 0.72, x: 18.8, y: 67.9 },
        { at: 0.88, x: 77.7, y: 85.6, click: true },
      ],
    },
    // S19 — sidebar → Visualisation
    {
      mode: 'detail', screenshot: 'visnav', caption: 'Visualisation',
      spotlight: { top: '38%', left: '0%', width: '15.8%', height: '22%' },
      cursor: [
        { at: 0, x: 3.8, y: 40.7 },
        { at: 0.25, x: 3.8, y: 40.7, click: true },
        { at: 0.5, x: 3.1, y: 47.6 },
        { at: 0.8, x: 6.3, y: 56.3, click: true },
      ],
    },
    // S20 — Scada view
    {
      mode: 'detail', screenshot: 'scada', caption: 'The whole campus, live',
      spotlight: { top: '25.3%', left: '26.6%', width: '46%', height: '72%' },
      cursor: [
        { at: 0, x: 7.8, y: 18.4 },
        { at: 0.15, x: 57.4, y: 18.4 },
        { at: 0.27, x: 65.2, y: 18.4 },
        { at: 0.38, x: 71.1, y: 18.4 },
        { at: 0.48, x: 80.5, y: 18.4 },
        { at: 0.65, x: 45, y: 55 },
        { at: 0.85, x: 91, y: 82.9 },
      ],
    },
    // S21 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '10%', left: '0%', width: '15.8%', height: '47.3%' },
      cursor: [
        { at: 0, x: 3.5, y: 13.5 },
        { at: 0.3, x: 3, y: 27 },
        { at: 0.55, x: 8, y: 47.3 },
        { at: 0.8, x: 4, y: 54.4 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Gitam University,<br><em>the whole campus network in one tour.</em>',
      subtitle:
        'Dashboard, Tickets, Gitam University Analytics and the live Scada view — where each lives in the sidebar, and what every section tells you.',
      chapter: 'Demo · Gitam University',
      steps: [
        {
          label: 'Navigate', title: 'The sidebar',
          body: "The <strong>menu icon</strong> (top left) opens the sidebar: <strong>sidebar → Dashboard</strong>, <strong>sidebar → Inventory</strong>, <strong>sidebar → Tickets</strong>, the <strong>Gitam University</strong> group (<strong>Maintenance</strong>, <strong>Gitam University Analytics</strong>) and <strong>Visualisation</strong> (<strong>gitam</strong>, <strong>ScadaView - GITAM Workspace</strong>). This tour visits Dashboard, Tickets, Analytics and Visualisation.",
          voice: "The menu icon, top left, opens the sidebar — Dashboard, Inventory, Tickets, the Gitam University group with Maintenance and Analytics, and Visualisation. We'll visit four of them.",
        },
        {
          label: 'Dashboard', title: 'Water supplied to each building',
          body: "From the sidebar, open <strong>Dashboard</strong>. It starts with <strong>Water Supplied to Individual Building</strong>: <strong>Total Water Supplied</strong> <strong>362.32 KL</strong>, <strong>Vinay Sadan</strong> <strong>100</strong>, <strong>North Block Overhead</strong> <strong>180</strong>, <strong>Overhead AB-2</strong> <strong>40.32</strong>, <strong>AB-1</strong> <strong>42</strong> and <strong>Total Borewell Flow</strong> <strong>317.2</strong>. Each tile's footer shows its window (<strong>Dec 02 11:24 – Dec 03 11:24</strong>) and the change on the previous one.",
          voice: "From the sidebar, open Dashboard. It starts with water supplied to each building — three hundred sixty-two kilolitres in all. Each tile's footer shows its time window and the change since the last one.",
        },
        {
          label: 'Tanks', title: 'Underground tanks and every borewell',
          body: "Next on <strong>Dashboard</strong>: <strong>Water Available in Underground tanks</strong> — <strong>Heritage Area</strong> <strong>221.82 KL</strong>, <strong>North Block</strong> <strong>188.56</strong>, <strong>AB-1 Corner Sump</strong> <strong>98.67</strong>, <strong>Staff quarters East side</strong> <strong>792.79</strong>. Below, <strong>Individual Borewell</strong> lists each borewell's flow — <strong>Kokila Sadan East side</strong> <strong>72</strong>, <strong>Vinay Sadan West Side</strong> <strong>36</strong>, <strong>Parking Borewell-1 (opp MG)</strong> <strong>78 KLD</strong>.",
          voice: "Then the water in each underground tank, and the individual borewell table — the flow from every borewell on campus, one row each.",
        },
        {
          label: 'Sumps & STP', title: 'Sump intake and treated water',
          body: "<strong>UG Sump Input</strong> gives each sump's daily intake — <strong>Heritage</strong> <strong>0.08</strong>, <strong>AB-1 Sump</strong> <strong>131.16</strong>, <strong>North Block</strong> <strong>72</strong>, <strong>Vinay Sadan East</strong> <strong>78</strong>, <strong>Staff East</strong> <strong>36 KL</strong>. <strong>STP Treated Water</strong> follows: <strong>93.7 KL</strong> into the treated-water tank, from <strong>STP Treated Water-1</strong> (<strong>2.49</strong>) and <strong>-2</strong> (<strong>92.36</strong>).",
          voice: "U G sump input shows what each sump took in today, and S T P treated water shows ninety-three kilolitres reaching the treated-water tank.",
        },
        {
          label: 'Reuse', title: 'Where treated water is reused',
          body: "<strong>STP Treated Water Usage (Flushing System)</strong>: <strong>114 KL</strong> in all — <strong>Vinay Sadan</strong> <strong>78</strong>, <strong>Staff Quarter</strong> <strong>36</strong>, <strong>Kokila Sadan</strong> <strong>0</strong>. <strong>Irrigation System</strong>: <strong>STP Irrigation flow</strong> <strong>83 KL</strong>, up <strong>118%</strong> on the previous window.",
          voice: "Then where that treated water goes — a hundred and fourteen kilolitres to flushing, and eighty-three to irrigation, more than double the day before.",
        },
        {
          label: 'Balance', title: 'Input & Balance, and tankers',
          body: "<strong>Input & Balance</strong> adds up the sources: <strong>Tankers</strong> <strong>0.04</strong>, <strong>Borewell</strong> <strong>317.2</strong>, <strong>Pipeline</strong> <strong>0</strong> — <strong>Total inlet</strong> <strong>317.24 KLD</strong>, so nearly all water is borewell. <strong>Tanker Water</strong> splits tankers out — <strong>Tanker-1</strong> <strong>0.04</strong>, the rest <strong>0</strong>.",
          voice: "Input and balance adds up the sources — almost all of today's three hundred seventeen kilolitres came from borewells, with tankers split out below.",
        },
        {
          label: 'Custom', title: 'A custom trend widget',
          body: "<strong>Custom Widget28</strong> trends two level sensors together — <strong>GITAM OT 3</strong> and <strong>Overhead Tank AB 2 LT Sensor 1</strong> — over the last day, between about <strong>85.8</strong> and <strong>88</strong>, both ending at <strong>86.64</strong>. Hover a point for its time and both readings.",
          voice: "A custom widget trends two tank-level sensors together across the day. Hover any point for its time and both readings.",
        },
        {
          label: 'History', title: 'Tickets History on the Dashboard',
          body: "The <strong>Dashboard</strong> ends with <strong>Tickets History</strong>: each ticket's description — mostly pumps left in <strong>Manual mode</strong> — its plant, date and <strong>Type & Tags</strong> (<strong>Plant process issues</strong>: Electrical, Mechanical, System). The footer shows the window it covers.",
          voice: "The dashboard ends with tickets history — mostly pumps left in manual mode — with each ticket's date and type.",
        },
        {
          label: 'Tickets', title: 'Tickets — counts and list',
          body: "From the sidebar, open <strong>Tickets</strong>. Across the top: <strong>8 Open</strong> (<strong>8</strong> overdue, <strong>8</strong> escalated) and <strong>18 Closed</strong> (<strong>14</strong> overdue, <strong>11</strong> escalated), then open and closed counts by category — <strong>Electrical</strong> <strong>5</strong> open. <strong>Create New Ticket</strong> sits top right. Below, every ticket with its tags, date and category; click one to open it.",
          voice: "From the sidebar, open Tickets. Eight open and eighteen closed, split by category, with create new ticket top right. Click any ticket in the list to open it.",
        },
        {
          label: 'Ticket', title: 'Inside a ticket',
          body: "A ticket shows its tags — <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>, <strong>Escalation Level 3</strong> — the <strong>Problem</strong> (<strong>Borewell 6 - Opposite Staff Quarters Flow Pump in Manual mode</strong>), what to do (<strong>Check the pump and report to client and Supervisor</strong>), <strong>Equipment</strong> and <strong>Category</strong>. <strong>History</strong> logs every step — raised, marked overdue, escalated — with a comment box, and <strong>Resolve</strong> closes it.",
          voice: "Inside, the ticket shows the problem, what to do, and the equipment. History logs every step — raised, overdue, escalated — and resolve closes it.",
        },
        {
          label: 'Analytics', title: 'Gitam University Analytics',
          body: "From the sidebar, open <strong>Gitam University → Gitam University Analytics</strong>. One bar drives every widget: <strong>Page</strong>, <strong>Granularity</strong>, the preset, <strong>From</strong> / <strong>To</strong> and the <strong>calendar button</strong>; top right, AI, refresh, download, settings and layout. <strong>Plant Summary</strong> opens it — from borewell <strong>317.19</strong>, supplied <strong>363.32</strong>, <strong>AB-1 Sump</strong> <strong>131.15</strong>, <strong>Vinay Sadan</strong> <strong>100</strong>.",
          voice: "From the sidebar, open Gitam University, then Gitam University Analytics. One bar of controls drives every widget, and plant summary opens the page.",
        },
        {
          label: 'Flow', title: 'Flow at each point — hover for tools',
          body: "Further down, <strong>Flow at each point</strong>: <strong>Borewell Flow</strong>, <strong>Tanker Flow</strong>, <strong>Pipeline flow</strong> and <strong>Flow from sump/tank to OHT</strong>, then flow-rate charts for every borewell group, sump and tank. Hover a widget's title for its tools: <strong>Download CSV</strong>, <strong>Expanded View</strong>, <strong>Choose chart</strong>, <strong>Edit</strong>, <strong>Info</strong>.",
          voice: "Further down, flow at each point follows the water through borewells, tankers, pipeline and tanks. Hover a widget's title for its tools — download, expanded view, choose chart, edit and info.",
        },
        {
          label: 'Expand', title: 'Expanded View',
          body: "<strong>Expanded View</strong> opens a widget large — here <strong>Borewell Flow</strong>, one line per borewell. Click legend names to hide or show borewells (the recording narrows it to one or two), drag across the chart to zoom, and <strong>Reset Zoom</strong> to go back.",
          voice: "Expanded view opens a widget large. Click legend names to hide or show borewells, drag to zoom, and reset zoom to go back.",
        },
        {
          label: 'Chart', title: 'Choose chart',
          body: "<strong>Choose chart</strong> switches how a widget draws: <strong>Borewell Flow</strong> as a line graph offers <strong>Table</strong> or <strong>Bar Graph</strong>; a table offers <strong>Bar Graph</strong> or <strong>Line Graph</strong>.",
          voice: "Choose chart switches the same data between table, bar graph and line graph.",
        },
        {
          label: 'Levels', title: 'Level of each tank',
          body: "<strong>Level of each tank</strong> trends fill levels in %: <strong>Sump Level</strong> (latest <strong>99.1</strong> down to <strong>34.3</strong>), <strong>Over Head Tank Levels</strong> (<strong>87.35</strong> to <strong>56.65</strong>) and <strong>Hostels Tank Levels</strong> (<strong>85.3</strong> to <strong>69.6</strong>).",
          voice: "Level of each tank trends every sump, overhead tank and hostel tank as a percentage full.",
        },
        {
          label: 'Automation', title: 'Automation and trip status',
          body: "<strong>Automation Status</strong> reads each pump as on/off (<strong>1 = ON</strong>) and auto/manual (<strong>1 = Auto</strong>) — borewell pumps and transfer pumps. <strong>Borewell Pump Trip Status</strong> and <strong>Pump Trip Status</strong> (<strong>1 = Trip</strong>) show <strong>0.00</strong> everywhere: no pump has tripped.",
          voice: "Automation status shows every pump as on or off, and auto or manual. The trip-status tables read zero throughout — no pump has tripped.",
        },
        {
          label: 'Presets', title: 'Granularity and presets',
          body: "Back at the top of <strong>Gitam University Analytics</strong>: <strong>Granularity</strong> sets how finely charts are cut (<strong>Hours</strong>, <strong>Days</strong>…), and the preset list offers <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, <strong>Last 3 / 7 / 10 / 30 Days</strong>. The recording picks <strong>Last 7 Days</strong> by <strong>Days</strong> — <strong>Total Water Received</strong> becomes <strong>2,076.42 KL</strong>.",
          voice: "Back at the top, granularity sets how finely charts are cut, and the preset list jumps to a ready window — here the last seven days, by day.",
        },
        {
          label: 'Window', title: 'The calendar window',
          body: "The <strong>calendar button</strong> at the end of the date bar opens the full window: more presets (<strong>Last 3 Months</strong>, <strong>Last 6 Months</strong>, <strong>Custom</strong>), two calendars, <strong>12 / 24 Hour</strong> times and <strong>Smart Hours</strong>. For <strong>Last 3 Months</strong> (<strong>Sep 1 – Dec 3, 2026</strong>) granularity offers <strong>Weeks</strong> or <strong>Months</strong>; <strong>Apply Selection</strong> redraws the page.",
          voice: "The calendar button opens the full time window. Here, last three months by week — then apply selection redraws the page.",
        },
        {
          label: 'Visualisation', title: 'Visualisation',
          body: "From the sidebar, open <strong>Visualisation</strong>: it holds <strong>gitam</strong> and <strong>ScadaView - GITAM Workspace</strong>. The recording opens <strong>sidebar → Visualisation → ScadaView - GITAM Workspace</strong>.",
          voice: "From the sidebar, open Visualisation, then ScadaView, GITAM Workspace.",
        },
        {
          label: 'Scada', title: 'The whole campus, live',
          body: "<strong>GITAM Workspace → Gitam University</strong> draws the campus network as one diagram — borewells, sumps, overhead tanks and the STP, piped together — marked <strong>LIVE</strong>. The bar above sets the moment (<strong>Dec 03, 2026 11:30 AM</strong>, with play), <strong>Group Control</strong>, <strong>Unit Processes</strong> and <strong>Select Page</strong>; zoom buttons and an overview map sit bottom right.",
          voice: "Scada view draws the whole campus as one live diagram — borewells, sumps, tanks and the S T P. The bar above picks the time, and zoom sits bottom right.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>sidebar → Dashboard</strong> for today's supply, tanks, borewells and reuse; <strong>sidebar → Tickets</strong> for what needs attention; <strong>sidebar → Gitam University → Gitam University Analytics</strong> for any period, levels, automation and downloads; <strong>sidebar → Visualisation → ScadaView - GITAM Workspace</strong> for the live network.",
          voice: "Dashboard for today's water, Tickets for what needs attention, Analytics for any period and downloads, and Visualisation for the live network.",
          tip: { type: 'tipLabel', text: 'Every Analytics widget downloads as CSV from its title bar — hover, then click the down arrow.' },
        },
      ],
    },
    hi: {
      title: 'गीतम यूनिवर्सिटी,<br><em>पूरा कैंपस नेटवर्क एक टूर में।</em>',
      subtitle:
        'डैशबोर्ड, टिकट, गीतम यूनिवर्सिटी एनालिटिक्स और लाइव स्काडा व्यू — साइडबार में हर पेज कहाँ है, और हर सेक्शन क्या बताता है।',
      chapter: 'डेमो · गीतम यूनिवर्सिटी',
      steps: [
        {
          label: 'नेविगेशन', title: 'साइडबार',
          body: "ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइडबार खोलता है: <strong>साइडबार → Dashboard</strong>, <strong>साइडबार → Inventory</strong>, <strong>साइडबार → Tickets</strong>, <strong>Gitam University</strong> ग्रुप (<strong>Maintenance</strong>, <strong>Gitam University Analytics</strong>) और <strong>Visualisation</strong> (<strong>gitam</strong>, <strong>ScadaView - GITAM Workspace</strong>)। यह टूर डैशबोर्ड, टिकट, एनालिटिक्स और विज़ुअलाइज़ेशन दिखाता है।",
          voice: "ऊपर बाईं ओर का मेन्यू आइकन साइडबार खोलता है — डैशबोर्ड, इन्वेंटरी, टिकट, मेंटेनेंस और एनालिटिक्स वाला गीतम यूनिवर्सिटी ग्रुप, और विज़ुअलाइज़ेशन। हम इनमें से चार देखेंगे।",
        },
        {
          label: 'डैशबोर्ड', title: 'हर बिल्डिंग को दिया गया पानी',
          body: "साइडबार से <strong>Dashboard</strong> खोलें। शुरुआत <strong>Water Supplied to Individual Building</strong> से: <strong>कुल सप्लाई</strong> <strong>362.32 KL</strong>, <strong>विनय सदन</strong> <strong>100</strong>, <strong>नॉर्थ ब्लॉक ओवरहेड</strong> <strong>180</strong>, <strong>ओवरहेड AB-2</strong> <strong>40.32</strong>, <strong>AB-1</strong> <strong>42</strong> और <strong>कुल बोरवेल फ्लो</strong> <strong>317.2</strong>। हर टाइल के नीचे उसकी अवधि (<strong>2 दिसंबर 11:24 – 3 दिसंबर 11:24</strong>) और पिछली अवधि से बदलाव।",
          voice: "साइडबार से डैशबोर्ड खोलें। शुरुआत हर बिल्डिंग को दिए गए पानी से — कुल तीन सौ बासठ किलोलीटर। हर टाइल के नीचे उसकी अवधि और पिछली बार से बदलाव दिखता है।",
        },
        {
          label: 'टैंक', title: 'भूमिगत टैंक और हर बोरवेल',
          body: "<strong>Dashboard</strong> पर आगे: <strong>Water Available in Underground tanks</strong> — <strong>हेरिटेज एरिया</strong> <strong>221.82 KL</strong>, <strong>नॉर्थ ब्लॉक</strong> <strong>188.56</strong>, <strong>AB-1 कॉर्नर सम्प</strong> <strong>98.67</strong>, <strong>स्टाफ़ क्वार्टर्स ईस्ट साइड</strong> <strong>792.79</strong>। नीचे <strong>Individual Borewell</strong> हर बोरवेल का फ्लो — <strong>कोकिला सदन ईस्ट साइड</strong> <strong>72</strong>, <strong>विनय सदन वेस्ट साइड</strong> <strong>36</strong>, <strong>पार्किंग बोरवेल-1 (opp MG)</strong> <strong>78 KLD</strong>।",
          voice: "फिर हर भूमिगत टैंक का पानी, और इंडिविजुअल बोरवेल टेबल — कैंपस के हर बोरवेल का फ्लो, एक-एक पंक्ति में।",
        },
        {
          label: 'सम्प और STP', title: 'सम्प इनटेक और ट्रीटेड पानी',
          body: "<strong>UG Sump Input</strong> हर सम्प का दैनिक इनटेक — <strong>हेरिटेज</strong> <strong>0.08</strong>, <strong>AB-1 सम्प</strong> <strong>131.16</strong>, <strong>नॉर्थ ब्लॉक</strong> <strong>72</strong>, <strong>विनय सदन ईस्ट</strong> <strong>78</strong>, <strong>स्टाफ़ ईस्ट</strong> <strong>36 KL</strong>। फिर <strong>STP Treated Water</strong>: ट्रीटेड-वॉटर टैंक में <strong>93.7 KL</strong>, <strong>STP ट्रीटेड वॉटर-1</strong> (<strong>2.49</strong>) और <strong>-2</strong> (<strong>92.36</strong>) से।",
          voice: "यू जी सम्प इनपुट बताता है कि आज हर सम्प में कितना पानी आया, और एस टी पी ट्रीटेड वॉटर दिखाता है कि तिरानवे किलोलीटर ट्रीटेड-वॉटर टैंक तक पहुँचा।",
        },
        {
          label: 'दोबारा उपयोग', title: 'ट्रीटेड पानी कहाँ दोबारा इस्तेमाल होता है',
          body: "<strong>STP Treated Water Usage (Flushing System)</strong>: कुल <strong>114 KL</strong> — <strong>विनय सदन</strong> <strong>78</strong>, <strong>स्टाफ़ क्वार्टर</strong> <strong>36</strong>, <strong>कोकिला सदन</strong> <strong>0</strong>। <strong>Irrigation System</strong>: <strong>STP इरिगेशन फ्लो</strong> <strong>83 KL</strong>, पिछली अवधि से <strong>118%</strong> ज़्यादा।",
          voice: "फिर वह ट्रीटेड पानी कहाँ जाता है — एक सौ चौदह किलोलीटर फ़्लशिंग में, और तिरासी सिंचाई में, पिछले दिन से दोगुने से भी ज़्यादा।",
        },
        {
          label: 'बैलेंस', title: 'इनपुट और बैलेंस, और टैंकर',
          body: "<strong>Input & Balance</strong> स्रोतों का जोड़: <strong>टैंकर</strong> <strong>0.04</strong>, <strong>बोरवेल</strong> <strong>317.2</strong>, <strong>पाइपलाइन</strong> <strong>0</strong> — <strong>कुल इनलेट</strong> <strong>317.24 KLD</strong>, यानी लगभग सारा पानी बोरवेल से। <strong>Tanker Water</strong> टैंकरों को अलग दिखाता है — <strong>टैंकर-1</strong> <strong>0.04</strong>, बाकी <strong>0</strong>।",
          voice: "इनपुट और बैलेंस स्रोतों को जोड़ता है — आज के तीन सौ सत्रह किलोलीटर में से लगभग सब बोरवेल से आया, और टैंकर नीचे अलग दिखते हैं।",
        },
        {
          label: 'कस्टम', title: 'एक कस्टम ट्रेंड विजेट',
          body: "<strong>Custom Widget28</strong> दो लेवल सेंसर साथ दिखाता है — <strong>GITAM OT 3</strong> और <strong>Overhead Tank AB 2 LT Sensor 1</strong> — पिछले दिन भर, लगभग <strong>85.8</strong> से <strong>88</strong> के बीच, दोनों आखिर में <strong>86.64</strong>। किसी बिंदु पर होवर करें तो उसका समय और दोनों रीडिंग दिखती हैं।",
          voice: "एक कस्टम विजेट दिन भर के दो टैंक-लेवल सेंसर साथ दिखाता है। किसी भी बिंदु पर होवर करें तो उसका समय और दोनों रीडिंग दिखती हैं।",
        },
        {
          label: 'हिस्ट्री', title: 'डैशबोर्ड पर टिकट हिस्ट्री',
          body: "<strong>Dashboard</strong> के अंत में <strong>Tickets History</strong>: हर टिकट का विवरण — ज़्यादातर <strong>मैनुअल मोड</strong> में छोड़े गए पंप — उसका प्लांट, तारीख और <strong>Type & Tags</strong> (<strong>Plant process issues</strong>: इलेक्ट्रिकल, मैकेनिकल, सिस्टम)। नीचे की पट्टी उसकी अवधि दिखाती है।",
          voice: "डैशबोर्ड के अंत में टिकट हिस्ट्री है — ज़्यादातर मैनुअल मोड में छोड़े गए पंप — हर टिकट की तारीख और प्रकार के साथ।",
        },
        {
          label: 'टिकट', title: 'टिकट — गिनती और सूची',
          body: "साइडबार से <strong>Tickets</strong> खोलें। ऊपर: <strong>8 खुले</strong> (<strong>8</strong> ओवरड्यू, <strong>8</strong> एस्केलेटेड) और <strong>18 बंद</strong> (<strong>14</strong> ओवरड्यू, <strong>11</strong> एस्केलेटेड), फिर कैटेगरी के हिसाब से गिनती — <strong>इलेक्ट्रिकल</strong> के <strong>5</strong> खुले। ऊपर दाईं ओर <strong>Create New Ticket</strong>। नीचे हर टिकट उसके टैग, तारीख और कैटेगरी के साथ; खोलने के लिए क्लिक करें।",
          voice: "साइडबार से टिकट खोलें। आठ खुले और अठारह बंद, कैटेगरी के हिसाब से, और ऊपर दाईं ओर क्रिएट न्यू टिकट। सूची में किसी भी टिकट पर क्लिक करके उसे खोलें।",
        },
        {
          label: 'टिकट विवरण', title: 'टिकट के अंदर',
          body: "टिकट में उसके टैग — <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>, <strong>Escalation Level 3</strong> — <strong>Problem</strong> (<strong>Borewell 6 - Opposite Staff Quarters Flow Pump in Manual mode</strong>), क्या करना है (<strong>Check the pump and report to client and Supervisor</strong>), <strong>Equipment</strong> और <strong>Category</strong>। <strong>History</strong> हर कदम दर्ज करता है — बना, ओवरड्यू हुआ, एस्केलेट हुआ — कमेंट बॉक्स के साथ, और <strong>Resolve</strong> उसे बंद करता है।",
          voice: "अंदर टिकट समस्या, क्या करना है और उपकरण दिखाता है। हिस्ट्री हर कदम दर्ज करती है — बना, ओवरड्यू, एस्केलेट — और रिज़ॉल्व उसे बंद करता है।",
        },
        {
          label: 'एनालिटिक्स', title: 'गीतम यूनिवर्सिटी एनालिटिक्स',
          body: "साइडबार से <strong>Gitam University → Gitam University Analytics</strong> खोलें। एक ही बार हर विजेट चलाता है: <strong>पेज</strong>, <strong>ग्रैन्युलैरिटी</strong>, प्रीसेट, <strong>से</strong> / <strong>तक</strong> और <strong>कैलेंडर बटन</strong>; ऊपर दाईं ओर AI, रिफ़्रेश, डाउनलोड, सेटिंग्स और लेआउट। शुरुआत <strong>प्लांट समरी</strong> से — बोरवेल से <strong>317.19</strong>, सप्लाई <strong>363.32</strong>, <strong>AB-1 सम्प</strong> <strong>131.15</strong>, <strong>विनय सदन</strong> <strong>100</strong>।",
          voice: "साइडबार से गीतम यूनिवर्सिटी, फिर गीतम यूनिवर्सिटी एनालिटिक्स खोलें। कंट्रोल की एक ही पट्टी हर विजेट चलाती है, और पेज प्लांट समरी से शुरू होता है।",
        },
        {
          label: 'फ्लो', title: 'फ्लो एट ईच पॉइंट — होवर करें, टूल दिखेंगे',
          body: "नीचे <strong>Flow at each point</strong>: <strong>बोरवेल फ्लो</strong>, <strong>टैंकर फ्लो</strong>, <strong>पाइपलाइन फ्लो</strong> और <strong>सम्प/टैंक से OHT तक फ्लो</strong>, फिर हर बोरवेल समूह, सम्प और टैंक के फ्लो-रेट चार्ट। विजेट के टाइटल पर होवर करें तो टूल: <strong>Download CSV</strong>, <strong>Expanded View</strong>, <strong>Choose chart</strong>, <strong>Edit</strong>, <strong>Info</strong>।",
          voice: "नीचे फ्लो एट ईच पॉइंट पानी का रास्ता दिखाता है — बोरवेल, टैंकर, पाइपलाइन और टैंक। विजेट के टाइटल पर होवर करें तो टूल दिखते हैं — डाउनलोड, एक्सपैंडेड व्यू, चूज़ चार्ट, एडिट और इन्फ़ो।",
        },
        {
          label: 'एक्सपैंड', title: 'एक्सपैंडेड व्यू',
          body: "<strong>Expanded View</strong> विजेट को बड़ा खोलता है — यहाँ <strong>बोरवेल फ्लो</strong>, हर बोरवेल की एक लाइन। लेजेंड में नाम क्लिक करके बोरवेल छिपाएँ या दिखाएँ (रिकॉर्डिंग इसे एक-दो तक सीमित करती है), चार्ट पर खींचकर ज़ूम करें, और <strong>Reset Zoom</strong> से वापस।",
          voice: "एक्सपैंडेड व्यू विजेट को बड़ा खोलता है। लेजेंड के नाम क्लिक करके बोरवेल छिपाएँ या दिखाएँ, खींचकर ज़ूम करें, और रीसेट ज़ूम से वापस आएँ।",
        },
        {
          label: 'चार्ट', title: 'चूज़ चार्ट',
          body: "<strong>Choose chart</strong> बदलता है कि विजेट कैसे दिखे: लाइन ग्राफ़ वाला <strong>बोरवेल फ्लो</strong> <strong>Table</strong> या <strong>Bar Graph</strong> देता है; टेबल <strong>Bar Graph</strong> या <strong>Line Graph</strong> देती है।",
          voice: "चूज़ चार्ट वही डेटा टेबल, बार ग्राफ़ और लाइन ग्राफ़ के बीच बदलता है।",
        },
        {
          label: 'लेवल', title: 'हर टैंक का लेवल',
          body: "<strong>Level of each tank</strong> भराव % में दिखाता है: <strong>सम्प लेवल</strong> (ताज़ा <strong>99.1</strong> से <strong>34.3</strong> तक), <strong>ओवरहेड टैंक लेवल</strong> (<strong>87.35</strong> से <strong>56.65</strong>) और <strong>हॉस्टल टैंक लेवल</strong> (<strong>85.3</strong> से <strong>69.6</strong>)।",
          voice: "लेवल ऑफ़ ईच टैंक हर सम्प, ओवरहेड टैंक और हॉस्टल टैंक का भराव प्रतिशत में दिखाता है।",
        },
        {
          label: 'ऑटोमेशन', title: 'ऑटोमेशन और ट्रिप स्टेटस',
          body: "<strong>Automation Status</strong> हर पंप को ऑन/ऑफ़ (<strong>1 = ON</strong>) और ऑटो/मैनुअल (<strong>1 = Auto</strong>) में पढ़ता है — बोरवेल पंप और ट्रांसफ़र पंप। <strong>Borewell Pump Trip Status</strong> और <strong>Pump Trip Status</strong> (<strong>1 = Trip</strong>) हर जगह <strong>0.00</strong> दिखाते हैं: कोई पंप ट्रिप नहीं हुआ।",
          voice: "ऑटोमेशन स्टेटस हर पंप को ऑन या ऑफ़, और ऑटो या मैनुअल दिखाता है। ट्रिप-स्टेटस टेबल हर जगह शून्य हैं — कोई पंप ट्रिप नहीं हुआ।",
        },
        {
          label: 'प्रीसेट', title: 'ग्रैन्युलैरिटी और प्रीसेट',
          body: "<strong>Gitam University Analytics</strong> के ऊपर वापस: <strong>ग्रैन्युलैरिटी</strong> तय करती है कि चार्ट कितने बारीक बँटें (<strong>घंटे</strong>, <strong>दिन</strong>…), और प्रीसेट सूची में <strong>आज</strong>, <strong>पिछले 24 घंटे</strong>, <strong>कल</strong>, <strong>पिछले 3 / 7 / 10 / 30 दिन</strong>। रिकॉर्डिंग <strong>पिछले 7 दिन</strong>, <strong>दिन</strong> के हिसाब से चुनती है — <strong>कुल प्राप्त पानी</strong> <strong>2,076.42 KL</strong> हो जाता है।",
          voice: "ऊपर वापस, ग्रैन्युलैरिटी तय करती है कि चार्ट कितने बारीक बँटें, और प्रीसेट सूची तैयार अवधि देती है — यहाँ पिछले सात दिन, दिन के हिसाब से।",
        },
        {
          label: 'विंडो', title: 'कैलेंडर विंडो',
          body: "तारीख वाली पट्टी के अंत का <strong>कैलेंडर बटन</strong> पूरी विंडो खोलता है: और प्रीसेट (<strong>पिछले 3 महीने</strong>, <strong>पिछले 6 महीने</strong>, <strong>कस्टम</strong>), दो कैलेंडर, <strong>12 / 24 घंटे</strong> का समय और <strong>स्मार्ट आवर्स</strong>। <strong>पिछले 3 महीने</strong> (<strong>1 सितंबर – 3 दिसंबर 2026</strong>) के लिए ग्रैन्युलैरिटी <strong>हफ़्ते</strong> या <strong>महीने</strong>; <strong>अप्लाई सिलेक्शन</strong> पेज फिर से बनाता है।",
          voice: "कैलेंडर बटन पूरी टाइम विंडो खोलता है। यहाँ पिछले तीन महीने, हफ़्ते के हिसाब से — फिर अप्लाई सिलेक्शन पेज फिर से बनाता है।",
        },
        {
          label: 'विज़ुअलाइज़ेशन', title: 'विज़ुअलाइज़ेशन',
          body: "साइडबार से <strong>Visualisation</strong> खोलें: इसमें <strong>gitam</strong> और <strong>ScadaView - GITAM Workspace</strong> हैं। रिकॉर्डिंग <strong>साइडबार → Visualisation → ScadaView - GITAM Workspace</strong> खोलती है।",
          voice: "साइडबार से विज़ुअलाइज़ेशन खोलें, फिर स्काडा व्यू, गीतम वर्कस्पेस।",
        },
        {
          label: 'स्काडा', title: 'पूरा कैंपस, लाइव',
          body: "<strong>GITAM Workspace → Gitam University</strong> कैंपस नेटवर्क को एक डायग्राम में दिखाता है — बोरवेल, सम्प, ओवरहेड टैंक और STP, पाइपों से जुड़े — <strong>LIVE</strong> चिह्न के साथ। ऊपर की पट्टी समय तय करती है (<strong>3 दिसंबर 2026, 11:30 AM</strong>, प्ले के साथ), साथ में <strong>Group Control</strong>, <strong>Unit Processes</strong> और <strong>Select Page</strong>; ज़ूम बटन और ओवरव्यू मैप नीचे दाईं ओर।",
          voice: "स्काडा व्यू पूरे कैंपस को एक लाइव डायग्राम में दिखाता है — बोरवेल, सम्प, टैंक और एस टी पी। ऊपर की पट्टी समय चुनती है, और ज़ूम नीचे दाईं ओर है।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम का',
          body: "आज की सप्लाई, टैंक, बोरवेल और दोबारा उपयोग के लिए <strong>साइडबार → Dashboard</strong>; जिस पर ध्यान चाहिए उसके लिए <strong>साइडबार → Tickets</strong>; किसी भी अवधि, लेवल, ऑटोमेशन और डाउनलोड के लिए <strong>साइडबार → Gitam University → Gitam University Analytics</strong>; लाइव नेटवर्क के लिए <strong>साइडबार → Visualisation → ScadaView - GITAM Workspace</strong>।",
          voice: "आज के पानी के लिए डैशबोर्ड, ध्यान वाली बातों के लिए टिकट, किसी भी अवधि और डाउनलोड के लिए एनालिटिक्स, और लाइव नेटवर्क के लिए विज़ुअलाइज़ेशन।",
          tip: { type: 'tipLabel', text: 'एनालिटिक्स का हर विजेट अपनी टाइटल बार से CSV में डाउनलोड होता है — होवर करें, फिर नीचे वाला तीर दबाएँ।' },
        },
      ],
    },
    ta: {
      title: 'கீதம் பல்கலைக்கழகம்,<br><em>முழு வளாக நீர் வலையமைப்பும் ஒரே சுற்றில்.</em>',
      subtitle:
        'டாஷ்போர்டு, டிக்கெட்டுகள், கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸ், நேரலை ஸ்காடா காட்சி — ஒவ்வொன்றும் சைட்பாரில் எங்கே, ஒவ்வொரு பகுதியும் என்ன சொல்கிறது.',
      chapter: 'டெமோ · கீதம் பல்கலைக்கழகம்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'சைட்பார்',
          body: "மேல் இடதுபுற <strong>மெனு ஐகான்</strong> சைட்பாரைத் திறக்கிறது: <strong>சைட்பார் → Dashboard</strong>, <strong>சைட்பார் → Inventory</strong>, <strong>சைட்பார் → Tickets</strong>, <strong>Gitam University</strong> குழு (<strong>Maintenance</strong>, <strong>Gitam University Analytics</strong>), <strong>Visualisation</strong> (<strong>gitam</strong>, <strong>ScadaView - GITAM Workspace</strong>). இந்தச் சுற்று டாஷ்போர்டு, டிக்கெட்டுகள், அனலிட்டிக்ஸ், விஷுவலைசேஷன் ஆகியவற்றைக் காட்டுகிறது.",
          voice: "மேல் இடதுபுற மெனு ஐகான் சைட்பாரைத் திறக்கிறது — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், மெயின்டனன்ஸ், அனலிட்டிக்ஸ் உள்ள கீதம் யூனிவர்சிட்டி குழு, விஷுவலைசேஷன். இவற்றில் நான்கைப் பார்ப்போம்.",
        },
        {
          label: 'டாஷ்போர்டு', title: 'ஒவ்வொரு கட்டடத்துக்கும் வழங்கிய நீர்',
          body: "சைட்பாரிலிருந்து <strong>Dashboard</strong> திறங்கள். தொடக்கம் <strong>Water Supplied to Individual Building</strong>: <strong>மொத்த விநியோகம்</strong> <strong>362.32 KL</strong>, <strong>வினய் சதன்</strong> <strong>100</strong>, <strong>நார்த் பிளாக் ஓவர்ஹெட்</strong> <strong>180</strong>, <strong>ஓவர்ஹெட் AB-2</strong> <strong>40.32</strong>, <strong>AB-1</strong> <strong>42</strong>, <strong>மொத்த போர்வெல் ஓட்டம்</strong> <strong>317.2</strong>. ஒவ்வொரு டைலின் அடியிலும் அதன் காலம் (<strong>டிச 02 11:24 – டிச 03 11:24</strong>), முந்தைய காலத்திலிருந்து மாற்றம்.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டு திறங்கள். ஒவ்வொரு கட்டடத்துக்கும் வழங்கிய நீருடன் தொடங்குகிறது — மொத்தம் முந்நூற்று அறுபத்திரண்டு கிலோலிட்டர். ஒவ்வொரு டைலின் அடியிலும் அதன் காலமும் முந்தையதிலிருந்து மாற்றமும் தெரியும்.",
        },
        {
          label: 'தொட்டிகள்', title: 'நிலத்தடித் தொட்டிகளும் ஒவ்வொரு போர்வெல்லும்',
          body: "<strong>Dashboard</strong>-இல் அடுத்து: <strong>Water Available in Underground tanks</strong> — <strong>ஹெரிடேஜ் ஏரியா</strong> <strong>221.82 KL</strong>, <strong>நார்த் பிளாக்</strong> <strong>188.56</strong>, <strong>AB-1 கார்னர் சம்ப்</strong> <strong>98.67</strong>, <strong>ஸ்டாஃப் குவார்ட்டர்ஸ் ஈஸ்ட் சைட்</strong> <strong>792.79</strong>. கீழே <strong>Individual Borewell</strong> ஒவ்வொரு போர்வெல்லின் ஓட்டம் — <strong>கோகிலா சதன் ஈஸ்ட் சைட்</strong> <strong>72</strong>, <strong>வினய் சதன் வெஸ்ட் சைட்</strong> <strong>36</strong>, <strong>பார்க்கிங் போர்வெல்-1 (opp MG)</strong> <strong>78 KLD</strong>.",
          voice: "பின் ஒவ்வொரு நிலத்தடித் தொட்டியின் நீர், இண்டிவிஜுவல் போர்வெல் அட்டவணை — வளாகத்தின் ஒவ்வொரு போர்வெல்லின் ஓட்டமும், ஒரு வரியில்.",
        },
        {
          label: 'சம்ப் & STP', title: 'சம்ப் உள்வரவும் சுத்திகரித்த நீரும்',
          body: "<strong>UG Sump Input</strong> ஒவ்வொரு சம்ப்பின் தினசரி உள்வரவு — <strong>ஹெரிடேஜ்</strong> <strong>0.08</strong>, <strong>AB-1 சம்ப்</strong> <strong>131.16</strong>, <strong>நார்த் பிளாக்</strong> <strong>72</strong>, <strong>வினய் சதன் ஈஸ்ட்</strong> <strong>78</strong>, <strong>ஸ்டாஃப் ஈஸ்ட்</strong> <strong>36 KL</strong>. பின் <strong>STP Treated Water</strong>: சுத்திகரித்த நீர்த் தொட்டிக்கு <strong>93.7 KL</strong>, <strong>STP ட்ரீட்டட் வாட்டர்-1</strong> (<strong>2.49</strong>), <strong>-2</strong> (<strong>92.36</strong>) இலிருந்து.",
          voice: "யு ஜி சம்ப் இன்புட் இன்று ஒவ்வொரு சம்ப்பிலும் வந்த நீரைக் காட்டுகிறது; எஸ் டி பி ட்ரீட்டட் வாட்டர், தொண்ணூற்று மூன்று கிலோலிட்டர் சுத்திகரித்த நீர்த் தொட்டியை அடைந்ததைக் காட்டுகிறது.",
        },
        {
          label: 'மறுபயன்பாடு', title: 'சுத்திகரித்த நீர் எங்கே மீண்டும் பயன்படுகிறது',
          body: "<strong>STP Treated Water Usage (Flushing System)</strong>: மொத்தம் <strong>114 KL</strong> — <strong>வினய் சதன்</strong> <strong>78</strong>, <strong>ஸ்டாஃப் குவார்ட்டர்</strong> <strong>36</strong>, <strong>கோகிலா சதன்</strong> <strong>0</strong>. <strong>Irrigation System</strong>: <strong>STP பாசன ஓட்டம்</strong> <strong>83 KL</strong>, முந்தைய காலத்தை விட <strong>118%</strong> அதிகம்.",
          voice: "பின் அந்தச் சுத்திகரித்த நீர் எங்கே போகிறது — நூற்றுப் பதினான்கு கிலோலிட்டர் ஃப்ளஷிங்குக்கு, எண்பத்து மூன்று பாசனத்துக்கு, முந்தைய நாளை விட இரண்டு மடங்குக்கு மேல்.",
        },
        {
          label: 'சமநிலை', title: 'உள்ளீடும் சமநிலையும், டேங்கர்களும்',
          body: "<strong>Input & Balance</strong> மூலங்களைக் கூட்டுகிறது: <strong>டேங்கர்கள்</strong> <strong>0.04</strong>, <strong>போர்வெல்</strong> <strong>317.2</strong>, <strong>பைப்லைன்</strong> <strong>0</strong> — <strong>மொத்த உள்வரவு</strong> <strong>317.24 KLD</strong>; கிட்டத்தட்ட எல்லா நீரும் போர்வெல்லிலிருந்து. <strong>Tanker Water</strong> டேங்கர்களைத் தனியாகக் காட்டுகிறது — <strong>டேங்கர்-1</strong> <strong>0.04</strong>, மற்றவை <strong>0</strong>.",
          voice: "இன்புட் அண்ட் பேலன்ஸ் மூலங்களைக் கூட்டுகிறது — இன்றைய முந்நூற்றுப் பதினேழு கிலோலிட்டரில் கிட்டத்தட்ட எல்லாமே போர்வெல்லிலிருந்து; டேங்கர்கள் கீழே தனியாக.",
        },
        {
          label: 'கஸ்டம்', title: 'ஒரு கஸ்டம் போக்கு விட்ஜெட்',
          body: "<strong>Custom Widget28</strong> இரண்டு நிலை சென்சார்களை ஒன்றாகக் காட்டுகிறது — <strong>GITAM OT 3</strong>, <strong>Overhead Tank AB 2 LT Sensor 1</strong> — கடந்த நாள் முழுவதும், சுமார் <strong>85.8</strong> முதல் <strong>88</strong> வரை, இரண்டும் இறுதியில் <strong>86.64</strong>. ஒரு புள்ளியின் மேல் சுட்டினால் அதன் நேரமும் இரண்டு அளவீடுகளும் தெரியும்.",
          voice: "ஒரு கஸ்டம் விட்ஜெட் இரண்டு தொட்டி-நிலை சென்சார்களை நாள் முழுவதும் ஒன்றாகக் காட்டுகிறது. எந்தப் புள்ளியின் மேல் சுட்டினாலும் நேரமும் இரண்டு அளவீடுகளும் தெரியும்.",
        },
        {
          label: 'வரலாறு', title: 'டாஷ்போர்டில் டிக்கெட் வரலாறு',
          body: "<strong>Dashboard</strong> <strong>Tickets History</strong>-உடன் முடிகிறது: ஒவ்வொரு டிக்கெட்டின் விவரம் — பெரும்பாலும் <strong>மேனுவல் மோடில்</strong> விடப்பட்ட பம்புகள் — அதன் பிளான்ட், தேதி, <strong>Type & Tags</strong> (<strong>Plant process issues</strong>: எலக்ட்ரிக்கல், மெக்கானிக்கல், சிஸ்டம்). அடிப்பட்டை அது உள்ளடக்கும் காலத்தைக் காட்டுகிறது.",
          voice: "டாஷ்போர்டு டிக்கெட் வரலாற்றுடன் முடிகிறது — பெரும்பாலும் மேனுவல் மோடில் விடப்பட்ட பம்புகள் — ஒவ்வொரு டிக்கெட்டின் தேதியும் வகையும்.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள் — எண்ணிக்கையும் பட்டியலும்',
          body: "சைட்பாரிலிருந்து <strong>Tickets</strong> திறங்கள். மேலே: <strong>8 திறந்தவை</strong> (<strong>8</strong> தாமதம், <strong>8</strong> உயர்த்தப்பட்டவை), <strong>18 மூடியவை</strong> (<strong>14</strong> தாமதம், <strong>11</strong> உயர்த்தப்பட்டவை), பின் வகைவாரியாக — <strong>எலக்ட்ரிக்கல்</strong> <strong>5</strong> திறந்தவை. மேல் வலதுபுறம் <strong>Create New Ticket</strong>. கீழே ஒவ்வொரு டிக்கெட்டும் குறிச்சொற்கள், தேதி, வகையுடன்; திறக்கக் கிளிக் செய்யுங்கள்.",
          voice: "சைட்பாரிலிருந்து டிக்கெட்டுகள் திறங்கள். எட்டு திறந்தவை, பதினெட்டு மூடியவை, வகைவாரியாக; மேல் வலதுபுறம் கிரியேட் நியூ டிக்கெட். பட்டியலில் எந்த டிக்கெட்டையும் கிளிக் செய்து திறங்கள்.",
        },
        {
          label: 'டிக்கெட் விவரம்', title: 'ஒரு டிக்கெட்டின் உள்ளே',
          body: "டிக்கெட் அதன் குறிச்சொற்களைக் காட்டுகிறது — <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>, <strong>Escalation Level 3</strong> — <strong>Problem</strong> (<strong>Borewell 6 - Opposite Staff Quarters Flow Pump in Manual mode</strong>), செய்ய வேண்டியது (<strong>Check the pump and report to client and Supervisor</strong>), <strong>Equipment</strong>, <strong>Category</strong>. <strong>History</strong> ஒவ்வொரு படியையும் பதிவு செய்கிறது — எழுப்பப்பட்டது, தாமதமானது, உயர்த்தப்பட்டது — கருத்துப் பெட்டியுடன்; <strong>Resolve</strong> அதை மூடுகிறது.",
          voice: "உள்ளே டிக்கெட் பிரச்சனை, செய்ய வேண்டியது, உபகரணம் ஆகியவற்றைக் காட்டுகிறது. ஹிஸ்டரி ஒவ்வொரு படியையும் பதிவு செய்கிறது — எழுப்பப்பட்டது, தாமதம், உயர்த்தல் — ரிசால்வ் அதை மூடுகிறது.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸ்',
          body: "சைட்பாரிலிருந்து <strong>Gitam University → Gitam University Analytics</strong> திறங்கள். ஒரே பட்டை ஒவ்வொரு விட்ஜெட்டையும் இயக்குகிறது: <strong>பேஜ்</strong>, <strong>கிரானுலாரிட்டி</strong>, முன்னமைவு, <strong>From</strong> / <strong>To</strong>, <strong>காலண்டர் பொத்தான்</strong>; மேல் வலதுபுறம் AI, ரிஃப்ரெஷ், டவுன்லோட், செட்டிங்ஸ், லேஅவுட். <strong>பிளான்ட் சம்மரி</strong> தொடங்குகிறது — போர்வெல்லிலிருந்து <strong>317.19</strong>, விநியோகம் <strong>363.32</strong>, <strong>AB-1 சம்ப்</strong> <strong>131.15</strong>, <strong>வினய் சதன்</strong> <strong>100</strong>.",
          voice: "சைட்பாரிலிருந்து கீதம் யூனிவர்சிட்டி, பின் கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸ் திறங்கள். ஒரே கட்டுப்பாட்டுப் பட்டை எல்லா விட்ஜெட்டுகளையும் இயக்குகிறது; பக்கம் பிளான்ட் சம்மரியுடன் தொடங்குகிறது.",
        },
        {
          label: 'ஓட்டம்', title: 'ஃப்ளோ அட் ஈச் பாயிண்ட் — சுட்டினால் கருவிகள்',
          body: "கீழே <strong>Flow at each point</strong>: <strong>போர்வெல் ஃப்ளோ</strong>, <strong>டேங்கர் ஃப்ளோ</strong>, <strong>பைப்லைன் ஃப்ளோ</strong>, <strong>சம்ப்/தொட்டியிலிருந்து OHT ஓட்டம்</strong>, பின் ஒவ்வொரு போர்வெல் குழு, சம்ப், தொட்டியின் ஓட்ட-விகித வரைபடங்கள். விட்ஜெட்டின் தலைப்பின் மேல் சுட்டினால் கருவிகள்: <strong>Download CSV</strong>, <strong>Expanded View</strong>, <strong>Choose chart</strong>, <strong>Edit</strong>, <strong>Info</strong>.",
          voice: "கீழே ஃப்ளோ அட் ஈச் பாயிண்ட் நீரின் பாதையைப் பின்தொடர்கிறது — போர்வெல், டேங்கர், பைப்லைன், தொட்டிகள். விட்ஜெட்டின் தலைப்பின் மேல் சுட்டினால் கருவிகள் — டவுன்லோட், எக்ஸ்பாண்டட் வியூ, சூஸ் சார்ட், எடிட், இன்ஃபோ.",
        },
        {
          label: 'விரிவாக்கம்', title: 'எக்ஸ்பாண்டட் வியூ',
          body: "<strong>Expanded View</strong> ஒரு விட்ஜெட்டைப் பெரிதாகத் திறக்கிறது — இங்கே <strong>போர்வெல் ஃப்ளோ</strong>, போர்வெல்லுக்கு ஒரு கோடு. லெஜெண்ட் பெயர்களைக் கிளிக் செய்து போர்வெல்களை மறைக்கலாம் அல்லது காட்டலாம் (பதிவு அதை ஒன்றிரண்டாகக் குறைக்கிறது), இழுத்து ஜூம் செய்யலாம், <strong>Reset Zoom</strong> மூலம் திரும்பலாம்.",
          voice: "எக்ஸ்பாண்டட் வியூ ஒரு விட்ஜெட்டைப் பெரிதாகத் திறக்கிறது. லெஜெண்ட் பெயர்களைக் கிளிக் செய்து போர்வெல்களை மறைக்கவோ காட்டவோ, இழுத்து ஜூம் செய்ய, ரீசெட் ஜூமால் திரும்பலாம்.",
        },
        {
          label: 'வரைபடம்', title: 'சூஸ் சார்ட்',
          body: "<strong>Choose chart</strong> விட்ஜெட் எப்படி வரைகிறது என்பதை மாற்றுகிறது: லைன் கிராஃப் ஆன <strong>போர்வெல் ஃப்ளோ</strong> <strong>Table</strong> அல்லது <strong>Bar Graph</strong> தருகிறது; அட்டவணை <strong>Bar Graph</strong> அல்லது <strong>Line Graph</strong> தருகிறது.",
          voice: "சூஸ் சார்ட் அதே தரவை அட்டவணை, பார் கிராஃப், லைன் கிராஃப் இடையே மாற்றுகிறது.",
        },
        {
          label: 'நிலைகள்', title: 'ஒவ்வொரு தொட்டியின் நிலை',
          body: "<strong>Level of each tank</strong> நிரம்பிய அளவை % இல் காட்டுகிறது: <strong>சம்ப் லெவல்</strong> (சமீபத்தியது <strong>99.1</strong> முதல் <strong>34.3</strong>), <strong>ஓவர்ஹெட் டேங்க் லெவல்கள்</strong> (<strong>87.35</strong> முதல் <strong>56.65</strong>), <strong>ஹாஸ்டல் டேங்க் லெவல்கள்</strong> (<strong>85.3</strong> முதல் <strong>69.6</strong>).",
          voice: "லெவல் ஆஃப் ஈச் டேங்க் ஒவ்வொரு சம்ப், மேல்நிலைத் தொட்டி, ஹாஸ்டல் தொட்டியின் நிரம்பிய அளவைச் சதவீதத்தில் காட்டுகிறது.",
        },
        {
          label: 'ஆட்டோமேஷன்', title: 'ஆட்டோமேஷன், டிரிப் நிலை',
          body: "<strong>Automation Status</strong> ஒவ்வொரு பம்பையும் ஆன்/ஆஃப் (<strong>1 = ON</strong>), ஆட்டோ/மேனுவல் (<strong>1 = Auto</strong>) எனப் படிக்கிறது — போர்வெல் பம்புகளும் பரிமாற்றப் பம்புகளும். <strong>Borewell Pump Trip Status</strong>, <strong>Pump Trip Status</strong> (<strong>1 = Trip</strong>) எங்கும் <strong>0.00</strong>: எந்தப் பம்பும் டிரிப் ஆகவில்லை.",
          voice: "ஆட்டோமேஷன் ஸ்டேட்டஸ் ஒவ்வொரு பம்பையும் ஆன் அல்லது ஆஃப், ஆட்டோ அல்லது மேனுவல் எனக் காட்டுகிறது. டிரிப்-நிலை அட்டவணைகள் எங்கும் பூஜ்யம் — எந்தப் பம்பும் டிரிப் ஆகவில்லை.",
        },
        {
          label: 'முன்னமைவுகள்', title: 'கிரானுலாரிட்டியும் முன்னமைவுகளும்',
          body: "<strong>Gitam University Analytics</strong>-இன் மேலே மீண்டும்: <strong>கிரானுலாரிட்டி</strong> வரைபடங்கள் எவ்வளவு நுணுக்கமாகப் பிரியும் என்பதை அமைக்கிறது (<strong>மணிநேரம்</strong>, <strong>நாட்கள்</strong>…); முன்னமைவுப் பட்டியலில் <strong>இன்று</strong>, <strong>கடந்த 24 மணிநேரம்</strong>, <strong>நேற்று</strong>, <strong>கடந்த 3 / 7 / 10 / 30 நாட்கள்</strong>. பதிவு <strong>கடந்த 7 நாட்கள்</strong>, <strong>நாட்கள்</strong> வாரியாகத் தேர்ந்தெடுக்கிறது — <strong>மொத்தம் பெறப்பட்ட நீர்</strong> <strong>2,076.42 KL</strong> ஆகிறது.",
          voice: "மேலே மீண்டும், கிரானுலாரிட்டி வரைபடங்கள் எவ்வளவு நுணுக்கமாகப் பிரியும் என்பதை அமைக்கிறது; முன்னமைவுப் பட்டியல் தயாரான காலத்தைத் தருகிறது — இங்கே கடந்த ஏழு நாட்கள், நாள்வாரியாக.",
        },
        {
          label: 'சாளரம்', title: 'காலண்டர் சாளரம்',
          body: "தேதிப் பட்டையின் முடிவில் உள்ள <strong>காலண்டர் பொத்தான்</strong> முழுச் சாளரத்தைத் திறக்கிறது: மேலும் முன்னமைவுகள் (<strong>கடந்த 3 மாதங்கள்</strong>, <strong>கடந்த 6 மாதங்கள்</strong>, <strong>கஸ்டம்</strong>), இரண்டு காலண்டர்கள், <strong>12 / 24 மணிநேர</strong> நேரங்கள், <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. <strong>கடந்த 3 மாதங்களுக்கு</strong> (<strong>செப் 1 – டிச 3, 2026</strong>) கிரானுலாரிட்டி <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong>; <strong>அப்ளை செலக்ஷன்</strong> பக்கத்தை மீண்டும் வரைகிறது.",
          voice: "காலண்டர் பொத்தான் முழு நேரச் சாளரத்தைத் திறக்கிறது. இங்கே கடந்த மூன்று மாதங்கள், வாரவாரியாக — பின் அப்ளை செலக்ஷன் பக்கத்தை மீண்டும் வரைகிறது.",
        },
        {
          label: 'விஷுவலைசேஷன்', title: 'விஷுவலைசேஷன்',
          body: "சைட்பாரிலிருந்து <strong>Visualisation</strong> திறங்கள்: அதில் <strong>gitam</strong>, <strong>ScadaView - GITAM Workspace</strong> உள்ளன. பதிவு <strong>சைட்பார் → Visualisation → ScadaView - GITAM Workspace</strong> திறக்கிறது.",
          voice: "சைட்பாரிலிருந்து விஷுவலைசேஷன், பின் ஸ்காடா வியூ, கீதம் வர்க்ஸ்பேஸ் திறங்கள்.",
        },
        {
          label: 'ஸ்காடா', title: 'முழு வளாகம், நேரலையில்',
          body: "<strong>GITAM Workspace → Gitam University</strong> வளாக வலையமைப்பை ஒரே வரைபடமாகக் காட்டுகிறது — போர்வெல்கள், சம்ப்கள், மேல்நிலைத் தொட்டிகள், STP, குழாய்களால் இணைக்கப்பட்டு — <strong>LIVE</strong> குறியுடன். மேலே உள்ள பட்டை நேரத்தை அமைக்கிறது (<strong>டிச 03, 2026 11:30 AM</strong>, பிளே உடன்), <strong>Group Control</strong>, <strong>Unit Processes</strong>, <strong>Select Page</strong>; ஜூம் பொத்தான்களும் மேலோட்ட வரைபடமும் கீழ் வலதுபுறம்.",
          voice: "ஸ்காடா வியூ முழு வளாகத்தையும் ஒரே நேரலை வரைபடமாகக் காட்டுகிறது — போர்வெல்கள், சம்ப்கள், தொட்டிகள், எஸ் டி பி. மேல் பட்டை நேரத்தைத் தேர்கிறது; ஜூம் கீழ் வலதுபுறம்.",
        },
        {
          label: 'நிறைவு', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "இன்றைய விநியோகம், தொட்டிகள், போர்வெல்கள், மறுபயன்பாட்டுக்கு <strong>சைட்பார் → Dashboard</strong>; கவனம் தேவைப்படுவதற்கு <strong>சைட்பார் → Tickets</strong>; எந்தக் காலமும், நிலைகள், ஆட்டோமேஷன், பதிவிறக்கங்களுக்கு <strong>சைட்பார் → Gitam University → Gitam University Analytics</strong>; நேரலை வலையமைப்புக்கு <strong>சைட்பார் → Visualisation → ScadaView - GITAM Workspace</strong>.",
          voice: "இன்றைய நீருக்கு டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு டிக்கெட்டுகள், எந்தக் காலத்துக்கும் பதிவிறக்கத்துக்கும் அனலிட்டிக்ஸ், நேரலை வலையமைப்புக்கு விஷுவலைசேஷன்.",
          tip: { type: 'tipLabel', text: 'அனலிட்டிக்ஸின் ஒவ்வொரு விட்ஜெட்டும் அதன் தலைப்புப் பட்டையிலிருந்து CSV ஆகப் பதிவிறங்கும் — சுட்டி, கீழ் அம்பை அழுத்துங்கள்.' },
        },
      ],
    },
    mr: {
      title: 'गीतम युनिव्हर्सिटी,<br><em>संपूर्ण कॅम्पस नेटवर्क एका टूरमध्ये.</em>',
      subtitle:
        'डॅशबोर्ड, तिकिटे, गीतम युनिव्हर्सिटी ॲनालिटिक्स आणि लाइव्ह स्काडा व्ह्यू — साइडबारमध्ये प्रत्येक पेज कुठे आहे, आणि प्रत्येक विभाग काय सांगतो.',
      chapter: 'डेमो · गीतम युनिव्हर्सिटी',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'साइडबार',
          body: "वर डावीकडचा <strong>मेन्यू आयकॉन</strong> साइडबार उघडतो: <strong>साइडबार → Dashboard</strong>, <strong>साइडबार → Inventory</strong>, <strong>साइडबार → Tickets</strong>, <strong>Gitam University</strong> गट (<strong>Maintenance</strong>, <strong>Gitam University Analytics</strong>) आणि <strong>Visualisation</strong> (<strong>gitam</strong>, <strong>ScadaView - GITAM Workspace</strong>). हा टूर डॅशबोर्ड, तिकिटे, ॲनालिटिक्स आणि व्हिज्युअलायझेशन दाखवतो.",
          voice: "वर डावीकडचा मेन्यू आयकॉन साइडबार उघडतो — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, मेंटेनन्स आणि ॲनालिटिक्स असलेला गीतम युनिव्हर्सिटी गट, आणि व्हिज्युअलायझेशन. आपण यातले चार पाहू.",
        },
        {
          label: 'डॅशबोर्ड', title: 'प्रत्येक इमारतीला दिलेले पाणी',
          body: "साइडबारमधून <strong>Dashboard</strong> उघडा. सुरुवात <strong>Water Supplied to Individual Building</strong> ने: <strong>एकूण पुरवठा</strong> <strong>362.32 KL</strong>, <strong>विनय सदन</strong> <strong>100</strong>, <strong>नॉर्थ ब्लॉक ओव्हरहेड</strong> <strong>180</strong>, <strong>ओव्हरहेड AB-2</strong> <strong>40.32</strong>, <strong>AB-1</strong> <strong>42</strong> आणि <strong>एकूण बोअरवेल फ्लो</strong> <strong>317.2</strong>. प्रत्येक टाइलच्या खाली तिचा कालावधी (<strong>2 डिसेंबर 11:24 – 3 डिसेंबर 11:24</strong>) आणि मागील कालावधीपासूनचा बदल.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. सुरुवात प्रत्येक इमारतीला दिलेल्या पाण्याने — एकूण तीनशे बासष्ट किलोलिटर. प्रत्येक टाइलच्या खाली तिचा कालावधी आणि मागच्या वेळेपासूनचा बदल दिसतो.",
        },
        {
          label: 'टाक्या', title: 'भूमिगत टाक्या आणि प्रत्येक बोअरवेल',
          body: "<strong>Dashboard</strong> वर पुढे: <strong>Water Available in Underground tanks</strong> — <strong>हेरिटेज एरिया</strong> <strong>221.82 KL</strong>, <strong>नॉर्थ ब्लॉक</strong> <strong>188.56</strong>, <strong>AB-1 कॉर्नर संप</strong> <strong>98.67</strong>, <strong>स्टाफ क्वार्टर्स ईस्ट साइड</strong> <strong>792.79</strong>. खाली <strong>Individual Borewell</strong> प्रत्येक बोअरवेलचा फ्लो — <strong>कोकिला सदन ईस्ट साइड</strong> <strong>72</strong>, <strong>विनय सदन वेस्ट साइड</strong> <strong>36</strong>, <strong>पार्किंग बोअरवेल-1 (opp MG)</strong> <strong>78 KLD</strong>.",
          voice: "मग प्रत्येक भूमिगत टाकीतील पाणी, आणि इंडिव्हिज्युअल बोअरवेल टेबल — कॅम्पसच्या प्रत्येक बोअरवेलचा फ्लो, एकेका ओळीत.",
        },
        {
          label: 'संप आणि STP', title: 'संप इनटेक आणि प्रक्रिया केलेले पाणी',
          body: "<strong>UG Sump Input</strong> प्रत्येक संपचा दैनिक इनटेक — <strong>हेरिटेज</strong> <strong>0.08</strong>, <strong>AB-1 संप</strong> <strong>131.16</strong>, <strong>नॉर्थ ब्लॉक</strong> <strong>72</strong>, <strong>विनय सदन ईस्ट</strong> <strong>78</strong>, <strong>स्टाफ ईस्ट</strong> <strong>36 KL</strong>. मग <strong>STP Treated Water</strong>: ट्रीटेड-वॉटर टाकीत <strong>93.7 KL</strong>, <strong>STP ट्रीटेड वॉटर-1</strong> (<strong>2.49</strong>) आणि <strong>-2</strong> (<strong>92.36</strong>) मधून.",
          voice: "यू जी संप इनपुट आज प्रत्येक संपमध्ये किती पाणी आले ते दाखवते, आणि एस टी पी ट्रीटेड वॉटर दाखवते की त्र्याण्णव किलोलिटर ट्रीटेड-वॉटर टाकीपर्यंत पोहोचले.",
        },
        {
          label: 'पुनर्वापर', title: 'प्रक्रिया केलेले पाणी कुठे पुन्हा वापरले जाते',
          body: "<strong>STP Treated Water Usage (Flushing System)</strong>: एकूण <strong>114 KL</strong> — <strong>विनय सदन</strong> <strong>78</strong>, <strong>स्टाफ क्वार्टर</strong> <strong>36</strong>, <strong>कोकिला सदन</strong> <strong>0</strong>. <strong>Irrigation System</strong>: <strong>STP सिंचन फ्लो</strong> <strong>83 KL</strong>, मागील कालावधीपेक्षा <strong>118%</strong> जास्त.",
          voice: "मग ते प्रक्रिया केलेले पाणी कुठे जाते — एकशे चौदा किलोलिटर फ्लशिंगला, आणि त्र्याऐंशी सिंचनाला, आदल्या दिवसाच्या दुपटीपेक्षा जास्त.",
        },
        {
          label: 'बॅलन्स', title: 'इनपुट आणि बॅलन्स, आणि टँकर',
          body: "<strong>Input & Balance</strong> स्रोतांची बेरीज: <strong>टँकर</strong> <strong>0.04</strong>, <strong>बोअरवेल</strong> <strong>317.2</strong>, <strong>पाइपलाइन</strong> <strong>0</strong> — <strong>एकूण इनलेट</strong> <strong>317.24 KLD</strong>, म्हणजे जवळजवळ सर्व पाणी बोअरवेलमधून. <strong>Tanker Water</strong> टँकर वेगळे दाखवते — <strong>टँकर-1</strong> <strong>0.04</strong>, बाकी <strong>0</strong>.",
          voice: "इनपुट आणि बॅलन्स स्रोतांची बेरीज करते — आजच्या तीनशे सतरा किलोलिटरपैकी जवळजवळ सर्व बोअरवेलमधून आले, आणि टँकर खाली वेगळे दिसतात.",
        },
        {
          label: 'कस्टम', title: 'एक कस्टम ट्रेंड विजेट',
          body: "<strong>Custom Widget28</strong> दोन लेव्हल सेन्सर एकत्र दाखवतो — <strong>GITAM OT 3</strong> आणि <strong>Overhead Tank AB 2 LT Sensor 1</strong> — मागचा दिवसभर, साधारण <strong>85.8</strong> ते <strong>88</strong> दरम्यान, दोन्ही शेवटी <strong>86.64</strong>. एखाद्या बिंदूवर होव्हर केल्यास त्याची वेळ आणि दोन्ही रीडिंग दिसतात.",
          voice: "एक कस्टम विजेट दिवसभरातले दोन टाकी-लेव्हल सेन्सर एकत्र दाखवतो. कोणत्याही बिंदूवर होव्हर केल्यास त्याची वेळ आणि दोन्ही रीडिंग दिसतात.",
        },
        {
          label: 'हिस्टरी', title: 'डॅशबोर्डवरील तिकीट हिस्टरी',
          body: "<strong>Dashboard</strong> च्या शेवटी <strong>Tickets History</strong>: प्रत्येक तिकिटाचे वर्णन — बहुतेक <strong>मॅन्युअल मोड</strong> मध्ये सोडलेले पंप — त्याचा प्लांट, तारीख आणि <strong>Type & Tags</strong> (<strong>Plant process issues</strong>: इलेक्ट्रिकल, मेकॅनिकल, सिस्टम). खालची पट्टी त्याचा कालावधी दाखवते.",
          voice: "डॅशबोर्डच्या शेवटी तिकीट हिस्टरी आहे — बहुतेक मॅन्युअल मोडमध्ये सोडलेले पंप — प्रत्येक तिकिटाची तारीख आणि प्रकारासह.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे — संख्या आणि यादी',
          body: "साइडबारमधून <strong>Tickets</strong> उघडा. वर: <strong>8 उघडी</strong> (<strong>8</strong> ओव्हरड्यू, <strong>8</strong> एस्कलेटेड) आणि <strong>18 बंद</strong> (<strong>14</strong> ओव्हरड्यू, <strong>11</strong> एस्कलेटेड), मग श्रेणीनुसार संख्या — <strong>इलेक्ट्रिकल</strong> ची <strong>5</strong> उघडी. वर उजवीकडे <strong>Create New Ticket</strong>. खाली प्रत्येक तिकीट टॅग, तारीख आणि श्रेणीसह; उघडण्यासाठी क्लिक करा.",
          voice: "साइडबारमधून तिकिटे उघडा. आठ उघडी आणि अठरा बंद, श्रेणीनुसार, आणि वर उजवीकडे क्रिएट न्यू तिकीट. यादीतील कोणतेही तिकीट क्लिक करून उघडा.",
        },
        {
          label: 'तिकीट तपशील', title: 'तिकिटाच्या आत',
          body: "तिकिटात त्याचे टॅग — <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>, <strong>Escalation Level 3</strong> — <strong>Problem</strong> (<strong>Borewell 6 - Opposite Staff Quarters Flow Pump in Manual mode</strong>), काय करायचे (<strong>Check the pump and report to client and Supervisor</strong>), <strong>Equipment</strong> आणि <strong>Category</strong>. <strong>History</strong> प्रत्येक टप्पा नोंदवते — तयार झाले, ओव्हरड्यू झाले, एस्कलेट झाले — कमेंट बॉक्ससह, आणि <strong>Resolve</strong> ते बंद करते.",
          voice: "आत तिकीट समस्या, काय करायचे आणि उपकरण दाखवते. हिस्टरी प्रत्येक टप्पा नोंदवते — तयार, ओव्हरड्यू, एस्कलेट — आणि रिझॉल्व्ह ते बंद करते.",
        },
        {
          label: 'ॲनालिटिक्स', title: 'गीतम युनिव्हर्सिटी ॲनालिटिक्स',
          body: "साइडबारमधून <strong>Gitam University → Gitam University Analytics</strong> उघडा. एकच पट्टी प्रत्येक विजेट चालवते: <strong>पेज</strong>, <strong>ग्रॅन्युलॅरिटी</strong>, प्रीसेट, <strong>पासून</strong> / <strong>पर्यंत</strong> आणि <strong>कॅलेंडर बटण</strong>; वर उजवीकडे AI, रिफ्रेश, डाउनलोड, सेटिंग्ज आणि लेआउट. सुरुवात <strong>प्लांट समरी</strong> ने — बोअरवेलमधून <strong>317.19</strong>, पुरवठा <strong>363.32</strong>, <strong>AB-1 संप</strong> <strong>131.15</strong>, <strong>विनय सदन</strong> <strong>100</strong>.",
          voice: "साइडबारमधून गीतम युनिव्हर्सिटी, मग गीतम युनिव्हर्सिटी ॲनालिटिक्स उघडा. नियंत्रणांची एकच पट्टी प्रत्येक विजेट चालवते, आणि पेज प्लांट समरीने सुरू होते.",
        },
        {
          label: 'फ्लो', title: 'फ्लो ॲट ईच पॉइंट — होव्हर करा, साधने दिसतील',
          body: "खाली <strong>Flow at each point</strong>: <strong>बोअरवेल फ्लो</strong>, <strong>टँकर फ्लो</strong>, <strong>पाइपलाइन फ्लो</strong> आणि <strong>संप/टाकीपासून OHT पर्यंत फ्लो</strong>, मग प्रत्येक बोअरवेल गट, संप आणि टाकीचे फ्लो-रेट चार्ट. विजेटच्या टायटलवर होव्हर केल्यास साधने: <strong>Download CSV</strong>, <strong>Expanded View</strong>, <strong>Choose chart</strong>, <strong>Edit</strong>, <strong>Info</strong>.",
          voice: "खाली फ्लो ॲट ईच पॉइंट पाण्याचा मार्ग दाखवतो — बोअरवेल, टँकर, पाइपलाइन आणि टाक्या. विजेटच्या टायटलवर होव्हर केल्यास साधने दिसतात — डाउनलोड, एक्सपँडेड व्ह्यू, चूज चार्ट, एडिट आणि इन्फो.",
        },
        {
          label: 'एक्सपँड', title: 'एक्सपँडेड व्ह्यू',
          body: "<strong>Expanded View</strong> विजेट मोठे उघडतो — इथे <strong>बोअरवेल फ्लो</strong>, प्रत्येक बोअरवेलची एक रेषा. लेजेंडमधली नावे क्लिक करून बोअरवेल लपवा किंवा दाखवा (रेकॉर्डिंग ते एक-दोनपर्यंत मर्यादित करते), चार्टवर ओढून झूम करा, आणि <strong>Reset Zoom</strong> ने परत.",
          voice: "एक्सपँडेड व्ह्यू विजेट मोठे उघडतो. लेजेंडमधली नावे क्लिक करून बोअरवेल लपवा किंवा दाखवा, ओढून झूम करा, आणि रीसेट झूमने परत या.",
        },
        {
          label: 'चार्ट', title: 'चूज चार्ट',
          body: "<strong>Choose chart</strong> विजेट कसा दिसतो ते बदलतो: लाइन ग्राफ असलेला <strong>बोअरवेल फ्लो</strong> <strong>Table</strong> किंवा <strong>Bar Graph</strong> देतो; टेबल <strong>Bar Graph</strong> किंवा <strong>Line Graph</strong> देते.",
          voice: "चूज चार्ट तोच डेटा टेबल, बार ग्राफ आणि लाइन ग्राफमध्ये बदलतो.",
        },
        {
          label: 'लेव्हल', title: 'प्रत्येक टाकीची लेव्हल',
          body: "<strong>Level of each tank</strong> भरलेपणा % मध्ये दाखवते: <strong>संप लेव्हल</strong> (ताजी <strong>99.1</strong> ते <strong>34.3</strong>), <strong>ओव्हरहेड टाकी लेव्हल</strong> (<strong>87.35</strong> ते <strong>56.65</strong>) आणि <strong>हॉस्टेल टाकी लेव्हल</strong> (<strong>85.3</strong> ते <strong>69.6</strong>).",
          voice: "लेव्हल ऑफ ईच टँक प्रत्येक संप, ओव्हरहेड टाकी आणि हॉस्टेल टाकीचा भरलेपणा टक्क्यांमध्ये दाखवते.",
        },
        {
          label: 'ऑटोमेशन', title: 'ऑटोमेशन आणि ट्रिप स्टेटस',
          body: "<strong>Automation Status</strong> प्रत्येक पंप ऑन/ऑफ (<strong>1 = ON</strong>) आणि ऑटो/मॅन्युअल (<strong>1 = Auto</strong>) म्हणून वाचते — बोअरवेल पंप आणि ट्रान्सफर पंप. <strong>Borewell Pump Trip Status</strong> आणि <strong>Pump Trip Status</strong> (<strong>1 = Trip</strong>) सगळीकडे <strong>0.00</strong> दाखवतात: कोणताही पंप ट्रिप झालेला नाही.",
          voice: "ऑटोमेशन स्टेटस प्रत्येक पंप ऑन किंवा ऑफ, आणि ऑटो किंवा मॅन्युअल दाखवते. ट्रिप-स्टेटस टेबल सगळीकडे शून्य आहेत — कोणताही पंप ट्रिप झालेला नाही.",
        },
        {
          label: 'प्रीसेट', title: 'ग्रॅन्युलॅरिटी आणि प्रीसेट',
          body: "<strong>Gitam University Analytics</strong> च्या वर परत: <strong>ग्रॅन्युलॅरिटी</strong> चार्ट किती बारीक विभागायचे ते ठरवते (<strong>तास</strong>, <strong>दिवस</strong>…), आणि प्रीसेट यादीत <strong>आज</strong>, <strong>मागील 24 तास</strong>, <strong>काल</strong>, <strong>मागील 3 / 7 / 10 / 30 दिवस</strong>. रेकॉर्डिंग <strong>मागील 7 दिवस</strong>, <strong>दिवस</strong> नुसार निवडते — <strong>एकूण मिळालेले पाणी</strong> <strong>2,076.42 KL</strong> होते.",
          voice: "वर परत, ग्रॅन्युलॅरिटी चार्ट किती बारीक विभागायचे ते ठरवते, आणि प्रीसेट यादी तयार कालावधी देते — इथे मागील सात दिवस, दिवसानुसार.",
        },
        {
          label: 'विंडो', title: 'कॅलेंडर विंडो',
          body: "तारखांच्या पट्टीच्या शेवटचे <strong>कॅलेंडर बटण</strong> पूर्ण विंडो उघडते: आणखी प्रीसेट (<strong>मागील 3 महिने</strong>, <strong>मागील 6 महिने</strong>, <strong>कस्टम</strong>), दोन कॅलेंडर, <strong>12 / 24 तास</strong> वेळ आणि <strong>स्मार्ट अवर्स</strong>. <strong>मागील 3 महिन्यांसाठी</strong> (<strong>1 सप्टेंबर – 3 डिसेंबर 2026</strong>) ग्रॅन्युलॅरिटी <strong>आठवडे</strong> किंवा <strong>महिने</strong>; <strong>अप्लाय सिलेक्शन</strong> पेज पुन्हा काढते.",
          voice: "कॅलेंडर बटण पूर्ण टाइम विंडो उघडते. इथे मागील तीन महिने, आठवड्यानुसार — मग अप्लाय सिलेक्शन पेज पुन्हा काढते.",
        },
        {
          label: 'व्हिज्युअलायझेशन', title: 'व्हिज्युअलायझेशन',
          body: "साइडबारमधून <strong>Visualisation</strong> उघडा: त्यात <strong>gitam</strong> आणि <strong>ScadaView - GITAM Workspace</strong> आहेत. रेकॉर्डिंग <strong>साइडबार → Visualisation → ScadaView - GITAM Workspace</strong> उघडते.",
          voice: "साइडबारमधून व्हिज्युअलायझेशन उघडा, मग स्काडा व्ह्यू, गीतम वर्कस्पेस.",
        },
        {
          label: 'स्काडा', title: 'संपूर्ण कॅम्पस, लाइव्ह',
          body: "<strong>GITAM Workspace → Gitam University</strong> कॅम्पस नेटवर्क एकाच आकृतीत दाखवते — बोअरवेल, संप, ओव्हरहेड टाक्या आणि STP, पाइपने जोडलेले — <strong>LIVE</strong> चिन्हासह. वरची पट्टी वेळ ठरवते (<strong>3 डिसेंबर 2026, 11:30 AM</strong>, प्लेसह), सोबत <strong>Group Control</strong>, <strong>Unit Processes</strong> आणि <strong>Select Page</strong>; झूम बटणे आणि ओव्हरव्ह्यू नकाशा खाली उजवीकडे.",
          voice: "स्काडा व्ह्यू संपूर्ण कॅम्पस एका लाइव्ह आकृतीत दाखवतो — बोअरवेल, संप, टाक्या आणि एस टी पी. वरची पट्टी वेळ निवडते, आणि झूम खाली उजवीकडे आहे.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "आजचा पुरवठा, टाक्या, बोअरवेल आणि पुनर्वापरासाठी <strong>साइडबार → Dashboard</strong>; लक्ष देण्याजोग्या गोष्टींसाठी <strong>साइडबार → Tickets</strong>; कोणताही कालावधी, लेव्हल, ऑटोमेशन आणि डाउनलोडसाठी <strong>साइडबार → Gitam University → Gitam University Analytics</strong>; लाइव्ह नेटवर्कसाठी <strong>साइडबार → Visualisation → ScadaView - GITAM Workspace</strong>.",
          voice: "आजच्या पाण्यासाठी डॅशबोर्ड, लक्ष देण्याजोग्या गोष्टींसाठी तिकिटे, कोणत्याही कालावधीसाठी आणि डाउनलोडसाठी ॲनालिटिक्स, आणि लाइव्ह नेटवर्कसाठी व्हिज्युअलायझेशन.",
          tip: { type: 'tipLabel', text: 'ॲनालिटिक्सचा प्रत्येक विजेट त्याच्या टायटल बारमधून CSV मध्ये डाउनलोड होतो — होव्हर करा, मग खाली बाण दाबा.' },
        },
      ],
    },
  },
};

export default lesson;
