import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amity-noida-dashboard`;

/**
 * Demo — Amity University Noida (STP, design 1200 KLD), platform tour.
 * (hidden module-demos)
 *
 * Built from the 3:35 recording uploaded 2026-11-28 (Content Studio job
 * 7d0f7a03, demo_style=overview, no notes). New demo — no earlier Amity demo.
 *
 * The recording: Dashboard on "Detailed Analytics Page- Amity Noida",
 * scrolled top to bottom — Plant Summary (Energy Consumption, Outlet Quality
 * Parameters (OCEMS), flow tiles), Primary Treatment, Secondary Treatment
 * (aeration DO, MBR tanks, MBR-1 / MBR-2 trains, VFDs, flux), Tertiary
 * Treatment, Sludge Treatment and Dosing tank, Equipment Performance and
 * Automation Status (running hours, running / auto / trip status, backwash,
 * flooding sensor) → back to the top: expanded Energy and OCEMS charts with
 * legend toggling, Table / Line Graph chooser, granularity and preset
 * dropdowns, the range picker (12/24 hour, Smart Hours, Last 3 Months,
 * Weeks / Months) and the 3-month weekly view → sidebar → Insight List
 * (counters, list, one insight opened: description, details, RCA, comments)
 * → Data Input → sidebar → Task List.
 *
 * Sidebar labels (nav-drawer frame): Dashboard · Insight List · Data Input ·
 * Task List. Every page step names its path from that sidebar.
 *
 * Style: `overview` — one step per page or dashboard section, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground, in-frame clones on two card borders/icons, temporal-median or
 * cross-frame patches where it sat on text).
 *
 * Judgement calls:
 *  - The dashboard is one long page, so its sections (primary, secondary,
 *    tertiary, sludge, equipment) each get a step, with near-identical
 *    on/off status charts grouped rather than walked one by one.
 *  - The page controls and Plant Summary share one frame with different
 *    highlights (the bar is only on screen at the top of the page).
 *  - Widget tools (expand, Choose chart, legend toggling) and the 3-month
 *    weekly view are folded into the expand and range steps.
 *  - Aeration tank-1 DO reads 0 against its 1.5–2.5 ppm reference and MBR-2
 *    permeate flow drops to 0 in the window; both are stated as shown, and the
 *    MBR-2 one matches the insight opened later.
 */
const lesson: Lesson = {
  id: 'demo-amity-noida-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 19,
  estimatedMinutes: 3,
  expiresAt: '2026-12-28', // 30 days after the job's upload (2026-11-28) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    top: `${BASE}/top.jpg`,
    expand: `${BASE}/expand.jpg`,
    range: `${BASE}/range.jpg`,
    primary: `${BASE}/primary.jpg`,
    secondary: `${BASE}/secondary.jpg`,
    mbr: `${BASE}/mbr.jpg`,
    tertiary: `${BASE}/tertiary.jpg`,
    sludge: `${BASE}/sludge.jpg`,
    equip: `${BASE}/equip.jpg`,
    auto: `${BASE}/auto.jpg`,
    insights: `${BASE}/insights.jpg`,
    insight: `${BASE}/insight.jpg`,
    datainput: `${BASE}/datainput.jpg`,
    tasks: `${BASE}/tasks.jpg`,
  },
  layouts: [
    // S1 — sidebar
    {
      mode: 'detail', screenshot: 'nav', caption: 'Four pages, one sidebar',
      spotlight: { top: '9%', left: '0%', width: '15.6%', height: '28.5%' },
      cursor: [
        { at: 0, x: 1.3, y: 3.8 },
        { at: 0.2, x: 4, y: 13.1 },
        { at: 0.4, x: 4.5, y: 20 },
        { at: 0.6, x: 4, y: 26.8 },
        { at: 0.8, x: 3.5, y: 33.6 },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'top', caption: 'The controls that drive the page',
      spotlight: { top: '19%', left: '1.5%', width: '97%', height: '13%' },
      cursor: [
        { at: 0, x: 12.9, y: 25.8 },
        { at: 0.25, x: 47.7, y: 25.8 },
        { at: 0.4, x: 55.5, y: 25.8 },
        { at: 0.52, x: 64.8, y: 25.8 },
        { at: 0.62, x: 80.9, y: 25.8 },
        { at: 0.72, x: 95.3, y: 25.8 },
        { at: 0.82, x: 80.9, y: 14.2 },
        { at: 0.9, x: 85.8, y: 14.2 },
        { at: 0.97, x: 90.9, y: 14.2 },
      ],
    },
    // S3 — Plant Summary
    {
      mode: 'detail', screenshot: 'top', caption: 'The whole plant in one row',
      spotlight: { top: '39%', left: '1.5%', width: '97.5%', height: '54%' },
      cursor: [
        { at: 0, x: 13.3, y: 68 },
        { at: 0.2, x: 39, y: 68 },
        { at: 0.4, x: 54.7, y: 56 },
        { at: 0.52, x: 66.4, y: 56 },
        { at: 0.62, x: 54.7, y: 82 },
        { at: 0.72, x: 66.4, y: 82 },
        { at: 0.84, x: 80, y: 51 },
        { at: 0.94, x: 91.8, y: 51 },
      ],
    },
    // S4 — expanded OCEMS chart, legend toggled to COD
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open any widget up',
      spotlight: { top: '14%', left: '4.8%', width: '90%', height: '71%' },
      cursor: [
        { at: 0, x: 17, y: 25 },
        { at: 0.2, x: 56, y: 25 },
        { at: 0.35, x: 77, y: 25 },
        { at: 0.55, x: 37.5, y: 25 },
        { at: 0.75, x: 91.4, y: 33 },
        { at: 0.92, x: 88.5, y: 16.7 },
      ],
    },
    // S5 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any granularity',
      spotlight: { top: '9%', left: '15.6%', width: '69%', height: '82%' },
      cursor: [
        { at: 0, x: 40.5, y: 15.2 },
        { at: 0.18, x: 49.5, y: 22 },
        { at: 0.3, x: 64.2, y: 22 },
        { at: 0.42, x: 31.9, y: 30.5 },
        { at: 0.55, x: 18.9, y: 42.8 },
        { at: 0.68, x: 19.5, y: 61.6 },
        { at: 0.78, x: 19.5, y: 67.7 },
        { at: 0.92, x: 78.4, y: 85.5 },
      ],
    },
    // S6 — Primary Treatment
    {
      mode: 'detail', screenshot: 'primary', caption: 'Primary treatment',
      spotlight: { top: '22%', left: '1.5%', width: '97%', height: '77%' },
      cursor: [
        { at: 0, x: 13.3, y: 56 },
        { at: 0.25, x: 37.5, y: 56 },
        { at: 0.45, x: 61.7, y: 56 },
        { at: 0.65, x: 86, y: 56 },
        { at: 0.85, x: 22.7, y: 92 },
      ],
    },
    // S7 — Secondary: aeration DO and MBR tanks
    {
      mode: 'detail', screenshot: 'secondary', caption: 'Aeration and the MBR tanks',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '58%' },
      cursor: [
        { at: 0, x: 13.3, y: 39 },
        { at: 0.25, x: 37.5, y: 39 },
        { at: 0.5, x: 61.7, y: 36 },
        { at: 0.75, x: 86, y: 45 },
      ],
    },
    // S8 — MBR trains, VFDs, flux
    {
      mode: 'detail', screenshot: 'mbr', caption: 'Each MBR train, and its flux',
      spotlight: { top: '17%', left: '1.5%', width: '97%', height: '82%' },
      cursor: [
        { at: 0, x: 13.3, y: 40.1 },
        { at: 0.2, x: 36, y: 53.4 },
        { at: 0.35, x: 61.7, y: 45.2 },
        { at: 0.48, x: 86, y: 45.2 },
        { at: 0.62, x: 13.3, y: 86.1 },
        { at: 0.78, x: 80.5, y: 86.1 },
        { at: 0.9, x: 92.2, y: 86.1 },
      ],
    },
    // S9 — Tertiary Treatment
    {
      mode: 'detail', screenshot: 'tertiary', caption: 'Tertiary treatment and outlet quality',
      spotlight: { top: '23%', left: '1.5%', width: '97%', height: '77%' },
      cursor: [
        { at: 0, x: 13.3, y: 51 },
        { at: 0.18, x: 37.5, y: 51 },
        { at: 0.34, x: 61.7, y: 51 },
        { at: 0.5, x: 86, y: 51 },
        { at: 0.66, x: 22.7, y: 92 },
        { at: 0.8, x: 51.2, y: 92 },
        { at: 0.92, x: 62.5, y: 92 },
      ],
    },
    // S10 — Sludge Treatment and Dosing tank
    {
      mode: 'detail', screenshot: 'sludge', caption: 'Sludge treatment',
      spotlight: { top: '20%', left: '1.5%', width: '97%', height: '60%' },
      cursor: [
        { at: 0, x: 13.3, y: 51 },
        { at: 0.3, x: 46, y: 49 },
        { at: 0.55, x: 61.7, y: 51 },
        { at: 0.8, x: 86, y: 51 },
      ],
    },
    // S11 — Equipment running hours and status
    {
      mode: 'detail', screenshot: 'equip', caption: 'Running hours and running status',
      spotlight: { top: '28%', left: '1.5%', width: '97%', height: '60%' },
      cursor: [
        { at: 0, x: 11.7, y: 46.4 },
        { at: 0.15, x: 11.7, y: 60 },
        { at: 0.3, x: 11.7, y: 73 },
        { at: 0.48, x: 37.5, y: 60 },
        { at: 0.64, x: 61.7, y: 60 },
        { at: 0.82, x: 86, y: 60 },
      ],
    },
    // S12 — Auto, trip, backwash, flooding
    {
      mode: 'detail', screenshot: 'auto', caption: 'Auto, trips and backwash',
      spotlight: { top: '12.5%', left: '1.5%', width: '97%', height: '86%' },
      cursor: [
        { at: 0, x: 13.3, y: 39 },
        { at: 0.18, x: 37.5, y: 39 },
        { at: 0.3, x: 61.7, y: 39 },
        { at: 0.42, x: 86, y: 39 },
        { at: 0.58, x: 13.3, y: 82 },
        { at: 0.72, x: 37.5, y: 82 },
        { at: 0.82, x: 61.7, y: 82 },
        { at: 0.93, x: 80.5, y: 82 },
      ],
    },
    // S13 — Insight List
    {
      mode: 'detail', screenshot: 'insights', caption: 'Insights: what needs attention',
      spotlight: { top: '38%', left: '1.5%', width: '97%', height: '61%' },
      cursor: [
        { at: 0, x: 93.5, y: 13 },
        { at: 0.15, x: 23.4, y: 22 },
        { at: 0.3, x: 10, y: 44.5 },
        { at: 0.42, x: 31, y: 44.5 },
        { at: 0.52, x: 55.5, y: 44.5 },
        { at: 0.62, x: 79.7, y: 44.5 },
        { at: 0.78, x: 23.4, y: 61 },
        { at: 0.9, x: 23.4, y: 72 },
      ],
    },
    // S14 — one insight opened
    {
      mode: 'detail', screenshot: 'insight', caption: 'One insight, explained',
      spotlight: { top: '9%', left: '16%', width: '68%', height: '81%' },
      cursor: [
        { at: 0, x: 31.3, y: 16.2 },
        { at: 0.2, x: 66.4, y: 16.2 },
        { at: 0.3, x: 77.3, y: 16.2 },
        { at: 0.48, x: 46.9, y: 41.8 },
        { at: 0.66, x: 32.8, y: 68.3 },
        { at: 0.8, x: 66.4, y: 68.3 },
        { at: 0.93, x: 78.9, y: 85.5 },
      ],
    },
    // S15 — Data Input
    {
      mode: 'detail', screenshot: 'datainput', caption: 'Manual readings in one place',
      spotlight: { top: '31%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 15.6, y: 23.9 },
        { at: 0.15, x: 10.2, y: 41.5 },
        { at: 0.3, x: 40.6, y: 41.8 },
        { at: 0.45, x: 41, y: 64.8 },
        { at: 0.58, x: 68, y: 41.8 },
        { at: 0.7, x: 78, y: 41.8 },
        { at: 0.8, x: 92.6, y: 41.8 },
        { at: 0.92, x: 94, y: 14.5 },
      ],
    },
    // S16 — Task List
    {
      mode: 'detail', screenshot: 'tasks', caption: 'The work, assigned and tracked',
      spotlight: { top: '33%', left: '1.5%', width: '97%', height: '66%' },
      cursor: [
        { at: 0, x: 94, y: 13 },
        { at: 0.15, x: 30, y: 23.4 },
        { at: 0.3, x: 82, y: 23.4 },
        { at: 0.45, x: 11.7, y: 41 },
        { at: 0.58, x: 23.4, y: 49.3 },
        { at: 0.7, x: 23.4, y: 69.5 },
        { at: 0.82, x: 63, y: 42.8 },
        { at: 0.93, x: 80.9, y: 42.8 },
      ],
    },
    // S17 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.6%', height: '28.5%' },
      cursor: [
        { at: 0, x: 4, y: 13.1 },
        { at: 0.3, x: 4.5, y: 20 },
        { at: 0.55, x: 4, y: 26.8 },
        { at: 0.8, x: 3.5, y: 33.6 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amity University Noida,<br><em>your STP, page by page.</em>',
      subtitle:
        'A quick tour of your platform — the dashboard for your 1200 KLD plant, Insight List, Data Input and Task List — and how to reach each one from the sidebar.',
      chapter: 'Demo · Amity Noida',
      steps: [
        {
          label: 'Navigate', title: 'Four pages, one sidebar',
          body: "The <strong>menu icon</strong> at the top left opens the sidebar. It holds four entries: <strong>Dashboard</strong> for the plant's analytics, <strong>Insight List</strong> for alarms and issues, <strong>Data Input</strong> for manual readings, and <strong>Task List</strong> for the work assigned to your team. Every step below says which one to open.",
          voice: "The menu icon at the top left opens the sidebar, with four entries: Dashboard, Insight List, Data Input and Task List. Every step in this tour starts from one of them.",
        },
        {
          label: 'Controls', title: 'The controls that drive the page',
          body: "From the sidebar, open <strong>Dashboard</strong> and choose <strong>Detailed Analytics Page- Amity Noida</strong> in the <strong>Page</strong> selector. <strong>Granularity</strong> (here <strong>Hours</strong>), the preset (<strong>Last 24 Hours</strong>) and the <strong>From</strong> / <strong>To</strong> dates drive every widget below. Top right sit the <strong>AI</strong>, <strong>refresh</strong>, <strong>settings</strong>, <strong>layout</strong> and <strong>share</strong> buttons.",
          voice: "From the sidebar, open Dashboard and pick the Amity Noida analytics page. Granularity, the preset and the from and to dates drive every widget, and refresh and settings sit top right.",
        },
        {
          label: 'Summary', title: 'The whole plant in one row',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), <strong>Plant Summary (Design- 1200 KLD)</strong> comes first: <strong>Energy Consumption</strong> climbing to <strong>1249.5 kWh</strong>, and <strong>Outlet Quality Parameters (OCEMS)</strong> — COD <strong>23.9</strong>, TSS <strong>14.45</strong>, pH <strong>7.13</strong>, BOD <strong>3.7</strong>, all inside their references. The tiles give <strong>STP Inlet Water Received 380.11 KL</strong>, MBR-1 permeate <strong>458</strong>, MBR-2 <strong>124</strong>, total permeate <strong>582 KL</strong>, soft water <strong>40 KL</strong> and sludge transfer <strong>37.84 KLD</strong>.",
          voice: "From the sidebar, at the top of Dashboard, Plant Summary shows energy, outlet quality from the OCEMS — all four inside their limits — and tiles for inlet, permeate, soft water and sludge flow.",
        },
        {
          label: 'Widgets', title: 'Open any widget up',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), hover any widget for its tools: <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (Table or Line / Bar Graph), <strong>edit</strong> and <strong>info</strong>. Expanded, the OCEMS chart gets a time axis and <strong>Reset Zoom</strong>; click a legend entry to hide a series — here only <strong>Treated Water COD</strong> is left, ending at <strong>23.9</strong> against its <strong>&lt; 50 ppm</strong> reference.",
          voice: "From the sidebar, in Dashboard, hover any widget to download it, expand it or switch it to a table. Expanded, click the legend to hide series — here only COD is left, steady under its limit.",
        },
        {
          label: 'Range', title: 'Any window, any granularity',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), click the dates to open the range picker: presets from <strong>Today</strong> to <strong>Last 6 Months</strong> or <strong>Custom</strong>, a <strong>12 / 24 Hour</strong> time format, <strong>Smart Hours</strong> for a daily time slot, and a granularity that adapts — <strong>Weeks</strong> or <strong>Months</strong> for <strong>Last 3 Months</strong>. <strong>Apply Selection</strong> redraws the page: from 1 Aug the inlet reads <strong>60,973.40 KL</strong> and soft water <strong>18,870 KL</strong>.",
          voice: "From the sidebar, in Dashboard, click the dates for the range picker — presets, a custom range, twelve or twenty-four hour time and smart hours. Pick the last three months by week, apply, and every widget redraws.",
        },
        {
          label: 'Primary', title: 'Primary treatment',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), scroll to <strong>Primary Treatment</strong>: <strong>STP - 3 Level of Collection Tank</strong> at <strong>65%</strong>, <strong>Collection Outlet Pressure</strong> at <strong>4.5 bar</strong> inside its green band, <strong>Bar Screen Choking</strong> at <strong>25%</strong>, <strong>Equalization tank Level</strong> at <strong>82.56%</strong>, and the <strong>EQT outlet Flow</strong> per hour.",
          voice: "From the sidebar, in Dashboard, scroll to Primary Treatment: collection tank level, outlet pressure inside its band, bar screen choking, the equalization tank and its outlet flow.",
        },
        {
          label: 'Aeration', title: 'Aeration and the MBR tanks',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), <strong>Secondary Treatment</strong> opens with <strong>DO of Aeration tank-1</strong> and <strong>tank-2</strong> against <strong>1.5–2.5 ppm</strong> — tank-1 reads <strong>0</strong> and tank-2 <strong>0.92</strong> in this window, both below range. Next, <strong>MBR tank level</strong> (MBR-1 <strong>91.83%</strong>, MBR-2 <strong>67.54%</strong>) and <strong>Volume of Effluent in MBR tanks</strong>: <strong>46.16</strong> and <strong>34.45 KL</strong> of 50.",
          voice: "From the sidebar, in Dashboard, Secondary Treatment opens with dissolved oxygen in both aeration tanks — both below their range here — then each M B R tank's level and volume.",
        },
        {
          label: 'MBR', title: 'Each MBR train, and its flux',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), each MBR train gets a row: <strong>Trans-Membrane Pressure</strong> (ref &lt; 0.5 bar), <strong>Permeate Flow</strong>, <strong>Valve Open Status</strong> and <strong>Cycle Status</strong> (process, backwash, rest, maintenance). MBR-2's permeate flow falls to <strong>0</strong> late in the window. Below: <strong>Aeration Blower</strong> and <strong>Permeate Pumps VFD Frequency</strong>, <strong>Each Stream MBR Flow</strong>, and flux — MBR-1 <strong>20.17</strong>, MBR-2 <strong>24.25 LMH</strong> (ref 20–30).",
          voice: "From the sidebar, in Dashboard, each M B R train shows pressure, permeate flow, valves and cycle — M B R 2's flow drops to zero late on. Below sit blower and pump frequencies, and flux, both inside range.",
        },
        {
          label: 'Tertiary', title: 'Tertiary treatment and outlet quality',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), <strong>Tertiary Treatment</strong> shows <strong>TWT and SWT Level</strong> (<strong>88.21%</strong> and <strong>15.93%</strong>), <strong>Softener Outlet Flow</strong>, and STP outlet <strong>pH 7.13</strong> (6.5–8.5), <strong>COD 23.9</strong> (&lt; 50), <strong>BOD 3.7</strong> (&lt; 10) and <strong>TSS 14.45</strong> (&lt; 20), with <strong>220.70 KL</strong> in the treated water tank (ref 250).",
          voice: "From the sidebar, in Dashboard, Tertiary Treatment shows the treated and soft water tanks, softener flow, and outlet pH, COD, BOD and TSS, all within their references.",
        },
        {
          label: 'Sludge', title: 'Sludge treatment',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), <strong>Sludge Treatment and Dosing tank</strong> tracks <strong>Sludge Transfer Flow</strong> from MBR-1 and MBR-2, <strong>Sludge Holding Tank Level</strong> (<strong>67.56%</strong>), <strong>Sludge wasting valve status</strong> and <strong>Screw Press Running Hours</strong> with the sludge feed pumps.",
          voice: "From the sidebar, in Dashboard, the sludge section tracks transfer flow, the holding tank level, the wasting valve, and screw press running hours.",
        },
        {
          label: 'Equipment', title: 'Running hours and running status',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), <strong>Equipment Performance and Automation Status</strong> starts with <strong>Equipment Running Hours</strong> — Collection Blower-1 <strong>2.42</strong>, Blower-2 <strong>2.48</strong>, Air Blower for EQT &amp; SHT-1 <strong>4.13</strong>, Mechanical Screen Chamber <em>No Data Available</em>. Then an on/off chart (1 = ON) for every group: collection blowers, reactor sewage pumps, oil scrapper, rotary drum, raw sewage transfer, aeration and MBR blowers, sludge recirculation, permeate, dosing and block transfer pumps.",
          voice: "From the sidebar, in Dashboard, Equipment Performance lists each machine's running hours, then an on-off chart for every group of blowers and pumps.",
        },
        {
          label: 'Automation', title: 'Auto, trips and backwash',
          body: "On the Dashboard (sidebar → <strong>Dashboard</strong>), the section ends with <strong>Auto Status (1 = AUTO)</strong> for each pump group including STP-3, <strong>Trip Status (1 = TRIP)</strong> — every blower and pump at <strong>0.00</strong> — <strong>MBR-1</strong> and <strong>MBR-2 backwash</strong>, and the <strong>Flooding Sensor</strong> at <strong>0.00</strong>.",
          voice: "From the sidebar, in Dashboard, auto status shows which pumps run on automatic, trip status is clear across the board, and backwash and the flooding sensor close the page.",
        },
        {
          label: 'Insights', title: 'Insights: what needs attention',
          body: "From the sidebar, open <strong>Insight List</strong>. Counters give <strong>59,098</strong> insights, <strong>17 Open Alarms</strong>, <strong>44,887 Closed Alarms</strong> and <strong>14,194 Achievements</strong>; filter by workspace, asset, type, priority or time, or use <strong>Create Insight</strong>. The list leads with <em>MBR-2 Permeate pumps are running but flowmeter is showing 0</em> and <em>MBR-2 Permeate transfer pumps are running in manual mode</em>.",
          voice: "From the sidebar, open Insight List. Counters show open alarms, closed alarms and achievements, and the list leads with the M B R 2 permeate pumps.",
        },
        {
          label: 'Insight', title: 'One insight, explained',
          body: "From the sidebar, open <strong>Insight List</strong> and click an insight. It opens with a <strong>Description</strong>, the <strong>Details</strong> — permeate pumps running while the flowmeter shows 0, a probable flowmeter fault — an <strong>RCA</strong> and <strong>Comments</strong>. Badges show it recurs every <strong>2.05 days</strong> and has opened <strong>210 times</strong>; <strong>Mark Insight Closed</strong> finishes it.",
          voice: "From the sidebar, open Insight List and click an insight for its description, details, root cause and comments, plus how often it recurs and a button to close it.",
        },
        {
          label: 'Data Input', title: 'Manual readings in one place',
          body: "From the sidebar, open <strong>Data Input</strong>. Each sensor row shows its <strong>Ranges</strong>, an <strong>Enter Value</strong> box (or <strong>YES / NO</strong>), its <strong>Frequency</strong>, the <strong>Last Value</strong> and a <strong>Status</strong> — like <em>SV 30 Water Quality Aeration Tank-1</em> twice a day, or <em>Under Maintenance Air Blower for Aeration Tank 1</em> once a month. Set the <strong>Entry Date &amp; Time</strong>, or use <strong>Upload File</strong>.",
          voice: "From the sidebar, open Data Input to log manual readings — each row shows its range, how often it's due, the last value and its status.",
        },
        {
          label: 'Tasks', title: 'The work, assigned and tracked',
          body: "From the sidebar, open <strong>Task List</strong>. Filter by <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> and <strong>Completion Status</strong>, or <strong>Add Task</strong>. The <strong>Pending</strong> list opens with <em>Check raw sewage pumps for choking</em> and <em>Stop STP inlet flow or bypass the excess water</em> at <strong>High</strong> priority; further down sit Medium tasks like <em>Start rotary drum screen</em>, <em>Check permeate transfer pumps for choking</em> and the recurring <em>Perform Maintenance Cleaning of MBR</em>, each with its plant, skill and status.",
          voice: "From the sidebar, open Task List to see pending work by priority and skill — like checking the raw sewage pumps — and add tasks of your own.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> for the plant, section by section. <strong>Insight List</strong> for what needs attention. <strong>Data Input</strong> for manual readings. <strong>Task List</strong> for the work in hand. All four are one click away in the sidebar.",
          voice: "Dashboard for the plant, Insight List for what needs attention, Data Input for readings, and Task List for the work — all one click away in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'एमिटी यूनिवर्सिटी नोएडा,<br><em>आपका STP, पेज दर पेज।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — 1200 KLD प्लांट का डैशबोर्ड, इनसाइट लिस्ट, डेटा इनपुट और टास्क लिस्ट — और साइडबार से हर एक तक कैसे पहुँचें।',
      chapter: 'डेमो · एमिटी नोएडा',
      steps: [
        {
          label: 'नेविगेशन', title: 'चार पेज, एक साइडबार',
          body: "ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइडबार खोलता है। इसमें चार एंट्री हैं: प्लांट के एनालिटिक्स के लिए <strong>Dashboard</strong>, अलार्म और समस्याओं के लिए <strong>Insight List</strong>, मैनुअल रीडिंग के लिए <strong>Data Input</strong>, और टीम को दिए गए काम के लिए <strong>Task List</strong>। आगे का हर स्टेप बताता है कि कौन-सा खोलना है।",
          voice: "ऊपर बाईं ओर का मेन्यू आइकन साइडबार खोलता है, जिसमें चार एंट्री हैं: डैशबोर्ड, इनसाइट लिस्ट, डेटा इनपुट और टास्क लिस्ट। इस दौरे का हर स्टेप इन्हीं में से एक से शुरू होता है।",
        },
        {
          label: 'कंट्रोल', title: 'पेज चलाने वाले कंट्रोल',
          body: "साइडबार से <strong>Dashboard</strong> खोलें और <strong>Page</strong> सिलेक्टर में <strong>Detailed Analytics Page- Amity Noida</strong> चुनें। <strong>Granularity</strong> (यहाँ <strong>Hours</strong>), प्रीसेट (<strong>Last 24 Hours</strong>) और <strong>From</strong> / <strong>To</strong> तारीखें नीचे के हर विजेट को चलाती हैं। ऊपर दाईं ओर <strong>AI</strong>, <strong>रिफ़्रेश</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट</strong> और <strong>शेयर</strong> बटन हैं।",
          voice: "साइडबार से डैशबोर्ड खोलें और एमिटी नोएडा का एनालिटिक्स पेज चुनें। ग्रैन्युलैरिटी, प्रीसेट और तारीखें हर विजेट को चलाती हैं, और रिफ़्रेश व सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'सारांश', title: 'पूरा प्लांट एक पंक्ति में',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) सबसे पहले <strong>Plant Summary (Design- 1200 KLD)</strong> आता है: <strong>Energy Consumption</strong> बढ़कर <strong>1249.5 kWh</strong>, और <strong>Outlet Quality Parameters (OCEMS)</strong> — COD <strong>23.9</strong>, TSS <strong>14.45</strong>, pH <strong>7.13</strong>, BOD <strong>3.7</strong>, सभी अपनी सीमा के अंदर। टाइल्स में <strong>STP इनलेट 380.11 KL</strong>, MBR-1 परमिएट <strong>458</strong>, MBR-2 <strong>124</strong>, कुल परमिएट <strong>582 KL</strong>, सॉफ्ट वॉटर <strong>40 KL</strong> और स्लज ट्रांसफ़र <strong>37.84 KLD</strong> हैं।",
          voice: "साइडबार से डैशबोर्ड खोलें — सबसे ऊपर प्लांट समरी ऊर्जा, OCEMS से आउटलेट क्वालिटी — चारों सीमा के अंदर — और इनलेट, परमिएट, सॉफ्ट वॉटर व स्लज फ़्लो की टाइल्स दिखाती है।",
        },
        {
          label: 'विजेट', title: 'किसी भी विजेट को खोलें',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) किसी भी विजेट पर होवर करें: <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>Choose chart</strong> (टेबल या लाइन / बार ग्राफ़), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। एक्सपैंड करने पर OCEMS चार्ट में समय-अक्ष और <strong>Reset Zoom</strong> मिलता है; लेजेंड पर क्लिक करके सीरीज़ छिपाएँ — यहाँ सिर्फ़ <strong>Treated Water COD</strong> बचा है, जो <strong>&lt; 50 ppm</strong> के मुक़ाबले <strong>23.9</strong> पर है।",
          voice: "साइडबार से डैशबोर्ड में, किसी भी विजेट पर होवर करके उसे डाउनलोड, एक्सपैंड या टेबल में बदलें। एक्सपैंड करके लेजेंड से सीरीज़ छिपाएँ — यहाँ सिर्फ़ COD बचा है, सीमा के नीचे स्थिर।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी ग्रैन्युलैरिटी',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) तारीखों पर क्लिक करके रेंज पिकर खोलें: <strong>Today</strong> से <strong>Last 6 Months</strong> तक प्रीसेट या <strong>Custom</strong>, <strong>12 / 24 Hour</strong> समय फ़ॉर्मेट, रोज़ के समय-स्लॉट के लिए <strong>Smart Hours</strong>, और बदलती ग्रैन्युलैरिटी — <strong>Last 3 Months</strong> के लिए <strong>Weeks</strong> या <strong>Months</strong>। <strong>Apply Selection</strong> से पेज दोबारा बनता है: 1 अगस्त से इनलेट <strong>60,973.40 KL</strong> और सॉफ्ट वॉटर <strong>18,870 KL</strong>।",
          voice: "साइडबार से डैशबोर्ड में, तारीखों पर क्लिक करें — प्रीसेट, कस्टम रेंज, बारह या चौबीस घंटे का समय और स्मार्ट आवर्स। पिछले तीन महीने हफ़्तेवार चुनकर अप्लाई करें, और हर विजेट दोबारा बनता है।",
        },
        {
          label: 'प्राइमरी', title: 'प्राइमरी ट्रीटमेंट',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) <strong>Primary Treatment</strong> तक स्क्रॉल करें: <strong>STP - 3 Level of Collection Tank</strong> <strong>65%</strong>, <strong>Collection Outlet Pressure</strong> हरे बैंड में <strong>4.5 bar</strong>, <strong>Bar Screen Choking</strong> <strong>25%</strong>, <strong>Equalization tank Level</strong> <strong>82.56%</strong>, और प्रति घंटा <strong>EQT outlet Flow</strong>।",
          voice: "साइडबार से डैशबोर्ड में, प्राइमरी ट्रीटमेंट तक स्क्रॉल करें: कलेक्शन टैंक लेवल, बैंड के अंदर आउटलेट प्रेशर, बार स्क्रीन चोकिंग, इक्वलाइज़ेशन टैंक और उसका आउटलेट फ़्लो।",
        },
        {
          label: 'एरेशन', title: 'एरेशन और MBR टैंक',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) <strong>Secondary Treatment</strong> की शुरुआत <strong>DO of Aeration tank-1</strong> और <strong>tank-2</strong> से होती है, संदर्भ <strong>1.5–2.5 ppm</strong> — इस अवधि में टैंक-1 <strong>0</strong> और टैंक-2 <strong>0.92</strong> पढ़ता है, दोनों सीमा से नीचे। फिर <strong>MBR tank level</strong> (MBR-1 <strong>91.83%</strong>, MBR-2 <strong>67.54%</strong>) और <strong>Volume of Effluent in MBR tanks</strong>: 50 में से <strong>46.16</strong> और <strong>34.45 KL</strong>।",
          voice: "साइडबार से डैशबोर्ड में, सेकेंडरी ट्रीटमेंट दोनों एरेशन टैंक की घुली ऑक्सीजन से शुरू होता है — यहाँ दोनों सीमा से नीचे — फिर हर एम बी आर टैंक का लेवल और वॉल्यूम।",
        },
        {
          label: 'MBR', title: 'हर MBR ट्रेन, और उसका फ़्लक्स',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) हर MBR ट्रेन की अपनी पंक्ति है: <strong>Trans-Membrane Pressure</strong> (संदर्भ &lt; 0.5 bar), <strong>Permeate Flow</strong>, <strong>Valve Open Status</strong> और <strong>Cycle Status</strong> (प्रोसेस, बैकवॉश, रेस्ट, मेंटेनेंस)। अवधि के अंत में MBR-2 का परमिएट फ़्लो <strong>0</strong> हो जाता है। नीचे: <strong>Aeration Blower</strong> और <strong>Permeate Pumps VFD Frequency</strong>, <strong>Each Stream MBR Flow</strong>, और फ़्लक्स — MBR-1 <strong>20.17</strong>, MBR-2 <strong>24.25 LMH</strong> (संदर्भ 20–30)।",
          voice: "साइडबार से डैशबोर्ड में, हर एम बी आर ट्रेन प्रेशर, परमिएट फ़्लो, वाल्व और साइकल दिखाती है — एम बी आर 2 का फ़्लो आख़िर में शून्य हो जाता है। नीचे ब्लोअर व पंप फ़्रीक्वेंसी और फ़्लक्स हैं, दोनों सीमा में।",
        },
        {
          label: 'टर्शियरी', title: 'टर्शियरी ट्रीटमेंट और आउटलेट क्वालिटी',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) <strong>Tertiary Treatment</strong> में <strong>TWT and SWT Level</strong> (<strong>88.21%</strong> और <strong>15.93%</strong>), <strong>Softener Outlet Flow</strong>, और STP आउटलेट <strong>pH 7.13</strong> (6.5–8.5), <strong>COD 23.9</strong> (&lt; 50), <strong>BOD 3.7</strong> (&lt; 10) और <strong>TSS 14.45</strong> (&lt; 20) हैं, ट्रीटेड वॉटर टैंक में <strong>220.70 KL</strong> (संदर्भ 250)।",
          voice: "साइडबार से डैशबोर्ड में, टर्शियरी ट्रीटमेंट ट्रीटेड और सॉफ्ट वॉटर टैंक, सॉफ़्टनर फ़्लो, और आउटलेट pH, COD, BOD व TSS दिखाता है, सभी अपनी सीमा में।",
        },
        {
          label: 'स्लज', title: 'स्लज ट्रीटमेंट',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) <strong>Sludge Treatment and Dosing tank</strong> में MBR-1 और MBR-2 से <strong>Sludge Transfer Flow</strong>, <strong>Sludge Holding Tank Level</strong> (<strong>67.56%</strong>), <strong>Sludge wasting valve status</strong> और स्लज फ़ीड पंपों के साथ <strong>Screw Press Running Hours</strong> दिखते हैं।",
          voice: "साइडबार से डैशबोर्ड में, स्लज सेक्शन ट्रांसफ़र फ़्लो, होल्डिंग टैंक लेवल, वेस्टिंग वाल्व और स्क्रू प्रेस के रनिंग घंटे दिखाता है।",
        },
        {
          label: 'उपकरण', title: 'रनिंग घंटे और रनिंग स्टेटस',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) <strong>Equipment Performance and Automation Status</strong> की शुरुआत <strong>Equipment Running Hours</strong> से होती है — Collection Blower-1 <strong>2.42</strong>, Blower-2 <strong>2.48</strong>, Air Blower for EQT &amp; SHT-1 <strong>4.13</strong>, Mechanical Screen Chamber <em>No Data Available</em>। फिर हर समूह का ऑन/ऑफ़ चार्ट (1 = ON): कलेक्शन ब्लोअर, रिएक्टर सीवेज पंप, ऑयल स्क्रैपर, रोटरी ड्रम, रॉ सीवेज ट्रांसफ़र, एरेशन व MBR ब्लोअर, स्लज रीसर्कुलेशन, परमिएट, डोज़िंग और ब्लॉक ट्रांसफ़र पंप।",
          voice: "साइडबार से डैशबोर्ड में, इक्विपमेंट परफ़ॉर्मेंस हर मशीन के रनिंग घंटे, फिर ब्लोअर और पंपों के हर समूह का ऑन-ऑफ़ चार्ट दिखाता है।",
        },
        {
          label: 'ऑटोमेशन', title: 'ऑटो, ट्रिप और बैकवॉश',
          body: "डैशबोर्ड पर (साइडबार → <strong>Dashboard</strong>) सेक्शन के अंत में STP-3 सहित हर पंप समूह का <strong>Auto Status (1 = AUTO)</strong>, <strong>Trip Status (1 = TRIP)</strong> — हर ब्लोअर और पंप <strong>0.00</strong> पर — <strong>MBR-1</strong> और <strong>MBR-2 backwash</strong>, और <strong>0.00</strong> पर <strong>Flooding Sensor</strong> है।",
          voice: "साइडबार से डैशबोर्ड में, ऑटो स्टेटस दिखाता है कि कौन-से पंप ऑटोमैटिक पर हैं, ट्रिप स्टेटस पूरी तरह साफ़ है, और बैकवॉश व फ़्लडिंग सेंसर पेज पूरा करते हैं।",
        },
        {
          label: 'इनसाइट्स', title: 'इनसाइट्स: किस पर ध्यान देना है',
          body: "साइडबार से <strong>Insight List</strong> खोलें। काउंटर <strong>59,098</strong> इनसाइट्स, <strong>17 Open Alarms</strong>, <strong>44,887 Closed Alarms</strong> और <strong>14,194 Achievements</strong> दिखाते हैं; वर्कस्पेस, एसेट, टाइप, प्राथमिकता या समय से फ़िल्टर करें, या <strong>Create Insight</strong> इस्तेमाल करें। सूची में सबसे ऊपर <em>MBR-2 Permeate pumps are running but flowmeter is showing 0</em> और <em>MBR-2 Permeate transfer pumps are running in manual mode</em> हैं।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। काउंटर खुले अलार्म, बंद अलार्म और उपलब्धियाँ दिखाते हैं, और सूची में सबसे ऊपर एम बी आर 2 के परमिएट पंप हैं।",
        },
        {
          label: 'इनसाइट', title: 'एक इनसाइट, विस्तार से',
          body: "साइडबार से <strong>Insight List</strong> खोलें और किसी इनसाइट पर क्लिक करें। इसमें <strong>Description</strong>, <strong>Details</strong> — फ़्लोमीटर 0 दिखा रहा है जबकि परमिएट पंप चल रहे हैं, यानी संभावित फ़्लोमीटर ख़राबी — <strong>RCA</strong> और <strong>Comments</strong> हैं। बैज बताते हैं कि यह हर <strong>2.05 दिन</strong> में दोहराता है और <strong>210 बार</strong> खुल चुका है; <strong>Mark Insight Closed</strong> से इसे बंद करें।",
          voice: "साइडबार से इनसाइट लिस्ट खोलकर किसी इनसाइट पर क्लिक करें — विवरण, डिटेल, मूल कारण और कमेंट, साथ में यह कितनी बार दोहराता है और इसे बंद करने का बटन।",
        },
        {
          label: 'डेटा इनपुट', title: 'मैनुअल रीडिंग एक जगह',
          body: "साइडबार से <strong>Data Input</strong> खोलें। हर सेंसर पंक्ति में <strong>Ranges</strong>, <strong>Enter Value</strong> बॉक्स (या <strong>YES / NO</strong>), <strong>Frequency</strong>, <strong>Last Value</strong> और <strong>Status</strong> है — जैसे दिन में दो बार <em>SV 30 Water Quality Aeration Tank-1</em>, या महीने में एक बार <em>Under Maintenance Air Blower for Aeration Tank 1</em>। <strong>Entry Date &amp; Time</strong> सेट करें, या <strong>Upload File</strong> इस्तेमाल करें।",
          voice: "साइडबार से डेटा इनपुट खोलकर मैनुअल रीडिंग दर्ज करें — हर पंक्ति में रेंज, कितनी बार देनी है, पिछली वैल्यू और स्टेटस है।",
        },
        {
          label: 'टास्क', title: 'काम, सौंपा और ट्रैक किया',
          body: "साइडबार से <strong>Task List</strong> खोलें। <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> और <strong>Completion Status</strong> से फ़िल्टर करें, या <strong>Add Task</strong> करें। <strong>Pending</strong> सूची <strong>High</strong> प्राथमिकता पर <em>Check raw sewage pumps for choking</em> और <em>Stop STP inlet flow or bypass the excess water</em> से शुरू होती है; नीचे Medium काम हैं, जैसे <em>Start rotary drum screen</em>, <em>Check permeate transfer pumps for choking</em> और बार-बार आने वाला <em>Perform Maintenance Cleaning of MBR</em>, हर एक के साथ प्लांट, स्किल और स्टेटस।",
          voice: "साइडबार से टास्क लिस्ट खोलें — प्राथमिकता और स्किल के हिसाब से बाक़ी काम, जैसे रॉ सीवेज पंप की जाँच — और अपने टास्क जोड़ें।",
        },
        {
          label: 'सारांश', title: 'कौन-सा पेज किस काम के लिए',
          body: "प्लांट को सेक्शन दर सेक्शन देखने के लिए <strong>Dashboard</strong>। ध्यान देने वाली बातों के लिए <strong>Insight List</strong>। मैनुअल रीडिंग के लिए <strong>Data Input</strong>। चल रहे काम के लिए <strong>Task List</strong>। चारों साइडबार में एक क्लिक पर हैं।",
          voice: "प्लांट के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए इनसाइट लिस्ट, रीडिंग के लिए डेटा इनपुट, और काम के लिए टास्क लिस्ट — चारों साइडबार में एक क्लिक पर।",
        },
      ],
    },
    ta: {
      title: 'அமிட்டி யுனிவர்சிட்டி நொய்டா,<br><em>உங்கள் STP, பக்கம் பக்கமாக.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சிறு சுற்றுலா — 1200 KLD ஆலையின் டாஷ்போர்டு, இன்சைட் லிஸ்ட், டேட்டா இன்புட், டாஸ்க் லிஸ்ட் — சைட்பாரிலிருந்து ஒவ்வொன்றையும் எப்படி அடைவது.',
      chapter: 'டெமோ · அமிட்டி நொய்டா',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'நான்கு பக்கங்கள், ஒரு சைட்பார்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகான்</strong> சைட்பாரைத் திறக்கிறது. அதில் நான்கு பதிவுகள்: ஆலையின் அனலிட்டிக்ஸுக்கு <strong>Dashboard</strong>, அலாரங்கள் மற்றும் சிக்கல்களுக்கு <strong>Insight List</strong>, கைமுறை அளவீடுகளுக்கு <strong>Data Input</strong>, உங்கள் குழுவுக்கு ஒதுக்கப்பட்ட பணிகளுக்கு <strong>Task List</strong>. கீழே உள்ள ஒவ்வொரு படியும் எதைத் திறக்க வேண்டும் என்று சொல்கிறது.",
          voice: "மேல் இடதுபுற மெனு ஐகான் சைட்பாரைத் திறக்கிறது, அதில் நான்கு பதிவுகள்: டாஷ்போர்டு, இன்சைட் லிஸ்ட், டேட்டா இன்புட், டாஸ்க் லிஸ்ட். இந்தச் சுற்றுலாவின் ஒவ்வொரு படியும் இவற்றில் ஒன்றிலிருந்து தொடங்குகிறது.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'பக்கத்தை இயக்கும் கட்டுப்பாடுகள்',
          body: "சைட்பாரிலிருந்து <strong>Dashboard</strong> திறந்து, <strong>Page</strong> தேர்வியில் <strong>Detailed Analytics Page- Amity Noida</strong> தேர்ந்தெடுக்கவும். <strong>Granularity</strong> (இங்கே <strong>Hours</strong>), முன்னமைவு (<strong>Last 24 Hours</strong>), <strong>From</strong> / <strong>To</strong> தேதிகள் கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>AI</strong>, <strong>ரிஃப்ரெஷ்</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>லேஅவுட்</strong>, <strong>ஷேர்</strong> பொத்தான்கள் உள்ளன.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டு திறந்து அமிட்டி நொய்டா அனலிட்டிக்ஸ் பக்கத்தைத் தேர்ந்தெடுக்கவும். கிரானுலாரிட்டி, முன்னமைவு, தேதிகள் ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன; ரிஃப்ரெஷ், செட்டிங்ஸ் மேல் வலதுபுறம்.",
        },
        {
          label: 'சுருக்கம்', title: 'முழு ஆலையும் ஒரே வரிசையில்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) முதலில் <strong>Plant Summary (Design- 1200 KLD)</strong>: <strong>Energy Consumption</strong> <strong>1249.5 kWh</strong> வரை உயர்கிறது, <strong>Outlet Quality Parameters (OCEMS)</strong> — COD <strong>23.9</strong>, TSS <strong>14.45</strong>, pH <strong>7.13</strong>, BOD <strong>3.7</strong>, அனைத்தும் வரம்புக்குள். டைல்களில் <strong>STP இன்லெட் 380.11 KL</strong>, MBR-1 பெர்மியேட் <strong>458</strong>, MBR-2 <strong>124</strong>, மொத்த பெர்மியேட் <strong>582 KL</strong>, சாஃப்ட் வாட்டர் <strong>40 KL</strong>, ஸ்லட்ஜ் டிரான்ஸ்ஃபர் <strong>37.84 KLD</strong>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டின் மேலே பிளான்ட் சம்மரி ஆற்றல், OCEMS இலிருந்து அவுட்லெட் தரம் — நான்கும் வரம்புக்குள் — மற்றும் இன்லெட், பெர்மியேட், சாஃப்ட் வாட்டர், ஸ்லட்ஜ் ஓட்டத்துக்கான டைல்களைக் காட்டுகிறது.",
        },
        {
          label: 'விட்ஜெட்கள்', title: 'எந்த விட்ஜெட்டையும் திறக்கலாம்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) எந்த விட்ஜெட்டின் மேலும் ஹோவர் செய்யுங்கள்: <strong>டவுன்லோட்</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>Choose chart</strong> (டேபிள் அல்லது லைன் / பார் கிராஃப்), <strong>எடிட்</strong>, <strong>இன்ஃபோ</strong>. விரித்தால் OCEMS சார்ட்டில் நேர அச்சும் <strong>Reset Zoom</strong> உம் கிடைக்கும்; லெஜெண்டைக் கிளிக் செய்து தொடரை மறைக்கலாம் — இங்கே <strong>Treated Water COD</strong> மட்டும், <strong>&lt; 50 ppm</strong> வரம்புக்கு எதிராக <strong>23.9</strong>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், எந்த விட்ஜெட்டின் மேலும் ஹோவர் செய்து டவுன்லோட், எக்ஸ்பாண்ட் அல்லது டேபிளாக மாற்றலாம். விரித்து லெஜெண்டில் தொடர்களை மறைக்கலாம் — இங்கே COD மட்டும், வரம்புக்குக் கீழே நிலையாக.",
        },
        {
          label: 'காலம்', title: 'எந்தக் காலமும், எந்த கிரானுலாரிட்டியும்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) தேதிகளைக் கிளிக் செய்து ரேஞ்ச் பிக்கரைத் திறக்கவும்: <strong>Today</strong> முதல் <strong>Last 6 Months</strong> வரை முன்னமைவுகள் அல்லது <strong>Custom</strong>, <strong>12 / 24 Hour</strong> நேர வடிவம், தினசரி நேர இடைவெளிக்கு <strong>Smart Hours</strong>, மாறும் கிரானுலாரிட்டி — <strong>Last 3 Months</strong> க்கு <strong>Weeks</strong> அல்லது <strong>Months</strong>. <strong>Apply Selection</strong> பக்கத்தை மீண்டும் வரைகிறது: ஆகஸ்ட் 1 முதல் இன்லெட் <strong>60,973.40 KL</strong>, சாஃப்ட் வாட்டர் <strong>18,870 KL</strong>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், தேதிகளைக் கிளிக் செய்யுங்கள் — முன்னமைவுகள், தனிப்பயன் வரம்பு, பன்னிரண்டு அல்லது இருபத்து நான்கு மணி நேரம், ஸ்மார்ட் ஹவர்ஸ். கடந்த மூன்று மாதங்களை வாரவாரியாகத் தேர்ந்து அப்ளை செய்தால் ஒவ்வொரு விட்ஜெட்டும் மீண்டும் வரையப்படும்.",
        },
        {
          label: 'பிரைமரி', title: 'பிரைமரி ட்ரீட்மென்ட்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) <strong>Primary Treatment</strong> வரை ஸ்க்ரோல் செய்யவும்: <strong>STP - 3 Level of Collection Tank</strong> <strong>65%</strong>, பச்சைப் பட்டைக்குள் <strong>Collection Outlet Pressure</strong> <strong>4.5 bar</strong>, <strong>Bar Screen Choking</strong> <strong>25%</strong>, <strong>Equalization tank Level</strong> <strong>82.56%</strong>, மணிநேர <strong>EQT outlet Flow</strong>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், பிரைமரி ட்ரீட்மென்ட் வரை ஸ்க்ரோல் செய்யுங்கள்: கலெக்ஷன் டேங்க் நிலை, பட்டைக்குள் அவுட்லெட் அழுத்தம், பார் ஸ்கிரீன் அடைப்பு, ஈக்வலைசேஷன் டேங்க், அதன் அவுட்லெட் ஓட்டம்.",
        },
        {
          label: 'ஏரேஷன்', title: 'ஏரேஷன் மற்றும் MBR டேங்குகள்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) <strong>Secondary Treatment</strong> <strong>DO of Aeration tank-1</strong>, <strong>tank-2</strong> உடன் தொடங்குகிறது, வரம்பு <strong>1.5–2.5 ppm</strong> — இந்தக் காலத்தில் டேங்க்-1 <strong>0</strong>, டேங்க்-2 <strong>0.92</strong>, இரண்டும் வரம்புக்குக் கீழே. அடுத்து <strong>MBR tank level</strong> (MBR-1 <strong>91.83%</strong>, MBR-2 <strong>67.54%</strong>), <strong>Volume of Effluent in MBR tanks</strong>: 50 இல் <strong>46.16</strong>, <strong>34.45 KL</strong>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், செகண்டரி ட்ரீட்மென்ட் இரு ஏரேஷன் டேங்குகளின் கரைந்த ஆக்சிஜனுடன் தொடங்குகிறது — இங்கே இரண்டும் வரம்புக்குக் கீழே — பின் ஒவ்வொரு எம் பி ஆர் டேங்கின் நிலையும் அளவும்.",
        },
        {
          label: 'MBR', title: 'ஒவ்வொரு MBR ட்ரெயினும் அதன் ஃப்ளக்ஸும்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) ஒவ்வொரு MBR ட்ரெயினுக்கும் ஒரு வரிசை: <strong>Trans-Membrane Pressure</strong> (வரம்பு &lt; 0.5 bar), <strong>Permeate Flow</strong>, <strong>Valve Open Status</strong>, <strong>Cycle Status</strong> (ப்ராசஸ், பேக்வாஷ், ரெஸ்ட், மெயின்டனன்ஸ்). காலத்தின் இறுதியில் MBR-2 பெர்மியேட் ஓட்டம் <strong>0</strong> ஆகிறது. கீழே: <strong>Aeration Blower</strong>, <strong>Permeate Pumps VFD Frequency</strong>, <strong>Each Stream MBR Flow</strong>, ஃப்ளக்ஸ் — MBR-1 <strong>20.17</strong>, MBR-2 <strong>24.25 LMH</strong> (வரம்பு 20–30).",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், ஒவ்வொரு எம் பி ஆர் ட்ரெயினும் அழுத்தம், பெர்மியேட் ஓட்டம், வால்வுகள், சைக்கிள் காட்டுகிறது — எம் பி ஆர் 2 ஓட்டம் இறுதியில் பூஜ்யமாகிறது. கீழே ப்ளோயர், பம்ப் அதிர்வெண்களும் ஃப்ளக்ஸும், இரண்டும் வரம்புக்குள்.",
        },
        {
          label: 'டெர்ஷியரி', title: 'டெர்ஷியரி ட்ரீட்மென்ட் மற்றும் அவுட்லெட் தரம்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) <strong>Tertiary Treatment</strong> இல் <strong>TWT and SWT Level</strong> (<strong>88.21%</strong>, <strong>15.93%</strong>), <strong>Softener Outlet Flow</strong>, STP அவுட்லெட் <strong>pH 7.13</strong> (6.5–8.5), <strong>COD 23.9</strong> (&lt; 50), <strong>BOD 3.7</strong> (&lt; 10), <strong>TSS 14.45</strong> (&lt; 20), ட்ரீட்டட் வாட்டர் டேங்கில் <strong>220.70 KL</strong> (வரம்பு 250).",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், டெர்ஷியரி ட்ரீட்மென்ட் ட்ரீட்டட், சாஃப்ட் வாட்டர் டேங்குகள், சாஃப்ட்னர் ஓட்டம், அவுட்லெட் pH, COD, BOD, TSS ஆகியவற்றைக் காட்டுகிறது, அனைத்தும் வரம்புக்குள்.",
        },
        {
          label: 'ஸ்லட்ஜ்', title: 'ஸ்லட்ஜ் ட்ரீட்மென்ட்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) <strong>Sludge Treatment and Dosing tank</strong> MBR-1, MBR-2 இலிருந்து <strong>Sludge Transfer Flow</strong>, <strong>Sludge Holding Tank Level</strong> (<strong>67.56%</strong>), <strong>Sludge wasting valve status</strong>, ஸ்லட்ஜ் ஃபீட் பம்புகளுடன் <strong>Screw Press Running Hours</strong> ஆகியவற்றைக் கண்காணிக்கிறது.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், ஸ்லட்ஜ் பகுதி டிரான்ஸ்ஃபர் ஓட்டம், ஹோல்டிங் டேங்க் நிலை, வேஸ்டிங் வால்வு, ஸ்க்ரூ பிரஸ் இயக்க நேரம் ஆகியவற்றைக் கண்காணிக்கிறது.",
        },
        {
          label: 'உபகரணங்கள்', title: 'இயக்க நேரமும் இயக்க நிலையும்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) <strong>Equipment Performance and Automation Status</strong> <strong>Equipment Running Hours</strong> உடன் தொடங்குகிறது — Collection Blower-1 <strong>2.42</strong>, Blower-2 <strong>2.48</strong>, Air Blower for EQT &amp; SHT-1 <strong>4.13</strong>, Mechanical Screen Chamber <em>No Data Available</em>. பின் ஒவ்வொரு குழுவுக்கும் ஆன்/ஆஃப் சார்ட் (1 = ON): கலெக்ஷன் ப்ளோயர்கள், ரியாக்டர் சீவேஜ் பம்புகள், ஆயில் ஸ்கிராப்பர், ரோட்டரி டிரம், ரா சீவேஜ் டிரான்ஸ்ஃபர், ஏரேஷன் மற்றும் MBR ப்ளோயர்கள், ஸ்லட்ஜ் ரீசர்குலேஷன், பெர்மியேட், டோசிங், பிளாக் டிரான்ஸ்ஃபர் பம்புகள்.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், உபகரண செயல்திறன் ஒவ்வொரு இயந்திரத்தின் இயக்க நேரத்தையும், பின் ப்ளோயர்கள் மற்றும் பம்புகளின் ஒவ்வொரு குழுவுக்கும் ஆன்-ஆஃப் சார்ட்டையும் காட்டுகிறது.",
        },
        {
          label: 'ஆட்டோமேஷன்', title: 'ஆட்டோ, டிரிப், பேக்வாஷ்',
          body: "டாஷ்போர்டில் (சைட்பார் → <strong>Dashboard</strong>) பகுதி STP-3 உட்பட ஒவ்வொரு பம்ப் குழுவுக்கும் <strong>Auto Status (1 = AUTO)</strong>, <strong>Trip Status (1 = TRIP)</strong> — ஒவ்வொரு ப்ளோயரும் பம்பும் <strong>0.00</strong> — <strong>MBR-1</strong>, <strong>MBR-2 backwash</strong>, <strong>0.00</strong> இல் <strong>Flooding Sensor</strong> உடன் முடிகிறது.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டில், ஆட்டோ நிலை எந்த பம்புகள் தானியங்கியில் இயங்குகின்றன என்று காட்டுகிறது, டிரிப் நிலை முழுவதும் தெளிவு, பேக்வாஷும் ஃப்ளடிங் சென்சாரும் பக்கத்தை முடிக்கின்றன.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'இன்சைட்ஸ்: எதைக் கவனிக்க வேண்டும்',
          body: "சைட்பாரிலிருந்து <strong>Insight List</strong> திறக்கவும். கவுண்டர்கள் <strong>59,098</strong> இன்சைட்ஸ், <strong>17 Open Alarms</strong>, <strong>44,887 Closed Alarms</strong>, <strong>14,194 Achievements</strong> காட்டுகின்றன; வொர்க்ஸ்பேஸ், அசெட், வகை, முன்னுரிமை அல்லது நேரத்தால் வடிகட்டலாம், அல்லது <strong>Create Insight</strong>. பட்டியலின் முதலில் <em>MBR-2 Permeate pumps are running but flowmeter is showing 0</em>, <em>MBR-2 Permeate transfer pumps are running in manual mode</em>.",
          voice: "சைட்பாரிலிருந்து இன்சைட் லிஸ்ட் திறக்கவும். கவுண்டர்கள் திறந்த அலாரங்கள், மூடிய அலாரங்கள், சாதனைகளைக் காட்டுகின்றன; பட்டியலின் முதலில் எம் பி ஆர் 2 பெர்மியேட் பம்புகள்.",
        },
        {
          label: 'இன்சைட்', title: 'ஒரு இன்சைட், விளக்கத்துடன்',
          body: "சைட்பாரிலிருந்து <strong>Insight List</strong> திறந்து ஒரு இன்சைட்டைக் கிளிக் செய்யவும். அதில் <strong>Description</strong>, <strong>Details</strong> — பெர்மியேட் பம்புகள் இயங்கும்போது ஃப்ளோமீட்டர் 0 காட்டுகிறது, ஃப்ளோமீட்டர் கோளாறாக இருக்கலாம் — <strong>RCA</strong>, <strong>Comments</strong>. இது ஒவ்வொரு <strong>2.05 நாட்களுக்கும்</strong> மீண்டும் வருகிறது, <strong>210 முறை</strong> திறக்கப்பட்டுள்ளது; <strong>Mark Insight Closed</strong> அதை முடிக்கிறது.",
          voice: "சைட்பாரிலிருந்து இன்சைட் லிஸ்ட் திறந்து ஒரு இன்சைட்டைக் கிளிக் செய்தால் விளக்கம், விவரங்கள், மூல காரணம், கருத்துகள், அது எத்தனை முறை வருகிறது, மூடும் பொத்தான் ஆகியவை கிடைக்கும்.",
        },
        {
          label: 'டேட்டா இன்புட்', title: 'கைமுறை அளவீடுகள் ஒரே இடத்தில்',
          body: "சைட்பாரிலிருந்து <strong>Data Input</strong> திறக்கவும். ஒவ்வொரு சென்சார் வரிசையிலும் <strong>Ranges</strong>, <strong>Enter Value</strong> பெட்டி (அல்லது <strong>YES / NO</strong>), <strong>Frequency</strong>, <strong>Last Value</strong>, <strong>Status</strong> — உதாரணமாக நாளுக்கு இருமுறை <em>SV 30 Water Quality Aeration Tank-1</em>, மாதம் ஒருமுறை <em>Under Maintenance Air Blower for Aeration Tank 1</em>. <strong>Entry Date &amp; Time</strong> அமைக்கவும், அல்லது <strong>Upload File</strong>.",
          voice: "சைட்பாரிலிருந்து டேட்டா இன்புட் திறந்து கைமுறை அளவீடுகளைப் பதிவு செய்யுங்கள் — ஒவ்வொரு வரிசையிலும் வரம்பு, எத்தனை முறை, கடைசி மதிப்பு, நிலை.",
        },
        {
          label: 'பணிகள்', title: 'பணிகள், ஒதுக்கப்பட்டு கண்காணிக்கப்பட்டு',
          body: "சைட்பாரிலிருந்து <strong>Task List</strong> திறக்கவும். <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong>, <strong>Completion Status</strong> மூலம் வடிகட்டலாம், அல்லது <strong>Add Task</strong>. <strong>Pending</strong> பட்டியல் <strong>High</strong> முன்னுரிமையில் <em>Check raw sewage pumps for choking</em>, <em>Stop STP inlet flow or bypass the excess water</em> உடன் தொடங்குகிறது; கீழே <em>Start rotary drum screen</em>, <em>Check permeate transfer pumps for choking</em>, மீண்டும் வரும் <em>Perform Maintenance Cleaning of MBR</em> போன்ற Medium பணிகள், ஒவ்வொன்றும் ஆலை, திறன், நிலையுடன்.",
          voice: "சைட்பாரிலிருந்து டாஸ்க் லிஸ்ட் திறந்து முன்னுரிமை, திறன் வாரியாக நிலுவைப் பணிகளைப் பாருங்கள் — ரா சீவேஜ் பம்புகளைச் சரிபார்ப்பது போல — உங்கள் பணிகளையும் சேர்க்கலாம்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஆலையை பகுதி பகுதியாகப் பார்க்க <strong>Dashboard</strong>. கவனிக்க வேண்டியவற்றுக்கு <strong>Insight List</strong>. கைமுறை அளவீடுகளுக்கு <strong>Data Input</strong>. நடப்புப் பணிகளுக்கு <strong>Task List</strong>. நான்கும் சைட்பாரில் ஒரே கிளிக்கில்.",
          voice: "ஆலைக்கு டாஷ்போர்டு, கவனிக்க வேண்டியவற்றுக்கு இன்சைட் லிஸ்ட், அளவீடுகளுக்கு டேட்டா இன்புட், பணிகளுக்கு டாஸ்க் லிஸ்ட் — நான்கும் சைட்பாரில் ஒரே கிளிக்கில்.",
        },
      ],
    },
    mr: {
      title: 'ॲमिटी युनिव्हर्सिटी नोएडा,<br><em>तुमचा STP, पेज दर पेज.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — 1200 KLD प्लांटचा डॅशबोर्ड, इनसाइट लिस्ट, डेटा इनपुट आणि टास्क लिस्ट — आणि साइडबारमधून प्रत्येकापर्यंत कसे पोहोचायचे.',
      chapter: 'डेमो · ॲमिटी नोएडा',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'चार पेजेस, एक साइडबार',
          body: "वर डावीकडील <strong>मेन्यू आयकॉन</strong> साइडबार उघडतो. त्यात चार नोंदी आहेत: प्लांटच्या ॲनालिटिक्ससाठी <strong>Dashboard</strong>, अलार्म आणि समस्यांसाठी <strong>Insight List</strong>, मॅन्युअल रीडिंगसाठी <strong>Data Input</strong>, आणि टीमला दिलेल्या कामासाठी <strong>Task List</strong>. पुढील प्रत्येक पायरी कोणते उघडायचे ते सांगते.",
          voice: "वर डावीकडील मेन्यू आयकॉन साइडबार उघडतो, त्यात चार नोंदी आहेत: डॅशबोर्ड, इनसाइट लिस्ट, डेटा इनपुट आणि टास्क लिस्ट. या सफरीची प्रत्येक पायरी यापैकी एकातून सुरू होते.",
        },
        {
          label: 'कंट्रोल', title: 'पेज चालवणारे कंट्रोल',
          body: "साइडबारमधून <strong>Dashboard</strong> उघडा आणि <strong>Page</strong> सिलेक्टरमध्ये <strong>Detailed Analytics Page- Amity Noida</strong> निवडा. <strong>Granularity</strong> (इथे <strong>Hours</strong>), प्रीसेट (<strong>Last 24 Hours</strong>) आणि <strong>From</strong> / <strong>To</strong> तारखा खालील प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>AI</strong>, <strong>रिफ्रेश</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट</strong> आणि <strong>शेअर</strong> बटणे आहेत.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा आणि ॲमिटी नोएडाचे ॲनालिटिक्स पेज निवडा. ग्रॅन्युलॅरिटी, प्रीसेट आणि तारखा प्रत्येक विजेट चालवतात, आणि रिफ्रेश व सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'सारांश', title: 'संपूर्ण प्लांट एका ओळीत',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) सर्वात आधी <strong>Plant Summary (Design- 1200 KLD)</strong>: <strong>Energy Consumption</strong> वाढत <strong>1249.5 kWh</strong> पर्यंत, आणि <strong>Outlet Quality Parameters (OCEMS)</strong> — COD <strong>23.9</strong>, TSS <strong>14.45</strong>, pH <strong>7.13</strong>, BOD <strong>3.7</strong>, सर्व मर्यादेत. टाइल्समध्ये <strong>STP इनलेट 380.11 KL</strong>, MBR-1 परमिएट <strong>458</strong>, MBR-2 <strong>124</strong>, एकूण परमिएट <strong>582 KL</strong>, सॉफ्ट वॉटर <strong>40 KL</strong> आणि स्लज ट्रान्सफर <strong>37.84 KLD</strong>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा — सर्वात वर प्लांट समरी ऊर्जा, OCEMS मधून आउटलेट क्वालिटी — चारही मर्यादेत — आणि इनलेट, परमिएट, सॉफ्ट वॉटर व स्लज फ्लोच्या टाइल्स दाखवते.",
        },
        {
          label: 'विजेट', title: 'कोणतेही विजेट उघडा',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) कोणत्याही विजेटवर होव्हर करा: <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>Choose chart</strong> (टेबल किंवा लाइन / बार ग्राफ), <strong>एडिट</strong> आणि <strong>इन्फो</strong>. एक्सपँड केल्यावर OCEMS चार्टला वेळेचा अक्ष आणि <strong>Reset Zoom</strong> मिळतो; लेजेंडवर क्लिक करून सिरीज लपवा — इथे फक्त <strong>Treated Water COD</strong> उरला आहे, <strong>&lt; 50 ppm</strong> च्या तुलनेत <strong>23.9</strong>.",
          voice: "साइडबारमधून डॅशबोर्डवर, कोणत्याही विजेटवर होव्हर करून ते डाउनलोड, एक्सपँड किंवा टेबलमध्ये बदला. एक्सपँड करून लेजेंडने सिरीज लपवा — इथे फक्त COD उरला आहे, मर्यादेखाली स्थिर.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतीही ग्रॅन्युलॅरिटी',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) तारखांवर क्लिक करून रेंज पिकर उघडा: <strong>Today</strong> पासून <strong>Last 6 Months</strong> पर्यंत प्रीसेट किंवा <strong>Custom</strong>, <strong>12 / 24 Hour</strong> वेळ फॉरमॅट, रोजच्या वेळ-स्लॉटसाठी <strong>Smart Hours</strong>, आणि बदलणारी ग्रॅन्युलॅरिटी — <strong>Last 3 Months</strong> साठी <strong>Weeks</strong> किंवा <strong>Months</strong>. <strong>Apply Selection</strong> पेज पुन्हा काढते: 1 ऑगस्टपासून इनलेट <strong>60,973.40 KL</strong> आणि सॉफ्ट वॉटर <strong>18,870 KL</strong>.",
          voice: "साइडबारमधून डॅशबोर्डवर, तारखांवर क्लिक करा — प्रीसेट, कस्टम रेंज, बारा किंवा चोवीस तासांची वेळ आणि स्मार्ट अवर्स. मागील तीन महिने आठवड्यानुसार निवडून अप्लाय करा, आणि प्रत्येक विजेट पुन्हा काढले जाते.",
        },
        {
          label: 'प्रायमरी', title: 'प्रायमरी ट्रीटमेंट',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) <strong>Primary Treatment</strong> पर्यंत स्क्रोल करा: <strong>STP - 3 Level of Collection Tank</strong> <strong>65%</strong>, हिरव्या पट्ट्यात <strong>Collection Outlet Pressure</strong> <strong>4.5 bar</strong>, <strong>Bar Screen Choking</strong> <strong>25%</strong>, <strong>Equalization tank Level</strong> <strong>82.56%</strong>, आणि दर तासाचा <strong>EQT outlet Flow</strong>.",
          voice: "साइडबारमधून डॅशबोर्डवर, प्रायमरी ट्रीटमेंटपर्यंत स्क्रोल करा: कलेक्शन टँक लेव्हल, पट्ट्यातील आउटलेट प्रेशर, बार स्क्रीन चोकिंग, इक्वलायझेशन टँक आणि त्याचा आउटलेट फ्लो.",
        },
        {
          label: 'एरेशन', title: 'एरेशन आणि MBR टँक',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) <strong>Secondary Treatment</strong> ची सुरुवात <strong>DO of Aeration tank-1</strong> आणि <strong>tank-2</strong> ने होते, संदर्भ <strong>1.5–2.5 ppm</strong> — या कालावधीत टँक-1 <strong>0</strong> आणि टँक-2 <strong>0.92</strong>, दोन्ही मर्यादेखाली. मग <strong>MBR tank level</strong> (MBR-1 <strong>91.83%</strong>, MBR-2 <strong>67.54%</strong>) आणि <strong>Volume of Effluent in MBR tanks</strong>: 50 पैकी <strong>46.16</strong> आणि <strong>34.45 KL</strong>.",
          voice: "साइडबारमधून डॅशबोर्डवर, सेकंडरी ट्रीटमेंट दोन्ही एरेशन टँकच्या विरघळलेल्या ऑक्सिजनने सुरू होते — इथे दोन्ही मर्यादेखाली — मग प्रत्येक एम बी आर टँकची लेव्हल आणि व्हॉल्यूम.",
        },
        {
          label: 'MBR', title: 'प्रत्येक MBR ट्रेन, आणि तिचा फ्लक्स',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) प्रत्येक MBR ट्रेनची एक ओळ आहे: <strong>Trans-Membrane Pressure</strong> (संदर्भ &lt; 0.5 bar), <strong>Permeate Flow</strong>, <strong>Valve Open Status</strong> आणि <strong>Cycle Status</strong> (प्रोसेस, बॅकवॉश, रेस्ट, मेंटेनन्स). कालावधीच्या शेवटी MBR-2 चा परमिएट फ्लो <strong>0</strong> होतो. खाली: <strong>Aeration Blower</strong> आणि <strong>Permeate Pumps VFD Frequency</strong>, <strong>Each Stream MBR Flow</strong>, आणि फ्लक्स — MBR-1 <strong>20.17</strong>, MBR-2 <strong>24.25 LMH</strong> (संदर्भ 20–30).",
          voice: "साइडबारमधून डॅशबोर्डवर, प्रत्येक एम बी आर ट्रेन प्रेशर, परमिएट फ्लो, व्हॉल्व्ह आणि सायकल दाखवते — एम बी आर 2 चा फ्लो शेवटी शून्य होतो. खाली ब्लोअर व पंप फ्रिक्वेन्सी आणि फ्लक्स आहेत, दोन्ही मर्यादेत.",
        },
        {
          label: 'टर्शियरी', title: 'टर्शियरी ट्रीटमेंट आणि आउटलेट क्वालिटी',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) <strong>Tertiary Treatment</strong> मध्ये <strong>TWT and SWT Level</strong> (<strong>88.21%</strong> आणि <strong>15.93%</strong>), <strong>Softener Outlet Flow</strong>, आणि STP आउटलेट <strong>pH 7.13</strong> (6.5–8.5), <strong>COD 23.9</strong> (&lt; 50), <strong>BOD 3.7</strong> (&lt; 10) आणि <strong>TSS 14.45</strong> (&lt; 20), ट्रीटेड वॉटर टँकमध्ये <strong>220.70 KL</strong> (संदर्भ 250).",
          voice: "साइडबारमधून डॅशबोर्डवर, टर्शियरी ट्रीटमेंट ट्रीटेड आणि सॉफ्ट वॉटर टँक, सॉफ्टनर फ्लो, आणि आउटलेट pH, COD, BOD व TSS दाखवते, सर्व मर्यादेत.",
        },
        {
          label: 'स्लज', title: 'स्लज ट्रीटमेंट',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) <strong>Sludge Treatment and Dosing tank</strong> मध्ये MBR-1 आणि MBR-2 कडून <strong>Sludge Transfer Flow</strong>, <strong>Sludge Holding Tank Level</strong> (<strong>67.56%</strong>), <strong>Sludge wasting valve status</strong> आणि स्लज फीड पंपांसह <strong>Screw Press Running Hours</strong> दिसतात.",
          voice: "साइडबारमधून डॅशबोर्डवर, स्लज विभाग ट्रान्सफर फ्लो, होल्डिंग टँक लेव्हल, वेस्टिंग व्हॉल्व्ह आणि स्क्रू प्रेसचे रनिंग तास दाखवतो.",
        },
        {
          label: 'उपकरणे', title: 'रनिंग तास आणि रनिंग स्टेटस',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) <strong>Equipment Performance and Automation Status</strong> ची सुरुवात <strong>Equipment Running Hours</strong> ने होते — Collection Blower-1 <strong>2.42</strong>, Blower-2 <strong>2.48</strong>, Air Blower for EQT &amp; SHT-1 <strong>4.13</strong>, Mechanical Screen Chamber <em>No Data Available</em>. मग प्रत्येक गटाचा ऑन/ऑफ चार्ट (1 = ON): कलेक्शन ब्लोअर, रिॲक्टर सीवेज पंप, ऑइल स्क्रॅपर, रोटरी ड्रम, रॉ सीवेज ट्रान्सफर, एरेशन व MBR ब्लोअर, स्लज रीसर्क्युलेशन, परमिएट, डोसिंग आणि ब्लॉक ट्रान्सफर पंप.",
          voice: "साइडबारमधून डॅशबोर्डवर, इक्विपमेंट परफॉर्मन्स प्रत्येक मशीनचे रनिंग तास, मग ब्लोअर आणि पंपांच्या प्रत्येक गटाचा ऑन-ऑफ चार्ट दाखवते.",
        },
        {
          label: 'ऑटोमेशन', title: 'ऑटो, ट्रिप आणि बॅकवॉश',
          body: "डॅशबोर्डवर (साइडबार → <strong>Dashboard</strong>) विभागाच्या शेवटी STP-3 सह प्रत्येक पंप गटाचा <strong>Auto Status (1 = AUTO)</strong>, <strong>Trip Status (1 = TRIP)</strong> — प्रत्येक ब्लोअर आणि पंप <strong>0.00</strong> वर — <strong>MBR-1</strong> आणि <strong>MBR-2 backwash</strong>, आणि <strong>0.00</strong> वर <strong>Flooding Sensor</strong> आहे.",
          voice: "साइडबारमधून डॅशबोर्डवर, ऑटो स्टेटस दाखवते की कोणते पंप ऑटोमॅटिकवर आहेत, ट्रिप स्टेटस पूर्णपणे स्वच्छ आहे, आणि बॅकवॉश व फ्लडिंग सेन्सर पेज पूर्ण करतात.",
        },
        {
          label: 'इनसाइट्स', title: 'इनसाइट्स: कशाकडे लक्ष द्यायचे',
          body: "साइडबारमधून <strong>Insight List</strong> उघडा. काउंटर <strong>59,098</strong> इनसाइट्स, <strong>17 Open Alarms</strong>, <strong>44,887 Closed Alarms</strong> आणि <strong>14,194 Achievements</strong> दाखवतात; वर्कस्पेस, ॲसेट, प्रकार, प्राधान्य किंवा वेळेनुसार फिल्टर करा, किंवा <strong>Create Insight</strong> वापरा. यादीत सर्वात वर <em>MBR-2 Permeate pumps are running but flowmeter is showing 0</em> आणि <em>MBR-2 Permeate transfer pumps are running in manual mode</em> आहेत.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. काउंटर उघडे अलार्म, बंद अलार्म आणि यश दाखवतात, आणि यादीत सर्वात वर एम बी आर 2 चे परमिएट पंप आहेत.",
        },
        {
          label: 'इनसाइट', title: 'एक इनसाइट, सविस्तर',
          body: "साइडबारमधून <strong>Insight List</strong> उघडा आणि एखाद्या इनसाइटवर क्लिक करा. त्यात <strong>Description</strong>, <strong>Details</strong> — परमिएट पंप चालू असताना फ्लोमीटर 0 दाखवतो, बहुधा फ्लोमीटरमध्ये दोष — <strong>RCA</strong> आणि <strong>Comments</strong> आहेत. बॅज सांगतात की ते दर <strong>2.05 दिवसांनी</strong> पुन्हा येते आणि <strong>210 वेळा</strong> उघडले आहे; <strong>Mark Insight Closed</strong> ने ते बंद करा.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडून एखाद्या इनसाइटवर क्लिक करा — वर्णन, तपशील, मूळ कारण आणि कमेंट्स, सोबत ते किती वेळा येते आणि ते बंद करण्याचे बटण.",
        },
        {
          label: 'डेटा इनपुट', title: 'मॅन्युअल रीडिंग एका ठिकाणी',
          body: "साइडबारमधून <strong>Data Input</strong> उघडा. प्रत्येक सेन्सर ओळीत <strong>Ranges</strong>, <strong>Enter Value</strong> बॉक्स (किंवा <strong>YES / NO</strong>), <strong>Frequency</strong>, <strong>Last Value</strong> आणि <strong>Status</strong> आहे — जसे दिवसातून दोनदा <em>SV 30 Water Quality Aeration Tank-1</em>, किंवा महिन्यातून एकदा <em>Under Maintenance Air Blower for Aeration Tank 1</em>. <strong>Entry Date &amp; Time</strong> सेट करा, किंवा <strong>Upload File</strong> वापरा.",
          voice: "साइडबारमधून डेटा इनपुट उघडून मॅन्युअल रीडिंग नोंदवा — प्रत्येक ओळीत रेंज, किती वेळा द्यायचे, शेवटचे मूल्य आणि स्टेटस आहे.",
        },
        {
          label: 'टास्क', title: 'काम, सोपवलेले आणि ट्रॅक केलेले',
          body: "साइडबारमधून <strong>Task List</strong> उघडा. <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> आणि <strong>Completion Status</strong> ने फिल्टर करा, किंवा <strong>Add Task</strong> करा. <strong>Pending</strong> यादी <strong>High</strong> प्राधान्यावर <em>Check raw sewage pumps for choking</em> आणि <em>Stop STP inlet flow or bypass the excess water</em> ने सुरू होते; खाली Medium कामे आहेत, जसे <em>Start rotary drum screen</em>, <em>Check permeate transfer pumps for choking</em> आणि वारंवार येणारे <em>Perform Maintenance Cleaning of MBR</em>, प्रत्येकासोबत प्लांट, स्किल आणि स्टेटस.",
          voice: "साइडबारमधून टास्क लिस्ट उघडा — प्राधान्य आणि स्किलनुसार प्रलंबित काम, जसे रॉ सीवेज पंपांची तपासणी — आणि स्वतःचे टास्क जोडा.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्लांट विभागवार पाहण्यासाठी <strong>Dashboard</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>Insight List</strong>. मॅन्युअल रीडिंगसाठी <strong>Data Input</strong>. चालू कामासाठी <strong>Task List</strong>. चारही साइडबारमध्ये एका क्लिकवर.",
          voice: "प्लांटसाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी इनसाइट लिस्ट, रीडिंगसाठी डेटा इनपुट, आणि कामासाठी टास्क लिस्ट — चारही साइडबारमध्ये एका क्लिकवर.",
        },
      ],
    },
  },
};

export default lesson;
