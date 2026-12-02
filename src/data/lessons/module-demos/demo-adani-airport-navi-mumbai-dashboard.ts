import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-adani-airport-navi-mumbai-dashboard`;

/**
 * Demo — Adani Airport Navi Mumbai (4.5 MLD STP + DMF / UF / RO), platform tour.
 * (hidden module-demos)
 *
 * Built from the 6:32 recording uploaded 2026-11-27 (Content Studio job
 * ba8f1289, demo_style=overview, no notes). New demo — no earlier Adani Navi
 * Mumbai demo.
 *
 * The recording: Dashboard on "Detailed Analytics Page - 4.5 MLD", scrolled top
 * to bottom — Plant Summary (inlet / filtration / DMF / UF / RO flows, energy,
 * energy per KL, hydraulic efficiency), Inlet and Outlet STP Quality
 * Parameters table, Primary Treatment (receiving chamber, inlet flow, inlet
 * COD / BOD / TSS / pH, EQT volume), Biological System Performance (SBR level,
 * volume, DO; expanded chart with legend toggling and Reset Zoom; Choose chart
 * → Table / Bar Graph and the Save Current View bar; SBR valve status),
 * Tertiary Treatment (filter pressures, delta pressure, outlet flow, DMF valve
 * status, level switch), outlet COD / BOD / TSS / pH, self-cleaning filters,
 * UF and RO (valves, flows, ORP, TDS, recovery, salt rejection, SDI), Sludge
 * Dewatering level switch, Energy and Equipment Status (panel energy, running
 * hours, auto-manual, trip, screens) and one status chart per machine group,
 * blower / UF / RO frequencies and the SBR-1..4 cycle cards → granularity and
 * range picker (12/24 hour, Smart Hours, Last 3 Months with Weeks/Months,
 * Apply Selection) → side menu → Inventory → Chemical Logs → Insights →
 * Data Input → Task List → ScadaView – Adani Navi Mumbai 4.5 MLD.
 *
 * Style: `overview` — one step per page or dashboard section, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground; cross-frame patches from neighbouring frames on the quality
 * table, inlet charts, filter chart, energy labels, range picker and insight
 * counters; in-frame clones on the nav row, card borders, RO tile and the
 * cycle-card label).
 *
 * Judgement calls:
 *  - Controls and Plant Summary share one frame (same screen, different
 *    spotlight) — the controls bar is only on screen at the top of the page.
 *  - The expanded-chart step uses a frame without the hover tooltip (in the
 *    tooltip frame the pointer sits on its text); the copy still describes it
 *    (27 Nov 09:18 am, SBR-1 Level 79.48, Raw).
 *  - Dozens of near-identical on/off status charts (blowers, pumps, mixers,
 *    dosing) are named in one step rather than one step each.
 *  - Sludge Dewatering (a single level-switch chart) is folded into the UF/RO
 *    step.
 *  - Chemical Logs had no entries in the recorded window; the copy says so.
 *  - RO-1's recovery / salt-rejection tiles read 0 / -229.96 in the window;
 *    the copy quotes RO-2's recovery instead of calling out RO-1's reading.
 */
const lesson: Lesson = {
  id: 'demo-adani-airport-navi-mumbai-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 12,
  estimatedMinutes: 4,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    summary: `${BASE}/summary.jpg`,
    quality: `${BASE}/quality.jpg`,
    primary: `${BASE}/primary.jpg`,
    bio: `${BASE}/bio.jpg`,
    expand: `${BASE}/expand.jpg`,
    table: `${BASE}/table.jpg`,
    tertiary: `${BASE}/tertiary.jpg`,
    outlet: `${BASE}/outlet.jpg`,
    ro: `${BASE}/ro.jpg`,
    energy: `${BASE}/energy.jpg`,
    status: `${BASE}/status.jpg`,
    cycles: `${BASE}/cycles.jpg`,
    range: `${BASE}/range.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    chemlogs: `${BASE}/chemlogs.jpg`,
    insights: `${BASE}/insights.jpg`,
    datainput: `${BASE}/datainput.jpg`,
    tasks: `${BASE}/tasks.jpg`,
    scada: `${BASE}/scada.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.8%', height: '44%' },
      cursor: [
        { at: 0, x: 5, y: 13 },
        { at: 0.2, x: 5, y: 20 },
        { at: 0.38, x: 6, y: 26.7 },
        { at: 0.55, x: 5, y: 33.7 },
        { at: 0.7, x: 4.5, y: 40.4 },
        { at: 0.85, x: 8, y: 48.9 },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'summary', caption: 'The controls that drive every widget',
      spotlight: { top: '10%', left: '1.8%', width: '96.3%', height: '21.5%' },
      cursor: [
        { at: 0, x: 12.3, y: 25.7 },
        { at: 0.22, x: 46.9, y: 25.7 },
        { at: 0.36, x: 55, y: 25.7 },
        { at: 0.5, x: 68.8, y: 25.7 },
        { at: 0.62, x: 85, y: 25.7 },
        { at: 0.74, x: 75.8, y: 14.2 },
        { at: 0.82, x: 80.9, y: 14.2 },
        { at: 0.9, x: 85.8, y: 14.2 },
        { at: 0.96, x: 90.8, y: 14.2 },
      ],
    },
    // S3 — Plant Summary
    {
      mode: 'detail', screenshot: 'summary', caption: 'The plant in one row',
      spotlight: { top: '41.8%', left: '1.8%', width: '96.3%', height: '57%' },
      cursor: [
        { at: 0, x: 9.4, y: 55.5 },
        { at: 0.15, x: 25.6, y: 55.5 },
        { at: 0.32, x: 49.8, y: 62.6 },
        { at: 0.48, x: 82, y: 62.6 },
        { at: 0.64, x: 41.8, y: 91.4 },
        { at: 0.78, x: 58, y: 91.4 },
        { at: 0.9, x: 74.2, y: 94.8 },
      ],
    },
    // S4 — Inlet and Outlet STP Quality Parameters
    {
      mode: 'detail', screenshot: 'quality', caption: 'Inlet against outlet',
      spotlight: { top: '23.9%', left: '1.8%', width: '96.1%', height: '69.3%' },
      cursor: [
        { at: 0, x: 6.9, y: 38.6 },
        { at: 0.18, x: 15.2, y: 50.3 },
        { at: 0.32, x: 34.6, y: 50.3 },
        { at: 0.48, x: 64.8, y: 50.3 },
        { at: 0.62, x: 75.5, y: 50.3 },
        { at: 0.76, x: 93.6, y: 50.3 },
        { at: 0.9, x: 75.5, y: 82 },
      ],
    },
    // S5 — Primary Treatment
    {
      mode: 'detail', screenshot: 'primary', caption: 'Inlet quality, against its limits',
      spotlight: { top: '26.6%', left: '1.8%', width: '96.1%', height: '67.7%' },
      cursor: [
        { at: 0, x: 29.7, y: 66.7 },
        { at: 0.3, x: 62, y: 72.4 },
        { at: 0.6, x: 82, y: 63.3 },
        { at: 0.8, x: 94.4, y: 60.4 },
      ],
    },
    // S6 — Biological System Performance
    {
      mode: 'detail', screenshot: 'bio', caption: 'The SBRs, tank by tank',
      spotlight: { top: '20.8%', left: '1.8%', width: '96.1%', height: '67.7%' },
      cursor: [
        { at: 0, x: 16.4, y: 49 },
        { at: 0.3, x: 50, y: 49 },
        { at: 0.6, x: 78, y: 47.4 },
        { at: 0.82, x: 94.9, y: 69.7 },
      ],
    },
    // S7 — expanded chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read any point',
      spotlight: { top: '14%', left: '4.9%', width: '90.2%', height: '71.1%' },
      cursor: [
        { at: 0, x: 47.4, y: 36.4 },
        { at: 0.35, x: 43.8, y: 24.9 },
        { at: 0.7, x: 88.5, y: 16.8 },
        { at: 0.9, x: 94.1, y: 16.8 },
      ],
    },
    // S8 — Choose chart → Table, Save Current View
    {
      mode: 'detail', screenshot: 'table', caption: 'A table, a bar graph, or a line',
      spotlight: { top: '20.8%', left: '1.8%', width: '31.4%', height: '67.7%' },
      cursor: [
        { at: 0, x: 25.7, y: 23 },
        { at: 0.15, x: 27.2, y: 23 },
        { at: 0.3, x: 28.7, y: 23 },
        { at: 0.5, x: 17.2, y: 55.8 },
        { at: 0.75, x: 77.3, y: 94.2 },
        { at: 0.9, x: 87.1, y: 94.2 },
      ],
    },
    // S9 — Tertiary Treatment
    {
      mode: 'detail', screenshot: 'tertiary', caption: 'Every filter, every pressure',
      spotlight: { top: '19.8%', left: '1.8%', width: '96.1%', height: '67.9%' },
      cursor: [
        { at: 0, x: 15.6, y: 50.8 },
        { at: 0.35, x: 49.6, y: 47.4 },
        { at: 0.55, x: 62.5, y: 56 },
        { at: 0.8, x: 78.1, y: 50.8 },
      ],
    },
    // S10 — outlet quality
    {
      mode: 'detail', screenshot: 'outlet', caption: 'What leaves the plant',
      spotlight: { top: '15.1%', left: '1.8%', width: '96.1%', height: '67.7%' },
      cursor: [
        { at: 0, x: 29.7, y: 49.9 },
        { at: 0.3, x: 62.3, y: 48.4 },
        { at: 0.6, x: 94.9, y: 58.9 },
        { at: 0.85, x: 9, y: 87.5 },
      ],
    },
    // S11 — UF and RO
    {
      mode: 'detail', screenshot: 'ro', caption: 'UF and RO performance',
      spotlight: { top: '16.4%', left: '1.8%', width: '80%', height: '67.9%' },
      cursor: [
        { at: 0, x: 15.6, y: 50.8 },
        { at: 0.3, x: 41.8, y: 30.5 },
        { at: 0.48, x: 58, y: 30.5 },
        { at: 0.64, x: 74.2, y: 30.5 },
        { at: 0.82, x: 41.8, y: 65.1 },
      ],
    },
    // S12 — Energy and Equipment Status
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy and running hours',
      spotlight: { top: '15.2%', left: '1.8%', width: '96.3%', height: '67.9%' },
      cursor: [
        { at: 0, x: 29.7, y: 40.1 },
        { at: 0.35, x: 63.7, y: 35.2 },
        { at: 0.65, x: 82, y: 72.1 },
        { at: 0.88, x: 9.4, y: 87.8 },
      ],
    },
    // S13 — machine status charts
    {
      mode: 'detail', screenshot: 'status', caption: 'On or off, machine by machine',
      spotlight: { top: '14.4%', left: '1.8%', width: '96.1%', height: '67.7%' },
      cursor: [
        { at: 0, x: 9.2, y: 38.2 },
        { at: 0.3, x: 41.4, y: 38.2 },
        { at: 0.6, x: 82, y: 53 },
        { at: 0.85, x: 76.6, y: 86.8 },
      ],
    },
    // S14 — frequencies and SBR cycle cards
    {
      mode: 'detail', screenshot: 'cycles', caption: 'Frequencies and SBR cycles',
      spotlight: { top: '18.8%', left: '1.8%', width: '96.1%', height: '68.7%' },
      cursor: [
        { at: 0, x: 29.7, y: 45 },
        { at: 0.3, x: 54.7, y: 53.8 },
        { at: 0.55, x: 69.5, y: 33.8 },
        { at: 0.85, x: 90.6, y: 85.8 },
      ],
    },
    // S15 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '8.8%', left: '15.6%', width: '68.8%', height: '81.6%' },
      cursor: [
        { at: 0, x: 40.5, y: 15.2 },
        { at: 0.15, x: 49.5, y: 22 },
        { at: 0.28, x: 64.3, y: 22 },
        { at: 0.42, x: 32, y: 30.5 },
        { at: 0.55, x: 19.1, y: 42.6 },
        { at: 0.7, x: 19.7, y: 61.3 },
        { at: 0.88, x: 78.4, y: 84.9 },
      ],
    },
    // S16 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Chemicals and consumables',
      spotlight: { top: '16.9%', left: '1.8%', width: '96.3%', height: '83%' },
      cursor: [
        { at: 0, x: 39, y: 21.2 },
        { at: 0.25, x: 5.7, y: 50.9 },
        { at: 0.45, x: 23.4, y: 50.9 },
        { at: 0.65, x: 79.7, y: 40.9 },
        { at: 0.85, x: 90, y: 49.4 },
      ],
    },
    // S17 — Chemical Logs
    {
      mode: 'detail', screenshot: 'chemlogs', caption: 'Every movement, logged',
      spotlight: { top: '15.2%', left: '1.6%', width: '96.9%', height: '55.8%' },
      cursor: [
        { at: 0, x: 52, y: 17.9 },
        { at: 0.2, x: 39.8, y: 28.4 },
        { at: 0.35, x: 63.6, y: 28.4 },
        { at: 0.5, x: 82.3, y: 28.4 },
        { at: 0.65, x: 13.3, y: 39.3 },
        { at: 0.8, x: 7.2, y: 60.2 },
        { at: 0.92, x: 62.7, y: 49.4 },
      ],
    },
    // S18 — Insights
    {
      mode: 'detail', screenshot: 'insights', caption: 'Alarms, counted and explained',
      spotlight: { top: '39.4%', left: '1.8%', width: '96.1%', height: '60.6%' },
      cursor: [
        { at: 0, x: 7, y: 44.3 },
        { at: 0.15, x: 30.9, y: 44.3 },
        { at: 0.3, x: 55.9, y: 44.3 },
        { at: 0.42, x: 79.7, y: 44.3 },
        { at: 0.6, x: 19.5, y: 61.6 },
        { at: 0.88, x: 93.4, y: 13 },
      ],
    },
    // S19 — Data Input
    {
      mode: 'detail', screenshot: 'datainput', caption: 'Manual readings, sensor by sensor',
      spotlight: { top: '11.8%', left: '1.8%', width: '96.4%', height: '86.3%' },
      cursor: [
        { at: 0, x: 16.8, y: 23.9 },
        { at: 0.15, x: 45.9, y: 23.9 },
        { at: 0.28, x: 70.3, y: 23.9 },
        { at: 0.42, x: 41.3, y: 41.5 },
        { at: 0.6, x: 67.7, y: 41.5 },
        { at: 0.75, x: 90.6, y: 23.9 },
        { at: 0.9, x: 94.1, y: 14.6 },
      ],
    },
    // S20 — Task List
    {
      mode: 'detail', screenshot: 'tasks', caption: "Who does what, and what's pending",
      spotlight: { top: '30.5%', left: '1.6%', width: '96.5%', height: '69.5%' },
      cursor: [
        { at: 0, x: 11.7, y: 49.4 },
        { at: 0.25, x: 74.2, y: 49.4 },
        { at: 0.45, x: 80.9, y: 49.4 },
        { at: 0.62, x: 30.5, y: 23.4 },
        { at: 0.75, x: 88.3, y: 23.4 },
        { at: 0.9, x: 94.1, y: 12.9 },
      ],
    },
    // S21 — ScadaView
    {
      mode: 'detail', screenshot: 'scada', caption: 'The whole plant, live',
      spotlight: { top: '14.9%', left: '1.8%', width: '96.4%', height: '83%' },
      cursor: [
        { at: 0, x: 18.2, y: 18.1 },
        { at: 0.2, x: 39, y: 57.5 },
        { at: 0.45, x: 65.2, y: 18.1 },
        { at: 0.58, x: 70.9, y: 18.1 },
        { at: 0.7, x: 79.7, y: 18.1 },
        { at: 0.8, x: 91, y: 18.1 },
        { at: 0.92, x: 90.9, y: 82.7 },
      ],
    },
    // S22 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.8%', height: '44%' },
      cursor: [
        { at: 0, x: 5, y: 13 },
        { at: 0.2, x: 6, y: 26.7 },
        { at: 0.4, x: 5, y: 33.7 },
        { at: 0.55, x: 5, y: 20 },
        { at: 0.7, x: 4.5, y: 40.4 },
        { at: 0.85, x: 8, y: 48.9 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Adani Airport Navi Mumbai,<br><em>4.5 MLD on one screen.</em>',
      subtitle:
        'A quick tour of your platform — the detailed analytics dashboard from plant summary to SBR cycles, then inventory, insights, data input, tasks and ScadaView — and how to move between them.',
      chapter: 'Demo · Adani Airport Navi Mumbai',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "Tap the <strong>menu icon</strong> at the top left to open the <strong>sidebar</strong>: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>Task List</strong> and <strong>ScadaView – Adani Navi Mumbai</strong>. Every page in this tour opens from here — each step tells you which entry to click.",
          voice: "Tap the menu icon at the top left to open the sidebar. From there you reach the dashboard, inventory, insight list, data input, task list, and ScadaView for Adani Navi Mumbai.",
        },
        {
          label: 'Controls', title: 'The controls that drive every widget',
          body: "<em>Sidebar → <strong>Dashboard</strong>.</em> The dashboard opens on <strong>Detailed Analytics Page – 4.5 MLD</strong>. The <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>edit layout</strong> and <strong>share</strong>.",
          voice: "From the sidebar, open Dashboard. The page selector, granularity and date range drive every widget on the page. Refresh, download, settings and layout sit top right.",
        },
        {
          label: 'Summary', title: 'The plant in one row',
          body: "<strong>Plant Summary</strong> leads with <strong>STP Inlet Flow</strong> <strong>608.87 KL</strong> and <strong>Total Filtration Outlet Flow</strong> <strong>362.55 KL</strong> for the last 24 hours, then each <strong>DMF</strong> filter, each <strong>UF</strong> outlet and the <strong>UF CEB</strong> flow, and each RO's permeate and reject. <strong>Total Energy Consumption</strong> <strong>316.48 kWh</strong>, <strong>Energy per KL</strong> <strong>0.52</strong> (ref. 1.5–2.5) and the <strong>Hydraulic Efficiency</strong> gauge at <strong>59.54%</strong> (ref. above 80%) close the row.",
          voice: "Plant summary gives inlet and filtered flow, every filter, U F and R O stream, then energy, energy per kilolitre, and hydraulic efficiency — here fifty-nine percent against an eighty percent reference.",
        },
        {
          label: 'Quality', title: 'Inlet against outlet',
          body: "<strong>Inlet and Outlet STP Quality Parameters</strong> sets inlet and outlet <strong>COD</strong>, <strong>BOD</strong> and <strong>TSS</strong> side by side with their <strong>removal efficiency</strong>, as <strong>Current</strong>, <strong>Average</strong>, <strong>Minimum</strong> and <strong>Maximum</strong> for the chosen <strong>Reference</strong> (here <strong>Today</strong>). Right now COD falls from <strong>144.33</strong> to <strong>45.31</strong>, BOD from <strong>63.27</strong> to <strong>9.93</strong>, and TSS from <strong>497.79</strong> to <strong>3.76</strong> — a <strong>99.26%</strong> removal. Values in red need a look.",
          voice: "The quality table sets inlet against outlet C O D, B O D and suspended solids, with removal efficiency — current, average, minimum and maximum. Red values need a look.",
        },
        {
          label: 'Primary', title: 'Inlet quality, against its limits',
          body: "<strong>Primary Treatment</strong> charts the <strong>Receiving chamber level</strong>, <strong>Inlet Flow</strong> per hour and <strong>Total Inlet Flow</strong>, then inlet quality against its reference band: <strong>STP Inlet COD</strong> <strong>295.05</strong> (ref. under 600), <strong>STP Inlet BOD</strong> <strong>129.34</strong> (under 300) and <strong>STP Inlet TSS</strong> <strong>484.86</strong> — above its 400 ppm reference. <strong>STP Inlet pH</strong> and the <strong>Volume of Effluent present in EQT</strong> (<strong>40.56</strong>) follow.",
          voice: "Primary treatment tracks the receiving chamber, inlet flow, and inlet quality against its band — here inlet suspended solids sit above their four hundred limit.",
        },
        {
          label: 'Biology', title: 'The SBRs, tank by tank',
          body: "<strong>Biological System Performance</strong> follows each SBR: the <strong>Level of each SBR tank</strong> (SBR-1 at <strong>80.39%</strong>), the <strong>Volume of Effluent in each SBR</strong> against its 1055 KL reference, and the <strong>DO level in each SBR Tank</strong> — SBR-1's DO swings with its cycle, ending at <strong>0.35</strong>. A <strong>Valve Status</strong> chart for each SBR sits below.",
          voice: "Biological performance follows each S B R — its level, the effluent volume inside, and dissolved oxygen through every cycle — with valve status below.",
        },
        {
          label: 'Expand', title: 'Open a chart, read any point',
          body: "<strong>Expand</strong> any widget to read it full size. Hover a point for its time, value and <strong>Aggregation Type</strong> — for example <strong>27 Nov 09:18 am</strong>, SBR-1 Level <strong>79.48</strong>, <strong>Raw</strong>. Click a legend entry to hide that series, drag to zoom, and <strong>Reset Zoom</strong> brings the full window back.",
          voice: "Expand any chart to read each point. Click the legend to hide a series, drag to zoom, then reset.",
        },
        {
          label: 'Chart type', title: 'A table, a bar graph, or a line',
          body: "Hover a widget for its tools — <strong>download CSV</strong>, <strong>expanded view</strong>, <strong>Choose chart</strong>, <strong>edit</strong> and <strong>info</strong>. <strong>Choose chart</strong> switches it to a <strong>Table</strong> (here every SBR level as a number) or a <strong>Bar Graph</strong>, and back to a <strong>Line Graph</strong>. Any change raises <strong>Save Current View</strong>: <strong>Save</strong> keeps it, <strong>Save As</strong> makes a new view, <strong>Cancel</strong> drops it.",
          voice: "Choose chart turns any widget into a table or bar graph. Then save the view, save it as a new one, or cancel.",
        },
        {
          label: 'Tertiary', title: 'Every filter, every pressure',
          body: "<strong>Tertiary Treatment</strong> covers the four DMF filters: <strong>Inlet and Outlet Pressure of each Filter</strong>, <strong>Delta Pressure across Filters</strong> against its <strong>0.7 kg/cm²</strong> reference (latest <strong>0.41</strong>, <strong>0.27</strong>, <strong>0.26</strong>, <strong>0.08</strong>), and the <strong>Outlet flow of each filter</strong>. Below come each filter's outlet total, a <strong>Valve Status</strong> chart for DMF-1 to DMF-4, and the <strong>Level switch status</strong>.",
          voice: "Tertiary treatment shows each filter's pressures, the pressure drop against its point-seven limit, outlet flow, and valve status.",
        },
        {
          label: 'Outlet', title: 'What leaves the plant',
          body: "Outlet quality is charted against tight bands: <strong>STP Outlet COD</strong> <strong>45.31</strong> (ref. under 50), <strong>STP Outlet BOD</strong> <strong>9.93</strong> (under 10) and <strong>STP Outlet TSS</strong> <strong>3.76</strong> (under 10). <strong>STP Outlet pH</strong> (<strong>6.77</strong>), <strong>Pressure across Self cleaning filters</strong> and their <strong>Delta Pressure</strong> follow.",
          voice: "Outlet charts hold C O D, B O D and suspended solids inside their limits — B O D sits just under ten — followed by pH and the self-cleaning filters.",
        },
        {
          label: 'UF & RO', title: 'UF and RO performance',
          body: "Next come the <strong>UF</strong> and <strong>RO</strong> trains: UF valve status, <strong>Flowrate of each UF and CEB</strong>, flow treated by each UF, RO tank level switches, permeate and reject flows, inlet <strong>ORP</strong>, <strong>Outlet TDS</strong> and <strong>RO Reject TDS</strong>. Tiles give <strong>RO-1 and RO-2 Outlet pH</strong> against 6.5–7.0, <strong>Recovery %</strong> (RO-2 <strong>81.05</strong>), <strong>Salt Rejection %</strong> and the <strong>UF SDI Analyser</strong>. The <strong>Sludge Dewatering System</strong> level switches close the section.",
          voice: "U F and R O come next — flows, T D S, valve status, and tiles for recovery, salt rejection and S D I — then sludge dewatering.",
        },
        {
          label: 'Energy', title: 'Energy and running hours',
          body: "<strong>Energy and Equipment Status</strong> opens with <strong>Each Panel Energy Consumption</strong> — Panel-2 Meter-2 (SBR) leads at <strong>182.99 kWh</strong> — beside <strong>Equipment Running Hours</strong> for every screen, grit chamber, pump, mixer and blower, and <strong>Equipment Auto Manual Status</strong> (1 = AUTO). <strong>Equipment Trip Status</strong>, <strong>Valve Auto Manual Status</strong> and <strong>Screen Running Status</strong> follow.",
          voice: "Energy and equipment shows each panel's energy — the S B R panel leads — with running hours, auto-manual status and trips for every machine.",
        },
        {
          label: 'Status', title: 'On or off, machine by machine',
          body: "Then a status chart for each group (1 = ON): vortex grit chambers, grit pumps, the classifier, receiving chamber blowers, sewage transfer pumps, the <strong>Air Blowers</strong> for SBR 1 &amp; 2 and SBR 3 &amp; 4, anoxic mixers, <strong>RAS</strong> and <strong>SAS</strong> pumps, filter feed and backwash pumps, UF and RO feed pumps, high-pressure and recirculation pumps, and every dosing pump and agitator.",
          voice: "Below, a status chart for every group of machines shows exactly when each blower, pump and mixer ran.",
        },
        {
          label: 'Cycles', title: 'Frequencies and SBR cycles',
          body: "Drive frequencies come next — <strong>SBR Blower Frequency</strong>, <strong>UF Feed Pump Frequency</strong> (<strong>50.6</strong> and <strong>44.1</strong>) and <strong>RO Feed Pump Frequency</strong>. Then a card per SBR, <strong>SBR-1 Cycle</strong> to <strong>SBR-4 Cycle</strong>, lists the current <strong>Fill</strong>, <strong>Aeration</strong>, <strong>Settle</strong>, <strong>Decant</strong>, <strong>Idle</strong>, <strong>All Auto</strong>, <strong>Healthy Bit</strong> and <strong>Bypass Bit</strong> by time.",
          voice: "Drive frequencies come next, then a card for each S B R shows which stage — fill, aeration, settle or decant — it is in.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker offers presets from <strong>Today</strong> to <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. Granularity follows the window — <strong>Hours</strong> or <strong>Days</strong> for short ranges, <strong>Weeks</strong> or <strong>Months</strong> for <strong>Last 3 Months</strong>. <strong>Apply Selection</strong> redraws everything: STP inlet since 1 Aug reads <strong>111,267.93 KL</strong>.",
          voice: "Pick a preset or custom dates. Granularity follows the window, and apply selection redraws every widget — here three months of data.",
        },
        {
          label: 'Inventory', title: 'Chemicals and consumables',
          body: "<em>Sidebar → <strong>Inventory</strong>.</em> <strong>Inventory</strong> lists each item in the <strong>Adani Navi Mumbai 4500 KLD</strong> store — <strong>Urea</strong>, <strong>DAP</strong>, <strong>Chlorine Balance</strong>, <strong>SMBS</strong>, <strong>Antiscalant</strong>, <strong>HCL</strong>, <strong>Caustic</strong>, <strong>Poly-cationic</strong> and the <strong>DO Kit</strong> — with <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> consumption (Urea <strong>10 Kg</strong> a day). A warning icon flags items that need attention.",
          voice: "From the sidebar, open Inventory. Inventory lists every chemical with its stock, last use, and actual against expected daily consumption. Warning icons flag what needs attention.",
        },
        {
          label: 'Chemical logs', title: 'Every movement, logged',
          body: "<em>Sidebar → <strong>Inventory</strong> → open an item.</em> Opening an item leads to <strong>Chemical Logs</strong>: tabs for <strong>All Asset</strong> and <strong>Adani Navi Mumbai 4.5 MLD</strong>, <strong>Solutions</strong>, <strong>Current Balance</strong>, <strong>Current Month Usage</strong> and <strong>Last Month Usage</strong>, a <strong>Date</strong> range (27 Oct – 27 Nov 2026), and filters for <strong>Remarks</strong> and <strong>Amount</strong>. No entries were recorded in this window.",
          voice: "From the sidebar, open Inventory, then pick an item. Chemical logs show each item's balance and monthly usage, with every entry filterable by date, remark and amount.",
        },
        {
          label: 'Insights', title: 'Alarms, counted and explained',
          body: "<em>Sidebar → <strong>Insight List</strong>.</em> <strong>Insights</strong> counts <strong>66,770</strong> insights — <strong>59 Open Alarms</strong>, <strong>66,711 Closed Alarms</strong> and <strong>Achievements</strong>. Each says what happened and what to do, like <em>Pressure drop across self cleaning filter-1 is more than 0.7 kg/cm²</em> — <em>Perform backwash</em> — with its priority, asset and type. Filter by workspace, asset, type, priority and time, or <strong>Create Insight</strong>.",
          voice: "From the sidebar, open Insight List. Insights counts open and closed alarms. Each one says what happened and what to do — like a filter pressure drop that calls for a backwash.",
        },
        {
          label: 'Data input', title: 'Manual readings, sensor by sensor',
          body: "<em>Sidebar → <strong>Data Input</strong>.</em> <strong>Data Input</strong> lists each manual sensor — <strong>FRC</strong> and <strong>pH</strong> at the J38 UF feed tank, <strong>COD</strong>, <strong>BOD</strong>, <strong>pH</strong> and <strong>TSS</strong> at the receiving chamber, <strong>SV 30</strong> for each SBR — with its <strong>Ranges</strong>, an <strong>Enter Value</strong> box, <strong>Media</strong>, <strong>Frequency</strong> (once a day or once a month) and <strong>Last Value</strong>. Set the <strong>Entry Date &amp; Time</strong>, or <strong>Upload File</strong> for many at once.",
          voice: "From the sidebar, open Data Input. Data input lists every manual reading with its frequency and last value. Enter values directly, or upload a file.",
        },
        {
          label: 'Tasks', title: "Who does what, and what's pending",
          body: "<em>Sidebar → <strong>Task List</strong>.</em> <strong>Task List</strong> shows each operator task with its plant, <strong>Priority Level</strong>, assignee, <strong>Task Skills</strong> (Operator, Electrical, Digital Paani Team) and <strong>Completion Status</strong> — like <em>Perform UF feed tank cleaning</em> or <em>Put the filter backwash pump in auto mode</em>. Filter by plant, user, skill and status, or <strong>Add Task</strong>.",
          voice: "From the sidebar, open Task List. The task list shows every job with its priority, skills and status. Filter it, or add a task.",
        },
        {
          label: 'ScadaView', title: 'The whole plant, live',
          body: "<em>Sidebar → <strong>ScadaView – Adani Navi Mumbai</strong>.</em> <strong>ScadaView – Adani Navi Mumbai</strong> draws the 4.5 MLD plant as one <strong>LIVE</strong> process diagram, from the screens and SBRs through the filters to UF and RO. Pick a time and press <strong>play</strong> to replay it; use <strong>Group Control</strong>, <strong>Unit Processes</strong> and <strong>Select Page</strong>, and zoom bottom right.",
          voice: "From the sidebar, open ScadaView. ScadaView draws the whole plant as a live process diagram. Replay any moment, open unit processes, and zoom in.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> for the plant at a glance and the trend behind every number. <strong>Insight List</strong> for what needs attention. <strong>Data Input</strong> and <strong>Inventory</strong> for records. <strong>Task List</strong> for the work. <strong>ScadaView</strong> for the live process.",
          voice: "Dashboard for the overview, insights for what needs attention, data input and inventory for records, tasks for the work, and ScadaView live.",
        },
      ],
    },
    hi: {
      title: 'अदाणी एयरपोर्ट नवी मुंबई,<br><em>4.5 MLD, एक स्क्रीन पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा टूर — प्लांट समरी से SBR साइकिल तक डिटेल्ड एनालिटिक्स डैशबोर्ड, फिर इन्वेंटरी, इनसाइट्स, डेटा इनपुट, टास्क और स्काडाव्यू — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अदाणी एयरपोर्ट नवी मुंबई',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेनू की दूरी पर',
          body: "ऊपर बाईं ओर <strong>मेनू आइकन</strong> दबाकर <strong>साइडबार</strong> खोलें: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>डेटा इनपुट</strong>, <strong>टास्क लिस्ट</strong> और <strong>स्काडाव्यू – अदाणी नवी मुंबई</strong>। इस टूर का हर पेज यहीं से खुलता है — हर स्टेप बताता है कि कौन सी एंट्री चुननी है।",
          voice: "ऊपर बाईं ओर मेनू आइकन दबाकर साइडबार खोलें। यहीं से डैशबोर्ड, इन्वेंटरी, इनसाइट लिस्ट, डेटा इनपुट, टास्क लिस्ट और अदाणी नवी मुंबई का स्काडाव्यू खुलता है।",
        },
        {
          label: 'कंट्रोल', title: 'हर विजेट को चलाने वाले कंट्रोल',
          body: "<em>साइडबार → <strong>डैशबोर्ड</strong>।</em> डैशबोर्ड <strong>डिटेल्ड एनालिटिक्स पेज – 4.5 MLD</strong> पर खुलता है। <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें नीचे के हर विजेट को चलाती हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>एडिट लेआउट</strong> और <strong>शेयर</strong> हैं।",
          voice: "साइडबार से डैशबोर्ड खोलें। पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की सीमा पेज के हर विजेट को चलाते हैं। रिफ़्रेश, डाउनलोड, सेटिंग्स और लेआउट ऊपर दाईं ओर हैं।",
        },
        {
          label: 'समरी', title: 'एक पंक्ति में पूरा प्लांट',
          body: "<strong>प्लांट समरी</strong> पिछले 24 घंटों के <strong>STP इनलेट फ़्लो</strong> <strong>608.87 KL</strong> और <strong>टोटल फ़िल्ट्रेशन आउटलेट फ़्लो</strong> <strong>362.55 KL</strong> से शुरू होती है, फिर हर <strong>DMF</strong> फ़िल्टर, हर <strong>UF</strong> आउटलेट और <strong>UF CEB</strong> फ़्लो, और हर RO का परमिएट व रिजेक्ट। <strong>टोटल एनर्जी कंज़म्प्शन</strong> <strong>316.48 kWh</strong>, <strong>एनर्जी पर KL</strong> <strong>0.52</strong> (संदर्भ 1.5–2.5) और <strong>हाइड्रॉलिक एफ़िशिएंसी</strong> गेज <strong>59.54%</strong> (संदर्भ 80% से ऊपर) पंक्ति पूरी करते हैं।",
          voice: "प्लांट समरी इनलेट और फ़िल्टर हुआ फ़्लो, हर फ़िल्टर, UF और RO स्ट्रीम, फिर ऊर्जा, प्रति किलोलीटर ऊर्जा और हाइड्रॉलिक एफ़िशिएंसी देती है — यहाँ अस्सी प्रतिशत के संदर्भ के सामने उनसठ प्रतिशत।",
        },
        {
          label: 'क्वालिटी', title: 'इनलेट बनाम आउटलेट',
          body: "<strong>इनलेट और आउटलेट STP क्वालिटी पैरामीटर्स</strong> इनलेट और आउटलेट <strong>COD</strong>, <strong>BOD</strong> और <strong>TSS</strong> को उनकी <strong>रिमूवल एफ़िशिएंसी</strong> के साथ रखता है — चुने गए <strong>रेफ़रेंस</strong> (यहाँ <strong>आज</strong>) के लिए <strong>करंट</strong>, <strong>एवरेज</strong>, <strong>मिनिमम</strong> और <strong>मैक्सिमम</strong>। अभी COD <strong>144.33</strong> से <strong>45.31</strong>, BOD <strong>63.27</strong> से <strong>9.93</strong>, और TSS <strong>497.79</strong> से <strong>3.76</strong> पर आता है — <strong>99.26%</strong> रिमूवल। लाल मानों पर ध्यान दें।",
          voice: "क्वालिटी टेबल इनलेट और आउटलेट COD, BOD और सस्पेंडेड सॉलिड्स को रिमूवल एफ़िशिएंसी के साथ दिखाती है — करंट, एवरेज, मिनिमम और मैक्सिमम। लाल मानों पर ध्यान दें।",
        },
        {
          label: 'प्राइमरी', title: 'इनलेट क्वालिटी, अपनी सीमाओं के सामने',
          body: "<strong>प्राइमरी ट्रीटमेंट</strong> <strong>रिसीविंग चैंबर लेवल</strong>, प्रति घंटा <strong>इनलेट फ़्लो</strong> और <strong>टोटल इनलेट फ़्लो</strong> दिखाता है, फिर इनलेट क्वालिटी उसके संदर्भ बैंड के सामने: <strong>STP इनलेट COD</strong> <strong>295.05</strong> (600 से कम), <strong>STP इनलेट BOD</strong> <strong>129.34</strong> (300 से कम) और <strong>STP इनलेट TSS</strong> <strong>484.86</strong> — अपने 400 ppm संदर्भ से ऊपर। फिर <strong>STP इनलेट pH</strong> और <strong>EQT में मौजूद एफ़्लुएंट</strong> (<strong>40.56</strong>)।",
          voice: "प्राइमरी ट्रीटमेंट रिसीविंग चैंबर, इनलेट फ़्लो और बैंड के सामने इनलेट क्वालिटी दिखाता है — यहाँ इनलेट सस्पेंडेड सॉलिड्स चार सौ की सीमा से ऊपर हैं।",
        },
        {
          label: 'बायोलॉजी', title: 'SBR, टैंक दर टैंक',
          body: "<strong>बायोलॉजिकल सिस्टम परफ़ॉर्मेंस</strong> हर SBR को दिखाता है: <strong>हर SBR टैंक का लेवल</strong> (SBR-1 <strong>80.39%</strong>), 1055 KL संदर्भ के सामने <strong>हर SBR में एफ़्लुएंट</strong>, और <strong>हर SBR टैंक का DO लेवल</strong> — SBR-1 का DO अपने साइकिल के साथ ऊपर-नीचे होता है और <strong>0.35</strong> पर ख़त्म होता है। नीचे हर SBR का <strong>वाल्व स्टेटस</strong> चार्ट है।",
          voice: "बायोलॉजिकल परफ़ॉर्मेंस हर SBR का लेवल, अंदर एफ़्लुएंट और हर साइकिल में घुली ऑक्सीजन दिखाता है — नीचे वाल्व स्टेटस।",
        },
        {
          label: 'एक्सपैंड', title: 'चार्ट खोलें, हर पॉइंट पढ़ें',
          body: "कोई भी विजेट पूरे आकार में पढ़ने के लिए <strong>एक्सपैंड</strong> करें। किसी पॉइंट पर होवर करके उसका समय, मान और <strong>एग्रीगेशन टाइप</strong> देखें — जैसे <strong>27 नवंबर 09:18 am</strong>, SBR-1 लेवल <strong>79.48</strong>, <strong>रॉ</strong>। किसी सीरीज़ को छिपाने के लिए लेजेंड पर क्लिक करें, ज़ूम के लिए ड्रैग करें, और <strong>रीसेट ज़ूम</strong> पूरी अवधि वापस लाता है।",
          voice: "कोई भी चार्ट बड़ा करके हर पॉइंट पढ़ें। सीरीज़ छिपाने के लिए लेजेंड पर क्लिक करें, ज़ूम के लिए ड्रैग करें, फिर रीसेट करें।",
        },
        {
          label: 'चार्ट टाइप', title: 'टेबल, बार ग्राफ़, या लाइन',
          body: "विजेट पर होवर करने से उसके टूल दिखते हैं — <strong>डाउनलोड CSV</strong>, <strong>एक्सपैंडेड व्यू</strong>, <strong>चूज़ चार्ट</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। <strong>चूज़ चार्ट</strong> उसे <strong>टेबल</strong> (यहाँ हर SBR लेवल एक संख्या के रूप में) या <strong>बार ग्राफ़</strong> में, और वापस <strong>लाइन ग्राफ़</strong> में बदलता है। कोई भी बदलाव <strong>सेव करंट व्यू</strong> लाता है: <strong>सेव</strong> उसे रखता है, <strong>सेव ऐज़</strong> नया व्यू बनाता है, <strong>कैंसल</strong> उसे हटाता है।",
          voice: "चूज़ चार्ट किसी भी विजेट को टेबल या बार ग्राफ़ में बदलता है। फिर व्यू सेव करें, नए नाम से सेव करें, या कैंसल करें।",
        },
        {
          label: 'टर्शियरी', title: 'हर फ़िल्टर, हर प्रेशर',
          body: "<strong>टर्शियरी ट्रीटमेंट</strong> चारों DMF फ़िल्टर दिखाता है: <strong>हर फ़िल्टर का इनलेट और आउटलेट प्रेशर</strong>, <strong>0.7 kg/cm²</strong> संदर्भ के सामने <strong>फ़िल्टरों का डेल्टा प्रेशर</strong> (ताज़ा <strong>0.41</strong>, <strong>0.27</strong>, <strong>0.26</strong>, <strong>0.08</strong>), और <strong>हर फ़िल्टर का आउटलेट फ़्लो</strong>। नीचे हर फ़िल्टर का आउटलेट टोटल, DMF-1 से DMF-4 का <strong>वाल्व स्टेटस</strong> चार्ट और <strong>लेवल स्विच स्टेटस</strong> है।",
          voice: "टर्शियरी ट्रीटमेंट हर फ़िल्टर का प्रेशर, शून्य दशमलव सात की सीमा के सामने प्रेशर ड्रॉप, आउटलेट फ़्लो और वाल्व स्टेटस दिखाता है।",
        },
        {
          label: 'आउटलेट', title: 'प्लांट से क्या बाहर जाता है',
          body: "आउटलेट क्वालिटी सख़्त बैंड के सामने दिखती है: <strong>STP आउटलेट COD</strong> <strong>45.31</strong> (50 से कम), <strong>STP आउटलेट BOD</strong> <strong>9.93</strong> (10 से कम) और <strong>STP आउटलेट TSS</strong> <strong>3.76</strong> (10 से कम)। फिर <strong>STP आउटलेट pH</strong> (<strong>6.77</strong>), <strong>सेल्फ़ क्लीनिंग फ़िल्टरों का प्रेशर</strong> और उनका <strong>डेल्टा प्रेशर</strong>।",
          voice: "आउटलेट चार्ट COD, BOD और सस्पेंडेड सॉलिड्स को उनकी सीमा में दिखाते हैं — BOD दस से ठीक नीचे है — फिर pH और सेल्फ़ क्लीनिंग फ़िल्टर।",
        },
        {
          label: 'UF और RO', title: 'UF और RO का प्रदर्शन',
          body: "आगे <strong>UF</strong> और <strong>RO</strong> ट्रेन: UF वाल्व स्टेटस, <strong>हर UF और CEB का फ़्लोरेट</strong>, हर UF से ट्रीट हुआ फ़्लो, RO टैंक लेवल स्विच, परमिएट और रिजेक्ट फ़्लो, इनलेट <strong>ORP</strong>, <strong>आउटलेट TDS</strong> और <strong>RO रिजेक्ट TDS</strong>। टाइलें 6.5–7.0 के सामने <strong>RO-1 और RO-2 आउटलेट pH</strong>, <strong>रिकवरी %</strong> (RO-2 <strong>81.05</strong>), <strong>सॉल्ट रिजेक्शन %</strong> और <strong>UF SDI एनालाइज़र</strong> देती हैं। <strong>स्लज डीवॉटरिंग सिस्टम</strong> के लेवल स्विच यह हिस्सा पूरा करते हैं।",
          voice: "आगे UF और RO — फ़्लो, TDS, वाल्व स्टेटस, और रिकवरी, सॉल्ट रिजेक्शन व SDI की टाइलें — फिर स्लज डीवॉटरिंग।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा और रनिंग घंटे',
          body: "<strong>एनर्जी एंड इक्विपमेंट स्टेटस</strong> <strong>हर पैनल के एनर्जी कंज़म्प्शन</strong> से शुरू होता है — पैनल-2 मीटर-2 (SBR) <strong>182.99 kWh</strong> के साथ सबसे आगे — उसके साथ हर स्क्रीन, ग्रिट चैंबर, पंप, मिक्सर और ब्लोअर के <strong>इक्विपमेंट रनिंग आवर्स</strong>, और <strong>इक्विपमेंट ऑटो मैनुअल स्टेटस</strong> (1 = AUTO)। फिर <strong>इक्विपमेंट ट्रिप स्टेटस</strong>, <strong>वाल्व ऑटो मैनुअल स्टेटस</strong> और <strong>स्क्रीन रनिंग स्टेटस</strong>।",
          voice: "एनर्जी और इक्विपमेंट हर पैनल की ऊर्जा दिखाता है — SBR पैनल सबसे आगे — और हर मशीन के रनिंग घंटे, ऑटो-मैनुअल स्टेटस और ट्रिप।",
        },
        {
          label: 'स्टेटस', title: 'चालू या बंद, मशीन दर मशीन',
          body: "फिर हर समूह का स्टेटस चार्ट (1 = ON): वोर्टेक्स ग्रिट चैंबर, ग्रिट पंप, क्लासिफ़ायर, रिसीविंग चैंबर ब्लोअर, सीवेज ट्रांसफ़र पंप, SBR 1 और 2 तथा SBR 3 और 4 के <strong>एयर ब्लोअर</strong>, एनॉक्सिक मिक्सर, <strong>RAS</strong> और <strong>SAS</strong> पंप, फ़िल्टर फ़ीड और बैकवॉश पंप, UF और RO फ़ीड पंप, हाई-प्रेशर और री-सर्कुलेशन पंप, और हर डोज़िंग पंप व एजिटेटर।",
          voice: "नीचे, मशीनों के हर समूह का स्टेटस चार्ट दिखाता है कि हर ब्लोअर, पंप और मिक्सर ठीक कब चला।",
        },
        {
          label: 'साइकिल', title: 'फ़्रीक्वेंसी और SBR साइकिल',
          body: "आगे ड्राइव फ़्रीक्वेंसी — <strong>SBR ब्लोअर फ़्रीक्वेंसी</strong>, <strong>UF फ़ीड पंप फ़्रीक्वेंसी</strong> (<strong>50.6</strong> और <strong>44.1</strong>) और <strong>RO फ़ीड पंप फ़्रीक्वेंसी</strong>। फिर हर SBR का एक कार्ड, <strong>SBR-1 साइकिल</strong> से <strong>SBR-4 साइकिल</strong> तक, समय के अनुसार मौजूदा <strong>फ़िल</strong>, <strong>एरेशन</strong>, <strong>सेटल</strong>, <strong>डीकैंट</strong>, <strong>आइडल</strong>, <strong>ऑल ऑटो</strong>, <strong>हेल्दी बिट</strong> और <strong>बाईपास बिट</strong> दिखाता है।",
          voice: "आगे ड्राइव फ़्रीक्वेंसी, फिर हर SBR का कार्ड दिखाता है कि वह किस चरण में है — फ़िल, एरेशन, सेटल या डीकैंट।",
        },
        {
          label: 'समय सीमा', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "रेंज पिकर में <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक प्रीसेट या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong> हैं। ग्रैन्युलैरिटी अवधि के अनुसार चलती है — छोटी अवधि के लिए <strong>घंटे</strong> या <strong>दिन</strong>, <strong>पिछले 3 महीने</strong> के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong>। <strong>अप्लाई सिलेक्शन</strong> सब कुछ दोबारा बनाता है: 1 अगस्त से STP इनलेट <strong>1,11,267.93 KL</strong>।",
          voice: "कोई प्रीसेट या कस्टम तारीख चुनें। ग्रैन्युलैरिटी अवधि के अनुसार चलती है, और अप्लाई सिलेक्शन हर विजेट दोबारा बनाता है — यहाँ तीन महीने का डेटा।",
        },
        {
          label: 'इन्वेंटरी', title: 'केमिकल और कंज़्यूमेबल',
          body: "<em>साइडबार → <strong>इन्वेंटरी</strong>।</em> <strong>इन्वेंटरी</strong> <strong>अदाणी नवी मुंबई 4500 KLD</strong> स्टोर की हर चीज़ दिखाती है — <strong>यूरिया</strong>, <strong>DAP</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>SMBS</strong>, <strong>एंटीस्केलेंट</strong>, <strong>HCL</strong>, <strong>कॉस्टिक</strong>, <strong>पॉली-कैटायनिक</strong> और <strong>DO किट</strong> — <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> खपत के साथ (यूरिया <strong>10 Kg</strong> प्रतिदिन)। चेतावनी आइकन ध्यान माँगने वाली चीज़ें दिखाता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी हर केमिकल का स्टॉक, पिछला उपयोग, और अपेक्षित के सामने वास्तविक रोज़ की खपत दिखाती है। चेतावनी आइकन बताते हैं किस पर ध्यान देना है।",
        },
        {
          label: 'केमिकल लॉग', title: 'हर लेन-देन, दर्ज',
          body: "<em>साइडबार → <strong>इन्वेंटरी</strong> → कोई आइटम खोलें।</em> किसी आइटम को खोलने पर <strong>केमिकल लॉग्स</strong> आते हैं: <strong>ऑल एसेट</strong> और <strong>अदाणी नवी मुंबई 4.5 MLD</strong> टैब, <strong>सॉल्यूशंस</strong>, <strong>करंट बैलेंस</strong>, <strong>इस महीने का उपयोग</strong> और <strong>पिछले महीने का उपयोग</strong>, एक <strong>तारीख</strong> सीमा (27 अक्टूबर – 27 नवंबर 2026), और <strong>रिमार्क्स</strong> व <strong>अमाउंट</strong> के फ़िल्टर। इस अवधि में कोई एंट्री दर्ज नहीं थी।",
          voice: "साइडबार से इन्वेंटरी खोलें, फिर कोई आइटम चुनें। केमिकल लॉग हर आइटम का बैलेंस और मासिक उपयोग दिखाते हैं, और हर एंट्री तारीख, रिमार्क और मात्रा से फ़िल्टर होती है।",
        },
        {
          label: 'इनसाइट्स', title: 'अलार्म, गिने हुए और समझाए हुए',
          body: "<em>साइडबार → <strong>इनसाइट लिस्ट</strong>।</em> <strong>इनसाइट्स</strong> <strong>66,770</strong> इनसाइट गिनता है — <strong>59 ओपन अलार्म</strong>, <strong>66,711 क्लोज़्ड अलार्म</strong> और <strong>अचीवमेंट्स</strong>। हर एक बताता है क्या हुआ और क्या करना है, जैसे <em>सेल्फ़ क्लीनिंग फ़िल्टर-1 पर प्रेशर ड्रॉप 0.7 kg/cm² से ज़्यादा है</em> — <em>बैकवॉश करें</em> — उसकी प्राथमिकता, एसेट और प्रकार के साथ। वर्कस्पेस, एसेट, प्रकार, प्राथमिकता और समय से फ़िल्टर करें, या <strong>क्रिएट इनसाइट</strong>।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। इनसाइट्स खुले और बंद अलार्म गिनता है। हर एक बताता है क्या हुआ और क्या करना है — जैसे फ़िल्टर का प्रेशर ड्रॉप, जिसके लिए बैकवॉश चाहिए।",
        },
        {
          label: 'डेटा इनपुट', title: 'मैनुअल रीडिंग, सेंसर दर सेंसर',
          body: "<em>साइडबार → <strong>डेटा इनपुट</strong>।</em> <strong>डेटा इनपुट</strong> हर मैनुअल सेंसर दिखाता है — J38 UF फ़ीड टैंक पर <strong>FRC</strong> और <strong>pH</strong>, रिसीविंग चैंबर पर <strong>COD</strong>, <strong>BOD</strong>, <strong>pH</strong> और <strong>TSS</strong>, हर SBR का <strong>SV 30</strong> — उसकी <strong>रेंज</strong>, <strong>एंटर वैल्यू</strong> बॉक्स, <strong>मीडिया</strong>, <strong>फ़्रीक्वेंसी</strong> (दिन में एक बार या महीने में एक बार) और <strong>पिछले मान</strong> के साथ। <strong>एंट्री की तारीख और समय</strong> चुनें, या कई एक साथ के लिए <strong>अपलोड फ़ाइल</strong>।",
          voice: "साइडबार से डेटा इनपुट खोलें। डेटा इनपुट हर मैनुअल रीडिंग को उसकी फ़्रीक्वेंसी और पिछले मान के साथ दिखाता है। मान सीधे डालें, या फ़ाइल अपलोड करें।",
        },
        {
          label: 'टास्क', title: 'कौन क्या करेगा, और क्या बाकी है',
          body: "<em>साइडबार → <strong>टास्क लिस्ट</strong>।</em> <strong>टास्क लिस्ट</strong> हर ऑपरेटर टास्क को उसके प्लांट, <strong>प्राथमिकता</strong>, असाइनी, <strong>टास्क स्किल्स</strong> (ऑपरेटर, इलेक्ट्रिकल, डिजिटल पानी टीम) और <strong>कंप्लीशन स्टेटस</strong> के साथ दिखाती है — जैसे <em>UF फ़ीड टैंक की सफ़ाई करें</em> या <em>फ़िल्टर बैकवॉश पंप को ऑटो मोड में रखें</em>। प्लांट, यूज़र, स्किल और स्टेटस से फ़िल्टर करें, या <strong>ऐड टास्क</strong>।",
          voice: "साइडबार से टास्क लिस्ट खोलें। टास्क लिस्ट हर काम को उसकी प्राथमिकता, स्किल और स्टेटस के साथ दिखाती है। फ़िल्टर करें, या नया टास्क जोड़ें।",
        },
        {
          label: 'स्काडाव्यू', title: 'पूरा प्लांट, लाइव',
          body: "<em>साइडबार → <strong>स्काडाव्यू – अदाणी नवी मुंबई</strong>।</em> <strong>स्काडाव्यू – अदाणी नवी मुंबई</strong> 4.5 MLD प्लांट को एक <strong>लाइव</strong> प्रोसेस डायग्राम के रूप में दिखाता है — स्क्रीन और SBR से फ़िल्टरों तक और फिर UF और RO तक। समय चुनें और दोबारा देखने के लिए <strong>प्ले</strong> दबाएँ; <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेसेस</strong> और <strong>सिलेक्ट पेज</strong> का उपयोग करें, और नीचे दाईं ओर ज़ूम करें।",
          voice: "साइडबार से स्काडाव्यू खोलें। स्काडाव्यू पूरे प्लांट को एक लाइव प्रोसेस डायग्राम में दिखाता है। कोई भी पल दोबारा देखें, यूनिट प्रोसेस खोलें, और ज़ूम करें।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "प्लांट की झलक और हर संख्या के पीछे के ट्रेंड के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>इनसाइट लिस्ट</strong>। रिकॉर्ड के लिए <strong>डेटा इनपुट</strong> और <strong>इन्वेंटरी</strong>। काम के लिए <strong>टास्क लिस्ट</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>।",
          voice: "झलक के लिए डैशबोर्ड, ज़रूरी बातों के लिए इनसाइट्स, रिकॉर्ड के लिए डेटा इनपुट और इन्वेंटरी, काम के लिए टास्क, और लाइव स्काडाव्यू।",
        },
      ],
    },
    ta: {
      title: 'அதானி ஏர்போர்ட் நவி மும்பை,<br><em>4.5 MLD, ஒரே திரையில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சிறு சுற்றுலா — பிளாண்ட் சம்மரி முதல் SBR சுழற்சிகள் வரை விரிவான அனலிட்டிக்ஸ் டாஷ்போர்டு, பின் இன்வென்டரி, இன்சைட்ஸ், டேட்டா இன்புட், டாஸ்க்குகள், ஸ்காடாவியூ — அவற்றுக்கிடையே எப்படிச் செல்வது.',
      chapter: 'டெமோ · அதானி ஏர்போர்ட் நவி மும்பை',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாமே ஒரு மெனு தூரத்தில்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகானைத்</strong> தட்டி <strong>சைட்பாரைத்</strong> திறக்கவும்: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டேட்டா இன்புட்</strong>, <strong>டாஸ்க் லிஸ்ட்</strong> மற்றும் <strong>ஸ்காடாவியூ – அதானி நவி மும்பை</strong>. இந்தச் சுற்றுலாவின் ஒவ்வொரு பக்கமும் இங்கிருந்தே திறக்கும் — எதைக் கிளிக் செய்ய வேண்டும் என்று ஒவ்வொரு படியும் சொல்லும்.",
          voice: "மேல் இடதுபுறம் உள்ள மெனு ஐகானைத் தட்டி சைட்பாரைத் திறக்கவும். அங்கிருந்து டாஷ்போர்டு, இன்வென்டரி, இன்சைட் லிஸ்ட், டேட்டா இன்புட், டாஸ்க் லிஸ்ட், அதானி நவி மும்பைக்கான ஸ்காடாவியூ ஆகியவற்றை அடையலாம்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு விட்ஜெட்டையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "<em>சைட்பார் → <strong>டாஷ்போர்டு</strong>.</em> டாஷ்போர்டு <strong>டீடெய்ல்டு அனலிட்டிக்ஸ் பேஜ் – 4.5 MLD</strong>-இல் திறக்கிறது. <strong>பக்கத்</strong> தேர்வு, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong> முன்னமைவு, <strong>தொடக்க</strong> / <strong>முடிவு</strong> தேதிகள் கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>, <strong>பகிர்வு</strong>.",
          voice: "சைட்பாரில் டாஷ்போர்டு என்பதைத் திறக்கவும். பக்கத் தேர்வு, கிரானுலாரிட்டி, தேதி வரம்பு பக்கத்தின் எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள், லேஅவுட் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'சுருக்கம்', title: 'ஒரே வரிசையில் முழு ஆலை',
          body: "<strong>பிளாண்ட் சம்மரி</strong> கடந்த 24 மணிநேரத்தின் <strong>STP இன்லெட் ஃப்ளோ</strong> <strong>608.87 KL</strong>, <strong>மொத்த ஃபில்ட்ரேஷன் அவுட்லெட் ஃப்ளோ</strong> <strong>362.55 KL</strong> உடன் தொடங்குகிறது; பின் ஒவ்வொரு <strong>DMF</strong> ஃபில்டர், ஒவ்வொரு <strong>UF</strong> அவுட்லெட், <strong>UF CEB</strong> ஃப்ளோ, ஒவ்வொரு RO-வின் பெர்மியேட், ரிஜெக்ட். <strong>மொத்த ஆற்றல் நுகர்வு</strong> <strong>316.48 kWh</strong>, <strong>KL-க்கு ஆற்றல்</strong> <strong>0.52</strong> (குறிப்பு 1.5–2.5), <strong>ஹைட்ராலிக் திறன்</strong> அளவி <strong>59.54%</strong> (குறிப்பு 80%-க்கு மேல்) வரிசையை நிறைவு செய்கின்றன.",
          voice: "பிளாண்ட் சம்மரி இன்லெட், வடிகட்டிய ஃப்ளோ, ஒவ்வொரு ஃபில்டர், UF, RO ஓட்டம், பின் ஆற்றல், கிலோலிட்டருக்கு ஆற்றல், ஹைட்ராலிக் திறன் தருகிறது — இங்கே எண்பது சதவீத குறிப்புக்கு எதிராக ஐம்பத்தொன்பது சதவீதம்.",
        },
        {
          label: 'தரம்', title: 'இன்லெட் எதிர் அவுட்லெட்',
          body: "<strong>இன்லெட் மற்றும் அவுட்லெட் STP தர அளவுருக்கள்</strong> இன்லெட், அவுட்லெட் <strong>COD</strong>, <strong>BOD</strong>, <strong>TSS</strong>-ஐ அவற்றின் <strong>நீக்கத் திறனுடன்</strong> அருகருகே வைக்கிறது — தேர்ந்த <strong>குறிப்பு</strong> காலத்துக்கு (இங்கே <strong>இன்று</strong>) <strong>தற்போதைய</strong>, <strong>சராசரி</strong>, <strong>குறைந்த</strong>, <strong>அதிக</strong> மதிப்புகள். இப்போது COD <strong>144.33</strong>-இலிருந்து <strong>45.31</strong>, BOD <strong>63.27</strong>-இலிருந்து <strong>9.93</strong>, TSS <strong>497.79</strong>-இலிருந்து <strong>3.76</strong> — <strong>99.26%</strong> நீக்கம். சிவப்பு மதிப்புகளைக் கவனியுங்கள்.",
          voice: "தர அட்டவணை இன்லெட், அவுட்லெட் COD, BOD, மிதக்கும் திடப்பொருட்களை நீக்கத் திறனுடன் காட்டுகிறது — தற்போதைய, சராசரி, குறைந்த, அதிக மதிப்புகள். சிவப்பு மதிப்புகளைக் கவனியுங்கள்.",
        },
        {
          label: 'பிரைமரி', title: 'இன்லெட் தரம், அதன் வரம்புகளுக்கு எதிராக',
          body: "<strong>பிரைமரி ட்ரீட்மென்ட்</strong> <strong>ரிசீவிங் சேம்பர் நிலை</strong>, மணிநேர <strong>இன்லெட் ஃப்ளோ</strong>, <strong>மொத்த இன்லெட் ஃப்ளோ</strong>-வைக் காட்டுகிறது; பின் குறிப்புப் பட்டைக்கு எதிராக இன்லெட் தரம்: <strong>STP இன்லெட் COD</strong> <strong>295.05</strong> (600-க்குக் கீழ்), <strong>STP இன்லெட் BOD</strong> <strong>129.34</strong> (300-க்குக் கீழ்), <strong>STP இன்லெட் TSS</strong> <strong>484.86</strong> — அதன் 400 ppm குறிப்புக்கு மேல். பின் <strong>STP இன்லெட் pH</strong>, <strong>EQT-யில் உள்ள கழிவுநீர் அளவு</strong> (<strong>40.56</strong>).",
          voice: "பிரைமரி ட்ரீட்மென்ட் ரிசீவிங் சேம்பர், இன்லெட் ஃப்ளோ, பட்டைக்கு எதிரான இன்லெட் தரத்தைக் காட்டுகிறது — இங்கே இன்லெட் மிதக்கும் திடப்பொருட்கள் நானூறு வரம்புக்கு மேல் உள்ளன.",
        },
        {
          label: 'உயிரியல்', title: 'SBR-கள், தொட்டி வாரியாக',
          body: "<strong>உயிரியல் அமைப்புச் செயல்திறன்</strong> ஒவ்வொரு SBR-ஐயும் பின்தொடர்கிறது: <strong>ஒவ்வொரு SBR தொட்டியின் நிலை</strong> (SBR-1 <strong>80.39%</strong>), 1055 KL குறிப்புக்கு எதிராக <strong>ஒவ்வொரு SBR-இலும் கழிவுநீர் அளவு</strong>, <strong>ஒவ்வொரு SBR தொட்டியின் DO நிலை</strong> — SBR-1-இன் DO அதன் சுழற்சியுடன் ஏறி இறங்கி <strong>0.35</strong>-இல் முடிகிறது. கீழே ஒவ்வொரு SBR-க்கும் <strong>வால்வு நிலை</strong> விளக்கப்படம்.",
          voice: "உயிரியல் செயல்திறன் ஒவ்வொரு SBR-இன் நிலை, உள்ளே உள்ள கழிவுநீர், ஒவ்வொரு சுழற்சியிலும் கரைந்த ஆக்சிஜனைக் காட்டுகிறது — கீழே வால்வு நிலை.",
        },
        {
          label: 'விரிவாக்கம்', title: 'விளக்கப்படத்தைத் திறந்து, எந்தப் புள்ளியையும் படியுங்கள்',
          body: "எந்த விட்ஜெட்டையும் முழு அளவில் படிக்க <strong>விரிவாக்குங்கள்</strong>. ஒரு புள்ளியின் மேல் வைத்தால் அதன் நேரம், மதிப்பு, <strong>திரட்டல் வகை</strong> தெரியும் — உதாரணமாக <strong>27 நவ 09:18 am</strong>, SBR-1 நிலை <strong>79.48</strong>, <strong>ரா</strong>. ஒரு தொடரை மறைக்க லெஜெண்டைக் கிளிக் செய்யுங்கள், பெரிதாக்க இழுங்கள், <strong>ரீசெட் ஜூம்</strong> முழுக் காலத்தையும் திரும்பக் கொண்டுவரும்.",
          voice: "எந்த விளக்கப்படத்தையும் விரிவாக்கி ஒவ்வொரு புள்ளியையும் படியுங்கள். தொடரை மறைக்க லெஜெண்டைக் கிளிக் செய்து, பெரிதாக்க இழுத்து, பின் ரீசெட் செய்யுங்கள்.",
        },
        {
          label: 'விளக்கப்பட வகை', title: 'அட்டவணை, பார் வரைபடம், அல்லது கோடு',
          body: "விட்ஜெட்டின் மேல் வைத்தால் அதன் கருவிகள் தெரியும் — <strong>CSV டவுன்லோட்</strong>, <strong>விரிவான காட்சி</strong>, <strong>சூஸ் சார்ட்</strong>, <strong>திருத்தம்</strong>, <strong>தகவல்</strong>. <strong>சூஸ் சார்ட்</strong> அதை <strong>அட்டவணை</strong>யாக (இங்கே ஒவ்வொரு SBR நிலையும் எண்ணாக) அல்லது <strong>பார் வரைபடமாக</strong> மாற்றும், மீண்டும் <strong>கோட்டு வரைபடமாகவும்</strong>. எந்த மாற்றமும் <strong>சேவ் கரண்ட் வியூ</strong>-வைக் கொண்டுவரும்: <strong>சேவ்</strong> வைத்துக்கொள்ளும், <strong>சேவ் அஸ்</strong> புதிய காட்சியை உருவாக்கும், <strong>கேன்சல்</strong> விலக்கும்.",
          voice: "சூஸ் சார்ட் எந்த விட்ஜெட்டையும் அட்டவணையாக அல்லது பார் வரைபடமாக மாற்றும். பின் காட்சியைச் சேமியுங்கள், புதிதாகச் சேமியுங்கள், அல்லது ரத்து செய்யுங்கள்.",
        },
        {
          label: 'டெர்ஷியரி', title: 'ஒவ்வொரு ஃபில்டர், ஒவ்வொரு அழுத்தம்',
          body: "<strong>டெர்ஷியரி ட்ரீட்மென்ட்</strong> நான்கு DMF ஃபில்டர்களைக் காட்டுகிறது: <strong>ஒவ்வொரு ஃபில்டரின் இன்லெட், அவுட்லெட் அழுத்தம்</strong>, <strong>0.7 kg/cm²</strong> குறிப்புக்கு எதிராக <strong>ஃபில்டர்களின் டெல்டா அழுத்தம்</strong> (சமீபத்தியது <strong>0.41</strong>, <strong>0.27</strong>, <strong>0.26</strong>, <strong>0.08</strong>), <strong>ஒவ்வொரு ஃபில்டரின் அவுட்லெட் ஃப்ளோ</strong>. கீழே ஒவ்வொரு ஃபில்டரின் அவுட்லெட் மொத்தம், DMF-1 முதல் DMF-4 வரை <strong>வால்வு நிலை</strong>, <strong>லெவல் ஸ்விட்ச் நிலை</strong>.",
          voice: "டெர்ஷியரி ட்ரீட்மென்ட் ஒவ்வொரு ஃபில்டரின் அழுத்தம், பூஜ்யம் புள்ளி ஏழு வரம்புக்கு எதிரான அழுத்த வீழ்ச்சி, அவுட்லெட் ஃப்ளோ, வால்வு நிலையைக் காட்டுகிறது.",
        },
        {
          label: 'அவுட்லெட்', title: 'ஆலையிலிருந்து வெளியேறுவது',
          body: "அவுட்லெட் தரம் இறுக்கமான பட்டைகளுக்கு எதிராகக் காட்டப்படுகிறது: <strong>STP அவுட்லெட் COD</strong> <strong>45.31</strong> (50-க்குக் கீழ்), <strong>STP அவுட்லெட் BOD</strong> <strong>9.93</strong> (10-க்குக் கீழ்), <strong>STP அவுட்லெட் TSS</strong> <strong>3.76</strong> (10-க்குக் கீழ்). பின் <strong>STP அவுட்லெட் pH</strong> (<strong>6.77</strong>), <strong>செல்ஃப் க்ளீனிங் ஃபில்டர்களின் அழுத்தம்</strong>, அவற்றின் <strong>டெல்டா அழுத்தம்</strong>.",
          voice: "அவுட்லெட் விளக்கப்படங்கள் COD, BOD, மிதக்கும் திடப்பொருட்களை வரம்புக்குள் காட்டுகின்றன — BOD பத்துக்குச் சற்றுக் கீழே — பின் pH, செல்ஃப் க்ளீனிங் ஃபில்டர்கள்.",
        },
        {
          label: 'UF & RO', title: 'UF, RO செயல்திறன்',
          body: "அடுத்து <strong>UF</strong>, <strong>RO</strong>: UF வால்வு நிலை, <strong>ஒவ்வொரு UF, CEB-இன் ஃப்ளோரேட்</strong>, ஒவ்வொரு UF சுத்திகரித்த ஃப்ளோ, RO தொட்டி லெவல் ஸ்விட்சுகள், பெர்மியேட், ரிஜெக்ட் ஃப்ளோ, இன்லெட் <strong>ORP</strong>, <strong>அவுட்லெட் TDS</strong>, <strong>RO ரிஜெக்ட் TDS</strong>. டைல்கள் 6.5–7.0-க்கு எதிராக <strong>RO-1, RO-2 அவுட்லெட் pH</strong>, <strong>ரிகவரி %</strong> (RO-2 <strong>81.05</strong>), <strong>சால்ட் ரிஜெக்ஷன் %</strong>, <strong>UF SDI அனலைசர்</strong> தருகின்றன. <strong>ஸ்லட்ஜ் டீவாட்டரிங் சிஸ்டம்</strong> லெவல் ஸ்விட்சுகள் இந்தப் பகுதியை முடிக்கின்றன.",
          voice: "அடுத்து UF, RO — ஃப்ளோ, TDS, வால்வு நிலை, ரிகவரி, சால்ட் ரிஜெக்ஷன், SDI டைல்கள் — பின் ஸ்லட்ஜ் டீவாட்டரிங்.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றலும் இயங்கு நேரமும்',
          body: "<strong>ஆற்றல் மற்றும் உபகரண நிலை</strong> <strong>ஒவ்வொரு பேனலின் ஆற்றல் நுகர்வு</strong>-உடன் தொடங்குகிறது — பேனல்-2 மீட்டர்-2 (SBR) <strong>182.99 kWh</strong>-உடன் முன்னிலை — அருகில் ஒவ்வொரு ஸ்கிரீன், கிரிட் சேம்பர், பம்ப், மிக்சர், ப்ளோயரின் <strong>இயங்கு நேரம்</strong>, <strong>ஆட்டோ மேனுவல் நிலை</strong> (1 = AUTO). பின் <strong>ட்ரிப் நிலை</strong>, <strong>வால்வு ஆட்டோ மேனுவல் நிலை</strong>, <strong>ஸ்கிரீன் இயங்கு நிலை</strong>.",
          voice: "ஆற்றல், உபகரணப் பகுதி ஒவ்வொரு பேனலின் ஆற்றலைக் காட்டுகிறது — SBR பேனல் முன்னிலை — ஒவ்வொரு இயந்திரத்தின் இயங்கு நேரம், ஆட்டோ-மேனுவல் நிலை, ட்ரிப்களுடன்.",
        },
        {
          label: 'நிலை', title: 'ஆன் அல்லது ஆஃப், இயந்திரம் வாரியாக',
          body: "பின் ஒவ்வொரு குழுவுக்கும் நிலை விளக்கப்படம் (1 = ON): வோர்டெக்ஸ் கிரிட் சேம்பர்கள், கிரிட் பம்புகள், கிளாசிஃபையர், ரிசீவிங் சேம்பர் ப்ளோயர்கள், சீவேஜ் டிரான்ஸ்ஃபர் பம்புகள், SBR 1 &amp; 2, SBR 3 &amp; 4-க்கான <strong>ஏர் ப்ளோயர்கள்</strong>, அனாக்ஸிக் மிக்சர்கள், <strong>RAS</strong>, <strong>SAS</strong> பம்புகள், ஃபில்டர் ஃபீட், பேக்வாஷ் பம்புகள், UF, RO ஃபீட் பம்புகள், உயர் அழுத்த, மறுசுழற்சி பம்புகள், ஒவ்வொரு டோசிங் பம்ப், அஜிடேட்டர்.",
          voice: "கீழே, ஒவ்வொரு இயந்திரக் குழுவின் நிலை விளக்கப்படம் ஒவ்வொரு ப்ளோயர், பம்ப், மிக்சர் எப்போது இயங்கியது என்று துல்லியமாகக் காட்டுகிறது.",
        },
        {
          label: 'சுழற்சிகள்', title: 'அதிர்வெண்களும் SBR சுழற்சிகளும்',
          body: "அடுத்து டிரைவ் அதிர்வெண்கள் — <strong>SBR ப்ளோயர் அதிர்வெண்</strong>, <strong>UF ஃபீட் பம்ப் அதிர்வெண்</strong> (<strong>50.6</strong>, <strong>44.1</strong>), <strong>RO ஃபீட் பம்ப் அதிர்வெண்</strong>. பின் ஒவ்வொரு SBR-க்கும் ஒரு அட்டை, <strong>SBR-1 சுழற்சி</strong> முதல் <strong>SBR-4 சுழற்சி</strong> வரை, நேரவாரியாக தற்போதைய <strong>ஃபில்</strong>, <strong>ஏரேஷன்</strong>, <strong>செட்டில்</strong>, <strong>டிகாண்ட்</strong>, <strong>ஐடில்</strong>, <strong>ஆல் ஆட்டோ</strong>, <strong>ஹெல்தி பிட்</strong>, <strong>பைபாஸ் பிட்</strong> காட்டுகிறது.",
          voice: "அடுத்து டிரைவ் அதிர்வெண்கள், பின் ஒவ்வொரு SBR-இன் அட்டை அது எந்த நிலையில் உள்ளது என்று காட்டுகிறது — ஃபில், ஏரேஷன், செட்டில் அல்லது டிகாண்ட்.",
        },
        {
          label: 'கால வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "ரேஞ்ச் பிக்கரில் <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை முன்னமைவுகள் அல்லது <strong>தனிப்பயன்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் பயன்படுத்த <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> உள்ளன. கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது — குறுகிய காலத்துக்கு <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, <strong>கடந்த 3 மாதங்களுக்கு</strong> <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong>. <strong>அப்ளை செலக்ஷன்</strong> அனைத்தையும் மீண்டும் வரைகிறது: ஆக 1 முதல் STP இன்லெட் <strong>1,11,267.93 KL</strong>.",
          voice: "முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்தெடுங்கள். கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, அப்ளை செலக்ஷன் ஒவ்வொரு விட்ஜெட்டையும் மீண்டும் வரைகிறது — இங்கே மூன்று மாதத் தரவு.",
        },
        {
          label: 'இன்வென்டரி', title: 'ரசாயனங்களும் நுகர்பொருட்களும்',
          body: "<em>சைட்பார் → <strong>இன்வென்டரி</strong>.</em> <strong>இன்வென்டரி</strong> <strong>அதானி நவி மும்பை 4500 KLD</strong> ஸ்டோரின் ஒவ்வொரு பொருளையும் காட்டுகிறது — <strong>யூரியா</strong>, <strong>DAP</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>SMBS</strong>, <strong>ஆன்டிஸ்கேலன்ட்</strong>, <strong>HCL</strong>, <strong>காஸ்டிக்</strong>, <strong>பாலி-கேட்டயானிக்</strong>, <strong>DO கிட்</strong> — <strong>கையிருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்ப்பு</strong>-க்கு எதிராக <strong>உண்மை</strong> நுகர்வுடன் (யூரியா நாளுக்கு <strong>10 Kg</strong>). எச்சரிக்கை ஐகான் கவனம் தேவைப்படுவதைக் காட்டுகிறது.",
          voice: "சைட்பாரில் இன்வென்டரி என்பதைத் திறக்கவும். இன்வென்டரி ஒவ்வொரு ரசாயனத்தின் கையிருப்பு, கடைசிப் பயன்பாடு, எதிர்பார்ப்புக்கு எதிரான உண்மை தினசரி நுகர்வைக் காட்டுகிறது. எச்சரிக்கை ஐகான்கள் கவனிக்க வேண்டியதைக் குறிக்கின்றன.",
        },
        {
          label: 'ரசாயனப் பதிவுகள்', title: 'ஒவ்வொரு நகர்வும் பதிவில்',
          body: "<em>சைட்பார் → <strong>இன்வென்டரி</strong> → ஒரு பொருளைத் திறக்கவும்.</em> ஒரு பொருளைத் திறந்தால் <strong>கெமிக்கல் லாக்ஸ்</strong>: <strong>ஆல் அசெட்</strong>, <strong>அதானி நவி மும்பை 4.5 MLD</strong> தாவல்கள், <strong>சொல்யூஷன்ஸ்</strong>, <strong>தற்போதைய இருப்பு</strong>, <strong>இந்த மாதப் பயன்பாடு</strong>, <strong>கடந்த மாதப் பயன்பாடு</strong>, ஒரு <strong>தேதி</strong> வரம்பு (27 அக் – 27 நவ 2026), <strong>குறிப்புகள்</strong>, <strong>அளவு</strong> வடிகட்டிகள். இந்தக் காலத்தில் எந்தப் பதிவும் இல்லை.",
          voice: "சைட்பாரில் இன்வென்டரி என்பதைத் திறந்து, ஒரு பொருளைத் தேர்ந்தெடுக்கவும். ரசாயனப் பதிவுகள் ஒவ்வொரு பொருளின் இருப்பையும் மாதப் பயன்பாட்டையும் காட்டுகின்றன; ஒவ்வொரு பதிவையும் தேதி, குறிப்பு, அளவால் வடிகட்டலாம்.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'அலாரங்கள், எண்ணி விளக்கப்பட்டவை',
          body: "<em>சைட்பார் → <strong>இன்சைட் லிஸ்ட்</strong>.</em> <strong>இன்சைட்ஸ்</strong> <strong>66,770</strong> இன்சைட்களை எண்ணுகிறது — <strong>59 திறந்த அலாரங்கள்</strong>, <strong>66,711 மூடிய அலாரங்கள்</strong>, <strong>சாதனைகள்</strong>. ஒவ்வொன்றும் என்ன நடந்தது, என்ன செய்ய வேண்டும் என்று சொல்கிறது, உதாரணமாக <em>செல்ஃப் க்ளீனிங் ஃபில்டர்-1-இல் அழுத்த வீழ்ச்சி 0.7 kg/cm²-க்கு மேல்</em> — <em>பேக்வாஷ் செய்யவும்</em> — அதன் முன்னுரிமை, அசெட், வகையுடன். வொர்க்ஸ்பேஸ், அசெட், வகை, முன்னுரிமை, நேரத்தால் வடிகட்டுங்கள், அல்லது <strong>கிரியேட் இன்சைட்</strong>.",
          voice: "சைட்பாரில் இன்சைட் லிஸ்ட் என்பதைத் திறக்கவும். இன்சைட்ஸ் திறந்த, மூடிய அலாரங்களை எண்ணுகிறது. ஒவ்வொன்றும் என்ன நடந்தது, என்ன செய்ய வேண்டும் என்று சொல்கிறது — பேக்வாஷ் தேவைப்படும் ஃபில்டர் அழுத்த வீழ்ச்சி போல.",
        },
        {
          label: 'டேட்டா இன்புட்', title: 'கைமுறை அளவீடுகள், சென்சார் வாரியாக',
          body: "<em>சைட்பார் → <strong>டேட்டா இன்புட்</strong>.</em> <strong>டேட்டா இன்புட்</strong> ஒவ்வொரு கைமுறை சென்சாரையும் காட்டுகிறது — J38 UF ஃபீட் தொட்டியில் <strong>FRC</strong>, <strong>pH</strong>; ரிசீவிங் சேம்பரில் <strong>COD</strong>, <strong>BOD</strong>, <strong>pH</strong>, <strong>TSS</strong>; ஒவ்வொரு SBR-க்கும் <strong>SV 30</strong> — அதன் <strong>வரம்புகள்</strong>, <strong>மதிப்பை உள்ளிடு</strong> பெட்டி, <strong>மீடியா</strong>, <strong>அதிர்வெண்</strong> (நாளுக்கு ஒருமுறை அல்லது மாதத்துக்கு ஒருமுறை), <strong>கடைசி மதிப்பு</strong>-உடன். <strong>பதிவுத் தேதி, நேரம்</strong> அமைக்கவும், அல்லது பலவற்றுக்கு ஒரே நேரத்தில் <strong>கோப்பைப் பதிவேற்றவும்</strong>.",
          voice: "சைட்பாரில் டேட்டா இன்புட் என்பதைத் திறக்கவும். டேட்டா இன்புட் ஒவ்வொரு கைமுறை அளவீட்டையும் அதன் அதிர்வெண், கடைசி மதிப்புடன் காட்டுகிறது. மதிப்புகளை நேரடியாக உள்ளிடுங்கள், அல்லது கோப்பைப் பதிவேற்றுங்கள்.",
        },
        {
          label: 'பணிகள்', title: 'யார் என்ன செய்கிறார், எது நிலுவையில்',
          body: "<em>சைட்பார் → <strong>டாஸ்க் லிஸ்ட்</strong>.</em> <strong>டாஸ்க் லிஸ்ட்</strong> ஒவ்வொரு ஆபரேட்டர் பணியையும் அதன் ஆலை, <strong>முன்னுரிமை நிலை</strong>, ஒதுக்கப்பட்டவர், <strong>பணித் திறன்கள்</strong> (ஆபரேட்டர், எலக்ட்ரிக்கல், டிஜிட்டல் பானி குழு), <strong>நிறைவு நிலை</strong>-உடன் காட்டுகிறது — உதாரணமாக <em>UF ஃபீட் தொட்டியைச் சுத்தம் செய்யவும்</em> அல்லது <em>ஃபில்டர் பேக்வாஷ் பம்பை ஆட்டோ மோடில் வைக்கவும்</em>. ஆலை, பயனர், திறன், நிலையால் வடிகட்டுங்கள், அல்லது <strong>ஆட் டாஸ்க்</strong>.",
          voice: "சைட்பாரில் டாஸ்க் லிஸ்ட் என்பதைத் திறக்கவும். டாஸ்க் லிஸ்ட் ஒவ்வொரு பணியையும் அதன் முன்னுரிமை, திறன்கள், நிலையுடன் காட்டுகிறது. வடிகட்டுங்கள், அல்லது பணியைச் சேருங்கள்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'முழு ஆலை, நேரலையில்',
          body: "<em>சைட்பார் → <strong>ஸ்காடாவியூ – அதானி நவி மும்பை</strong>.</em> <strong>ஸ்காடாவியூ – அதானி நவி மும்பை</strong> 4.5 MLD ஆலையை ஒரே <strong>நேரலை</strong> செயல்முறை வரைபடமாக வரைகிறது — ஸ்கிரீன்கள், SBR-கள் முதல் ஃபில்டர்கள் வழியாக UF, RO வரை. ஒரு நேரத்தைத் தேர்ந்து மீண்டும் பார்க்க <strong>ப்ளே</strong> அழுத்துங்கள்; <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் புராசஸஸ்</strong>, <strong>செலக்ட் பேஜ்</strong> பயன்படுத்துங்கள், கீழ் வலதுபுறம் பெரிதாக்குங்கள்.",
          voice: "சைட்பாரில் ஸ்காடாவியூ என்பதைத் திறக்கவும். ஸ்காடாவியூ முழு ஆலையையும் நேரலை செயல்முறை வரைபடமாக வரைகிறது. எந்தத் தருணத்தையும் மீண்டும் பாருங்கள், யூனிட் புராசஸ்களைத் திறந்து, பெரிதாக்குங்கள்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்தப் பக்கம் எந்த வேலைக்கு',
          body: "ஆலையின் ஒரு பார்வைக்கும் ஒவ்வொரு எண்ணுக்கும் பின்னால் உள்ள போக்குக்கும் <strong>டாஷ்போர்டு</strong>. கவனம் தேவைப்படுவதற்கு <strong>இன்சைட் லிஸ்ட்</strong>. பதிவுகளுக்கு <strong>டேட்டா இன்புட்</strong>, <strong>இன்வென்டரி</strong>. வேலைக்கு <strong>டாஸ்க் லிஸ்ட்</strong>. நேரலை செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>.",
          voice: "பார்வைக்கு டாஷ்போர்டு, கவனிக்க வேண்டியதற்கு இன்சைட்ஸ், பதிவுகளுக்கு டேட்டா இன்புட், இன்வென்டரி, வேலைக்கு டாஸ்க்குகள், நேரலைக்கு ஸ்காடாவியூ.",
        },
      ],
    },
    mr: {
      title: 'अदानी एअरपोर्ट नवी मुंबई,<br><em>4.5 MLD, एका स्क्रीनवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — प्लांट समरीपासून SBR सायकलपर्यंत डिटेल्ड ॲनालिटिक्स डॅशबोर्ड, मग इन्व्हेंटरी, इनसाइट्स, डेटा इनपुट, टास्क आणि स्काडाव्ह्यू — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · अदानी एअरपोर्ट नवी मुंबई',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सगळे काही, एका मेनूच्या अंतरावर',
          body: "वर डावीकडील <strong>मेनू आयकन</strong> दाबून <strong>साइडबार</strong> उघडा: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>डेटा इनपुट</strong>, <strong>टास्क लिस्ट</strong> आणि <strong>स्काडाव्ह्यू – अदानी नवी मुंबई</strong>. या सफरीतील प्रत्येक पेज इथूनच उघडते — कोणती एंट्री निवडायची ते प्रत्येक स्टेप सांगते.",
          voice: "वर डावीकडील मेनू आयकन दाबून साइडबार उघडा. इथूनच डॅशबोर्ड, इन्व्हेंटरी, इनसाइट लिस्ट, डेटा इनपुट, टास्क लिस्ट आणि अदानी नवी मुंबईचा स्काडाव्ह्यू उघडतो.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक विजेट चालवणारे कंट्रोल',
          body: "<em>साइडबार → <strong>डॅशबोर्ड</strong>.</em> डॅशबोर्ड <strong>डिटेल्ड ॲनालिटिक्स पेज – 4.5 MLD</strong> वर उघडतो. <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा खालील प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>एडिट लेआउट</strong> आणि <strong>शेअर</strong> आहेत.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखेची मर्यादा पेजवरील प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज आणि लेआउट वर उजवीकडे आहेत.",
        },
        {
          label: 'समरी', title: 'एका ओळीत संपूर्ण प्लांट',
          body: "<strong>प्लांट समरी</strong> मागील 24 तासांच्या <strong>STP इनलेट फ्लो</strong> <strong>608.87 KL</strong> आणि <strong>टोटल फिल्ट्रेशन आउटलेट फ्लो</strong> <strong>362.55 KL</strong> ने सुरू होते, मग प्रत्येक <strong>DMF</strong> फिल्टर, प्रत्येक <strong>UF</strong> आउटलेट आणि <strong>UF CEB</strong> फ्लो, आणि प्रत्येक RO चा परमिएट व रिजेक्ट. <strong>टोटल एनर्जी कंझम्प्शन</strong> <strong>316.48 kWh</strong>, <strong>प्रति KL ऊर्जा</strong> <strong>0.52</strong> (संदर्भ 1.5–2.5) आणि <strong>हायड्रॉलिक एफिशियन्सी</strong> गेज <strong>59.54%</strong> (संदर्भ 80% पेक्षा जास्त) ओळ पूर्ण करतात.",
          voice: "प्लांट समरी इनलेट आणि फिल्टर झालेला फ्लो, प्रत्येक फिल्टर, UF आणि RO प्रवाह, मग ऊर्जा, प्रति किलोलिटर ऊर्जा आणि हायड्रॉलिक एफिशियन्सी देते — इथे ऐंशी टक्क्यांच्या संदर्भासमोर एकोणसाठ टक्के.",
        },
        {
          label: 'क्वालिटी', title: 'इनलेट विरुद्ध आउटलेट',
          body: "<strong>इनलेट आणि आउटलेट STP क्वालिटी पॅरामीटर्स</strong> इनलेट आणि आउटलेट <strong>COD</strong>, <strong>BOD</strong> आणि <strong>TSS</strong> त्यांच्या <strong>रिमूव्हल एफिशियन्सी</strong> सोबत ठेवतो — निवडलेल्या <strong>रेफरन्स</strong> साठी (इथे <strong>आज</strong>) <strong>करंट</strong>, <strong>ॲव्हरेज</strong>, <strong>मिनिमम</strong> आणि <strong>मॅक्सिमम</strong>. आत्ता COD <strong>144.33</strong> वरून <strong>45.31</strong>, BOD <strong>63.27</strong> वरून <strong>9.93</strong>, आणि TSS <strong>497.79</strong> वरून <strong>3.76</strong> वर येतो — <strong>99.26%</strong> रिमूव्हल. लाल मूल्यांकडे लक्ष द्या.",
          voice: "क्वालिटी टेबल इनलेट आणि आउटलेट COD, BOD आणि सस्पेंडेड सॉलिड्स रिमूव्हल एफिशियन्सीसह दाखवते — करंट, ॲव्हरेज, मिनिमम आणि मॅक्सिमम. लाल मूल्यांकडे लक्ष द्या.",
        },
        {
          label: 'प्रायमरी', title: 'इनलेट क्वालिटी, तिच्या मर्यादांसमोर',
          body: "<strong>प्रायमरी ट्रीटमेंट</strong> <strong>रिसीव्हिंग चेंबर लेव्हल</strong>, तासागणिक <strong>इनलेट फ्लो</strong> आणि <strong>टोटल इनलेट फ्लो</strong> दाखवते, मग संदर्भ पट्ट्यासमोर इनलेट क्वालिटी: <strong>STP इनलेट COD</strong> <strong>295.05</strong> (600 पेक्षा कमी), <strong>STP इनलेट BOD</strong> <strong>129.34</strong> (300 पेक्षा कमी) आणि <strong>STP इनलेट TSS</strong> <strong>484.86</strong> — त्याच्या 400 ppm संदर्भाच्या वर. मग <strong>STP इनलेट pH</strong> आणि <strong>EQT मधील एफ्लुएंट</strong> (<strong>40.56</strong>).",
          voice: "प्रायमरी ट्रीटमेंट रिसीव्हिंग चेंबर, इनलेट फ्लो आणि पट्ट्यासमोर इनलेट क्वालिटी दाखवते — इथे इनलेट सस्पेंडेड सॉलिड्स चारशेच्या मर्यादेच्या वर आहेत.",
        },
        {
          label: 'बायोलॉजी', title: 'SBR, टाकीनिहाय',
          body: "<strong>बायोलॉजिकल सिस्टम परफॉर्मन्स</strong> प्रत्येक SBR दाखवतो: <strong>प्रत्येक SBR टाकीची पातळी</strong> (SBR-1 <strong>80.39%</strong>), 1055 KL संदर्भासमोर <strong>प्रत्येक SBR मधील एफ्लुएंट</strong>, आणि <strong>प्रत्येक SBR टाकीची DO पातळी</strong> — SBR-1 चा DO त्याच्या सायकलसोबत वर-खाली होतो आणि <strong>0.35</strong> वर संपतो. खाली प्रत्येक SBR चा <strong>व्हॉल्व्ह स्टेटस</strong> चार्ट आहे.",
          voice: "बायोलॉजिकल परफॉर्मन्स प्रत्येक SBR ची पातळी, आतील एफ्लुएंट आणि प्रत्येक सायकलमध्ये विरघळलेला ऑक्सिजन दाखवतो — खाली व्हॉल्व्ह स्टेटस.",
        },
        {
          label: 'एक्सपांड', title: 'चार्ट उघडा, प्रत्येक पॉइंट वाचा',
          body: "कोणतेही विजेट पूर्ण आकारात वाचण्यासाठी <strong>एक्सपांड</strong> करा. एखाद्या पॉइंटवर होव्हर करून त्याची वेळ, मूल्य आणि <strong>ॲग्रिगेशन टाइप</strong> पाहा — उदा. <strong>27 नोव्हें 09:18 am</strong>, SBR-1 लेव्हल <strong>79.48</strong>, <strong>रॉ</strong>. एखादी सिरीज लपवण्यासाठी लेजेंडवर क्लिक करा, झूमसाठी ड्रॅग करा, आणि <strong>रीसेट झूम</strong> पूर्ण कालावधी परत आणतो.",
          voice: "कोणताही चार्ट मोठा करून प्रत्येक पॉइंट वाचा. सिरीज लपवण्यासाठी लेजेंडवर क्लिक करा, झूमसाठी ड्रॅग करा, मग रीसेट करा.",
        },
        {
          label: 'चार्ट प्रकार', title: 'टेबल, बार ग्राफ, किंवा रेषा',
          body: "विजेटवर होव्हर केल्यावर त्याची टूल्स दिसतात — <strong>डाउनलोड CSV</strong>, <strong>एक्सपांडेड व्ह्यू</strong>, <strong>चूज चार्ट</strong>, <strong>एडिट</strong> आणि <strong>इन्फो</strong>. <strong>चूज चार्ट</strong> त्याला <strong>टेबल</strong> (इथे प्रत्येक SBR पातळी संख्येच्या रूपात) किंवा <strong>बार ग्राफ</strong> मध्ये, आणि परत <strong>लाइन ग्राफ</strong> मध्ये बदलतो. कोणताही बदल <strong>सेव्ह करंट व्ह्यू</strong> आणतो: <strong>सेव्ह</strong> तो ठेवतो, <strong>सेव्ह ॲज</strong> नवा व्ह्यू बनवतो, <strong>कॅन्सल</strong> तो काढतो.",
          voice: "चूज चार्ट कोणतेही विजेट टेबल किंवा बार ग्राफमध्ये बदलतो. मग व्ह्यू सेव्ह करा, नव्या नावाने सेव्ह करा, किंवा कॅन्सल करा.",
        },
        {
          label: 'टर्शियरी', title: 'प्रत्येक फिल्टर, प्रत्येक प्रेशर',
          body: "<strong>टर्शियरी ट्रीटमेंट</strong> चारही DMF फिल्टर दाखवते: <strong>प्रत्येक फिल्टरचे इनलेट आणि आउटलेट प्रेशर</strong>, <strong>0.7 kg/cm²</strong> संदर्भासमोर <strong>फिल्टरचे डेल्टा प्रेशर</strong> (ताजे <strong>0.41</strong>, <strong>0.27</strong>, <strong>0.26</strong>, <strong>0.08</strong>), आणि <strong>प्रत्येक फिल्टरचा आउटलेट फ्लो</strong>. खाली प्रत्येक फिल्टरचा आउटलेट टोटल, DMF-1 ते DMF-4 चा <strong>व्हॉल्व्ह स्टेटस</strong> चार्ट आणि <strong>लेव्हल स्विच स्टेटस</strong>.",
          voice: "टर्शियरी ट्रीटमेंट प्रत्येक फिल्टरचे प्रेशर, शून्य पूर्णांक सातच्या मर्यादेसमोर प्रेशर ड्रॉप, आउटलेट फ्लो आणि व्हॉल्व्ह स्टेटस दाखवते.",
        },
        {
          label: 'आउटलेट', title: 'प्लांटमधून काय बाहेर जाते',
          body: "आउटलेट क्वालिटी कडक पट्ट्यांसमोर दाखवली जाते: <strong>STP आउटलेट COD</strong> <strong>45.31</strong> (50 पेक्षा कमी), <strong>STP आउटलेट BOD</strong> <strong>9.93</strong> (10 पेक्षा कमी) आणि <strong>STP आउटलेट TSS</strong> <strong>3.76</strong> (10 पेक्षा कमी). मग <strong>STP आउटलेट pH</strong> (<strong>6.77</strong>), <strong>सेल्फ क्लीनिंग फिल्टरचे प्रेशर</strong> आणि त्यांचे <strong>डेल्टा प्रेशर</strong>.",
          voice: "आउटलेट चार्ट COD, BOD आणि सस्पेंडेड सॉलिड्स त्यांच्या मर्यादेत दाखवतात — BOD दहाच्या अगदी खाली आहे — मग pH आणि सेल्फ क्लीनिंग फिल्टर.",
        },
        {
          label: 'UF आणि RO', title: 'UF आणि RO ची कामगिरी',
          body: "पुढे <strong>UF</strong> आणि <strong>RO</strong>: UF व्हॉल्व्ह स्टेटस, <strong>प्रत्येक UF आणि CEB चा फ्लोरेट</strong>, प्रत्येक UF ने ट्रीट केलेला फ्लो, RO टाकी लेव्हल स्विच, परमिएट आणि रिजेक्ट फ्लो, इनलेट <strong>ORP</strong>, <strong>आउटलेट TDS</strong> आणि <strong>RO रिजेक्ट TDS</strong>. टाइल 6.5–7.0 समोर <strong>RO-1 आणि RO-2 आउटलेट pH</strong>, <strong>रिकव्हरी %</strong> (RO-2 <strong>81.05</strong>), <strong>सॉल्ट रिजेक्शन %</strong> आणि <strong>UF SDI ॲनालायझर</strong> देतात. <strong>स्लज डीवॉटरिंग सिस्टम</strong> चे लेव्हल स्विच हा भाग पूर्ण करतात.",
          voice: "पुढे UF आणि RO — फ्लो, TDS, व्हॉल्व्ह स्टेटस, आणि रिकव्हरी, सॉल्ट रिजेक्शन व SDI च्या टाइल — मग स्लज डीवॉटरिंग.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा आणि रनिंग तास',
          body: "<strong>एनर्जी अँड इक्विपमेंट स्टेटस</strong> <strong>प्रत्येक पॅनेलच्या ऊर्जा वापरा</strong> ने सुरू होतो — पॅनेल-2 मीटर-2 (SBR) <strong>182.99 kWh</strong> सह आघाडीवर — त्यासोबत प्रत्येक स्क्रीन, ग्रिट चेंबर, पंप, मिक्सर आणि ब्लोअरचे <strong>इक्विपमेंट रनिंग तास</strong>, आणि <strong>इक्विपमेंट ऑटो मॅन्युअल स्टेटस</strong> (1 = AUTO). मग <strong>इक्विपमेंट ट्रिप स्टेटस</strong>, <strong>व्हॉल्व्ह ऑटो मॅन्युअल स्टेटस</strong> आणि <strong>स्क्रीन रनिंग स्टेटस</strong>.",
          voice: "एनर्जी आणि इक्विपमेंट प्रत्येक पॅनेलची ऊर्जा दाखवतो — SBR पॅनेल आघाडीवर — आणि प्रत्येक मशीनचे रनिंग तास, ऑटो-मॅन्युअल स्टेटस आणि ट्रिप.",
        },
        {
          label: 'स्टेटस', title: 'चालू की बंद, मशीननिहाय',
          body: "मग प्रत्येक गटाचा स्टेटस चार्ट (1 = ON): व्होर्टेक्स ग्रिट चेंबर, ग्रिट पंप, क्लासिफायर, रिसीव्हिंग चेंबर ब्लोअर, सीवेज ट्रान्सफर पंप, SBR 1 व 2 आणि SBR 3 व 4 चे <strong>एअर ब्लोअर</strong>, ॲनॉक्सिक मिक्सर, <strong>RAS</strong> आणि <strong>SAS</strong> पंप, फिल्टर फीड आणि बॅकवॉश पंप, UF आणि RO फीड पंप, हाय-प्रेशर आणि री-सर्क्युलेशन पंप, आणि प्रत्येक डोसिंग पंप व ॲजिटेटर.",
          voice: "खाली, मशीनच्या प्रत्येक गटाचा स्टेटस चार्ट दाखवतो की प्रत्येक ब्लोअर, पंप आणि मिक्सर नेमका कधी चालला.",
        },
        {
          label: 'सायकल', title: 'फ्रिक्वेन्सी आणि SBR सायकल',
          body: "पुढे ड्राइव्ह फ्रिक्वेन्सी — <strong>SBR ब्लोअर फ्रिक्वेन्सी</strong>, <strong>UF फीड पंप फ्रिक्वेन्सी</strong> (<strong>50.6</strong> आणि <strong>44.1</strong>) आणि <strong>RO फीड पंप फ्रिक्वेन्सी</strong>. मग प्रत्येक SBR चे एक कार्ड, <strong>SBR-1 सायकल</strong> ते <strong>SBR-4 सायकल</strong>, वेळेनुसार सध्याचे <strong>फिल</strong>, <strong>एरेशन</strong>, <strong>सेटल</strong>, <strong>डिकँट</strong>, <strong>आयडल</strong>, <strong>ऑल ऑटो</strong>, <strong>हेल्दी बिट</strong> आणि <strong>बायपास बिट</strong> दाखवते.",
          voice: "पुढे ड्राइव्ह फ्रिक्वेन्सी, मग प्रत्येक SBR चे कार्ड दाखवते की ते कोणत्या टप्प्यात आहे — फिल, एरेशन, सेटल किंवा डिकँट.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "रेंज पिकरमध्ये <strong>आज</strong> पासून <strong>मागील 6 महिने</strong> पर्यंत प्रीसेट किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> आहेत. ग्रॅन्युलॅरिटी कालावधीनुसार चालते — लहान कालावधीसाठी <strong>तास</strong> किंवा <strong>दिवस</strong>, <strong>मागील 3 महिन्यांसाठी</strong> <strong>आठवडे</strong> किंवा <strong>महिने</strong>. <strong>अप्लाय सिलेक्शन</strong> सर्व काही पुन्हा काढते: 1 ऑगस्टपासून STP इनलेट <strong>1,11,267.93 KL</strong>.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी कालावधीनुसार चालते, आणि अप्लाय सिलेक्शन प्रत्येक विजेट पुन्हा काढते — इथे तीन महिन्यांचा डेटा.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'केमिकल आणि कन्झ्युमेबल',
          body: "<em>साइडबार → <strong>इन्व्हेंटरी</strong>.</em> <strong>इन्व्हेंटरी</strong> <strong>अदानी नवी मुंबई 4500 KLD</strong> स्टोअरमधील प्रत्येक वस्तू दाखवते — <strong>युरिया</strong>, <strong>DAP</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>SMBS</strong>, <strong>अँटीस्केलंट</strong>, <strong>HCL</strong>, <strong>कॉस्टिक</strong>, <strong>पॉली-कॅटायनिक</strong> आणि <strong>DO किट</strong> — <strong>उपलब्ध स्टॉक</strong>, <strong>मागील वापर</strong>, आणि <strong>अपेक्षित</strong> समोर <strong>प्रत्यक्ष</strong> वापरासह (युरिया दिवसाला <strong>10 Kg</strong>). इशारा आयकन लक्ष देण्याच्या वस्तू दाखवतो.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरी प्रत्येक केमिकलचा स्टॉक, मागील वापर, आणि अपेक्षितसमोर प्रत्यक्ष दैनंदिन वापर दाखवते. इशारा आयकन लक्ष देण्याच्या गोष्टी दाखवतात.",
        },
        {
          label: 'केमिकल लॉग', title: 'प्रत्येक हालचाल, नोंदवलेली',
          body: "<em>साइडबार → <strong>इन्व्हेंटरी</strong> → एखादा आयटम उघडा.</em> एखादी वस्तू उघडल्यावर <strong>केमिकल लॉग्स</strong> येतात: <strong>ऑल ॲसेट</strong> आणि <strong>अदानी नवी मुंबई 4.5 MLD</strong> टॅब, <strong>सोल्युशन्स</strong>, <strong>करंट बॅलन्स</strong>, <strong>या महिन्याचा वापर</strong> आणि <strong>मागील महिन्याचा वापर</strong>, एक <strong>तारीख</strong> मर्यादा (27 ऑक्टो – 27 नोव्हें 2026), आणि <strong>रिमार्क्स</strong> व <strong>अमाउंट</strong> फिल्टर. या कालावधीत एकही नोंद नव्हती.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा, मग एखादा आयटम निवडा. केमिकल लॉग प्रत्येक वस्तूचे बॅलन्स आणि मासिक वापर दाखवतात, आणि प्रत्येक नोंद तारीख, रिमार्क आणि रकमेनुसार फिल्टर होते.",
        },
        {
          label: 'इनसाइट्स', title: 'अलार्म, मोजलेले आणि समजावलेले',
          body: "<em>साइडबार → <strong>इनसाइट लिस्ट</strong>.</em> <strong>इनसाइट्स</strong> <strong>66,770</strong> इनसाइट मोजतो — <strong>59 ओपन अलार्म</strong>, <strong>66,711 क्लोज्ड अलार्म</strong> आणि <strong>अचिव्हमेंट्स</strong>. प्रत्येक इनसाइट काय झाले आणि काय करायचे ते सांगतो, जसे <em>सेल्फ क्लीनिंग फिल्टर-1 वरील प्रेशर ड्रॉप 0.7 kg/cm² पेक्षा जास्त आहे</em> — <em>बॅकवॉश करा</em> — त्याच्या प्राधान्य, ॲसेट आणि प्रकारासह. वर्कस्पेस, ॲसेट, प्रकार, प्राधान्य आणि वेळेनुसार फिल्टर करा, किंवा <strong>क्रिएट इनसाइट</strong>.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. इनसाइट्स उघडे आणि बंद अलार्म मोजतो. प्रत्येक काय झाले आणि काय करायचे ते सांगतो — जसे फिल्टरचा प्रेशर ड्रॉप, ज्यासाठी बॅकवॉश हवा.",
        },
        {
          label: 'डेटा इनपुट', title: 'मॅन्युअल रीडिंग, सेन्सरनिहाय',
          body: "<em>साइडबार → <strong>डेटा इनपुट</strong>.</em> <strong>डेटा इनपुट</strong> प्रत्येक मॅन्युअल सेन्सर दाखवतो — J38 UF फीड टाकीवर <strong>FRC</strong> आणि <strong>pH</strong>, रिसीव्हिंग चेंबरवर <strong>COD</strong>, <strong>BOD</strong>, <strong>pH</strong> आणि <strong>TSS</strong>, प्रत्येक SBR चा <strong>SV 30</strong> — त्याच्या <strong>रेंज</strong>, <strong>एंटर व्हॅल्यू</strong> बॉक्स, <strong>मीडिया</strong>, <strong>फ्रिक्वेन्सी</strong> (दिवसातून एकदा किंवा महिन्यातून एकदा) आणि <strong>मागील मूल्या</strong>सह. <strong>नोंदीची तारीख आणि वेळ</strong> निवडा, किंवा अनेकांसाठी एकदम <strong>अपलोड फाइल</strong>.",
          voice: "साइडबारमधून डेटा इनपुट उघडा. डेटा इनपुट प्रत्येक मॅन्युअल रीडिंग त्याच्या फ्रिक्वेन्सी आणि मागील मूल्यासह दाखवतो. मूल्ये थेट भरा, किंवा फाइल अपलोड करा.",
        },
        {
          label: 'टास्क', title: 'कोण काय करणार, आणि काय बाकी आहे',
          body: "<em>साइडबार → <strong>टास्क लिस्ट</strong>.</em> <strong>टास्क लिस्ट</strong> प्रत्येक ऑपरेटर टास्क त्याच्या प्लांट, <strong>प्राधान्य पातळी</strong>, असाइनी, <strong>टास्क स्किल्स</strong> (ऑपरेटर, इलेक्ट्रिकल, डिजिटल पानी टीम) आणि <strong>पूर्णता स्थिती</strong> सह दाखवते — जसे <em>UF फीड टाकी स्वच्छ करा</em> किंवा <em>फिल्टर बॅकवॉश पंप ऑटो मोडमध्ये ठेवा</em>. प्लांट, यूजर, स्किल आणि स्टेटसनुसार फिल्टर करा, किंवा <strong>ॲड टास्क</strong>.",
          voice: "साइडबारमधून टास्क लिस्ट उघडा. टास्क लिस्ट प्रत्येक काम त्याचे प्राधान्य, स्किल आणि स्टेटससह दाखवते. फिल्टर करा, किंवा नवीन टास्क जोडा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'संपूर्ण प्लांट, लाइव्ह',
          body: "<em>साइडबार → <strong>स्काडाव्ह्यू – अदानी नवी मुंबई</strong>.</em> <strong>स्काडाव्ह्यू – अदानी नवी मुंबई</strong> 4.5 MLD प्लांट एका <strong>लाइव्ह</strong> प्रोसेस डायग्राममध्ये दाखवतो — स्क्रीन आणि SBR पासून फिल्टरमधून UF आणि RO पर्यंत. वेळ निवडा आणि पुन्हा पाहण्यासाठी <strong>प्ले</strong> दाबा; <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong> आणि <strong>सिलेक्ट पेज</strong> वापरा, आणि खाली उजवीकडे झूम करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. स्काडाव्ह्यू संपूर्ण प्लांट एका लाइव्ह प्रोसेस डायग्राममध्ये दाखवतो. कोणताही क्षण पुन्हा पाहा, युनिट प्रोसेस उघडा, आणि झूम करा.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्लांटच्या झलकेसाठी आणि प्रत्येक संख्येमागील ट्रेंडसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>इनसाइट लिस्ट</strong>. नोंदींसाठी <strong>डेटा इनपुट</strong> आणि <strong>इन्व्हेंटरी</strong>. कामासाठी <strong>टास्क लिस्ट</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>.",
          voice: "झलकेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी इनसाइट्स, नोंदींसाठी डेटा इनपुट आणि इन्व्हेंटरी, कामासाठी टास्क, आणि लाइव्ह स्काडाव्ह्यू.",
        },
      ],
    },
  },
};

export default lesson;
