import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-britannia-sikandarpur-dashboard`;

/**
 * Demo — Britannia Sikandarpur (BIL Sikanderpur), platform tour.
 * (hidden module-demos)
 *
 * Built from the 3:28 recording uploaded 2026-11-27 (Content Studio job
 * 6bc16a2e, demo_style=overview, no notes). New demo — no earlier Britannia
 * demo.
 *
 * The recording: Inventory (eight chemicals, all flagged) → Tickets (counters,
 * category split, list, one ticket opened) → side menu → Dashboard (empty —
 * "no analytics page configured") → BIL Sikanderpur → BIL Sikanderpur
 * Analytics scrolled top to bottom (Water Quantity and Availability, Inlet and
 * Outlet Water Quality, Biological Process Health, Energy Consumption,
 * Equipment Performance and Maintenance) → back to the top: an expanded tank
 * chart with series toggled off and a hover tooltip, Choose chart → Table /
 * Bar Graph / Line Graph with the Save Current View bar, the Granularity and
 * quick-range dropdowns, the range picker (12/24 hour, Smart Hours, Last 6
 * Months → Weeks / Months, Custom) and a custom weekly window applied.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat chart ground, in-frame clones on menu rows, table rows and card gaps,
 * cross-frame patches on the page header and the expanded chart).
 *
 * Judgement calls:
 *  - The plant's Dashboard menu entry opens an empty page ("You don't have
 *    any analytics page configured"), so it is not toured; BIL Sikanderpur
 *    Analytics is presented as the plant's home page.
 *  - The recording starts on Inventory, but the tour leads with the menu and
 *    the analytics page (navigation first), then Inventory and Tickets.
 *  - Maintenance appears in the menu only (never opened) — named, not shown.
 *  - Readings the window shows as zero, NaN or "No Data Available" (energy,
 *    SV-30, stage-wise BOD, treated-water pH) are described as such; the
 *    flat pH line is tied to the open "pH sensor not working" ticket and the
 *    above-reference BOD to the BOD ticket, both visible in the recording.
 *  - The expanded-chart frame keeps its tooltip (27 Nov 09:54, Post DAF
 *    30.87); a sliver of the pointer at the tooltip's left edge was patched.
 */
const lesson: Lesson = {
  id: 'demo-britannia-sikandarpur-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 15,
  estimatedMinutes: 3,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    quantity: `${BASE}/quantity.jpg`,
    expand: `${BASE}/expand.jpg`,
    charttype: `${BASE}/charttype.jpg`,
    flows: `${BASE}/flows.jpg`,
    volumes: `${BASE}/volumes.jpg`,
    quality: `${BASE}/quality.jpg`,
    tss: `${BASE}/tss.jpg`,
    bio: `${BASE}/bio.jpg`,
    hours: `${BASE}/hours.jpg`,
    blowers: `${BASE}/blowers.jpg`,
    dosing: `${BASE}/dosing.jpg`,
    quickrange: `${BASE}/quickrange.jpg`,
    picker: `${BASE}/picker.jpg`,
    custom: `${BASE}/custom.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.9%', height: '43%' },
      cursor: [
        { at: 0, x: 3.1, y: 13.5 },
        { at: 0.2, x: 3.1, y: 20.2 },
        { at: 0.35, x: 2.7, y: 27 },
        { at: 0.5, x: 4.7, y: 33.8 },
        { at: 0.68, x: 5.1, y: 40.7 },
        { at: 0.85, x: 7.8, y: 47.6, click: true },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every widget',
      spotlight: { top: '10%', left: '1.6%', width: '96.8%', height: '22.4%' },
      cursor: [
        { at: 0, x: 10.9, y: 25.9 },
        { at: 0.2, x: 46.7, y: 25.9 },
        { at: 0.32, x: 55.1, y: 25.9 },
        { at: 0.44, x: 65.6, y: 25.9 },
        { at: 0.56, x: 82, y: 25.9 },
        { at: 0.7, x: 75.9, y: 14.3 },
        { at: 0.8, x: 80.9, y: 14.3 },
        { at: 0.88, x: 85.9, y: 14.3 },
        { at: 0.96, x: 90.9, y: 14.3 },
      ],
    },
    // S3 — Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'quantity', caption: 'Every tank, every flowmeter',
      spotlight: { top: '40.4%', left: '2%', width: '96%', height: '51.8%' },
      cursor: [
        { at: 0, x: 20.3, y: 59.8 },
        { at: 0.25, x: 46.1, y: 62.3 },
        { at: 0.45, x: 61.7, y: 65.3 },
        { at: 0.65, x: 93, y: 58.9 },
        { at: 0.85, x: 44.9, y: 43.1 },
      ],
    },
    // S4 — expanded chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read any point',
      spotlight: { top: '14.3%', left: '5.1%', width: '90%', height: '70.7%' },
      cursor: [
        { at: 0, x: 31.3, y: 25.1 },
        { at: 0.18, x: 48.8, y: 25.1 },
        { at: 0.38, x: 47.3, y: 43.4 },
        { at: 0.6, x: 56.6, y: 67.3 },
        { at: 0.8, x: 88.6, y: 17 },
        { at: 0.93, x: 94.2, y: 17 },
      ],
    },
    // S5 — Choose chart + Save Current View
    {
      mode: 'detail', screenshot: 'charttype', caption: 'Table, bar or line — then save the view',
      spotlight: { top: '40.4%', left: '2%', width: '23.4%', height: '51.8%' },
      cursor: [
        { at: 0, x: 20.8, y: 43.1, click: true },
        { at: 0.25, x: 23.4, y: 59.3 },
        { at: 0.45, x: 23.4, y: 78.6 },
        { at: 0.65, x: 12.5, y: 94.3 },
        { at: 0.8, x: 77.4, y: 94.3 },
        { at: 0.92, x: 87.2, y: 94.3 },
      ],
    },
    // S6 — flows
    {
      mode: 'detail', screenshot: 'flows', caption: 'Flow in, flow out',
      spotlight: { top: '36.5%', left: '1.8%', width: '96.2%', height: '51.5%' },
      cursor: [
        { at: 0, x: 12.5, y: 38.7 },
        { at: 0.2, x: 11.3, y: 57.9 },
        { at: 0.38, x: 22.5, y: 55.7 },
        { at: 0.55, x: 37.5, y: 62 },
        { at: 0.72, x: 61.7, y: 60.6 },
        { at: 0.88, x: 85.9, y: 62 },
      ],
    },
    // S7 — water volume in tanks + flowmeter tiles
    {
      mode: 'detail', screenshot: 'volumes', caption: 'Volumes and totals at a glance',
      spotlight: { top: '33.2%', left: '26.6%', width: '59.2%', height: '50.6%' },
      cursor: [
        { at: 0, x: 33.6, y: 35.4 },
        { at: 0.18, x: 68.4, y: 45 },
        { at: 0.32, x: 68.4, y: 57.9 },
        { at: 0.46, x: 68.4, y: 77.3 },
        { at: 0.62, x: 58.6, y: 43.1 },
        { at: 0.76, x: 66.4, y: 47.1 },
        { at: 0.9, x: 70.7, y: 70 },
      ],
    },
    // S8 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality against its reference',
      spotlight: { top: '29%', left: '1.8%', width: '96.2%', height: '51.4%' },
      cursor: [
        { at: 0, x: 6.3, y: 33.7 },
        { at: 0.15, x: 21.1, y: 44.6 },
        { at: 0.3, x: 23.5, y: 63.6 },
        { at: 0.45, x: 47.9, y: 57.1 },
        { at: 0.6, x: 60.9, y: 50.5 },
        { at: 0.74, x: 70.4, y: 58.2 },
        { at: 0.88, x: 94.6, y: 45.8 },
      ],
    },
    // S9 — TSS and pH
    {
      mode: 'detail', screenshot: 'tss', caption: 'Inside or outside the band',
      spotlight: { top: '19.4%', left: '2%', width: '96%', height: '52%' },
      cursor: [
        { at: 0, x: 10.2, y: 22.7 },
        { at: 0.2, x: 23.4, y: 30.3 },
        { at: 0.38, x: 20.6, y: 40.1 },
        { at: 0.55, x: 41.6, y: 51.7 },
        { at: 0.75, x: 70, y: 44.4 },
        { at: 0.9, x: 86.5, y: 44.4 },
      ],
    },
    // S10 — Biological Process Health + Energy
    {
      mode: 'detail', screenshot: 'bio', caption: 'Biology and energy',
      spotlight: { top: '19.8%', left: '1.8%', width: '84.6%', height: '79.5%' },
      cursor: [
        { at: 0, x: 10.2, y: 23.1 },
        { at: 0.22, x: 34.8, y: 54.4 },
        { at: 0.42, x: 56.3, y: 50.5 },
        { at: 0.6, x: 80.5, y: 33.7 },
        { at: 0.78, x: 9.4, y: 76.4 },
        { at: 0.92, x: 50, y: 94.3 },
      ],
    },
    // S11 — Equipment running hours + pump status
    {
      mode: 'detail', screenshot: 'hours', caption: 'Running hours, pump by pump',
      spotlight: { top: '16.6%', left: '2%', width: '96%', height: '82.8%' },
      cursor: [
        { at: 0, x: 8.8, y: 19.5 },
        { at: 0.14, x: 23.1, y: 24.2 },
        { at: 0.28, x: 23.4, y: 37.4 },
        { at: 0.42, x: 47.2, y: 43.3 },
        { at: 0.56, x: 71.3, y: 43.3 },
        { at: 0.68, x: 95.5, y: 41.6 },
        { at: 0.82, x: 23, y: 87.5 },
        { at: 0.93, x: 35.2, y: 90.9 },
      ],
    },
    // S12 — blowers, pressure, filtration
    {
      mode: 'detail', screenshot: 'blowers', caption: 'Blowers, pressure and filtration',
      spotlight: { top: '17%', left: '1.8%', width: '96.2%', height: '82.4%' },
      cursor: [
        { at: 0, x: 12.5, y: 42.1 },
        { at: 0.18, x: 37.5, y: 33.7 },
        { at: 0.32, x: 46.5, y: 51.7 },
        { at: 0.47, x: 61.7, y: 42.1 },
        { at: 0.6, x: 85.9, y: 42.1 },
        { at: 0.76, x: 12.5, y: 73.1 },
        { at: 0.9, x: 85.9, y: 84.2 },
      ],
    },
    // S13 — dosing, valves, auto/manual, trips
    {
      mode: 'detail', screenshot: 'dosing', caption: 'Dosing, valves, auto and trips',
      spotlight: { top: '15%', left: '2%', width: '96%', height: '84%' },
      cursor: [
        { at: 0, x: 11.7, y: 18.5 },
        { at: 0.15, x: 40.6, y: 42.1 },
        { at: 0.28, x: 62.5, y: 42.1 },
        { at: 0.4, x: 95.3, y: 39.4 },
        { at: 0.56, x: 18, y: 84.2 },
        { at: 0.72, x: 50, y: 84.2 },
        { at: 0.88, x: 82, y: 84.2 },
      ],
    },
    // S14 — granularity + quick ranges
    {
      mode: 'detail', screenshot: 'quickrange', caption: 'Quick ranges in one click',
      spotlight: { top: '20.2%', left: '42.6%', width: '18%', height: '43.8%' },
      cursor: [
        { at: 0, x: 46.1, y: 25.9 },
        { at: 0.2, x: 55.1, y: 25.9 },
        { at: 0.35, x: 52.9, y: 32.8 },
        { at: 0.5, x: 53.3, y: 42.6 },
        { at: 0.62, x: 53.3, y: 47.1 },
        { at: 0.74, x: 53.3, y: 51.7 },
        { at: 0.88, x: 53.3, y: 61.1 },
      ],
    },
    // S15 — range picker
    {
      mode: 'detail', screenshot: 'picker', caption: 'Any window, any resolution',
      spotlight: { top: '6.7%', left: '15%', width: '71.3%', height: '84%' },
      cursor: [
        { at: 0, x: 23.1, y: 17.2 },
        { at: 0.14, x: 56.9, y: 22.6 },
        { at: 0.26, x: 63.8, y: 22.6 },
        { at: 0.38, x: 31.3, y: 31 },
        { at: 0.5, x: 18.5, y: 43.1 },
        { at: 0.62, x: 19.1, y: 61.6 },
        { at: 0.72, x: 19.1, y: 67.7 },
        { at: 0.82, x: 53.6, y: 45.3 },
        { at: 0.94, x: 77.7, y: 85.2, click: true },
      ],
    },
    // S16 — custom weekly window applied
    {
      mode: 'detail', screenshot: 'custom', caption: 'Six months, week by week',
      spotlight: { top: '19.5%', left: '48.8%', width: '49%', height: '12.5%' },
      cursor: [
        { at: 0, x: 52, y: 25.9 },
        { at: 0.15, x: 59.1, y: 25.9 },
        { at: 0.3, x: 67.1, y: 25.9 },
        { at: 0.45, x: 82.1, y: 25.9 },
        { at: 0.62, x: 12.5, y: 61.6 },
        { at: 0.78, x: 94.4, y: 77.1 },
        { at: 0.9, x: 77.5, y: 94.3 },
      ],
    },
    // S17 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock and consumption',
      spotlight: { top: '33%', left: '1.5%', width: '97%', height: '67%' },
      cursor: [
        { at: 0, x: 23.4, y: 21.2 },
        { at: 0.15, x: 3.8, y: 51.2 },
        { at: 0.28, x: 41.9, y: 51.2 },
        { at: 0.4, x: 53.8, y: 51.2 },
        { at: 0.55, x: 78.1, y: 51.2 },
        { at: 0.68, x: 91, y: 51.2 },
        { at: 0.8, x: 41.9, y: 93.9 },
        { at: 0.92, x: 90.9, y: 21.2 },
      ],
    },
    // S18 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '17.5%', left: '1.8%', width: '96.4%', height: '18%' },
      cursor: [
        { at: 0, x: 14.1, y: 23.2 },
        { at: 0.15, x: 18.8, y: 29.5 },
        { at: 0.28, x: 42.2, y: 23.2 },
        { at: 0.42, x: 62.5, y: 25.3 },
        { at: 0.55, x: 85.9, y: 25.3 },
        { at: 0.7, x: 18.8, y: 43.1 },
        { at: 0.8, x: 23.9, y: 46.8 },
        { at: 0.92, x: 93.2, y: 14.5 },
      ],
    },
    // S19 — one ticket opened
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '12.6%', left: '9.8%', width: '81%', height: '76%' },
      cursor: [
        { at: 0, x: 27.5, y: 18 },
        { at: 0.15, x: 15, y: 33.7 },
        { at: 0.28, x: 18.8, y: 57.9 },
        { at: 0.42, x: 25, y: 71.4 },
        { at: 0.58, x: 54.8, y: 31 },
        { at: 0.7, x: 65, y: 52.5 },
        { at: 0.82, x: 62.5, y: 64.3 },
        { at: 0.94, x: 86.9, y: 81.8 },
      ],
    },
    // S20 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.9%', height: '43%' },
      cursor: [
        { at: 0, x: 7.8, y: 47.6 },
        { at: 0.3, x: 3.1, y: 20.2 },
        { at: 0.5, x: 2.7, y: 27 },
        { at: 0.75, x: 5.1, y: 40.7 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Britannia Sikandarpur,<br><em>the whole plant on one page.</em>',
      subtitle:
        'A quick tour of your platform — the BIL Sikanderpur analytics page from flows to equipment, the date controls, inventory and tickets — and how to move between them.',
      chapter: 'Demo · Britannia Sikandarpur',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "The <strong>menu icon</strong> opens the side navigation: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, and <strong>BIL Sikanderpur</strong>, which expands to <strong>Maintenance</strong> and <strong>BIL Sikanderpur Analytics</strong> — the page that tracks the whole plant. The menu icon sits at the top left of every screen; each step below gives the sidebar path to its page.",
          voice: "The menu opens every page — inventory, tickets, and under B I L Sikanderpur, the maintenance and analytics pages for your plant. Tap the menu icon at the top left to open the sidebar.",
        },
        {
          label: 'Controls', title: 'The controls that drive every widget',
          body: "<strong>Sidebar → BIL Sikanderpur → BIL Sikanderpur Analytics</strong>. <strong>BIL Sikanderpur Analytics</strong> opens on one bar: the <strong>Page</strong> selector (<strong>Dashboard page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit the <strong>AI assistant</strong>, <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "From the sidebar, open B I L Sikanderpur, then its analytics page. On the analytics page, the page selector, granularity and date range drive every widget. Refresh, download and settings sit top right.",
        },
        {
          label: 'Quantity', title: 'Every tank, every flowmeter',
          body: "<strong>Water Quantity and Availability</strong> starts with tank levels: before SMAR — <strong>Pre-DAF</strong> <strong>95.9%</strong>, <strong>Post DAF</strong> <strong>31.16%</strong>, <strong>Circular Sludge Sump</strong> <strong>100%</strong> — and after SMAR — <strong>Chlorine Contact Tank</strong> <strong>79.32%</strong>, <strong>Treated Water Tank</strong> <strong>25.12%</strong>. Then the <strong>Excess Sludge</strong> and <strong>Inlet Flowmeter</strong> totals (communal water <strong>35.09 KL</strong>). A negative reading, like the SMAR Buffer Tank's, usually means a level sensor to check.",
          voice: "Water quantity opens with every tank level, before and after the SMAR, then the sludge and inlet flowmeter totals.",
        },
        {
          label: 'Expand', title: 'Open a chart, read any point',
          body: "<strong>Expand</strong> any widget to full size. Click a legend entry to hide a series — here only <strong>Post DAF</strong> is left — and hover a point for its time, value and <strong>Aggregation Type</strong> (<strong>27 Nov 09:54 am</strong>, <strong>30.87</strong>, <strong>Raw</strong>). Drag to zoom; <strong>Reset Zoom</strong> returns.",
          voice: "Expand any chart, hide the series you don't need, and hover a point to read its exact value and time.",
        },
        {
          label: 'Chart type', title: 'Table, bar or line — then save the view',
          body: "Hover a widget for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>edit</strong> and <strong>info</strong>. <strong>Choose chart</strong> switches it to a <strong>Table</strong> (Pre-DAF <strong>95.90</strong>, Circular Sludge Sump <strong>100.00</strong>), a <strong>Bar Graph</strong> or back to a <strong>Line Graph</strong>. <strong>Save Current View</strong> then keeps it — <strong>Save</strong>, or <strong>Save As</strong> a new view.",
          voice: "Switch any widget to a table, bar or line graph, then save the current view so it opens that way next time.",
        },
        {
          label: 'Flows', title: 'Flow in, flow out',
          body: "The next row charts the flows: <strong>Inlet Flowmeter (KL/hr)</strong> for the technical sump and communal water — peaking at <strong>8.69</strong> — then <strong>Outlet Flowmeter</strong> and <strong>Outlet Flow</strong> for irrigation and flushing, and <strong>DAF and SMAR Flow</strong>.",
          voice: "Next come the flows — inlet flow from the technical sump and communal water, outlet flow to irrigation and flushing, and the D A F and SMAR feeds.",
        },
        {
          label: 'Volumes', title: 'Volumes and totals at a glance',
          body: "<strong>Water Volume in Tanks</strong> lists each tank against its capacity — <strong>Pre DAF Tank (25.15 KL)</strong> <strong>24.12</strong>, <strong>Clarifier Water Tank (30.8 KL)</strong> <strong>24.43</strong>, <strong>Treated Water Tank</strong> <strong>7.74</strong>. Beside it, KPI tiles total each flowmeter: <strong>Communal</strong> <strong>35.09</strong>, with Technical Sump, Irrigation and Flushing, DAF Feed and SMAR Buffer Tank at <strong>0.00</strong> in this window.",
          voice: "A table gives the water volume in every tank against its capacity, and tiles total each flowmeter for the window.",
        },
        {
          label: 'Quality', title: 'Quality against its reference',
          body: "<strong>Inlet and Outlet Water Quality</strong> opens with <strong>Stage wise BOD</strong> (Treated Water BOD <strong>32.40</strong>; other stages show No Data Available) and <strong>Post DAF pH</strong>. <strong>Treated Water COD</strong> ends at <strong>98.05</strong>, well inside its 250 ppm reference, while <strong>Treated Water BOD</strong> ends at <strong>32.24</strong>, just above its 30 ppm limit — the same alert that raised a ticket.",
          voice: "Quality charts carry their reference — treated C O D sits well inside its limit, while B O D ends just above thirty, the same alert that raised a ticket.",
        },
        {
          label: 'Bands', title: 'Inside or outside the band',
          body: "Each chart is shaded with its band. <strong>Treated Water TSS</strong> ends at <strong>23.69</strong>, comfortably under its 100 ppm reference. <strong>Treated Water pH</strong> reads a flat <strong>0</strong> against its 6.5–8.5 band — the pH sensor itself, which has an open ticket.",
          voice: "T S S sits comfortably in its band. The treated water pH reads a flat zero — that's the pH sensor, which already has an open ticket.",
        },
        {
          label: 'Biology', title: 'Biology and energy',
          body: "<strong>Biological Process Health</strong> charts <strong>Aeration Tank-1 DO</strong> — <strong>1.11</strong>, below its 1.5–2.5 ppm reference — and <strong>Aeration Tank-2 DO</strong>, with an <strong>SV-30</strong> tile (No Data Available in this window). <strong>Energy Consumption</strong> follows with a KW chart and an <strong>Energy per KL</strong> tile, which reads NaN until energy data comes in.",
          voice: "Biological health tracks dissolved oxygen in both aeration tanks — tank one runs a little low — followed by energy and energy per kilolitre.",
        },
        {
          label: 'Equipment', title: 'Running hours, pump by pump',
          body: "<strong>Equipment Performance and Maintenance</strong> opens with <strong>Equipment Running Hours</strong> — <strong>Pnematic Valve-4</strong> and <strong>Solenoid Valve-1</strong> <strong>23.78</strong>, the intermediate clarifier's excess sludge pump <strong>0.25</strong> — then a status chart for each pump: <strong>DAF Feed</strong>, <strong>Post DAF Transfer</strong>, <strong>DAF Sludge</strong>, <strong>DAF High Pressure</strong> and the cycling <strong>SMAR Feed Pumps</strong> (1 = operating).",
          voice: "Equipment opens with running hours for every pump and valve, then an on-off chart for each pump — D A F feed, transfer, sludge, high pressure and SMAR feed.",
        },
        {
          label: 'Blowers', title: 'Blowers, pressure and filtration',
          body: "Further down: <strong>Blowers</strong> alternating between Blower-1 and Blower-2, <strong>PSF Pressure</strong> (<strong>0.04</strong>, under its 2.5 kg/cm² reference), <strong>Filtrate Pump</strong> and <strong>Filter Feed Pump</strong>, then <strong>Filtered Water Reuse</strong>, <strong>SMAR Sludge</strong> and <strong>DAF Sludge</strong> pumps and <strong>Blower Header Pressure</strong> against its 0.6 kg/cm² reference.",
          voice: "Then the blowers taking turns, filter pressure against its limit, the filtration and reuse pumps, and blower header pressure.",
        },
        {
          label: 'Dosing', title: 'Dosing, valves, auto and trips',
          body: "The page closes with <strong>Caustic</strong>, <strong>Chlorine</strong> and <strong>Alkaline</strong> dosing pumps, the <strong>Poly Dosing Tank Agitator</strong>, <strong>Solenoid</strong> and <strong>Pneumatic Valves</strong>, and two plant-wide charts: <strong>Auto Manual status</strong> (1 = Auto) and <strong>Trip Status</strong> (1 = Trip) for every pump.",
          voice: "Last come the dosing pumps, the agitator and valves, and two charts showing which pumps are in auto and which have tripped.",
        },
        {
          label: 'Quick range', title: 'Quick ranges in one click',
          body: "<strong>Granularity</strong> switches between <strong>Hours</strong> and <strong>Days</strong>. The range dropdown jumps to <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, <strong>Last 3</strong>, <strong>7</strong>, <strong>10</strong> or <strong>30 Days</strong> — every widget redraws.",
          voice: "Granularity switches between hours and days, and the range dropdown jumps to today, yesterday, or the last three to thirty days.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker adds <strong>Last 3 Months</strong>, <strong>Last 6 Months</strong> and <strong>Custom</strong> dates on a two-month calendar, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. Granularity follows the window — <strong>Weeks</strong> or <strong>Months</strong> for six months — and <strong>Apply Selection</strong> redraws the page.",
          voice: "For longer views, pick months or custom dates. Granularity follows the window, and apply selection redraws the page.",
        },
        {
          label: 'Weekly', title: 'Six months, week by week',
          body: "Applied, the bar reads <strong>Weeks</strong>, <strong>Custom</strong>, <strong>01 May 2026</strong> to <strong>17 Nov 2026</strong>, and every chart now shows half a year of trends — tank levels, flows and the inlet flowmeter (<strong>59.6</strong>). <strong>Save</strong> keeps this view for next time.",
          voice: "Applied, every chart shows half a year week by week — and save keeps that view for next time.",
        },
        {
          label: 'Inventory', title: 'Stock and consumption',
          body: "<strong>Sidebar → Inventory</strong>. <strong>Inventory</strong> lists every chemical in <strong>BIL Sikanderpur Store</strong> — <strong>Urea</strong> <strong>17 Kg</strong>, <strong>DAP</strong> <strong>30 Kg</strong>, <strong>Poly</strong> <strong>13.21 Kg</strong>, <strong>Caustic</strong>, <strong>PAC</strong> <strong>93 Kg</strong>, <strong>Lime</strong> <strong>224 Kg</strong>, <strong>Defoamer</strong> and <strong>Hypo</strong> <strong>120 Kg</strong> — with <strong>Last Consumption</strong> and <strong>Actual</strong> against <strong>Expected</strong> consumption. The warning icon flags items to review; search and filter sit on top.",
          voice: "From the sidebar, open Inventory. Inventory lists every chemical with its stock, last use, and actual against expected consumption. Warning icons flag what to review.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "<strong>Sidebar → Tickets</strong>. <strong>Tickets</strong> counts <strong>15 open</strong> (13 overdue, 13 escalated) and <strong>29 closed</strong>, split by category — Electrical, Process, Mechanical and more. Each ticket shows its tags (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), created time, category and plant — like <em>Outlet BOD of Treated water is greater than 30 ppm</em>. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Tickets counts open and closed issues by category. Each one shows its tags, its time and its escalation level.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "A ticket opens with when it was created, the plant, the <strong>Problem</strong> — <em>Treated Water pH Sensor is not working</em> — its <strong>Description</strong> (a replacement sensor is on the way from the supplier) and <strong>Category</strong> (DP Sensor Issues). <strong>History</strong> records every update; add a comment, or <strong>Resolve</strong> it.",
          voice: "Each ticket keeps the problem, the plan and a full history. Comment on it, then resolve it.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>BIL Sikanderpur Analytics</strong> for the whole plant — flows, quality, biology, energy and equipment. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemical stock. <strong>Maintenance</strong>, under the plant, for upkeep. Every one opens from the sidebar — Maintenance via <strong>Sidebar → BIL Sikanderpur → Maintenance</strong>.",
          voice: "Analytics for the whole plant, tickets for what needs attention, inventory for chemical stock, and maintenance for upkeep. All of them open from the sidebar.",
        },
      ],
    },
    hi: {
      title: 'ब्रिटानिया सिकंदरपुर,<br><em>पूरा प्लांट एक पेज पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — BIL Sikanderpur एनालिटिक्स पेज, फ़्लो से उपकरण तक, तारीख़ के कंट्रोल, इन्वेंटरी और टिकट — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · ब्रिटानिया सिकंदरपुर',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेन्यू में',
          body: "<strong>मेन्यू आइकन</strong> साइड नेविगेशन खोलता है: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, और <strong>BIL Sikanderpur</strong>, जो खुलकर <strong>Maintenance</strong> और <strong>BIL Sikanderpur Analytics</strong> दिखाता है — वह पेज जो पूरे प्लांट पर नज़र रखता है। मेन्यू आइकन हर स्क्रीन पर ऊपर बाईं ओर है; आगे हर स्टेप अपने पेज का साइडबार रास्ता बताता है।",
          voice: "मेन्यू हर पेज खोलता है — इन्वेंटरी, टिकट, और बी आई एल सिकंदरपुर के नीचे आपके प्लांट के मेंटेनेंस और एनालिटिक्स पेज। साइडबार खोलने के लिए ऊपर बाईं ओर मेन्यू आइकन दबाएँ।",
        },
        {
          label: 'कंट्रोल', title: 'हर विजेट को चलाने वाले कंट्रोल',
          body: "<strong>साइडबार → BIL Sikanderpur → BIL Sikanderpur Analytics</strong>। <strong>BIL Sikanderpur Analytics</strong> एक बार से शुरू होता है: <strong>Page</strong> चयन (<strong>Dashboard page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), प्रीसेट <strong>Last 24 Hours</strong> और <strong>From</strong> / <strong>To</strong> तारीख़ें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>AI सहायक</strong>, <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "साइडबार में बी आई एल सिकंदरपुर खोलें, फिर उसका एनालिटिक्स पेज। एनालिटिक्स पेज पर पेज चयन, ग्रैन्युलैरिटी और तारीख़ की रेंज हर विजेट को चलाते हैं। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मात्रा', title: 'हर टैंक, हर फ़्लोमीटर',
          body: "<strong>Water Quantity and Availability</strong> टैंक लेवल से शुरू होता है: SMAR से पहले — <strong>Pre-DAF</strong> <strong>95.9%</strong>, <strong>Post DAF</strong> <strong>31.16%</strong>, <strong>Circular Sludge Sump</strong> <strong>100%</strong> — और SMAR के बाद — <strong>Chlorine Contact Tank</strong> <strong>79.32%</strong>, <strong>Treated Water Tank</strong> <strong>25.12%</strong>। फिर <strong>Excess Sludge</strong> और <strong>Inlet Flowmeter</strong> के टोटल (कम्युनल वॉटर <strong>35.09 KL</strong>)। SMAR Buffer Tank जैसी नेगेटिव रीडिंग का मतलब आमतौर पर लेवल सेंसर जाँचना है।",
          voice: "वॉटर क्वांटिटी हर टैंक के लेवल से शुरू होती है, SMAR से पहले और बाद, फिर स्लज और इनलेट फ़्लोमीटर के टोटल।",
        },
        {
          label: 'बड़ा करें', title: 'चार्ट खोलें, हर पॉइंट पढ़ें',
          body: "किसी भी विजेट को <strong>Expand</strong> करें। लेजेंड पर क्लिक कर सीरीज़ छिपाएँ — यहाँ सिर्फ़ <strong>Post DAF</strong> बचा है — और पॉइंट पर होवर कर समय, वैल्यू और <strong>Aggregation Type</strong> देखें (<strong>27 Nov 09:54 am</strong>, <strong>30.87</strong>, <strong>Raw</strong>)। ज़ूम के लिए ड्रैग करें; <strong>Reset Zoom</strong> वापस लाता है।",
          voice: "कोई भी चार्ट बड़ा करें, ग़ैर-ज़रूरी सीरीज़ छिपाएँ, और किसी पॉइंट पर होवर कर उसकी सही वैल्यू और समय पढ़ें।",
        },
        {
          label: 'चार्ट प्रकार', title: 'टेबल, बार या लाइन — फिर व्यू सेव करें',
          body: "विजेट पर होवर करें तो उसके टूल दिखते हैं — <strong>डाउनलोड</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>एडिट</strong> और <strong>info</strong>। <strong>Choose chart</strong> इसे <strong>Table</strong> (Pre-DAF <strong>95.90</strong>, Circular Sludge Sump <strong>100.00</strong>), <strong>Bar Graph</strong> या वापस <strong>Line Graph</strong> में बदलता है। फिर <strong>Save Current View</strong> इसे रखता है — <strong>Save</strong>, या नए व्यू के रूप में <strong>Save As</strong>।",
          voice: "किसी भी विजेट को टेबल, बार या लाइन ग्राफ़ में बदलें, फिर करंट व्यू सेव करें ताकि अगली बार वैसा ही खुले।",
        },
        {
          label: 'फ़्लो', title: 'अंदर का फ़्लो, बाहर का फ़्लो',
          body: "अगली पंक्ति फ़्लो दिखाती है: टेक्निकल संप और कम्युनल वॉटर का <strong>Inlet Flowmeter (KL/hr)</strong> — शिखर <strong>8.69</strong> — फिर सिंचाई और फ़्लशिंग के लिए <strong>Outlet Flowmeter</strong> और <strong>Outlet Flow</strong>, और <strong>DAF and SMAR Flow</strong>।",
          voice: "इसके बाद फ़्लो — टेक्निकल संप और कम्युनल वॉटर से इनलेट, सिंचाई और फ़्लशिंग को आउटलेट, और डी ए एफ व SMAR फ़ीड।",
        },
        {
          label: 'वॉल्यूम', title: 'वॉल्यूम और टोटल एक नज़र में',
          body: "<strong>Water Volume in Tanks</strong> हर टैंक को उसकी क्षमता के साथ दिखाता है — <strong>Pre DAF Tank (25.15 KL)</strong> <strong>24.12</strong>, <strong>Clarifier Water Tank (30.8 KL)</strong> <strong>24.43</strong>, <strong>Treated Water Tank</strong> <strong>7.74</strong>। बगल में KPI टाइल हर फ़्लोमीटर का टोटल देती हैं: <strong>Communal</strong> <strong>35.09</strong>; टेक्निकल संप, इरिगेशन व फ़्लशिंग, DAF फ़ीड और SMAR बफ़र टैंक इस अवधि में <strong>0.00</strong>।",
          voice: "एक टेबल हर टैंक का पानी उसकी क्षमता के सामने दिखाती है, और टाइलें हर फ़्लोमीटर का टोटल देती हैं।",
        },
        {
          label: 'गुणवत्ता', title: 'रेफ़रेंस के सामने गुणवत्ता',
          body: "<strong>Inlet and Outlet Water Quality</strong> की शुरुआत <strong>Stage wise BOD</strong> (Treated Water BOD <strong>32.40</strong>; बाकी स्टेज में No Data Available) और <strong>Post DAF pH</strong> से होती है। <strong>Treated Water COD</strong> <strong>98.05</strong> पर ख़त्म होता है, 250 ppm रेफ़रेंस के काफ़ी अंदर, जबकि <strong>Treated Water BOD</strong> <strong>32.24</strong> पर, 30 ppm सीमा से थोड़ा ऊपर — वही अलर्ट जिससे टिकट बना।",
          voice: "गुणवत्ता चार्ट में रेफ़रेंस साथ रहता है — ट्रीटेड सी ओ डी सीमा के काफ़ी अंदर है, जबकि बी ओ डी तीस से थोड़ा ऊपर है, वही अलर्ट जिससे टिकट बना।",
        },
        {
          label: 'बैंड', title: 'बैंड के अंदर या बाहर',
          body: "हर चार्ट पर उसका बैंड छायांकित है। <strong>Treated Water TSS</strong> <strong>23.69</strong> पर ख़त्म होता है, 100 ppm रेफ़रेंस से काफ़ी नीचे। <strong>Treated Water pH</strong> 6.5–8.5 बैंड के सामने सपाट <strong>0</strong> दिखाता है — यह pH सेंसर की वजह से है, जिसका टिकट खुला है।",
          voice: "टी एस एस आराम से अपने बैंड में है। ट्रीटेड वॉटर का pH सपाट शून्य है — यह pH सेंसर है, जिसका टिकट पहले से खुला है।",
        },
        {
          label: 'जैविक', title: 'जैविक स्वास्थ्य और ऊर्जा',
          body: "<strong>Biological Process Health</strong> <strong>Aeration Tank-1 DO</strong> दिखाता है — <strong>1.11</strong>, 1.5–2.5 ppm रेफ़रेंस से नीचे — और <strong>Aeration Tank-2 DO</strong>, साथ में <strong>SV-30</strong> टाइल (इस अवधि में No Data Available)। फिर <strong>Energy Consumption</strong> का KW चार्ट और <strong>Energy per KL</strong> टाइल, जो ऊर्जा डेटा आने तक NaN दिखाती है।",
          voice: "जैविक स्वास्थ्य दोनों एरेशन टैंकों की घुली ऑक्सीजन दिखाता है — टैंक एक थोड़ा कम है — फिर ऊर्जा और प्रति किलोलीटर ऊर्जा।",
        },
        {
          label: 'उपकरण', title: 'हर पंप के रनिंग आवर्स',
          body: "<strong>Equipment Performance and Maintenance</strong> की शुरुआत <strong>Equipment Running Hours</strong> से — <strong>Pnematic Valve-4</strong> और <strong>Solenoid Valve-1</strong> <strong>23.78</strong>, इंटरमीडिएट क्लैरिफ़ायर का एक्सेस स्लज पंप <strong>0.25</strong> — फिर हर पंप का स्टेटस चार्ट: <strong>DAF Feed</strong>, <strong>Post DAF Transfer</strong>, <strong>DAF Sludge</strong>, <strong>DAF High Pressure</strong> और बारी-बारी चलते <strong>SMAR Feed Pumps</strong> (1 = चालू)।",
          voice: "उपकरण सेक्शन हर पंप और वाल्व के रनिंग आवर्स से शुरू होता है, फिर हर पंप का ऑन-ऑफ़ चार्ट — डी ए एफ फ़ीड, ट्रांसफ़र, स्लज, हाई प्रेशर और SMAR फ़ीड।",
        },
        {
          label: 'ब्लोअर', title: 'ब्लोअर, प्रेशर और फ़िल्ट्रेशन',
          body: "और नीचे: Blower-1 और Blower-2 के बीच बदलते <strong>Blowers</strong>, <strong>PSF Pressure</strong> (<strong>0.04</strong>, 2.5 kg/cm² रेफ़रेंस से नीचे), <strong>Filtrate Pump</strong> और <strong>Filter Feed Pump</strong>, फिर <strong>Filtered Water Reuse</strong>, <strong>SMAR Sludge</strong> और <strong>DAF Sludge</strong> पंप और 0.6 kg/cm² रेफ़रेंस के सामने <strong>Blower Header Pressure</strong>।",
          voice: "फिर बारी-बारी चलते ब्लोअर, सीमा के सामने फ़िल्टर प्रेशर, फ़िल्ट्रेशन और री-यूज़ पंप, और ब्लोअर हेडर प्रेशर।",
        },
        {
          label: 'डोज़िंग', title: 'डोज़िंग, वाल्व, ऑटो और ट्रिप',
          body: "पेज के अंत में <strong>Caustic</strong>, <strong>Chlorine</strong> और <strong>Alkaline</strong> डोज़िंग पंप, <strong>Poly Dosing Tank Agitator</strong>, <strong>Solenoid</strong> और <strong>Pneumatic Valves</strong>, और पूरे प्लांट के दो चार्ट: हर पंप का <strong>Auto Manual status</strong> (1 = Auto) और <strong>Trip Status</strong> (1 = Trip)।",
          voice: "आख़िर में डोज़िंग पंप, एजिटेटर और वाल्व, और दो चार्ट जो बताते हैं कौन से पंप ऑटो में हैं और कौन ट्रिप हुए।",
        },
        {
          label: 'झटपट रेंज', title: 'एक क्लिक में रेंज',
          body: "<strong>Granularity</strong> <strong>Hours</strong> और <strong>Days</strong> के बीच बदलती है। रेंज ड्रॉपडाउन <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, <strong>Last 3</strong>, <strong>7</strong>, <strong>10</strong> या <strong>30 Days</strong> पर ले जाता है — हर विजेट फिर से बनता है।",
          voice: "ग्रैन्युलैरिटी घंटों और दिनों के बीच बदलती है, और रेंज ड्रॉपडाउन आज, कल, या पिछले तीन से तीस दिन पर ले जाता है।",
        },
        {
          label: 'रेंज', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "रेंज पिकर दो महीने के कैलेंडर पर <strong>Last 3 Months</strong>, <strong>Last 6 Months</strong> और <strong>Custom</strong> तारीख़ें, <strong>12</strong> या <strong>24 Hour</strong> घड़ी, और रोज़ एक ही टाइम-स्लॉट दोहराने के लिए <strong>Smart Hours</strong> जोड़ता है। ग्रैन्युलैरिटी अवधि के साथ चलती है — छह महीने के लिए <strong>Weeks</strong> या <strong>Months</strong> — और <strong>Apply Selection</strong> पेज फिर से बनाता है।",
          voice: "लंबे व्यू के लिए महीने या कस्टम तारीख़ें चुनें। ग्रैन्युलैरिटी अवधि के साथ चलती है, और अप्लाई सिलेक्शन पेज फिर से बनाता है।",
        },
        {
          label: 'साप्ताहिक', title: 'छह महीने, हफ़्ते-दर-हफ़्ते',
          body: "लागू होने पर बार में <strong>Weeks</strong>, <strong>Custom</strong>, <strong>01 May 2026</strong> से <strong>17 Nov 2026</strong> दिखता है, और हर चार्ट आधे साल का ट्रेंड दिखाता है — टैंक लेवल, फ़्लो और इनलेट फ़्लोमीटर (<strong>59.6</strong>)। <strong>Save</strong> यह व्यू अगली बार के लिए रखता है।",
          voice: "लागू करने पर हर चार्ट आधा साल हफ़्ते-दर-हफ़्ते दिखाता है — और सेव उस व्यू को अगली बार के लिए रखता है।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक और खपत',
          body: "<strong>साइडबार → Inventory</strong>। <strong>Inventory</strong> <strong>BIL Sikanderpur Store</strong> का हर केमिकल दिखाती है — <strong>Urea</strong> <strong>17 Kg</strong>, <strong>DAP</strong> <strong>30 Kg</strong>, <strong>Poly</strong> <strong>13.21 Kg</strong>, <strong>Caustic</strong>, <strong>PAC</strong> <strong>93 Kg</strong>, <strong>Lime</strong> <strong>224 Kg</strong>, <strong>Defoamer</strong> और <strong>Hypo</strong> <strong>120 Kg</strong> — <strong>Last Consumption</strong> और <strong>Actual</strong> बनाम <strong>Expected</strong> खपत के साथ। चेतावनी आइकन जाँचने वाली चीज़ें दिखाता है; सर्च और फ़िल्टर ऊपर हैं।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी हर केमिकल का स्टॉक, आख़िरी इस्तेमाल, और असली बनाम अपेक्षित खपत दिखाती है। चेतावनी आइकन बताते हैं क्या जाँचना है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "<strong>साइडबार → Tickets</strong>। <strong>Tickets</strong> में <strong>15 खुले</strong> (13 ओवरड्यू, 13 एस्केलेटेड) और <strong>29 बंद</strong> हैं, श्रेणी के हिसाब से — Electrical, Process, Mechanical आदि। हर टिकट पर टैग (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), बनने का समय, श्रेणी और प्लांट दिखता है — जैसे <em>Outlet BOD of Treated water is greater than 30 ppm</em>। <strong>Create New Ticket</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। टिकट पेज खुले और बंद मुद्दे श्रेणी के हिसाब से गिनता है। हर टिकट पर उसके टैग, समय और एस्केलेशन लेवल दिखते हैं।",
        },
        {
          label: 'एक टिकट', title: 'टिकट की पूरी कहानी',
          body: "टिकट खुलने पर दिखता है कि कब बना, प्लांट, <strong>Problem</strong> — <em>Treated Water pH Sensor is not working</em> — उसका <strong>Description</strong> (सप्लायर से नया सेंसर आ रहा है) और <strong>Category</strong> (DP Sensor Issues)। <strong>History</strong> हर अपडेट दर्ज करती है; कमेंट जोड़ें, या <strong>Resolve</strong> करें।",
          voice: "हर टिकट में समस्या, योजना और पूरी हिस्ट्री रहती है। उस पर कमेंट करें, फिर उसे रिज़ॉल्व करें।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "पूरे प्लांट के लिए <strong>BIL Sikanderpur Analytics</strong> — फ़्लो, गुणवत्ता, जैविक, ऊर्जा और उपकरण। ध्यान देने वाली बातों के लिए <strong>Tickets</strong>। केमिकल स्टॉक के लिए <strong>Inventory</strong>। रखरखाव के लिए प्लांट के नीचे <strong>Maintenance</strong>। ये सभी साइडबार से खुलते हैं — Maintenance: <strong>साइडबार → BIL Sikanderpur → Maintenance</strong>।",
          voice: "पूरे प्लांट के लिए एनालिटिक्स, ध्यान देने वाली बातों के लिए टिकट, केमिकल स्टॉक के लिए इन्वेंटरी, और रखरखाव के लिए मेंटेनेंस। ये सभी साइडबार से खुलते हैं।",
        },
      ],
    },
    ta: {
      title: 'பிரிட்டானியா சிக்கந்தர்பூர்,<br><em>முழு ஆலையும் ஒரே பக்கத்தில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுப்பயணம் — BIL Sikanderpur அனலிட்டிக்ஸ் பக்கம், ஓட்டம் முதல் உபகரணங்கள் வரை, தேதி கட்டுப்பாடுகள், இருப்பு மற்றும் டிக்கெட்டுகள் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · பிரிட்டானியா சிக்கந்தர்பூர்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாமே, ஒரே மெனுவில்',
          body: "<strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கும்: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, மற்றும் <strong>BIL Sikanderpur</strong> — அது விரிந்து <strong>Maintenance</strong> மற்றும் <strong>BIL Sikanderpur Analytics</strong> காட்டும்; முழு ஆலையையும் கண்காணிக்கும் பக்கம் அதுதான். மெனு ஐகான் ஒவ்வொரு திரையிலும் மேல் இடதுபுறம் உள்ளது; கீழே ஒவ்வொரு படியும் அதன் பக்கத்திற்கான சைட்பார் வழியைக் காட்டுகிறது.",
          voice: "மெனு ஒவ்வொரு பக்கத்தையும் திறக்கும் — இருப்பு, டிக்கெட்டுகள், மற்றும் பி ஐ எல் சிக்கந்தர்பூரின் கீழ் உங்கள் ஆலையின் பராமரிப்பு மற்றும் அனலிட்டிக்ஸ் பக்கங்கள். சைட்பாரைத் திறக்க மேல் இடதுபுறம் உள்ள மெனு ஐகானைத் தட்டுங்கள்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு விட்ஜெட்டையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "<strong>சைட்பார் → BIL Sikanderpur → BIL Sikanderpur Analytics</strong>. <strong>BIL Sikanderpur Analytics</strong> ஒரு பட்டையுடன் திறக்கும்: <strong>Page</strong> தேர்வு (<strong>Dashboard page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), முன்னமைவு <strong>Last 24 Hours</strong> மற்றும் <strong>From</strong> / <strong>To</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்கும். மேல் வலதில் <strong>AI உதவியாளர்</strong>, <strong>ரிஃப்ரெஷ்</strong>, <strong>பதிவிறக்கம்</strong>, <strong>அமைப்புகள்</strong> மற்றும் <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "சைட்பாரில் பி ஐ எல் சிக்கந்தர்பூரைத் திறந்து, அதன் அனலிட்டிக்ஸ் பக்கத்திற்குச் செல்லுங்கள். அனலிட்டிக்ஸ் பக்கத்தில், பக்கத் தேர்வு, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு ஒவ்வொரு விட்ஜெட்டையும் இயக்கும். ரிஃப்ரெஷ், பதிவிறக்கம், அமைப்புகள் மேல் வலதில் உள்ளன.",
        },
        {
          label: 'அளவு', title: 'ஒவ்வொரு தொட்டியும், ஒவ்வொரு ஃப்ளோமீட்டரும்',
          body: "<strong>Water Quantity and Availability</strong> தொட்டி நிலைகளுடன் தொடங்கும்: SMAR-க்கு முன் — <strong>Pre-DAF</strong> <strong>95.9%</strong>, <strong>Post DAF</strong> <strong>31.16%</strong>, <strong>Circular Sludge Sump</strong> <strong>100%</strong> — SMAR-க்குப் பின் — <strong>Chlorine Contact Tank</strong> <strong>79.32%</strong>, <strong>Treated Water Tank</strong> <strong>25.12%</strong>. பிறகு <strong>Excess Sludge</strong> மற்றும் <strong>Inlet Flowmeter</strong> மொத்தங்கள் (கம்யூனல் நீர் <strong>35.09 KL</strong>). SMAR Buffer Tank போன்ற எதிர்மறை அளவீடு பொதுவாக சரிபார்க்க வேண்டிய நிலை சென்சாரைக் குறிக்கும்.",
          voice: "நீர் அளவு பகுதி ஒவ்வொரு தொட்டியின் நிலையுடன் தொடங்கும், SMAR-க்கு முன்னும் பின்னும், பிறகு கசடு மற்றும் இன்லெட் ஃப்ளோமீட்டர் மொத்தங்கள்.",
        },
        {
          label: 'விரிவாக்கு', title: 'வரைபடத்தைத் திறந்து, எந்தப் புள்ளியையும் படியுங்கள்',
          body: "எந்த விட்ஜெட்டையும் <strong>Expand</strong> செய்யுங்கள். லெஜெண்டைக் கிளிக் செய்து தொடரை மறைக்கலாம் — இங்கே <strong>Post DAF</strong> மட்டும் உள்ளது — ஒரு புள்ளியின் மேல் வைத்தால் நேரம், மதிப்பு மற்றும் <strong>Aggregation Type</strong> தெரியும் (<strong>27 Nov 09:54 am</strong>, <strong>30.87</strong>, <strong>Raw</strong>). இழுத்து பெரிதாக்கலாம்; <strong>Reset Zoom</strong> மீட்டெடுக்கும்.",
          voice: "எந்த வரைபடத்தையும் விரிவாக்குங்கள், தேவையற்ற தொடர்களை மறையுங்கள், ஒரு புள்ளியின் மேல் வைத்து அதன் சரியான மதிப்பையும் நேரத்தையும் படியுங்கள்.",
        },
        {
          label: 'வரைபட வகை', title: 'அட்டவணை, பார் அல்லது லைன் — பின் காட்சியைச் சேமியுங்கள்',
          body: "விட்ஜெட்டின் மேல் வைத்தால் அதன் கருவிகள் தெரியும் — <strong>பதிவிறக்கம்</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>திருத்தம்</strong> மற்றும் <strong>info</strong>. <strong>Choose chart</strong> அதை <strong>Table</strong> (Pre-DAF <strong>95.90</strong>, Circular Sludge Sump <strong>100.00</strong>), <strong>Bar Graph</strong> அல்லது மீண்டும் <strong>Line Graph</strong> ஆக மாற்றும். பிறகு <strong>Save Current View</strong> அதை வைத்திருக்கும் — <strong>Save</strong>, அல்லது புதிய காட்சியாக <strong>Save As</strong>.",
          voice: "எந்த விட்ஜெட்டையும் அட்டவணை, பார் அல்லது லைன் வரைபடமாக மாற்றி, அடுத்த முறையும் அப்படியே திறக்க தற்போதைய காட்சியைச் சேமியுங்கள்.",
        },
        {
          label: 'ஓட்டம்', title: 'உள்ளே ஓட்டம், வெளியே ஓட்டம்',
          body: "அடுத்த வரிசை ஓட்டங்களைக் காட்டும்: டெக்னிக்கல் சம்ப் மற்றும் கம்யூனல் நீருக்கான <strong>Inlet Flowmeter (KL/hr)</strong> — உச்சம் <strong>8.69</strong> — பிறகு பாசனம் மற்றும் ஃப்ளஷிங்குக்கான <strong>Outlet Flowmeter</strong> மற்றும் <strong>Outlet Flow</strong>, மற்றும் <strong>DAF and SMAR Flow</strong>.",
          voice: "அடுத்து ஓட்டங்கள் — டெக்னிக்கல் சம்ப் மற்றும் கம்யூனல் நீரிலிருந்து இன்லெட், பாசனம் மற்றும் ஃப்ளஷிங்குக்கு அவுட்லெட், மற்றும் டி ஏ எஃப், SMAR ஃபீட்.",
        },
        {
          label: 'கொள்ளளவு', title: 'கொள்ளளவும் மொத்தங்களும் ஒரே பார்வையில்',
          body: "<strong>Water Volume in Tanks</strong> ஒவ்வொரு தொட்டியையும் அதன் கொள்ளளவுடன் காட்டும் — <strong>Pre DAF Tank (25.15 KL)</strong> <strong>24.12</strong>, <strong>Clarifier Water Tank (30.8 KL)</strong> <strong>24.43</strong>, <strong>Treated Water Tank</strong> <strong>7.74</strong>. அருகில் KPI டைல்கள் ஒவ்வொரு ஃப்ளோமீட்டரின் மொத்தத்தையும் தரும்: <strong>Communal</strong> <strong>35.09</strong>; டெக்னிக்கல் சம்ப், பாசனம் மற்றும் ஃப்ளஷிங், DAF ஃபீட், SMAR பஃபர் டேங்க் இந்தக் காலத்தில் <strong>0.00</strong>.",
          voice: "ஒரு அட்டவணை ஒவ்வொரு தொட்டியின் நீரையும் அதன் கொள்ளளவுடன் காட்டும், டைல்கள் ஒவ்வொரு ஃப்ளோமீட்டரின் மொத்தத்தையும் தரும்.",
        },
        {
          label: 'தரம்', title: 'குறிப்பு வரம்புக்கு எதிராகத் தரம்',
          body: "<strong>Inlet and Outlet Water Quality</strong> <strong>Stage wise BOD</strong> (Treated Water BOD <strong>32.40</strong>; மற்ற நிலைகள் No Data Available) மற்றும் <strong>Post DAF pH</strong> உடன் தொடங்கும். <strong>Treated Water COD</strong> <strong>98.05</strong>-ல் முடிகிறது, 250 ppm வரம்புக்குள் நன்றாக; <strong>Treated Water BOD</strong> <strong>32.24</strong>-ல் முடிகிறது, 30 ppm வரம்புக்குச் சற்று மேல் — டிக்கெட்டை உருவாக்கிய அதே எச்சரிக்கை.",
          voice: "தர வரைபடங்களில் குறிப்பு வரம்பு இருக்கும் — சுத்திகரித்த சி ஓ டி வரம்புக்குள் நன்றாக உள்ளது, பி ஓ டி முப்பதுக்குச் சற்று மேல் — டிக்கெட்டை உருவாக்கிய அதே எச்சரிக்கை.",
        },
        {
          label: 'பட்டைகள்', title: 'பட்டைக்குள்ளா, வெளியிலா',
          body: "ஒவ்வொரு வரைபடத்திலும் அதன் பட்டை நிழலிடப்பட்டுள்ளது. <strong>Treated Water TSS</strong> <strong>23.69</strong>-ல் முடிகிறது, 100 ppm வரம்புக்கு நன்றாகக் கீழே. <strong>Treated Water pH</strong> 6.5–8.5 பட்டைக்கு எதிராக நேரான <strong>0</strong> காட்டுகிறது — இது pH சென்சார், அதற்கு டிக்கெட் திறந்துள்ளது.",
          voice: "டி எஸ் எஸ் தன் பட்டைக்குள் வசதியாக உள்ளது. சுத்திகரித்த நீரின் pH நேரான பூஜ்ஜியம் — அது pH சென்சார், அதற்கு ஏற்கனவே டிக்கெட் திறந்துள்ளது.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியலும் ஆற்றலும்',
          body: "<strong>Biological Process Health</strong> <strong>Aeration Tank-1 DO</strong> காட்டும் — <strong>1.11</strong>, 1.5–2.5 ppm வரம்புக்குக் கீழே — மற்றும் <strong>Aeration Tank-2 DO</strong>, ஒரு <strong>SV-30</strong> டைலுடன் (இந்தக் காலத்தில் No Data Available). பிறகு <strong>Energy Consumption</strong> KW வரைபடமும், ஆற்றல் தரவு வரும் வரை NaN காட்டும் <strong>Energy per KL</strong> டைலும்.",
          voice: "உயிரியல் நலம் இரண்டு ஏரேஷன் தொட்டிகளின் கரைந்த ஆக்ஸிஜனைக் காட்டும் — தொட்டி ஒன்று சற்றுக் குறைவு — பிறகு ஆற்றல், ஒரு கிலோலிட்டருக்கான ஆற்றல்.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு பம்பின் இயக்க நேரம்',
          body: "<strong>Equipment Performance and Maintenance</strong> <strong>Equipment Running Hours</strong> உடன் தொடங்கும் — <strong>Pnematic Valve-4</strong> மற்றும் <strong>Solenoid Valve-1</strong> <strong>23.78</strong>, இன்டர்மீடியட் கிளாரிஃபயரின் எக்ஸஸ் ஸ்லட்ஜ் பம்ப் <strong>0.25</strong> — பிறகு ஒவ்வொரு பம்புக்கும் நிலை வரைபடம்: <strong>DAF Feed</strong>, <strong>Post DAF Transfer</strong>, <strong>DAF Sludge</strong>, <strong>DAF High Pressure</strong> மற்றும் மாறி மாறி இயங்கும் <strong>SMAR Feed Pumps</strong> (1 = இயக்கத்தில்).",
          voice: "உபகரணப் பகுதி ஒவ்வொரு பம்ப் மற்றும் வால்வின் இயக்க நேரத்துடன் தொடங்கும், பிறகு ஒவ்வொரு பம்புக்கும் ஆன்-ஆஃப் வரைபடம் — டி ஏ எஃப் ஃபீட், டிரான்ஸ்ஃபர், ஸ்லட்ஜ், ஹை பிரஷர், SMAR ஃபீட்.",
        },
        {
          label: 'ப்ளோயர்கள்', title: 'ப்ளோயர்கள், அழுத்தம், வடிகட்டுதல்',
          body: "மேலும் கீழே: Blower-1, Blower-2 இடையே மாறும் <strong>Blowers</strong>, <strong>PSF Pressure</strong> (<strong>0.04</strong>, 2.5 kg/cm² வரம்புக்குக் கீழே), <strong>Filtrate Pump</strong> மற்றும் <strong>Filter Feed Pump</strong>, பிறகு <strong>Filtered Water Reuse</strong>, <strong>SMAR Sludge</strong>, <strong>DAF Sludge</strong> பம்புகள் மற்றும் 0.6 kg/cm² வரம்புக்கு எதிராக <strong>Blower Header Pressure</strong>.",
          voice: "பிறகு மாறி மாறி இயங்கும் ப்ளோயர்கள், வரம்புக்கு எதிராக ஃபில்டர் அழுத்தம், வடிகட்டுதல் மற்றும் மறுபயன்பாட்டு பம்புகள், ப்ளோயர் ஹெடர் அழுத்தம்.",
        },
        {
          label: 'டோசிங்', title: 'டோசிங், வால்வுகள், ஆட்டோ, ட்ரிப்',
          body: "பக்கத்தின் இறுதியில் <strong>Caustic</strong>, <strong>Chlorine</strong>, <strong>Alkaline</strong> டோசிங் பம்புகள், <strong>Poly Dosing Tank Agitator</strong>, <strong>Solenoid</strong> மற்றும் <strong>Pneumatic Valves</strong>, மற்றும் ஆலை முழுவதற்கான இரண்டு வரைபடங்கள்: ஒவ்வொரு பம்பின் <strong>Auto Manual status</strong> (1 = Auto) மற்றும் <strong>Trip Status</strong> (1 = Trip).",
          voice: "கடைசியாக டோசிங் பம்புகள், அஜிடேட்டர், வால்வுகள், மற்றும் எந்தப் பம்புகள் ஆட்டோவில் உள்ளன, எவை ட்ரிப் ஆனது என்று காட்டும் இரண்டு வரைபடங்கள்.",
        },
        {
          label: 'விரைவு வரம்பு', title: 'ஒரே கிளிக்கில் வரம்பு',
          body: "<strong>Granularity</strong> <strong>Hours</strong> மற்றும் <strong>Days</strong> இடையே மாறும். வரம்பு டிராப்டவுன் <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, <strong>Last 3</strong>, <strong>7</strong>, <strong>10</strong> அல்லது <strong>30 Days</strong>-க்குத் தாவும் — ஒவ்வொரு விட்ஜெட்டும் மீண்டும் வரையப்படும்.",
          voice: "கிரானுலாரிட்டி மணி நேரத்துக்கும் நாட்களுக்கும் இடையே மாறும், வரம்பு டிராப்டவுன் இன்று, நேற்று, அல்லது கடந்த மூன்று முதல் முப்பது நாட்களுக்குத் தாவும்.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவும்',
          body: "வரம்புத் தேர்வி இரண்டு மாத நாட்காட்டியில் <strong>Last 3 Months</strong>, <strong>Last 6 Months</strong>, <strong>Custom</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 Hour</strong> கடிகாரம், தினசரி ஒரே நேரப் பகுதியை மீண்டும் காட்ட <strong>Smart Hours</strong> ஆகியவற்றைச் சேர்க்கும். கிரானுலாரிட்டி காலத்தைப் பின்பற்றும் — ஆறு மாதங்களுக்கு <strong>Weeks</strong> அல்லது <strong>Months</strong> — <strong>Apply Selection</strong> பக்கத்தை மீண்டும் வரையும்.",
          voice: "நீண்ட காட்சிக்கு மாதங்களையோ தனிப்பயன் தேதிகளையோ தேர்வு செய்யுங்கள். கிரானுலாரிட்டி காலத்தைப் பின்பற்றும், அப்ளை செலக்‌ஷன் பக்கத்தை மீண்டும் வரையும்.",
        },
        {
          label: 'வாராந்திரம்', title: 'ஆறு மாதங்கள், வாரம் வாரமாக',
          body: "பயன்படுத்தியதும் பட்டையில் <strong>Weeks</strong>, <strong>Custom</strong>, <strong>01 May 2026</strong> முதல் <strong>17 Nov 2026</strong> வரை தெரியும்; ஒவ்வொரு வரைபடமும் அரை ஆண்டுப் போக்கைக் காட்டும் — தொட்டி நிலைகள், ஓட்டங்கள், இன்லெட் ஃப்ளோமீட்டர் (<strong>59.6</strong>). <strong>Save</strong> இந்தக் காட்சியை அடுத்த முறைக்கு வைத்திருக்கும்.",
          voice: "பயன்படுத்தியதும் ஒவ்வொரு வரைபடமும் அரை ஆண்டை வாரம் வாரமாகக் காட்டும் — சேமித்தால் அடுத்த முறையும் அந்தக் காட்சி கிடைக்கும்.",
        },
        {
          label: 'இருப்பு', title: 'இருப்பும் நுகர்வும்',
          body: "<strong>சைட்பார் → Inventory</strong>. <strong>Inventory</strong> <strong>BIL Sikanderpur Store</strong>-ல் உள்ள ஒவ்வொரு ரசாயனத்தையும் காட்டும் — <strong>Urea</strong> <strong>17 Kg</strong>, <strong>DAP</strong> <strong>30 Kg</strong>, <strong>Poly</strong> <strong>13.21 Kg</strong>, <strong>Caustic</strong>, <strong>PAC</strong> <strong>93 Kg</strong>, <strong>Lime</strong> <strong>224 Kg</strong>, <strong>Defoamer</strong>, <strong>Hypo</strong> <strong>120 Kg</strong> — <strong>Last Consumption</strong> மற்றும் <strong>Actual</strong> எதிர் <strong>Expected</strong> நுகர்வுடன். எச்சரிக்கை ஐகான் சரிபார்க்க வேண்டியவற்றைக் குறிக்கும்; தேடலும் வடிகட்டியும் மேலே உள்ளன.",
          voice: "சைட்பாரில் இருப்புப் பக்கத்தைத் திறங்கள். இருப்பு ஒவ்வொரு ரசாயனத்தின் கையிருப்பு, கடைசிப் பயன்பாடு, உண்மை எதிர் எதிர்பார்த்த நுகர்வைக் காட்டும். எச்சரிக்கை ஐகான்கள் சரிபார்க்க வேண்டியதைக் குறிக்கும்.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணி வகைப்படுத்தி',
          body: "<strong>சைட்பார் → Tickets</strong>. <strong>Tickets</strong> <strong>15 திறந்தவை</strong> (13 தாமதம், 13 உயர்த்தப்பட்டவை) மற்றும் <strong>29 மூடியவை</strong> என எண்ணி, வகைப்படி பிரிக்கும் — Electrical, Process, Mechanical மற்றும் பிற. ஒவ்வொரு டிக்கெட்டும் அதன் குறிச்சொற்கள் (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), உருவான நேரம், வகை, ஆலையைக் காட்டும் — உதாரணமாக <em>Outlet BOD of Treated water is greater than 30 ppm</em>. <strong>Create New Ticket</strong> மேல் வலதில் உள்ளது.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறங்கள். டிக்கெட்டுகள் பக்கம் திறந்த மற்றும் மூடிய பிரச்சினைகளை வகைப்படி எண்ணும். ஒவ்வொன்றிலும் குறிச்சொற்கள், நேரம், உயர்த்தல் நிலை தெரியும்.",
        },
        {
          label: 'ஒரு டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "டிக்கெட் திறந்ததும் அது உருவான நேரம், ஆலை, <strong>Problem</strong> — <em>Treated Water pH Sensor is not working</em> — அதன் <strong>Description</strong> (சப்ளையரிடமிருந்து புதிய சென்சார் வருகிறது), <strong>Category</strong> (DP Sensor Issues) தெரியும். <strong>History</strong> ஒவ்வொரு புதுப்பிப்பையும் பதிவு செய்யும்; கருத்து சேர்க்கலாம், அல்லது <strong>Resolve</strong> செய்யலாம்.",
          voice: "ஒவ்வொரு டிக்கெட்டிலும் பிரச்சினை, திட்டம், முழு வரலாறு இருக்கும். கருத்து சேர்த்து, பிறகு தீர்வு செய்யுங்கள்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "முழு ஆலைக்கு <strong>BIL Sikanderpur Analytics</strong> — ஓட்டம், தரம், உயிரியல், ஆற்றல், உபகரணங்கள். கவனிக்க வேண்டியவற்றுக்கு <strong>Tickets</strong>. ரசாயன இருப்புக்கு <strong>Inventory</strong>. பராமரிப்புக்கு ஆலையின் கீழ் <strong>Maintenance</strong>. இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும் — Maintenance: <strong>சைட்பார் → BIL Sikanderpur → Maintenance</strong>.",
          voice: "முழு ஆலைக்கு அனலிட்டிக்ஸ், கவனிக்க வேண்டியவற்றுக்கு டிக்கெட்டுகள், ரசாயன இருப்புக்கு இன்வென்டரி, பராமரிப்புக்கு மெயின்டெனன்ஸ். இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும்.",
        },
      ],
    },
    mr: {
      title: 'ब्रिटानिया सिकंदरपूर,<br><em>संपूर्ण प्लांट एका पेजवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — BIL Sikanderpur ॲनालिटिक्स पेज, फ्लोपासून उपकरणांपर्यंत, तारखेचे कंट्रोल, इन्व्हेंटरी आणि तिकिटे — आणि त्यांच्यात कसे फिरायचे.',
      chapter: 'डेमो · ब्रिटानिया सिकंदरपूर',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सर्व काही, एका मेनूत',
          body: "<strong>मेनू आयकन</strong> साइड नेव्हिगेशन उघडतो: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, आणि <strong>BIL Sikanderpur</strong>, जो उघडल्यावर <strong>Maintenance</strong> आणि <strong>BIL Sikanderpur Analytics</strong> दाखवतो — संपूर्ण प्लांटवर लक्ष ठेवणारे पेज. मेनू आयकन प्रत्येक स्क्रीनवर वर डावीकडे आहे; पुढील प्रत्येक स्टेप त्याच्या पेजचा साइडबार मार्ग दाखवते.",
          voice: "मेनू प्रत्येक पेज उघडतो — इन्व्हेंटरी, तिकिटे, आणि बी आय एल सिकंदरपूरखाली तुमच्या प्लांटची मेंटेनन्स आणि ॲनालिटिक्स पेजेस. साइडबार उघडण्यासाठी वर डावीकडील मेनू आयकन दाबा.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक विजेट चालवणारे कंट्रोल',
          body: "<strong>साइडबार → BIL Sikanderpur → BIL Sikanderpur Analytics</strong>. <strong>BIL Sikanderpur Analytics</strong> एका बारने उघडते: <strong>Page</strong> निवड (<strong>Dashboard page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), प्रीसेट <strong>Last 24 Hours</strong> आणि <strong>From</strong> / <strong>To</strong> तारखा — हे मिळून खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>AI सहाय्यक</strong>, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "साइडबारमध्ये बी आय एल सिकंदरपूर उघडा, मग त्याचे ॲनालिटिक्स पेज. ॲनालिटिक्स पेजवर पेज निवड, ग्रॅन्युलॅरिटी आणि तारखेची रेंज प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'प्रमाण', title: 'प्रत्येक टाकी, प्रत्येक फ्लोमीटर',
          body: "<strong>Water Quantity and Availability</strong> टाकी लेव्हलने सुरू होते: SMAR आधी — <strong>Pre-DAF</strong> <strong>95.9%</strong>, <strong>Post DAF</strong> <strong>31.16%</strong>, <strong>Circular Sludge Sump</strong> <strong>100%</strong> — आणि SMAR नंतर — <strong>Chlorine Contact Tank</strong> <strong>79.32%</strong>, <strong>Treated Water Tank</strong> <strong>25.12%</strong>. मग <strong>Excess Sludge</strong> आणि <strong>Inlet Flowmeter</strong> चे टोटल (कम्युनल वॉटर <strong>35.09 KL</strong>). SMAR Buffer Tank सारखे निगेटिव्ह रीडिंग म्हणजे साधारणपणे लेव्हल सेन्सर तपासायचा.",
          voice: "वॉटर क्वांटिटी प्रत्येक टाकीच्या लेव्हलने सुरू होते, SMAR आधी आणि नंतर, मग स्लज आणि इनलेट फ्लोमीटरचे टोटल.",
        },
        {
          label: 'मोठे करा', title: 'चार्ट उघडा, प्रत्येक पॉइंट वाचा',
          body: "कोणतेही विजेट <strong>Expand</strong> करा. लेजेंडवर क्लिक करून सिरीज लपवा — इथे फक्त <strong>Post DAF</strong> उरले आहे — आणि पॉइंटवर होव्हर करून वेळ, व्हॅल्यू आणि <strong>Aggregation Type</strong> पाहा (<strong>27 Nov 09:54 am</strong>, <strong>30.87</strong>, <strong>Raw</strong>). झूमसाठी ड्रॅग करा; <strong>Reset Zoom</strong> परत आणतो.",
          voice: "कोणताही चार्ट मोठा करा, नको असलेल्या सिरीज लपवा, आणि पॉइंटवर होव्हर करून त्याची अचूक व्हॅल्यू आणि वेळ वाचा.",
        },
        {
          label: 'चार्ट प्रकार', title: 'टेबल, बार किंवा लाइन — मग व्ह्यू सेव्ह करा',
          body: "विजेटवर होव्हर केल्यावर त्याची टूल्स दिसतात — <strong>डाउनलोड</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>एडिट</strong> आणि <strong>info</strong>. <strong>Choose chart</strong> ते <strong>Table</strong> (Pre-DAF <strong>95.90</strong>, Circular Sludge Sump <strong>100.00</strong>), <strong>Bar Graph</strong> किंवा पुन्हा <strong>Line Graph</strong> मध्ये बदलतो. मग <strong>Save Current View</strong> ते ठेवतो — <strong>Save</strong>, किंवा नवा व्ह्यू म्हणून <strong>Save As</strong>.",
          voice: "कोणतेही विजेट टेबल, बार किंवा लाइन ग्राफमध्ये बदला, मग करंट व्ह्यू सेव्ह करा म्हणजे पुढच्या वेळी तसेच उघडेल.",
        },
        {
          label: 'फ्लो', title: 'आत येणारा फ्लो, बाहेर जाणारा फ्लो',
          body: "पुढची ओळ फ्लो दाखवते: टेक्निकल संप आणि कम्युनल वॉटरचा <strong>Inlet Flowmeter (KL/hr)</strong> — शिखर <strong>8.69</strong> — मग सिंचन आणि फ्लशिंगसाठी <strong>Outlet Flowmeter</strong> आणि <strong>Outlet Flow</strong>, आणि <strong>DAF and SMAR Flow</strong>.",
          voice: "यानंतर फ्लो — टेक्निकल संप आणि कम्युनल वॉटरमधून इनलेट, सिंचन आणि फ्लशिंगकडे आउटलेट, आणि डी ए एफ व SMAR फीड.",
        },
        {
          label: 'व्हॉल्यूम', title: 'व्हॉल्यूम आणि टोटल एका नजरेत',
          body: "<strong>Water Volume in Tanks</strong> प्रत्येक टाकी तिच्या क्षमतेसह दाखवते — <strong>Pre DAF Tank (25.15 KL)</strong> <strong>24.12</strong>, <strong>Clarifier Water Tank (30.8 KL)</strong> <strong>24.43</strong>, <strong>Treated Water Tank</strong> <strong>7.74</strong>. शेजारी KPI टाइल्स प्रत्येक फ्लोमीटरचे टोटल देतात: <strong>Communal</strong> <strong>35.09</strong>; टेक्निकल संप, इरिगेशन व फ्लशिंग, DAF फीड आणि SMAR बफर टँक या कालावधीत <strong>0.00</strong>.",
          voice: "एक टेबल प्रत्येक टाकीतील पाणी तिच्या क्षमतेसमोर दाखवते, आणि टाइल्स प्रत्येक फ्लोमीटरचे टोटल देतात.",
        },
        {
          label: 'गुणवत्ता', title: 'रेफरन्ससमोर गुणवत्ता',
          body: "<strong>Inlet and Outlet Water Quality</strong> ची सुरुवात <strong>Stage wise BOD</strong> (Treated Water BOD <strong>32.40</strong>; बाकी स्टेजमध्ये No Data Available) आणि <strong>Post DAF pH</strong> ने होते. <strong>Treated Water COD</strong> <strong>98.05</strong> वर संपतो, 250 ppm रेफरन्सच्या बराच आत, तर <strong>Treated Water BOD</strong> <strong>32.24</strong> वर, 30 ppm मर्यादेच्या थोडा वर — तोच अलर्ट ज्यामुळे तिकीट तयार झाले.",
          voice: "गुणवत्तेच्या चार्टमध्ये रेफरन्स सोबत असतो — ट्रीटेड सी ओ डी मर्यादेच्या बराच आत आहे, तर बी ओ डी तीसच्या थोडा वर, तोच अलर्ट ज्यामुळे तिकीट तयार झाले.",
        },
        {
          label: 'बँड', title: 'बँडच्या आत की बाहेर',
          body: "प्रत्येक चार्टवर त्याचा बँड छायांकित आहे. <strong>Treated Water TSS</strong> <strong>23.69</strong> वर संपतो, 100 ppm रेफरन्सच्या बराच खाली. <strong>Treated Water pH</strong> 6.5–8.5 बँडसमोर सपाट <strong>0</strong> दाखवतो — हा pH सेन्सर आहे, ज्याचे तिकीट उघडे आहे.",
          voice: "टी एस एस आरामात आपल्या बँडमध्ये आहे. ट्रीटेड वॉटरचा pH सपाट शून्य आहे — तो pH सेन्सर आहे, ज्याचे तिकीट आधीच उघडे आहे.",
        },
        {
          label: 'जैविक', title: 'जैविक आरोग्य आणि ऊर्जा',
          body: "<strong>Biological Process Health</strong> <strong>Aeration Tank-1 DO</strong> दाखवतो — <strong>1.11</strong>, 1.5–2.5 ppm रेफरन्सच्या खाली — आणि <strong>Aeration Tank-2 DO</strong>, सोबत <strong>SV-30</strong> टाइल (या कालावधीत No Data Available). मग <strong>Energy Consumption</strong> चा KW चार्ट आणि <strong>Energy per KL</strong> टाइल, जी ऊर्जा डेटा येईपर्यंत NaN दाखवते.",
          voice: "जैविक आरोग्य दोन्ही एरेशन टाक्यांतील विरघळलेला ऑक्सिजन दाखवते — टाकी एक थोडी कमी आहे — मग ऊर्जा आणि प्रति किलोलिटर ऊर्जा.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंपाचे रनिंग अवर्स',
          body: "<strong>Equipment Performance and Maintenance</strong> ची सुरुवात <strong>Equipment Running Hours</strong> ने — <strong>Pnematic Valve-4</strong> आणि <strong>Solenoid Valve-1</strong> <strong>23.78</strong>, इंटरमीडिएट क्लॅरिफायरचा एक्सेस स्लज पंप <strong>0.25</strong> — मग प्रत्येक पंपाचा स्टेटस चार्ट: <strong>DAF Feed</strong>, <strong>Post DAF Transfer</strong>, <strong>DAF Sludge</strong>, <strong>DAF High Pressure</strong> आणि आळीपाळीने चालणारे <strong>SMAR Feed Pumps</strong> (1 = चालू).",
          voice: "उपकरण विभाग प्रत्येक पंप आणि व्हॉल्व्हच्या रनिंग अवर्सने सुरू होतो, मग प्रत्येक पंपाचा ऑन-ऑफ चार्ट — डी ए एफ फीड, ट्रान्सफर, स्लज, हाय प्रेशर आणि SMAR फीड.",
        },
        {
          label: 'ब्लोअर', title: 'ब्लोअर, प्रेशर आणि फिल्ट्रेशन',
          body: "आणखी खाली: Blower-1 आणि Blower-2 मध्ये बदलणारे <strong>Blowers</strong>, <strong>PSF Pressure</strong> (<strong>0.04</strong>, 2.5 kg/cm² रेफरन्सच्या खाली), <strong>Filtrate Pump</strong> आणि <strong>Filter Feed Pump</strong>, मग <strong>Filtered Water Reuse</strong>, <strong>SMAR Sludge</strong> आणि <strong>DAF Sludge</strong> पंप आणि 0.6 kg/cm² रेफरन्ससमोर <strong>Blower Header Pressure</strong>.",
          voice: "मग आळीपाळीने चालणारे ब्लोअर, मर्यादेसमोर फिल्टर प्रेशर, फिल्ट्रेशन आणि री-यूज पंप, आणि ब्लोअर हेडर प्रेशर.",
        },
        {
          label: 'डोसिंग', title: 'डोसिंग, व्हॉल्व्ह, ऑटो आणि ट्रिप',
          body: "पेजच्या शेवटी <strong>Caustic</strong>, <strong>Chlorine</strong> आणि <strong>Alkaline</strong> डोसिंग पंप, <strong>Poly Dosing Tank Agitator</strong>, <strong>Solenoid</strong> आणि <strong>Pneumatic Valves</strong>, आणि संपूर्ण प्लांटचे दोन चार्ट: प्रत्येक पंपाचा <strong>Auto Manual status</strong> (1 = Auto) आणि <strong>Trip Status</strong> (1 = Trip).",
          voice: "शेवटी डोसिंग पंप, ॲजिटेटर आणि व्हॉल्व्ह, आणि कोणते पंप ऑटोमध्ये आहेत आणि कोणते ट्रिप झाले हे दाखवणारे दोन चार्ट.",
        },
        {
          label: 'झटपट रेंज', title: 'एका क्लिकमध्ये रेंज',
          body: "<strong>Granularity</strong> <strong>Hours</strong> आणि <strong>Days</strong> मध्ये बदलते. रेंज ड्रॉपडाउन <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, <strong>Last 3</strong>, <strong>7</strong>, <strong>10</strong> किंवा <strong>30 Days</strong> वर नेतो — प्रत्येक विजेट पुन्हा तयार होते.",
          voice: "ग्रॅन्युलॅरिटी तास आणि दिवसांमध्ये बदलते, आणि रेंज ड्रॉपडाउन आज, काल, किंवा मागील तीन ते तीस दिवसांवर नेतो.",
        },
        {
          label: 'रेंज', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "रेंज पिकर दोन महिन्यांच्या कॅलेंडरवर <strong>Last 3 Months</strong>, <strong>Last 6 Months</strong> आणि <strong>Custom</strong> तारखा, <strong>12</strong> किंवा <strong>24 Hour</strong> घड्याळ, आणि रोज एकच टाइम-स्लॉट पुन्हा पाहण्यासाठी <strong>Smart Hours</strong> जोडतो. ग्रॅन्युलॅरिटी कालावधीनुसार चालते — सहा महिन्यांसाठी <strong>Weeks</strong> किंवा <strong>Months</strong> — आणि <strong>Apply Selection</strong> पेज पुन्हा तयार करतो.",
          voice: "मोठ्या व्ह्यूसाठी महिने किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी कालावधीनुसार चालते, आणि अप्लाय सिलेक्शन पेज पुन्हा तयार करतो.",
        },
        {
          label: 'साप्ताहिक', title: 'सहा महिने, आठवड्यागणिक',
          body: "लागू केल्यावर बारमध्ये <strong>Weeks</strong>, <strong>Custom</strong>, <strong>01 May 2026</strong> ते <strong>17 Nov 2026</strong> दिसते, आणि प्रत्येक चार्ट अर्ध्या वर्षाचा ट्रेंड दाखवतो — टाकी लेव्हल, फ्लो आणि इनलेट फ्लोमीटर (<strong>59.6</strong>). <strong>Save</strong> हा व्ह्यू पुढच्या वेळेसाठी ठेवतो.",
          voice: "लागू केल्यावर प्रत्येक चार्ट अर्धे वर्ष आठवड्यागणिक दाखवतो — आणि सेव्ह तो व्ह्यू पुढच्या वेळेसाठी ठेवतो.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'स्टॉक आणि वापर',
          body: "<strong>साइडबार → Inventory</strong>. <strong>Inventory</strong> <strong>BIL Sikanderpur Store</strong> मधील प्रत्येक केमिकल दाखवते — <strong>Urea</strong> <strong>17 Kg</strong>, <strong>DAP</strong> <strong>30 Kg</strong>, <strong>Poly</strong> <strong>13.21 Kg</strong>, <strong>Caustic</strong>, <strong>PAC</strong> <strong>93 Kg</strong>, <strong>Lime</strong> <strong>224 Kg</strong>, <strong>Defoamer</strong> आणि <strong>Hypo</strong> <strong>120 Kg</strong> — <strong>Last Consumption</strong> आणि <strong>Actual</strong> विरुद्ध <strong>Expected</strong> वापरासह. चेतावणी आयकन तपासायच्या गोष्टी दाखवतो; सर्च आणि फिल्टर वर आहेत.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरी प्रत्येक केमिकलचा स्टॉक, शेवटचा वापर, आणि प्रत्यक्ष विरुद्ध अपेक्षित वापर दाखवते. चेतावणी आयकन काय तपासायचे ते सांगतात.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "<strong>साइडबार → Tickets</strong>. <strong>Tickets</strong> मध्ये <strong>15 उघडी</strong> (13 ओव्हरड्यू, 13 एस्कलेटेड) आणि <strong>29 बंद</strong> तिकिटे आहेत, वर्गानुसार — Electrical, Process, Mechanical इत्यादी. प्रत्येक तिकिटावर टॅग (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), तयार झाल्याची वेळ, वर्ग आणि प्लांट दिसतो — उदा. <em>Outlet BOD of Treated water is greater than 30 ppm</em>. <strong>Create New Ticket</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे पेज उघडे आणि बंद मुद्दे वर्गानुसार मोजते. प्रत्येक तिकिटावर त्याचे टॅग, वेळ आणि एस्कलेशन लेव्हल दिसतो.",
        },
        {
          label: 'एक तिकीट', title: 'तिकिटाची संपूर्ण कहाणी',
          body: "तिकीट उघडल्यावर ते कधी तयार झाले, प्लांट, <strong>Problem</strong> — <em>Treated Water pH Sensor is not working</em> — त्याचे <strong>Description</strong> (सप्लायरकडून नवा सेन्सर येत आहे) आणि <strong>Category</strong> (DP Sensor Issues) दिसतात. <strong>History</strong> प्रत्येक अपडेट नोंदवते; कमेंट जोडा, किंवा <strong>Resolve</strong> करा.",
          voice: "प्रत्येक तिकिटात समस्या, योजना आणि संपूर्ण हिस्ट्री असते. त्यावर कमेंट करा, मग ते रिझॉल्व्ह करा.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "संपूर्ण प्लांटसाठी <strong>BIL Sikanderpur Analytics</strong> — फ्लो, गुणवत्ता, जैविक, ऊर्जा आणि उपकरणे. लक्ष देण्याच्या गोष्टींसाठी <strong>Tickets</strong>. केमिकल स्टॉकसाठी <strong>Inventory</strong>. देखभालीसाठी प्लांटखाली <strong>Maintenance</strong>. हे सर्व साइडबारमधून उघडतात — Maintenance: <strong>साइडबार → BIL Sikanderpur → Maintenance</strong>.",
          voice: "संपूर्ण प्लांटसाठी ॲनालिटिक्स, लक्ष देण्याच्या गोष्टींसाठी तिकिटे, केमिकल स्टॉकसाठी इन्व्हेंटरी, आणि देखभालीसाठी मेंटेनन्स. हे सर्व साइडबारमधून उघडतात.",
        },
      ],
    },
  },
};

export default lesson;
