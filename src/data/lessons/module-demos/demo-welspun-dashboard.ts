import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-welspun-dashboard`;

/**
 * Demo — Welspun SmartOps Worli, platform tour. (hidden module-demos)
 *
 * Built from the 5:34 recording uploaded 2026-11-28 (Content Studio job
 * 9b50f630, demo_style=overview, no notes). New demo — no earlier Welspun demo.
 *
 * The recording: Dashboard → "Detailed Analytics Page (New) clone" scrolled
 * top to bottom (Plant Summary cards, Inlet and Outlet Quality Parameters
 * table incl. the reduction-efficiency columns, Detailed Hydraulics with the
 * widget tools, an expanded Total Inlet & Outlet Flow chart with legend
 * toggling, Table / Bar Graph + Save Current View, expanded Outlet Flow
 * (KL/hour), Inlet Quality Parameters, Biological System Performance (tank
 * levels, volumes, stage-wise pH with tooltip, DO profile, MLSS, turbidity),
 * Outlet Quality Parameters, Filtration System Performance (GMF-1/2, ACF and
 * the filter KPI cards), Energy and Equipment Running Status (current,
 * voltage, running hours, energy, ON/OFF charts) and the
 * Current/Voltage/ON-OFF/Energy table) → side menu → Inventory → Insights →
 * Data Input → ScadaView – Welspun SmartOps Worli → Task List → back to the
 * Dashboard header: granularity, range presets, the range picker (12/24 hour,
 * Smart Hours, Last 6 Months, Weeks/Months) and the result.
 *
 * Style: `overview` — one step per page or dashboard section, short voices.
 * Every step names how to reach its page from the sidebar (menu labels as
 * seen in the recording's nav drawer: Dashboard · Inventory · Insight List ·
 * Data Input · ScadaView - Welspun SmartOps Worli · Task).
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground; donor-frame patches on the hydraulics menu, biological table,
 * filtration header and insights card; in-frame clones on the menu search
 * box, inventory header, data-input row line and range calendar).
 *
 * Judgement calls:
 *  - Near-identical widgets are grouped: the four hydraulics charts in one
 *    step, all ON/OFF running-status charts with the equipment table.
 *  - The expand step uses the expanded Outlet Flow chart (real data) rather
 *    than the flat Total Inlet & Outlet one, where the pointer sat on the
 *    legend; legend toggling is still described.
 *  - Tanks 3 and 5 read 3,276.8 % / 1,966.08 KL (beyond a 60 KL tank) and the
 *    DO profile reads 20 / 0 ppm; stated as shown, flagged as worth a check.
 *  - The ScadaView step uses a frame without the pointer (it sat on a filter
 *    vessel in the others).
 *  - The wrap step uses the Last 6 Months result; its last two cards were
 *    still loading in every frame.
 */
const lesson: Lesson = {
  id: 'demo-welspun-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 18,
  estimatedMinutes: 3,
  expiresAt: '2026-12-28', // 30 days after the job's upload (2026-11-28) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    summary: `${BASE}/summary.jpg`,
    qtable: `${BASE}/qtable.jpg`,
    hydraulics: `${BASE}/hydraulics.jpg`,
    expand: `${BASE}/expand.jpg`,
    inletq: `${BASE}/inletq.jpg`,
    biology: `${BASE}/biology.jpg`,
    phdo: `${BASE}/phdo.jpg`,
    outletq: `${BASE}/outletq.jpg`,
    filtration: `${BASE}/filtration.jpg`,
    energy: `${BASE}/energy.jpg`,
    status: `${BASE}/status.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    insights: `${BASE}/insights.jpg`,
    datainput: `${BASE}/datainput.jpg`,
    scada: `${BASE}/scada.jpg`,
    tasks: `${BASE}/tasks.jpg`,
    range: `${BASE}/range.jpg`,
    sixmonths: `${BASE}/sixmonths.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.6%', height: '45.5%' },
      cursor: [
        { at: 0, x: 4, y: 3.7 },
        { at: 0.15, x: 4, y: 13.1 },
        { at: 0.3, x: 4, y: 19.9 },
        { at: 0.45, x: 4.5, y: 26.8 },
        { at: 0.6, x: 4, y: 33.6 },
        { at: 0.75, x: 6, y: 42.1 },
        { at: 0.9, x: 3, y: 50.8 },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '9.5%', left: '1.5%', width: '97%', height: '23%' },
      cursor: [
        { at: 0, x: 12, y: 25.6 },
        { at: 0.25, x: 52, y: 25.6 },
        { at: 0.35, x: 59.5, y: 25.6 },
        { at: 0.45, x: 70, y: 25.6 },
        { at: 0.55, x: 85, y: 25.6 },
        { at: 0.7, x: 75.8, y: 14 },
        { at: 0.8, x: 80.9, y: 14 },
        { at: 0.88, x: 85.9, y: 14 },
        { at: 0.95, x: 95.9, y: 14 },
      ],
    },
    // S3 — Plant Summary
    {
      mode: 'detail', screenshot: 'summary', caption: 'The plant in six numbers',
      spotlight: { top: '33%', left: '1.5%', width: '97%', height: '33.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 49 },
        { at: 0.2, x: 25.6, y: 49 },
        { at: 0.35, x: 41.8, y: 49 },
        { at: 0.5, x: 58, y: 49 },
        { at: 0.65, x: 74.2, y: 49 },
        { at: 0.8, x: 90.5, y: 49 },
        { at: 0.92, x: 13.8, y: 62.8 },
      ],
    },
    // S4 — Inlet and Outlet Quality table
    {
      mode: 'detail', screenshot: 'qtable', caption: 'Inlet against outlet, at a glance',
      spotlight: { top: '23.5%', left: '1.5%', width: '97%', height: '70%' },
      cursor: [
        { at: 0, x: 6.6, y: 38.5 },
        { at: 0.15, x: 17.5, y: 50 },
        { at: 0.3, x: 30, y: 50 },
        { at: 0.45, x: 56, y: 50 },
        { at: 0.55, x: 79.5, y: 50 },
        { at: 0.65, x: 5, y: 60.6 },
        { at: 0.72, x: 5, y: 71.3 },
        { at: 0.8, x: 5, y: 82 },
        { at: 0.9, x: 95.5, y: 50 },
      ],
    },
    // S5 — Detailed Hydraulics + widget tools
    {
      mode: 'detail', screenshot: 'hydraulics', caption: 'Every widget has the same tools',
      spotlight: { top: '20.7%', left: '1.7%', width: '49.5%', height: '68%' },
      cursor: [
        { at: 0, x: 10, y: 22.9 },
        { at: 0.25, x: 25, y: 58 },
        { at: 0.5, x: 48.2, y: 22.9 },
        { at: 0.65, x: 46.8, y: 27.7, click: true },
        { at: 0.8, x: 47.8, y: 33 },
      ],
    },
    // S6 — expanded Outlet Flow
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart full size',
      spotlight: { top: '14.1%', left: '4.9%', width: '90.2%', height: '71.2%' },
      cursor: [
        { at: 0, x: 12, y: 16.6 },
        { at: 0.25, x: 30, y: 35 },
        { at: 0.5, x: 91.5, y: 61 },
        { at: 0.7, x: 88.6, y: 16.6 },
        { at: 0.85, x: 47, y: 24.8 },
      ],
    },
    // S7 — Inlet Quality Parameters
    {
      mode: 'detail', screenshot: 'inletq', caption: 'Inlet quality against its limits',
      spotlight: { top: '22%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 15, y: 24.4 },
        { at: 0.2, x: 29.5, y: 79.5 },
        { at: 0.45, x: 61.5, y: 76.4 },
        { at: 0.6, x: 47, y: 60 },
        { at: 0.8, x: 95, y: 78 },
      ],
    },
    // S8 — Biological tanks
    {
      mode: 'detail', screenshot: 'biology', caption: 'Level and volume in each biological tank',
      spotlight: { top: '18.3%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 20, y: 32 },
        { at: 0.3, x: 95.5, y: 43.5 },
        { at: 0.45, x: 95.5, y: 50 },
        { at: 0.6, x: 46, y: 35 },
        { at: 0.75, x: 95.5, y: 56.5 },
        { at: 0.88, x: 95.5, y: 69.7 },
      ],
    },
    // S9 — Stage-wise pH + DO profile
    {
      mode: 'detail', screenshot: 'phdo', caption: 'pH stage by stage, and dissolved oxygen',
      spotlight: { top: '22%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 24, y: 36 },
        { at: 0.25, x: 29, y: 50 },
        { at: 0.45, x: 47.5, y: 62.6 },
        { at: 0.65, x: 95, y: 41 },
        { at: 0.85, x: 95, y: 81.6 },
      ],
    },
    // S10 — Outlet Quality Parameters
    {
      mode: 'detail', screenshot: 'outletq', caption: 'What leaves the plant',
      spotlight: { top: '19%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 15, y: 21.2 },
        { at: 0.25, x: 29.6, y: 77.4 },
        { at: 0.5, x: 62.5, y: 78.4 },
        { at: 0.75, x: 95, y: 71.5 },
      ],
    },
    // S11 — Filtration
    {
      mode: 'detail', screenshot: 'filtration', caption: 'Filter pressures',
      spotlight: { top: '21.6%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 15, y: 23.8 },
        { at: 0.25, x: 46.5, y: 38 },
        { at: 0.4, x: 46, y: 83 },
        { at: 0.6, x: 72, y: 55 },
        { at: 0.75, x: 95.5, y: 67 },
        { at: 0.9, x: 20, y: 94 },
      ],
    },
    // S12 — Energy and Equipment Running Status
    {
      mode: 'detail', screenshot: 'energy', caption: 'Equipment, electrically',
      spotlight: { top: '10.7%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 15, y: 12.9 },
        { at: 0.25, x: 45, y: 22 },
        { at: 0.4, x: 47.5, y: 54.7 },
        { at: 0.6, x: 96, y: 48 },
        { at: 0.78, x: 10, y: 83.4 },
        { at: 0.9, x: 62, y: 83.4 },
      ],
    },
    // S13 — ON/OFF + Current/Voltage/ON-OFF/Energy table
    {
      mode: 'detail', screenshot: 'status', caption: 'On or off, and the numbers behind it',
      spotlight: { top: '30.5%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 15, y: 33.4 },
        { at: 0.35, x: 7.5, y: 50.6 },
        { at: 0.5, x: 80.4, y: 64.9 },
        { at: 0.65, x: 80.3, y: 79.5 },
        { at: 0.85, x: 88.9, y: 33.4 },
      ],
    },
    // S14 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock at a glance',
      spotlight: { top: '28%', left: '1.7%', width: '96.8%', height: '40%' },
      cursor: [
        { at: 0, x: 6, y: 12.7 },
        { at: 0.25, x: 6.5, y: 51 },
        { at: 0.4, x: 10.7, y: 51 },
        { at: 0.55, x: 91.6, y: 49.6 },
        { at: 0.7, x: 5.5, y: 62 },
        { at: 0.88, x: 20, y: 21 },
      ],
    },
    // S15 — Insights
    {
      mode: 'detail', screenshot: 'insights', caption: 'What the platform noticed',
      spotlight: { top: '38.5%', left: '1.5%', width: '97.5%', height: '61.5%' },
      cursor: [
        { at: 0, x: 11, y: 44.5 },
        { at: 0.2, x: 36.5, y: 44.5 },
        { at: 0.3, x: 63, y: 44.5 },
        { at: 0.4, x: 87, y: 44.5 },
        { at: 0.55, x: 20, y: 61.8 },
        { at: 0.7, x: 90, y: 65 },
        { at: 0.9, x: 94, y: 13 },
      ],
    },
    // S16 — Data Input
    {
      mode: 'detail', screenshot: 'datainput', caption: 'Readings entered by hand',
      spotlight: { top: '30.5%', left: '1.7%', width: '96.8%', height: '69%' },
      cursor: [
        { at: 0, x: 10, y: 43.5 },
        { at: 0.2, x: 24, y: 45 },
        { at: 0.35, x: 41, y: 45 },
        { at: 0.5, x: 55.5, y: 42 },
        { at: 0.6, x: 55.5, y: 48 },
        { at: 0.72, x: 67.8, y: 45 },
        { at: 0.88, x: 93.6, y: 14.4 },
      ],
    },
    // S17 — ScadaView
    {
      mode: 'detail', screenshot: 'scada', caption: 'The plant, live',
      spotlight: { top: '15%', left: '1.7%', width: '96.8%', height: '84%' },
      cursor: [
        { at: 0, x: 16.7, y: 18 },
        { at: 0.2, x: 34, y: 47.5 },
        { at: 0.4, x: 56.5, y: 49 },
        { at: 0.55, x: 50, y: 72 },
        { at: 0.7, x: 68, y: 72 },
        { at: 0.85, x: 71, y: 18 },
        { at: 0.93, x: 80.5, y: 18 },
      ],
    },
    // S18 — Task List
    {
      mode: 'detail', screenshot: 'tasks', caption: 'Work to be done',
      spotlight: { top: '17.5%', left: '1.5%', width: '97.5%', height: '82.5%' },
      cursor: [
        { at: 0, x: 20, y: 40.5 },
        { at: 0.3, x: 55, y: 42.2 },
        { at: 0.4, x: 68.4, y: 42.2 },
        { at: 0.5, x: 80.8, y: 42.2 },
        { at: 0.7, x: 88.5, y: 23.4 },
        { at: 0.88, x: 94.3, y: 12.9 },
      ],
    },
    // S19 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any period, any resolution',
      spotlight: { top: '8.8%', left: '15.6%', width: '68.8%', height: '81.5%' },
      cursor: [
        { at: 0, x: 40.5, y: 15.3 },
        { at: 0.15, x: 57.5, y: 21.9 },
        { at: 0.25, x: 64.3, y: 21.9 },
        { at: 0.35, x: 31.9, y: 30.4 },
        { at: 0.45, x: 19, y: 42.6 },
        { at: 0.6, x: 19.7, y: 61.3 },
        { at: 0.7, x: 19.7, y: 67.4 },
        { at: 0.85, x: 78.4, y: 85.2, click: true },
      ],
    },
    // S20 — wrap
    {
      mode: 'detail', screenshot: 'sixmonths', caption: 'Which page for which job',
      spotlight: { top: '19%', left: '1.5%', width: '97%', height: '56%' },
      cursor: [
        { at: 0, x: 49.5, y: 25.6 },
        { at: 0.15, x: 58, y: 25.6 },
        { at: 0.3, x: 57.5, y: 55.5 },
        { at: 0.5, x: 14.5, y: 71.6 },
        { at: 0.75, x: 1.2, y: 3.7 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Welspun SmartOps Worli,<br><em>the whole plant on one page.</em>',
      subtitle:
        'A quick tour of your platform — the analytics dashboard section by section, then inventory, insights, data input, ScadaView and tasks — and exactly where to find each one.',
      chapter: 'Demo · Welspun',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "Open the sidebar with the <strong>menu icon</strong> (top left). Its entries, top to bottom: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>ScadaView - Welspun SmartOps Worli</strong> and <strong>Task</strong>, which expands to the <strong>Task List</strong>. The <strong>Search</strong> box at the top jumps straight to any page.",
          voice: "Open the sidebar from the menu icon. It lists Dashboard, Inventory, Insight List, Data Input, ScadaView for Welspun SmartOps Worli, and Task.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "From the sidebar, open <strong>Dashboard</strong>. It opens on the <strong>Detailed Analytics Page</strong>, and one bar drives every widget below: the <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Days</strong>), the preset (<strong>Today</strong>) and the <strong>From</strong> / <strong>To</strong> dates. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>edit layout</strong> and <strong>share</strong>.",
          voice: "From the sidebar, open Dashboard. One bar drives the whole page — page selector, granularity and date range. Refresh, download, settings and share sit top right.",
        },
        {
          label: 'Summary', title: 'The plant in six numbers',
          body: "Sidebar → <strong>Dashboard</strong>, at the top: <strong>Plant Summary</strong> has six cards — <strong>Inlet Flow</strong> from infeed pump-1 and pump-2, <strong>Total Inlet Flow</strong>, <strong>Outlet Flow</strong>, <strong>Energy Consumption</strong> (<strong>0.88 kWh</strong> so far today) and <strong>Energy per KL</strong>. Each card shows its time window and the change against the previous one.",
          voice: "At the top of the Dashboard, plant summary gives six cards — inlet from both infeed pumps, total inlet, outlet, energy, and energy per kilolitre.",
        },
        {
          label: 'Quality', title: 'Inlet against outlet, at a glance',
          body: "Sidebar → <strong>Dashboard</strong>, below the summary: <strong>Inlet and Outlet Quality Parameters</strong> sets COD, BOD and TSS in and out against their references — inlet COD <strong>381.52</strong> (ref &lt;600) leaves at <strong>35.89</strong> (ref &lt;50), outlet BOD <strong>2.88</strong> and outlet TSS <strong>4.31</strong> (ref &lt;10). <strong>Current</strong>, <strong>Maximum</strong>, <strong>Minimum</strong> and <strong>Average</strong> rows sit side by side, and the table scrolls on to <strong>COD</strong>, <strong>BOD</strong> and <strong>TSS Reduction Efficiency</strong> — <strong>90.59%</strong>, <strong>94.95%</strong> and <strong>92.94%</strong>.",
          voice: "Further down the Dashboard, the quality table sets inlet against outlet for COD, BOD and TSS — with reduction efficiencies all above ninety percent.",
        },
        {
          label: 'Hydraulics', title: 'Every widget has the same tools',
          body: "Sidebar → <strong>Dashboard</strong>, scroll to <strong>Detailed Hydraulics</strong>: <strong>Total Inlet &amp; Outlet Flow</strong>, <strong>Inlet Flow-1</strong>, <strong>Inlet Flow-2</strong> and <strong>Outlet Flow</strong> per hour. Hover any widget for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>edit</strong> and <strong>info</strong> — and switch a chart to a <strong>Table</strong> or <strong>Bar Graph</strong>. <strong>Save Current View</strong> keeps the change.",
          voice: "On the Dashboard, detailed hydraulics charts every flow. Hover any widget to download or expand it, or switch it to a table or bar graph — then save the view.",
        },
        {
          label: 'Expand', title: 'Open a chart full size',
          body: "In <strong>Dashboard</strong> → Detailed Hydraulics, <strong>expand</strong> opens a chart full size: here <strong>Outlet Flow (KL/hour)</strong> minute by minute from <strong>11 Nov 11:00</strong> to <strong>12 Nov 09:07</strong>, cycling up to about <strong>100 KL/hour</strong> and ending at <strong>17.64</strong>. Drag to zoom, <strong>Reset Zoom</strong> to return, and click a legend entry to hide or show that series.",
          voice: "On any Dashboard widget, expand opens the chart full size — here outlet flow, minute by minute. Drag to zoom, and click a legend entry to hide a series.",
        },
        {
          label: 'Inlet', title: 'Inlet quality against its limits',
          body: "Sidebar → <strong>Dashboard</strong>, scroll to <strong>Inlet Quality Parameters</strong>: <strong>Inlet COD</strong> <strong>381.52</strong> (ref &lt;600), <strong>Inlet BOD</strong> <strong>57.04</strong> (ref &lt;300) and <strong>Inlet TSS</strong> <strong>61.04</strong> (ref &lt;400). The shading shows the limit — <strong>green</strong> within it, <strong>red</strong> above — and all three sit well inside.",
          voice: "Further down the Dashboard, inlet quality charts COD, BOD and TSS against their limits — green is within, red is above. All three sit well inside.",
        },
        {
          label: 'Biology', title: 'Level and volume in each biological tank',
          body: "Sidebar → <strong>Dashboard</strong>, scroll to <strong>Biological System Performance</strong>: <strong>Level of Each Biological tank</strong> for Tanks 1–5, and <strong>Volume of Effluent in each Biological tank</strong> against a <strong>60 KL</strong> reference — tank-1 <strong>58.50</strong>, tank-2 <strong>56.58</strong>, tank-4 <strong>50.52</strong>. Tanks 3 and 5 read <strong>3,276.8%</strong> and <strong>1,966.08 KL</strong>, far beyond their tanks — a reading worth checking.",
          voice: "On the Dashboard, biological performance shows the level and volume of all five tanks. Tanks three and five read far beyond their capacity — worth a check.",
        },
        {
          label: 'pH & DO', title: 'pH stage by stage, and dissolved oxygen',
          body: "Sidebar → <strong>Dashboard</strong>, under Biological System Performance: <strong>Stage-wise pH</strong> follows the water through the plant — hover a bar for its value: inlet <strong>14</strong>, biological tank-1 <strong>7.13</strong>, tank-3 <strong>5.83</strong>, outlet <strong>6.37</strong>. <strong>Tank-2 and Tank-4 DO Profile</strong> (ref 1.5–2.5 ppm) reads <strong>20</strong> on Tank-2 and <strong>0</strong> on Tank-4. Below sit the <strong>MLSS trend</strong> for Tank-3 and Tank-5 <strong>outlet turbidity</strong> (<strong>0.54</strong>, ref &lt;50 NTU).",
          voice: "Still on the Dashboard, stage-wise p H follows the water from inlet to outlet, and the D O profile tracks tanks two and four against their target band.",
        },
        {
          label: 'Outlet', title: 'What leaves the plant',
          body: "Sidebar → <strong>Dashboard</strong>, scroll to <strong>Outlet Quality Parameters</strong>: <strong>Outlet COD</strong> <strong>35.89</strong> (ref &lt;50), <strong>Outlet BOD</strong> <strong>2.88</strong> (ref &lt;10) and <strong>Outlet TSS</strong> <strong>4.31</strong> (ref &lt;10) — all three inside their limits.",
          voice: "Further down the Dashboard, outlet quality charts the treated water's COD, BOD and TSS — all three inside their limits.",
        },
        {
          label: 'Filtration', title: 'Filter pressures',
          body: "Sidebar → <strong>Dashboard</strong>, scroll to <strong>Filtration System Performance</strong>: each filter's <strong>inlet and outlet pressure</strong> beside its <strong>delta pressure</strong> against a <strong>&lt;0.7 bar</strong> reference — <strong>Glass Media Filter-1</strong>, <strong>Glass Media Filter-2</strong> and the <strong>Activated Carbon Filter</strong>. Three cards close the section: filter outlet <strong>turbidity 0.54 NTU</strong>, outlet <strong>TSS 4.31</strong> and the filter's <strong>TSS reduction efficiency</strong>.",
          voice: "On the Dashboard, filtration tracks each filter's inlet and outlet pressure and its pressure drop — glass media filters one and two, and the carbon filter.",
        },
        {
          label: 'Energy', title: 'Equipment, electrically',
          body: "Sidebar → <strong>Dashboard</strong>, scroll to <strong>Energy and Equipment Running Status</strong>: per machine, <strong>Average Current</strong> and <strong>Average line Voltage</strong> — the SABRE systems at about <strong>151–155 V</strong>, SABRE System-2 drawing <strong>0.49 A</strong> — then <strong>Each Equipment Running Hours</strong> and <strong>Energy Consumption by each Equipment</strong>. Pumps without a reading in the window show <strong>No Data Available</strong>.",
          voice: "Near the end of the Dashboard, energy and equipment lists each machine's current, voltage, running hours and energy — the SABRE systems run at around one hundred fifty volts.",
        },
        {
          label: 'Status', title: 'On or off, and the numbers behind it',
          body: "Sidebar → <strong>Dashboard</strong>, at the bottom: running-status charts (<strong>1 = ON</strong>) follow the collection transfer and inline booster pumps, SABRE systems, cavitators in tanks 2–4, filter feed pumps and backwash water. Then <strong>Current/Voltage/ON-OFF [1=ON]/Energy</strong> puts each machine in one table — SABRE System-3: voltage <strong>151.74</strong>, energy <strong>0.77</strong> — with a <strong>Filter</strong> to pick equipment.",
          voice: "At the bottom of the Dashboard, running-status charts show when each pump and cavitator was on, and one table gathers each machine's current, voltage, on-off time and energy.",
        },
        {
          label: 'Inventory', title: 'Stock at a glance',
          body: "From the sidebar, open <strong>Inventory</strong>. Each item shows its <strong>Store Name</strong>, <strong>Category</strong>, <strong>Stock Available</strong>, <strong>Last Consumption</strong> and <strong>Actual</strong> versus <strong>Expected</strong> consumption — here <strong>Chlorine Balance</strong> (Chemicals, expected <strong>25 Kg</strong> a day) and <strong>Hand gloves</strong> (Tools For Cleaning). The red warning flags an item that needs attention; search and filter sit on top.",
          voice: "From the sidebar, open Inventory. Each item shows its stock and its actual versus expected consumption — chlorine and hand gloves here, both flagged.",
        },
        {
          label: 'Insights', title: 'What the platform noticed',
          body: "From the sidebar, open <strong>Insight List</strong>. It counts everything the platform has flagged: <strong>3187</strong> in all, <strong>11 Open Alarms</strong>, <strong>2416 Closed Alarms</strong> and <strong>760 Achievements</strong>. Each row names the issue, asset, equipment and type — like <em>Collection Tank pH is out of range</em> or <em>DO is greater than 4 ppm leading to energy wastage</em> on Tank-2. Filter by type, priority, time, workspace or asset, or <strong>Create Insight</strong>.",
          voice: "From the sidebar, open Insight List. It counts what the platform flagged — eleven open alarms right now — and lists each issue with its equipment.",
        },
        {
          label: 'Data Input', title: 'Readings entered by hand',
          body: "From the sidebar, open <strong>Data Input</strong>. Each sensor — <strong>TSS</strong>, <strong>COD</strong>, <strong>BOD</strong> and <strong>pH Water Quality Collection Tank</strong> — shows its <strong>Valid</strong> and <strong>Safe Range</strong>, a box to <strong>Enter value</strong>, <strong>Upload Media</strong> or <strong>Click Photo</strong>, its <strong>Frequency</strong> (<em>Once a day</em>) and <strong>Last Value</strong>. Set the <strong>Entry Date &amp; Time</strong>, or <strong>Upload File</strong> for many readings at once.",
          voice: "From the sidebar, open Data Input. Enter a value against its safe range, attach a photo, or upload a file for many readings at once.",
        },
        {
          label: 'ScadaView', title: 'The plant, live',
          body: "From the sidebar, open <strong>ScadaView - Welspun SmartOps Worli</strong>. It draws the plant <strong>LIVE</strong>: collection tank and bioreactor, the five biological tanks with their cavitators, the carbon and glass media filters, filter feed tanks and the treated water tank, each with its live reading. <strong>Group Control</strong>, <strong>Unit Processes</strong> and the <strong>play</strong> button for time playback sit on top.",
          voice: "From the sidebar, open ScadaView. It draws the whole plant live — from the collection tank through the five biological tanks and filters to treated water.",
        },
        {
          label: 'Tasks', title: 'Work to be done',
          body: "From the sidebar, open <strong>Task</strong> → <strong>Task List</strong>. Each operator task shows its <strong>Plant Name</strong>, <strong>Priority Level</strong>, <strong>Assignee</strong>, <strong>Task Skills</strong> and <strong>Completion Status</strong> — like <em>Start extra Cavitators to maintain DO</em>, High, <strong>PENDING</strong>. Filter by plant, user, skill or status, or <strong>Add Task</strong>.",
          voice: "From the sidebar, open Task, then Task List. Each operator task shows its priority, skills and status — like starting extra cavitators to hold D O.",
        },
        {
          label: 'Period', title: 'Any period, any resolution',
          body: "On the <strong>Dashboard</strong> (sidebar → Dashboard), click the date range. It offers presets from <strong>Today</strong> to <strong>Last 6 Months</strong> or a <strong>Custom</strong> range, a <strong>12</strong> or <strong>24 Hour</strong> clock and <strong>Smart Hours</strong> for a repeating daily slot. <strong>Granularity</strong> follows the period — <strong>Hours</strong> or <strong>Days</strong> for today, <strong>Weeks</strong> or <strong>Months</strong> for six months — and <strong>Apply Selection</strong> redraws every widget.",
          voice: "On the Dashboard, click the date range. Pick a preset or custom range — granularity follows the period, and apply selection redraws every widget.",
        },
        {
          label: 'Wrap-up', title: 'Which page for which job',
          body: "Here at <strong>Last 6 Months</strong> by <strong>Weeks</strong>, outlet flow totals <strong>39,843 KL</strong>. All from the sidebar: <strong>Dashboard</strong> for the plant at a glance, <strong>Insight List</strong> for what needs attention, <strong>Data Input</strong> and <strong>Inventory</strong> for records, <strong>ScadaView - Welspun SmartOps Worli</strong> for the live process, and <strong>Task</strong> → <strong>Task List</strong> for the work to be done.",
          voice: "All from the sidebar: Dashboard for the plant at a glance, Insight List for what needs attention, Data Input and Inventory for records, ScadaView live, and Task List for the work ahead.",
        },
      ],
    },
    hi: {
      title: 'वेलस्पन स्मार्टऑप्स वर्ली,<br><em>पूरा प्लांट एक पेज पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — एनालिटिक्स डैशबोर्ड सेक्शन दर सेक्शन, फिर इन्वेंटरी, इनसाइट्स, डेटा इनपुट, स्काडाव्यू और टास्क — और हर एक कहाँ मिलता है।',
      chapter: 'डेमो · वेलस्पन',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेन्यू दूर',
          body: "ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> से साइडबार खोलें। इसकी एंट्री ऊपर से नीचे: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>ScadaView - Welspun SmartOps Worli</strong> और <strong>Task</strong>, जो <strong>Task List</strong> तक खुलता है। ऊपर का <strong>सर्च</strong> बॉक्स सीधे किसी भी पेज पर ले जाता है।",
          voice: "मेन्यू आइकन से साइडबार खोलें। इसमें डैशबोर्ड, इन्वेंटरी, इनसाइट लिस्ट, डेटा इनपुट, वेलस्पन स्मार्टऑप्स वर्ली का स्काडाव्यू, और टास्क हैं।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज चलाने वाले कंट्रोल',
          body: "साइडबार से <strong>Dashboard</strong> खोलें। यह <strong>डिटेल्ड एनालिटिक्स पेज</strong> पर खुलता है, और एक ही बार नीचे के हर विजेट को चलाता है: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>दिन</strong>), प्रीसेट (<strong>आज</strong>) और <strong>से</strong> / <strong>तक</strong> की तारीखें। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट एडिट</strong> और <strong>शेयर</strong> हैं।",
          voice: "साइडबार से डैशबोर्ड खोलें। एक ही बार पूरा पेज चलाता है — पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख सीमा। रिफ़्रेश, डाउनलोड, सेटिंग्स और शेयर ऊपर दाईं ओर हैं।",
        },
        {
          label: 'सारांश', title: 'छह आँकड़ों में प्लांट',
          body: "साइडबार → <strong>Dashboard</strong>, सबसे ऊपर: <strong>प्लांट समरी</strong> में छह कार्ड हैं — इनफ़ीड पंप-1 और पंप-2 का <strong>इनलेट फ़्लो</strong>, <strong>कुल इनलेट फ़्लो</strong>, <strong>आउटलेट फ़्लो</strong>, <strong>ऊर्जा खपत</strong> (आज अब तक <strong>0.88 kWh</strong>) और <strong>प्रति KL ऊर्जा</strong>। हर कार्ड अपनी समय-सीमा और पिछली अवधि से बदलाव दिखाता है।",
          voice: "डैशबोर्ड के सबसे ऊपर प्लांट समरी के छह कार्ड हैं — दोनों इनफ़ीड पंप का इनलेट, कुल इनलेट, आउटलेट, ऊर्जा, और प्रति किलोलीटर ऊर्जा।",
        },
        {
          label: 'गुणवत्ता', title: 'इनलेट बनाम आउटलेट, एक नज़र में',
          body: "साइडबार → <strong>Dashboard</strong>, समरी के नीचे: <strong>इनलेट और आउटलेट क्वालिटी पैरामीटर</strong> COD, BOD और TSS को अंदर-बाहर उनके रेफ़रेंस से मिलाता है — इनलेट COD <strong>381.52</strong> (रेफ़ &lt;600) निकलते समय <strong>35.89</strong> (रेफ़ &lt;50), आउटलेट BOD <strong>2.88</strong> और आउटलेट TSS <strong>4.31</strong> (रेफ़ &lt;10)। <strong>करंट</strong>, <strong>अधिकतम</strong>, <strong>न्यूनतम</strong> और <strong>औसत</strong> पंक्तियाँ साथ हैं, और टेबल आगे <strong>COD</strong>, <strong>BOD</strong> और <strong>TSS रिडक्शन एफ़िशिएंसी</strong> तक जाती है — <strong>90.59%</strong>, <strong>94.95%</strong> और <strong>92.94%</strong>।",
          voice: "डैशबोर्ड पर नीचे, क्वालिटी टेबल COD, BOD और TSS का इनलेट बनाम आउटलेट दिखाती है — रिडक्शन एफ़िशिएंसी सब नब्बे प्रतिशत से ऊपर।",
        },
        {
          label: 'हाइड्रॉलिक्स', title: 'हर विजेट में वही टूल',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>डिटेल्ड हाइड्रॉलिक्स</strong> तक स्क्रॉल करें: <strong>कुल इनलेट और आउटलेट फ़्लो</strong>, <strong>इनलेट फ़्लो-1</strong>, <strong>इनलेट फ़्लो-2</strong> और प्रति घंटा <strong>आउटलेट फ़्लो</strong>। किसी भी विजेट पर होवर करें — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong> — और चार्ट को <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में बदलें। <strong>सेव करंट व्यू</strong> बदलाव सहेजता है।",
          voice: "डैशबोर्ड पर डिटेल्ड हाइड्रॉलिक्स हर फ़्लो दिखाता है। किसी भी विजेट पर होवर करके डाउनलोड या एक्सपैंड करें, या टेबल या बार ग्राफ़ में बदलें — फिर व्यू सेव करें।",
        },
        {
          label: 'एक्सपैंड', title: 'चार्ट को पूरे आकार में खोलें',
          body: "<strong>Dashboard</strong> → डिटेल्ड हाइड्रॉलिक्स में, <strong>एक्सपैंड</strong> चार्ट को पूरे आकार में खोलता है: यहाँ <strong>आउटलेट फ़्लो (KL/घंटा)</strong> मिनट-दर-मिनट, <strong>11 नवंबर 11:00</strong> से <strong>12 नवंबर 09:07</strong> तक, लगभग <strong>100 KL/घंटा</strong> तक जाता हुआ और <strong>17.64</strong> पर खत्म। ज़ूम के लिए ड्रैग करें, लौटने के लिए <strong>रीसेट ज़ूम</strong>, और किसी सीरीज़ को छिपाने-दिखाने के लिए लेजेंड पर क्लिक करें।",
          voice: "डैशबोर्ड के किसी भी विजेट पर एक्सपैंड चार्ट पूरे आकार में खोलता है — यहाँ मिनट-दर-मिनट आउटलेट फ़्लो। ज़ूम के लिए ड्रैग करें, और सीरीज़ छिपाने के लिए लेजेंड पर क्लिक करें।",
        },
        {
          label: 'इनलेट', title: 'सीमा के सामने इनलेट गुणवत्ता',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>इनलेट क्वालिटी पैरामीटर</strong> तक स्क्रॉल करें: <strong>इनलेट COD</strong> <strong>381.52</strong> (रेफ़ &lt;600), <strong>इनलेट BOD</strong> <strong>57.04</strong> (रेफ़ &lt;300) और <strong>इनलेट TSS</strong> <strong>61.04</strong> (रेफ़ &lt;400)। रंग सीमा दिखाते हैं — <strong>हरा</strong> सीमा में, <strong>लाल</strong> ऊपर — और तीनों आराम से भीतर हैं।",
          voice: "डैशबोर्ड पर नीचे, इनलेट क्वालिटी COD, BOD और TSS को उनकी सीमा के सामने दिखाती है — हरा भीतर, लाल ऊपर। तीनों आराम से भीतर हैं।",
        },
        {
          label: 'बायोलॉजी', title: 'हर बायोलॉजिकल टैंक का लेवल और वॉल्यूम',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>बायोलॉजिकल सिस्टम परफ़ॉर्मेंस</strong> तक स्क्रॉल करें: टैंक 1–5 का <strong>लेवल</strong>, और <strong>60 KL</strong> रेफ़रेंस के सामने हर टैंक में <strong>एफ़्लुएंट का वॉल्यूम</strong> — टैंक-1 <strong>58.50</strong>, टैंक-2 <strong>56.58</strong>, टैंक-4 <strong>50.52</strong>। टैंक 3 और 5 <strong>3,276.8%</strong> और <strong>1,966.08 KL</strong> पढ़ते हैं, टैंक की क्षमता से बहुत ज़्यादा — एक रीडिंग जो जाँचने लायक है।",
          voice: "डैशबोर्ड पर बायोलॉजिकल परफ़ॉर्मेंस पाँचों टैंकों का लेवल और वॉल्यूम दिखाता है। टैंक तीन और पाँच क्षमता से बहुत ज़्यादा पढ़ते हैं — जाँचने लायक।",
        },
        {
          label: 'pH और DO', title: 'हर चरण का pH, और घुली ऑक्सीजन',
          body: "साइडबार → <strong>Dashboard</strong>, बायोलॉजिकल सिस्टम परफ़ॉर्मेंस में: <strong>स्टेज-वाइज़ pH</strong> पानी को प्लांट में आगे बढ़ते दिखाता है — मान के लिए बार पर होवर करें: इनलेट <strong>14</strong>, बायोलॉजिकल टैंक-1 <strong>7.13</strong>, टैंक-3 <strong>5.83</strong>, आउटलेट <strong>6.37</strong>। <strong>टैंक-2 और टैंक-4 DO प्रोफ़ाइल</strong> (रेफ़ 1.5–2.5 ppm) टैंक-2 पर <strong>20</strong> और टैंक-4 पर <strong>0</strong> पढ़ती है। नीचे टैंक-3 का <strong>MLSS ट्रेंड</strong> और टैंक-5 की <strong>आउटलेट टर्बिडिटी</strong> (<strong>0.54</strong>, रेफ़ &lt;50 NTU) है।",
          voice: "डैशबोर्ड पर ही, स्टेज-वाइज़ p H पानी को इनलेट से आउटलेट तक दिखाता है, और D O प्रोफ़ाइल टैंक दो और चार को उनके लक्ष्य बैंड के सामने दिखाती है।",
        },
        {
          label: 'आउटलेट', title: 'प्लांट से जो निकलता है',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>आउटलेट क्वालिटी पैरामीटर</strong> तक स्क्रॉल करें: <strong>आउटलेट COD</strong> <strong>35.89</strong> (रेफ़ &lt;50), <strong>आउटलेट BOD</strong> <strong>2.88</strong> (रेफ़ &lt;10) और <strong>आउटलेट TSS</strong> <strong>4.31</strong> (रेफ़ &lt;10) — तीनों अपनी सीमा में।",
          voice: "डैशबोर्ड पर नीचे, आउटलेट क्वालिटी साफ़ पानी का COD, BOD और TSS दिखाती है — तीनों अपनी सीमा में।",
        },
        {
          label: 'फ़िल्ट्रेशन', title: 'फ़िल्टर प्रेशर',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>फ़िल्ट्रेशन सिस्टम परफ़ॉर्मेंस</strong> तक स्क्रॉल करें: हर फ़िल्टर का <strong>इनलेट और आउटलेट प्रेशर</strong>, साथ में <strong>&lt;0.7 bar</strong> रेफ़रेंस के सामने उसका <strong>डेल्टा प्रेशर</strong> — <strong>ग्लास मीडिया फ़िल्टर-1</strong>, <strong>ग्लास मीडिया फ़िल्टर-2</strong> और <strong>एक्टिवेटेड कार्बन फ़िल्टर</strong>। तीन कार्ड सेक्शन पूरा करते हैं: फ़िल्टर आउटलेट <strong>टर्बिडिटी 0.54 NTU</strong>, आउटलेट <strong>TSS 4.31</strong> और फ़िल्टर की <strong>TSS रिडक्शन एफ़िशिएंसी</strong>।",
          voice: "डैशबोर्ड पर फ़िल्ट्रेशन हर फ़िल्टर का इनलेट-आउटलेट प्रेशर और प्रेशर ड्रॉप दिखाता है — ग्लास मीडिया फ़िल्टर एक और दो, और कार्बन फ़िल्टर।",
        },
        {
          label: 'ऊर्जा', title: 'उपकरण, बिजली के नज़रिए से',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>एनर्जी और इक्विपमेंट रनिंग स्टेटस</strong> तक स्क्रॉल करें: हर मशीन का <strong>औसत करंट</strong> और <strong>औसत लाइन वोल्टेज</strong> — SABRE सिस्टम लगभग <strong>151–155 V</strong> पर, SABRE सिस्टम-2 <strong>0.49 A</strong> लेता हुआ — फिर <strong>हर उपकरण के रनिंग घंटे</strong> और <strong>हर उपकरण की ऊर्जा खपत</strong>। जिन पंपों की इस अवधि में रीडिंग नहीं है, वे <strong>No Data Available</strong> दिखाते हैं।",
          voice: "डैशबोर्ड के आखिर के पास, एनर्जी और इक्विपमेंट हर मशीन का करंट, वोल्टेज, रनिंग घंटे और ऊर्जा दिखाता है — SABRE सिस्टम लगभग एक सौ पचास वोल्ट पर चलते हैं।",
        },
        {
          label: 'स्टेटस', title: 'चालू या बंद, और उसके पीछे के आँकड़े',
          body: "साइडबार → <strong>Dashboard</strong>, सबसे नीचे: रनिंग-स्टेटस चार्ट (<strong>1 = ON</strong>) कलेक्शन ट्रांसफ़र और इनलाइन बूस्टर पंप, SABRE सिस्टम, टैंक 2–4 के कैविटेटर, फ़िल्टर फ़ीड पंप और बैकवॉश पानी दिखाते हैं। फिर <strong>करंट/वोल्टेज/ON-OFF [1=ON]/एनर्जी</strong> हर मशीन को एक टेबल में रखता है — SABRE सिस्टम-3: वोल्टेज <strong>151.74</strong>, ऊर्जा <strong>0.77</strong> — उपकरण चुनने के लिए <strong>फ़िल्टर</strong> के साथ।",
          voice: "डैशबोर्ड के सबसे नीचे, रनिंग-स्टेटस चार्ट दिखाते हैं कि हर पंप और कैविटेटर कब चालू था, और एक टेबल हर मशीन का करंट, वोल्टेज, ऑन-ऑफ़ समय और ऊर्जा जोड़ती है।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक एक नज़र में',
          body: "साइडबार से <strong>Inventory</strong> खोलें। हर आइटम उसका <strong>स्टोर नाम</strong>, <strong>कैटेगरी</strong>, <strong>उपलब्ध स्टॉक</strong>, <strong>आखिरी खपत</strong> और <strong>वास्तविक</strong> बनाम <strong>अपेक्षित</strong> खपत दिखाता है — यहाँ <strong>क्लोरीन बैलेंस</strong> (केमिकल, अपेक्षित <strong>25 Kg</strong> प्रति दिन) और <strong>हैंड ग्लव्स</strong> (सफ़ाई के टूल)। लाल चेतावनी ध्यान माँगने वाले आइटम को चिह्नित करती है; सर्च और फ़िल्टर ऊपर हैं।",
          voice: "साइडबार से इन्वेंटरी खोलें। हर आइटम उसका स्टॉक और वास्तविक बनाम अपेक्षित खपत दिखाता है — यहाँ क्लोरीन और हैंड ग्लव्स, दोनों चिह्नित।",
        },
        {
          label: 'इनसाइट्स', title: 'प्लेटफ़ॉर्म ने क्या देखा',
          body: "साइडबार से <strong>Insight List</strong> खोलें। यह प्लेटफ़ॉर्म की हर चेतावनी गिनता है: कुल <strong>3187</strong>, <strong>11 खुले अलार्म</strong>, <strong>2416 बंद अलार्म</strong> और <strong>760 उपलब्धियाँ</strong>। हर पंक्ति में समस्या, एसेट, उपकरण और प्रकार है — जैसे <em>कलेक्शन टैंक का pH सीमा से बाहर</em> या टैंक-2 पर <em>DO 4 ppm से ज़्यादा, ऊर्जा की बर्बादी</em>। प्रकार, प्राथमिकता, समय, वर्कस्पेस या एसेट से फ़िल्टर करें, या <strong>क्रिएट इनसाइट</strong>।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। यह प्लेटफ़ॉर्म की चेतावनियाँ गिनता है — अभी ग्यारह खुले अलार्म — और हर समस्या उसके उपकरण के साथ दिखाता है।",
        },
        {
          label: 'डेटा इनपुट', title: 'हाथ से दर्ज रीडिंग',
          body: "साइडबार से <strong>Data Input</strong> खोलें। हर सेंसर — <strong>TSS</strong>, <strong>COD</strong>, <strong>BOD</strong> और <strong>pH वॉटर क्वालिटी कलेक्शन टैंक</strong> — अपनी <strong>वैलिड</strong> और <strong>सेफ़ रेंज</strong>, <strong>मान दर्ज</strong> करने का बॉक्स, <strong>मीडिया अपलोड</strong> या <strong>फ़ोटो</strong>, <strong>फ़्रीक्वेंसी</strong> (<em>दिन में एक बार</em>) और <strong>आखिरी मान</strong> दिखाता है। <strong>एंट्री की तारीख और समय</strong> चुनें, या कई रीडिंग के लिए <strong>फ़ाइल अपलोड</strong> करें।",
          voice: "साइडबार से डेटा इनपुट खोलें। सेफ़ रेंज के सामने मान दर्ज करें, फ़ोटो जोड़ें, या कई रीडिंग के लिए फ़ाइल अपलोड करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'प्लांट, लाइव',
          body: "साइडबार से <strong>ScadaView - Welspun SmartOps Worli</strong> खोलें। यह प्लांट को <strong>लाइव</strong> दिखाता है: कलेक्शन टैंक और बायोरिएक्टर, कैविटेटर वाले पाँच बायोलॉजिकल टैंक, कार्बन और ग्लास मीडिया फ़िल्टर, फ़िल्टर फ़ीड टैंक और साफ़ पानी का टैंक, हर एक अपनी लाइव रीडिंग के साथ। <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong> और समय-प्लेबैक के लिए <strong>प्ले</strong> बटन ऊपर हैं।",
          voice: "साइडबार से स्काडाव्यू खोलें। यह पूरा प्लांट लाइव दिखाता है — कलेक्शन टैंक से पाँच बायोलॉजिकल टैंक और फ़िल्टर होते हुए साफ़ पानी तक।",
        },
        {
          label: 'टास्क', title: 'करने वाला काम',
          body: "साइडबार से <strong>Task</strong> → <strong>Task List</strong> खोलें। हर ऑपरेटर टास्क उसका <strong>प्लांट नाम</strong>, <strong>प्राथमिकता</strong>, <strong>असाइनी</strong>, <strong>टास्क स्किल</strong> और <strong>पूरा होने की स्थिति</strong> दिखाता है — जैसे <em>DO बनाए रखने के लिए अतिरिक्त कैविटेटर चालू करें</em>, हाई, <strong>PENDING</strong>। प्लांट, यूज़र, स्किल या स्थिति से फ़िल्टर करें, या <strong>ऐड टास्क</strong>।",
          voice: "साइडबार से टास्क, फिर टास्क लिस्ट खोलें। हर ऑपरेटर टास्क उसकी प्राथमिकता, स्किल और स्थिति दिखाता है — जैसे D O के लिए अतिरिक्त कैविटेटर चालू करना।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "<strong>Dashboard</strong> पर (साइडबार → Dashboard) तारीख सीमा पर क्लिक करें। इसमें <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक प्रीसेट या <strong>कस्टम</strong> सीमा, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ के एक समय-स्लॉट के लिए <strong>स्मार्ट आवर्स</strong> हैं। <strong>ग्रैन्युलैरिटी</strong> अवधि के साथ बदलती है — आज के लिए <strong>घंटे</strong> या <strong>दिन</strong>, छह महीने के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong> — और <strong>अप्लाई सिलेक्शन</strong> हर विजेट दोबारा बनाता है।",
          voice: "डैशबोर्ड पर तारीख सीमा पर क्लिक करें। प्रीसेट या कस्टम सीमा चुनें — ग्रैन्युलैरिटी अवधि के साथ बदलती है, और अप्लाई सिलेक्शन हर विजेट दोबारा बनाता है।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "यहाँ <strong>पिछले 6 महीने</strong>, <strong>हफ़्ते</strong> के हिसाब से, आउटलेट फ़्लो कुल <strong>39,843 KL</strong> है। सब साइडबार से: प्लांट की झलक के लिए <strong>Dashboard</strong>, ध्यान वाली बातों के लिए <strong>Insight List</strong>, रिकॉर्ड के लिए <strong>Data Input</strong> और <strong>Inventory</strong>, लाइव प्रोसेस के लिए <strong>ScadaView - Welspun SmartOps Worli</strong>, और काम के लिए <strong>Task</strong> → <strong>Task List</strong>।",
          voice: "सब साइडबार से: झलक के लिए डैशबोर्ड, ध्यान वाली बातों के लिए इनसाइट लिस्ट, रिकॉर्ड के लिए डेटा इनपुट और इन्वेंटरी, लाइव स्काडाव्यू, और आगे के काम के लिए टास्क लिस्ट।",
        },
      ],
    },
    ta: {
      title: 'வெல்ஸ்பன் ஸ்மார்ட்ஆப்ஸ் வொர்லி,<br><em>முழு ஆலையும் ஒரே பக்கத்தில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — அனலிட்டிக்ஸ் டாஷ்போர்டு பகுதி பகுதியாக, பின் இன்வென்டரி, இன்சைட்ஸ், டேட்டா இன்புட், ஸ்காடாவியூ மற்றும் டாஸ்க்குகள் — ஒவ்வொன்றும் எங்கே உள்ளது என்பதுடன்.',
      chapter: 'டெமோ · வெல்ஸ்பன்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாம், ஒரு மெனு தூரத்தில்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகான்</strong> மூலம் சைடுபாரைத் திறக்கவும். மேலிருந்து கீழாக அதன் உருப்படிகள்: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>ScadaView - Welspun SmartOps Worli</strong> மற்றும் <strong>Task</strong> — இது <strong>Task List</strong> ஆக விரிகிறது. மேலே உள்ள <strong>தேடல்</strong> பெட்டி எந்தப் பக்கத்துக்கும் நேரடியாகச் செல்லும்.",
          voice: "மெனு ஐகான் மூலம் சைடுபாரைத் திறக்கவும். அதில் டாஷ்போர்டு, இன்வென்டரி, இன்சைட் லிஸ்ட், டேட்டா இன்புட், வெல்ஸ்பன் ஸ்மார்ட்ஆப்ஸ் வொர்லியின் ஸ்காடாவியூ, மற்றும் டாஸ்க் உள்ளன.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "சைடுபாரிலிருந்து <strong>Dashboard</strong> திறக்கவும். இது <strong>டீடெய்ல்டு அனலிட்டிக்ஸ் பக்கத்தில்</strong> திறக்கிறது; ஒரே பட்டை கீழே உள்ள எல்லா விட்ஜெட்டுகளையும் இயக்குகிறது: <strong>பக்கம்</strong> தேர்வி, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>நாட்கள்</strong>), முன்னமைவு (<strong>இன்று</strong>) மற்றும் <strong>இருந்து</strong> / <strong>வரை</strong> தேதிகள். மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோடு</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>லேஅவுட் திருத்தம்</strong> மற்றும் <strong>பகிர்</strong> உள்ளன.",
          voice: "சைடுபாரிலிருந்து டாஷ்போர்டைத் திறக்கவும். ஒரே பட்டை முழுப் பக்கத்தையும் இயக்குகிறது — பக்கத் தேர்வி, கிரானுலாரிட்டி, தேதி வரம்பு. ரிஃப்ரெஷ், டவுன்லோடு, செட்டிங்ஸ், பகிர் மேல் வலதுபுறம்.",
        },
        {
          label: 'சுருக்கம்', title: 'ஆறு எண்களில் ஆலை',
          body: "சைடுபார் → <strong>Dashboard</strong>, மேலே: <strong>பிளான்ட் சம்மரி</strong>யில் ஆறு கார்டுகள் — இன்ஃபீட் பம்ப்-1, பம்ப்-2 இன் <strong>இன்லெட் ஃப்ளோ</strong>, <strong>மொத்த இன்லெட் ஃப்ளோ</strong>, <strong>அவுட்லெட் ஃப்ளோ</strong>, <strong>ஆற்றல் நுகர்வு</strong> (இன்று இதுவரை <strong>0.88 kWh</strong>) மற்றும் <strong>KL க்கு ஆற்றல்</strong>. ஒவ்வொரு கார்டும் அதன் நேர வரம்பையும் முந்தைய காலத்தை விட மாற்றத்தையும் காட்டுகிறது.",
          voice: "டாஷ்போர்டின் மேலே பிளான்ட் சம்மரியில் ஆறு கார்டுகள் — இரு இன்ஃபீட் பம்புகளின் இன்லெட், மொத்த இன்லெட், அவுட்லெட், ஆற்றல், மற்றும் கிலோலிட்டருக்கு ஆற்றல்.",
        },
        {
          label: 'தரம்', title: 'இன்லெட் எதிர் அவுட்லெட், ஒரு பார்வையில்',
          body: "சைடுபார் → <strong>Dashboard</strong>, சம்மரிக்குக் கீழே: <strong>இன்லெட் மற்றும் அவுட்லெட் தர அளவுருக்கள்</strong> COD, BOD, TSS ஐ உள்ளே-வெளியே அவற்றின் குறிப்புகளுடன் ஒப்பிடுகிறது — இன்லெட் COD <strong>381.52</strong> (குறிப்பு &lt;600) வெளியேறும்போது <strong>35.89</strong> (குறிப்பு &lt;50), அவுட்லெட் BOD <strong>2.88</strong>, அவுட்லெட் TSS <strong>4.31</strong> (குறிப்பு &lt;10). <strong>தற்போதைய</strong>, <strong>அதிகபட்ச</strong>, <strong>குறைந்தபட்ச</strong>, <strong>சராசரி</strong> வரிசைகள் அருகருகே உள்ளன; அட்டவணை <strong>COD</strong>, <strong>BOD</strong>, <strong>TSS குறைப்புத் திறன்</strong> வரை நீள்கிறது — <strong>90.59%</strong>, <strong>94.95%</strong>, <strong>92.94%</strong>.",
          voice: "டாஷ்போர்டில் கீழே, தர அட்டவணை COD, BOD, TSS இன் இன்லெட் எதிர் அவுட்லெட்டைக் காட்டுகிறது — குறைப்புத் திறன் அனைத்தும் தொண்ணூறு சதவீதத்துக்கு மேல்.",
        },
        {
          label: 'ஹைட்ராலிக்ஸ்', title: 'ஒவ்வொரு விட்ஜெட்டிலும் அதே கருவிகள்',
          body: "சைடுபார் → <strong>Dashboard</strong>, <strong>டீடெய்ல்டு ஹைட்ராலிக்ஸ்</strong> வரை ஸ்க்ரோல் செய்யவும்: <strong>மொத்த இன்லெட் &amp; அவுட்லெட் ஃப்ளோ</strong>, <strong>இன்லெட் ஃப்ளோ-1</strong>, <strong>இன்லெட் ஃப்ளோ-2</strong>, மணிநேர <strong>அவுட்லெட் ஃப்ளோ</strong>. எந்த விட்ஜெட்டின் மீதும் ஹோவர் செய்யவும் — <strong>டவுன்லோடு</strong>, <strong>விரிவாக்கு</strong>, <strong>சார்ட் தேர்வு</strong>, <strong>திருத்து</strong>, <strong>தகவல்</strong> — சார்ட்டை <strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆக மாற்றவும். <strong>சேவ் கரண்ட் வியூ</strong> மாற்றத்தைச் சேமிக்கிறது.",
          voice: "டாஷ்போர்டில் டீடெய்ல்டு ஹைட்ராலிக்ஸ் ஒவ்வொரு ஃப்ளோவையும் காட்டுகிறது. எந்த விட்ஜெட்டிலும் ஹோவர் செய்து டவுன்லோடு அல்லது விரிவாக்கவும், அல்லது டேபிள், பார் கிராஃப் ஆக மாற்றவும் — பின் வியூவைச் சேமிக்கவும்.",
        },
        {
          label: 'விரிவாக்கு', title: 'சார்ட்டை முழு அளவில் திறக்கவும்',
          body: "<strong>Dashboard</strong> → டீடெய்ல்டு ஹைட்ராலிக்ஸில், <strong>விரிவாக்கு</strong> சார்ட்டை முழு அளவில் திறக்கிறது: இங்கே <strong>அவுட்லெட் ஃப்ளோ (KL/மணி)</strong> நிமிடத்துக்கு நிமிடம், <strong>11 நவ 11:00</strong> முதல் <strong>12 நவ 09:07</strong> வரை, சுமார் <strong>100 KL/மணி</strong> வரை ஏறி <strong>17.64</strong> இல் முடிகிறது. ஜூம் செய்ய இழுக்கவும், திரும்ப <strong>ரீசெட் ஜூம்</strong>, ஒரு தொடரை மறைக்க-காட்ட லெஜெண்டைக் கிளிக் செய்யவும்.",
          voice: "டாஷ்போர்டின் எந்த விட்ஜெட்டிலும் விரிவாக்கு சார்ட்டை முழு அளவில் திறக்கிறது — இங்கே நிமிடத்துக்கு நிமிடம் அவுட்லெட் ஃப்ளோ. ஜூம் செய்ய இழுக்கவும், தொடரை மறைக்க லெஜெண்டைக் கிளிக் செய்யவும்.",
        },
        {
          label: 'இன்லெட்', title: 'வரம்புகளுக்கு எதிராக இன்லெட் தரம்',
          body: "சைடுபார் → <strong>Dashboard</strong>, <strong>இன்லெட் தர அளவுருக்கள்</strong> வரை ஸ்க்ரோல் செய்யவும்: <strong>இன்லெட் COD</strong> <strong>381.52</strong> (குறிப்பு &lt;600), <strong>இன்லெட் BOD</strong> <strong>57.04</strong> (குறிப்பு &lt;300), <strong>இன்லெட் TSS</strong> <strong>61.04</strong> (குறிப்பு &lt;400). நிழல் வரம்பைக் காட்டுகிறது — <strong>பச்சை</strong> உள்ளே, <strong>சிவப்பு</strong> மேலே — மூன்றும் நன்றாக உள்ளே உள்ளன.",
          voice: "டாஷ்போர்டில் கீழே, இன்லெட் தரம் COD, BOD, TSS ஐ அவற்றின் வரம்புகளுடன் காட்டுகிறது — பச்சை உள்ளே, சிவப்பு மேலே. மூன்றும் நன்றாக உள்ளே.",
        },
        {
          label: 'உயிரியல்', title: 'ஒவ்வொரு உயிரியல் தொட்டியின் நிலையும் அளவும்',
          body: "சைடுபார் → <strong>Dashboard</strong>, <strong>பயோலாஜிக்கல் சிஸ்டம் பெர்ஃபார்மன்ஸ்</strong> வரை ஸ்க்ரோல் செய்யவும்: தொட்டி 1–5 இன் <strong>நிலை</strong>, <strong>60 KL</strong> குறிப்புக்கு எதிராக ஒவ்வொரு தொட்டியிலும் <strong>கழிவுநீர் அளவு</strong> — தொட்டி-1 <strong>58.50</strong>, தொட்டி-2 <strong>56.58</strong>, தொட்டி-4 <strong>50.52</strong>. தொட்டிகள் 3, 5 <strong>3,276.8%</strong>, <strong>1,966.08 KL</strong> காட்டுகின்றன, கொள்ளளவை விட மிக அதிகம் — சரிபார்க்க வேண்டிய அளவீடு.",
          voice: "டாஷ்போர்டில் பயோலாஜிக்கல் பெர்ஃபார்மன்ஸ் ஐந்து தொட்டிகளின் நிலையும் அளவும் காட்டுகிறது. தொட்டி மூன்றும் ஐந்தும் கொள்ளளவை விட மிக அதிகம் காட்டுகின்றன — சரிபார்க்க வேண்டியது.",
        },
        {
          label: 'pH & DO', title: 'ஒவ்வொரு நிலையின் pH, கரைந்த ஆக்ஸிஜன்',
          body: "சைடுபார் → <strong>Dashboard</strong>, பயோலாஜிக்கல் சிஸ்டம் பெர்ஃபார்மன்ஸில்: <strong>ஸ்டேஜ்-வைஸ் pH</strong> நீரை ஆலை வழியே பின்தொடர்கிறது — மதிப்புக்கு பாரின் மீது ஹோவர் செய்யவும்: இன்லெட் <strong>14</strong>, உயிரியல் தொட்டி-1 <strong>7.13</strong>, தொட்டி-3 <strong>5.83</strong>, அவுட்லெட் <strong>6.37</strong>. <strong>தொட்டி-2, தொட்டி-4 DO ப்ரொஃபைல்</strong> (குறிப்பு 1.5–2.5 ppm) தொட்டி-2 இல் <strong>20</strong>, தொட்டி-4 இல் <strong>0</strong> காட்டுகிறது. கீழே தொட்டி-3 இன் <strong>MLSS போக்கு</strong>, தொட்டி-5 இன் <strong>அவுட்லெட் கலங்கல்</strong> (<strong>0.54</strong>, குறிப்பு &lt;50 NTU).",
          voice: "டாஷ்போர்டிலேயே, ஸ்டேஜ்-வைஸ் p H நீரை இன்லெட்டிலிருந்து அவுட்லெட் வரை காட்டுகிறது, D O ப்ரொஃபைல் தொட்டி இரண்டையும் நான்கையும் இலக்கு வரம்புடன் காட்டுகிறது.",
        },
        {
          label: 'அவுட்லெட்', title: 'ஆலையிலிருந்து வெளியேறுவது',
          body: "சைடுபார் → <strong>Dashboard</strong>, <strong>அவுட்லெட் தர அளவுருக்கள்</strong> வரை ஸ்க்ரோல் செய்யவும்: <strong>அவுட்லெட் COD</strong> <strong>35.89</strong> (குறிப்பு &lt;50), <strong>அவுட்லெட் BOD</strong> <strong>2.88</strong> (குறிப்பு &lt;10), <strong>அவுட்லெட் TSS</strong> <strong>4.31</strong> (குறிப்பு &lt;10) — மூன்றும் வரம்புக்குள்.",
          voice: "டாஷ்போர்டில் கீழே, அவுட்லெட் தரம் சுத்திகரிக்கப்பட்ட நீரின் COD, BOD, TSS ஐக் காட்டுகிறது — மூன்றும் வரம்புக்குள்.",
        },
        {
          label: 'வடிகட்டல்', title: 'ஃபில்டர் அழுத்தங்கள்',
          body: "சைடுபார் → <strong>Dashboard</strong>, <strong>ஃபில்ட்ரேஷன் சிஸ்டம் பெர்ஃபார்மன்ஸ்</strong> வரை ஸ்க்ரோல் செய்யவும்: ஒவ்வொரு ஃபில்டரின் <strong>இன்லெட், அவுட்லெட் அழுத்தம்</strong>, அருகில் <strong>&lt;0.7 bar</strong> குறிப்புக்கு எதிரான <strong>டெல்டா அழுத்தம்</strong> — <strong>கிளாஸ் மீடியா ஃபில்டர்-1</strong>, <strong>கிளாஸ் மீடியா ஃபில்டர்-2</strong>, <strong>ஆக்டிவேட்டட் கார்பன் ஃபில்டர்</strong>. மூன்று கார்டுகள் பகுதியை முடிக்கின்றன: ஃபில்டர் அவுட்லெட் <strong>கலங்கல் 0.54 NTU</strong>, அவுட்லெட் <strong>TSS 4.31</strong>, ஃபில்டரின் <strong>TSS குறைப்புத் திறன்</strong>.",
          voice: "டாஷ்போர்டில் வடிகட்டல் ஒவ்வொரு ஃபில்டரின் இன்லெட்-அவுட்லெட் அழுத்தத்தையும் அழுத்த வீழ்ச்சியையும் காட்டுகிறது — கிளாஸ் மீடியா ஃபில்டர் ஒன்று, இரண்டு, மற்றும் கார்பன் ஃபில்டர்.",
        },
        {
          label: 'ஆற்றல்', title: 'உபகரணங்கள், மின்சாரக் கோணத்தில்',
          body: "சைடுபார் → <strong>Dashboard</strong>, <strong>எனர்ஜி மற்றும் உபகரண இயக்க நிலை</strong> வரை ஸ்க்ரோல் செய்யவும்: ஒவ்வொரு இயந்திரத்தின் <strong>சராசரி கரண்ட்</strong>, <strong>சராசரி லைன் வோல்டேஜ்</strong> — SABRE அமைப்புகள் சுமார் <strong>151–155 V</strong>, SABRE சிஸ்டம்-2 <strong>0.49 A</strong> — பின் <strong>ஒவ்வொரு உபகரணத்தின் இயக்க மணிநேரம்</strong>, <strong>ஒவ்வொரு உபகரணத்தின் ஆற்றல் நுகர்வு</strong>. இந்த காலத்தில் அளவீடு இல்லாத பம்புகள் <strong>No Data Available</strong> காட்டுகின்றன.",
          voice: "டாஷ்போர்டின் இறுதிக்கு அருகில், எனர்ஜி மற்றும் உபகரணங்கள் ஒவ்வொரு இயந்திரத்தின் கரண்ட், வோல்டேஜ், இயக்க மணிநேரம், ஆற்றலைக் காட்டுகிறது — SABRE அமைப்புகள் சுமார் நூற்றைம்பது வோல்ட்டில் இயங்குகின்றன.",
        },
        {
          label: 'நிலை', title: 'ஆன் அல்லது ஆஃப், அதன் பின்னுள்ள எண்கள்',
          body: "சைடுபார் → <strong>Dashboard</strong>, கடைசியில்: இயக்க-நிலை சார்ட்டுகள் (<strong>1 = ON</strong>) கலெக்ஷன் டிரான்ஸ்ஃபர், இன்லைன் பூஸ்டர் பம்புகள், SABRE அமைப்புகள், தொட்டி 2–4 இன் கேவிடேட்டர்கள், ஃபில்டர் ஃபீட் பம்புகள், பேக்வாஷ் நீரைப் பின்தொடர்கின்றன. பின் <strong>கரண்ட்/வோல்டேஜ்/ON-OFF [1=ON]/எனர்ஜி</strong> ஒவ்வொரு இயந்திரத்தையும் ஒரே அட்டவணையில் வைக்கிறது — SABRE சிஸ்டம்-3: வோல்டேஜ் <strong>151.74</strong>, ஆற்றல் <strong>0.77</strong> — உபகரணம் தேர்வு செய்ய <strong>ஃபில்டர்</strong> உடன்.",
          voice: "டாஷ்போர்டின் கடைசியில், இயக்க-நிலை சார்ட்டுகள் ஒவ்வொரு பம்பும் கேவிடேட்டரும் எப்போது ஆன் ஆக இருந்தன என்று காட்டுகின்றன; ஒரு அட்டவணை ஒவ்வொரு இயந்திரத்தின் கரண்ட், வோல்டேஜ், ஆன்-ஆஃப் நேரம், ஆற்றலைச் சேர்க்கிறது.",
        },
        {
          label: 'இன்வென்டரி', title: 'கையிருப்பு ஒரு பார்வையில்',
          body: "சைடுபாரிலிருந்து <strong>Inventory</strong> திறக்கவும். ஒவ்வொரு பொருளும் அதன் <strong>ஸ்டோர் பெயர்</strong>, <strong>வகை</strong>, <strong>கையிருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>உண்மை</strong> எதிர் <strong>எதிர்பார்ப்பு</strong> நுகர்வைக் காட்டுகிறது — இங்கே <strong>குளோரின் பேலன்ஸ்</strong> (ரசாயனம், நாளுக்கு <strong>25 Kg</strong> எதிர்பார்ப்பு), <strong>கையுறைகள்</strong> (சுத்தம் செய்யும் கருவிகள்). சிவப்பு எச்சரிக்கை கவனம் தேவைப்படும் பொருளைக் குறிக்கிறது; தேடலும் ஃபில்டரும் மேலே.",
          voice: "சைடுபாரிலிருந்து இன்வென்டரியைத் திறக்கவும். ஒவ்வொரு பொருளும் கையிருப்பையும் உண்மை எதிர் எதிர்பார்ப்பு நுகர்வையும் காட்டுகிறது — இங்கே குளோரினும் கையுறைகளும், இரண்டும் குறிக்கப்பட்டவை.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'தளம் கவனித்தவை',
          body: "சைடுபாரிலிருந்து <strong>Insight List</strong> திறக்கவும். தளம் குறித்த அனைத்தையும் எண்ணுகிறது: மொத்தம் <strong>3187</strong>, <strong>11 திறந்த அலாரங்கள்</strong>, <strong>2416 மூடிய அலாரங்கள்</strong>, <strong>760 சாதனைகள்</strong>. ஒவ்வொரு வரிசையும் சிக்கல், சொத்து, உபகரணம், வகையைக் குறிப்பிடுகிறது — <em>கலெக்ஷன் டேங்க் pH வரம்புக்கு வெளியே</em> அல்லது தொட்டி-2 இல் <em>DO 4 ppm க்கு மேல், ஆற்றல் வீணாகிறது</em> போல. வகை, முன்னுரிமை, நேரம், வொர்க்ஸ்பேஸ் அல்லது சொத்து மூலம் ஃபில்டர் செய்யவும், அல்லது <strong>கிரியேட் இன்சைட்</strong>.",
          voice: "சைடுபாரிலிருந்து இன்சைட் லிஸ்டைத் திறக்கவும். தளம் குறித்தவற்றை எண்ணுகிறது — இப்போது பதினொரு திறந்த அலாரங்கள் — ஒவ்வொரு சிக்கலையும் அதன் உபகரணத்துடன் பட்டியலிடுகிறது.",
        },
        {
          label: 'டேட்டா இன்புட்', title: 'கையால் பதிவு செய்யும் அளவீடுகள்',
          body: "சைடுபாரிலிருந்து <strong>Data Input</strong> திறக்கவும். ஒவ்வொரு சென்சாரும் — <strong>TSS</strong>, <strong>COD</strong>, <strong>BOD</strong>, <strong>pH வாட்டர் குவாலிட்டி கலெக்ஷன் டேங்க்</strong> — அதன் <strong>செல்லுபடி</strong>, <strong>பாதுகாப்பு வரம்பு</strong>, <strong>மதிப்பு உள்ளிடும்</strong> பெட்டி, <strong>மீடியா பதிவேற்றம்</strong> அல்லது <strong>புகைப்படம்</strong>, <strong>அதிர்வெண்</strong> (<em>நாளுக்கு ஒருமுறை</em>), <strong>கடைசி மதிப்பு</strong> காட்டுகிறது. <strong>பதிவு தேதி &amp; நேரம்</strong> அமைக்கவும், அல்லது பல அளவீடுகளுக்கு <strong>கோப்பு பதிவேற்றவும்</strong>.",
          voice: "சைடுபாரிலிருந்து டேட்டா இன்புட்டைத் திறக்கவும். பாதுகாப்பு வரம்புக்கு எதிராக மதிப்பை உள்ளிடவும், புகைப்படம் சேர்க்கவும், அல்லது பல அளவீடுகளுக்கு கோப்பைப் பதிவேற்றவும்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'ஆலை, நேரலையில்',
          body: "சைடுபாரிலிருந்து <strong>ScadaView - Welspun SmartOps Worli</strong> திறக்கவும். இது ஆலையை <strong>நேரலையில்</strong> வரைகிறது: கலெக்ஷன் டேங்க், பயோரியாக்டர், கேவிடேட்டர்களுடன் ஐந்து உயிரியல் தொட்டிகள், கார்பன், கிளாஸ் மீடியா ஃபில்டர்கள், ஃபில்டர் ஃபீட் டேங்க்குகள், சுத்திகரிக்கப்பட்ட நீர் தொட்டி — ஒவ்வொன்றும் நேரலை அளவீட்டுடன். <strong>குரூப் கன்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸ்</strong>, நேர மறுஒளிபரப்புக்கு <strong>ப்ளே</strong> பொத்தான் மேலே உள்ளன.",
          voice: "சைடுபாரிலிருந்து ஸ்காடாவியூவைத் திறக்கவும். முழு ஆலையையும் நேரலையில் வரைகிறது — கலெக்ஷன் டேங்க் முதல் ஐந்து உயிரியல் தொட்டிகள், ஃபில்டர்கள் வழியே சுத்திகரிக்கப்பட்ட நீர் வரை.",
        },
        {
          label: 'டாஸ்க்குகள்', title: 'செய்ய வேண்டிய வேலை',
          body: "சைடுபாரிலிருந்து <strong>Task</strong> → <strong>Task List</strong> திறக்கவும். ஒவ்வொரு ஆபரேட்டர் டாஸ்க்கும் அதன் <strong>ஆலைப் பெயர்</strong>, <strong>முன்னுரிமை</strong>, <strong>ஒதுக்கப்பட்டவர்</strong>, <strong>டாஸ்க் திறன்கள்</strong>, <strong>நிறைவு நிலை</strong> காட்டுகிறது — <em>DO பராமரிக்க கூடுதல் கேவிடேட்டர்களைத் தொடங்கவும்</em> போல, ஹை, <strong>PENDING</strong>. ஆலை, பயனர், திறன் அல்லது நிலை மூலம் ஃபில்டர் செய்யவும், அல்லது <strong>ஆட் டாஸ்க்</strong>.",
          voice: "சைடுபாரிலிருந்து டாஸ்க், பின் டாஸ்க் லிஸ்ட் திறக்கவும். ஒவ்வொரு ஆபரேட்டர் டாஸ்க்கும் முன்னுரிமை, திறன்கள், நிலையைக் காட்டுகிறது — D O க்காக கூடுதல் கேவிடேட்டர்களைத் தொடங்குவது போல.",
        },
        {
          label: 'காலம்', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "<strong>Dashboard</strong> இல் (சைடுபார் → Dashboard) தேதி வரம்பைக் கிளிக் செய்யவும். <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை முன்னமைவுகள் அல்லது <strong>கஸ்டம்</strong> வரம்பு, <strong>12</strong> அல்லது <strong>24 மணி</strong> கடிகாரம், தினசரி நேர இடைவெளிக்கு <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> உள்ளன. <strong>கிரானுலாரிட்டி</strong> காலத்தைப் பின்பற்றுகிறது — இன்றுக்கு <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, ஆறு மாதங்களுக்கு <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong> — <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு விட்ஜெட்டையும் மீண்டும் வரைகிறது.",
          voice: "டாஷ்போர்டில் தேதி வரம்பைக் கிளிக் செய்யவும். முன்னமைவு அல்லது கஸ்டம் வரம்பைத் தேர்ந்தெடுக்கவும் — கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, அப்ளை செலக்ஷன் ஒவ்வொரு விட்ஜெட்டையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "இங்கே <strong>கடந்த 6 மாதங்கள்</strong>, <strong>வாரங்கள்</strong> வாரியாக, அவுட்லெட் ஃப்ளோ மொத்தம் <strong>39,843 KL</strong>. எல்லாம் சைடுபாரிலிருந்து: ஆலையின் பார்வைக்கு <strong>Dashboard</strong>, கவனம் தேவைப்படுபவைக்கு <strong>Insight List</strong>, பதிவுகளுக்கு <strong>Data Input</strong>, <strong>Inventory</strong>, நேரலை செயல்முறைக்கு <strong>ScadaView - Welspun SmartOps Worli</strong>, செய்ய வேண்டிய வேலைக்கு <strong>Task</strong> → <strong>Task List</strong>.",
          voice: "எல்லாம் சைடுபாரிலிருந்து: பார்வைக்கு டாஷ்போர்டு, கவனம் தேவைப்படுபவைக்கு இன்சைட் லிஸ்ட், பதிவுகளுக்கு டேட்டா இன்புட், இன்வென்டரி, நேரலை ஸ்காடாவியூ, வரும் வேலைக்கு டாஸ்க் லிஸ்ட்.",
        },
      ],
    },
    mr: {
      title: 'वेलस्पन स्मार्टऑप्स वरळी,<br><em>संपूर्ण प्लांट एका पेजवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — ॲनालिटिक्स डॅशबोर्ड विभागवार, मग इन्व्हेंटरी, इनसाइट्स, डेटा इनपुट, स्काडाव्ह्यू आणि टास्क — आणि प्रत्येक कुठे मिळते.',
      chapter: 'डेमो · वेलस्पन',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सर्व काही, एका मेन्यूवर',
          body: "वर डावीकडील <strong>मेन्यू आयकॉन</strong>ने साइडबार उघडा. त्यातील नोंदी वरून खाली: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>ScadaView - Welspun SmartOps Worli</strong> आणि <strong>Task</strong>, जे <strong>Task List</strong> पर्यंत उघडते. वरचा <strong>सर्च</strong> बॉक्स थेट कोणत्याही पेजवर नेतो.",
          voice: "मेन्यू आयकॉनने साइडबार उघडा. त्यात डॅशबोर्ड, इन्व्हेंटरी, इनसाइट लिस्ट, डेटा इनपुट, वेलस्पन स्मार्टऑप्स वरळीचा स्काडाव्ह्यू, आणि टास्क आहेत.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "साइडबारमधून <strong>Dashboard</strong> उघडा. ते <strong>डिटेल्ड ॲनालिटिक्स पेज</strong>वर उघडते, आणि एकच बार खालचे सर्व विजेट चालवतो: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>दिवस</strong>), प्रीसेट (<strong>आज</strong>) आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट एडिट</strong> आणि <strong>शेअर</strong> आहेत.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. एकच बार संपूर्ण पेज चालवतो — पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख श्रेणी. रिफ्रेश, डाउनलोड, सेटिंग्ज आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'सारांश', title: 'सहा आकड्यांत प्लांट',
          body: "साइडबार → <strong>Dashboard</strong>, सर्वात वर: <strong>प्लांट समरी</strong>मध्ये सहा कार्ड — इनफीड पंप-1 आणि पंप-2 चा <strong>इनलेट फ्लो</strong>, <strong>एकूण इनलेट फ्लो</strong>, <strong>आउटलेट फ्लो</strong>, <strong>ऊर्जा वापर</strong> (आज आतापर्यंत <strong>0.88 kWh</strong>) आणि <strong>प्रति KL ऊर्जा</strong>. प्रत्येक कार्ड त्याचा कालावधी आणि मागील कालावधीपेक्षा बदल दाखवते.",
          voice: "डॅशबोर्डच्या सर्वात वर प्लांट समरीचे सहा कार्ड — दोन्ही इनफीड पंपांचा इनलेट, एकूण इनलेट, आउटलेट, ऊर्जा, आणि प्रति किलोलिटर ऊर्जा.",
        },
        {
          label: 'गुणवत्ता', title: 'इनलेट विरुद्ध आउटलेट, एका नजरेत',
          body: "साइडबार → <strong>Dashboard</strong>, समरीखाली: <strong>इनलेट आणि आउटलेट क्वालिटी पॅरामीटर्स</strong> COD, BOD आणि TSS आत-बाहेर त्यांच्या संदर्भाशी जुळवते — इनलेट COD <strong>381.52</strong> (संदर्भ &lt;600) बाहेर पडताना <strong>35.89</strong> (संदर्भ &lt;50), आउटलेट BOD <strong>2.88</strong> आणि आउटलेट TSS <strong>4.31</strong> (संदर्भ &lt;10). <strong>करंट</strong>, <strong>कमाल</strong>, <strong>किमान</strong> आणि <strong>सरासरी</strong> ओळी शेजारी आहेत, आणि टेबल पुढे <strong>COD</strong>, <strong>BOD</strong> आणि <strong>TSS रिडक्शन एफिशियन्सी</strong> पर्यंत जाते — <strong>90.59%</strong>, <strong>94.95%</strong> आणि <strong>92.94%</strong>.",
          voice: "डॅशबोर्डवर खाली, क्वालिटी टेबल COD, BOD आणि TSS चा इनलेट विरुद्ध आउटलेट दाखवते — रिडक्शन एफिशियन्सी सर्व नव्वद टक्क्यांच्या वर.",
        },
        {
          label: 'हायड्रॉलिक्स', title: 'प्रत्येक विजेटमध्ये तीच साधने',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>डिटेल्ड हायड्रॉलिक्स</strong>पर्यंत स्क्रोल करा: <strong>एकूण इनलेट आणि आउटलेट फ्लो</strong>, <strong>इनलेट फ्लो-1</strong>, <strong>इनलेट फ्लो-2</strong> आणि तासाचा <strong>आउटलेट फ्लो</strong>. कोणत्याही विजेटवर होव्हर करा — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong>, <strong>एडिट</strong> आणि <strong>इन्फो</strong> — आणि चार्ट <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्ये बदला. <strong>सेव्ह करंट व्ह्यू</strong> बदल जतन करते.",
          voice: "डॅशबोर्डवर डिटेल्ड हायड्रॉलिक्स प्रत्येक फ्लो दाखवते. कोणत्याही विजेटवर होव्हर करून डाउनलोड किंवा एक्सपँड करा, किंवा टेबल, बार ग्राफमध्ये बदला — मग व्ह्यू सेव्ह करा.",
        },
        {
          label: 'एक्सपँड', title: 'चार्ट पूर्ण आकारात उघडा',
          body: "<strong>Dashboard</strong> → डिटेल्ड हायड्रॉलिक्समध्ये, <strong>एक्सपँड</strong> चार्ट पूर्ण आकारात उघडते: इथे <strong>आउटलेट फ्लो (KL/तास)</strong> मिनिटागणिक, <strong>11 नोव्हें 11:00</strong> ते <strong>12 नोव्हें 09:07</strong>, सुमारे <strong>100 KL/तास</strong> पर्यंत जाणारा आणि <strong>17.64</strong> वर संपणारा. झूमसाठी ड्रॅग करा, परत येण्यासाठी <strong>रीसेट झूम</strong>, आणि सीरिज लपवण्या-दाखवण्यासाठी लेजेंडवर क्लिक करा.",
          voice: "डॅशबोर्डच्या कोणत्याही विजेटवर एक्सपँड चार्ट पूर्ण आकारात उघडते — इथे मिनिटागणिक आउटलेट फ्लो. झूमसाठी ड्रॅग करा, आणि सीरिज लपवण्यासाठी लेजेंडवर क्लिक करा.",
        },
        {
          label: 'इनलेट', title: 'मर्यादेसमोर इनलेट गुणवत्ता',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>इनलेट क्वालिटी पॅरामीटर्स</strong>पर्यंत स्क्रोल करा: <strong>इनलेट COD</strong> <strong>381.52</strong> (संदर्भ &lt;600), <strong>इनलेट BOD</strong> <strong>57.04</strong> (संदर्भ &lt;300) आणि <strong>इनलेट TSS</strong> <strong>61.04</strong> (संदर्भ &lt;400). छटा मर्यादा दाखवते — <strong>हिरवे</strong> मर्यादेत, <strong>लाल</strong> वर — आणि तिन्ही आरामात आत आहेत.",
          voice: "डॅशबोर्डवर खाली, इनलेट क्वालिटी COD, BOD आणि TSS त्यांच्या मर्यादेसमोर दाखवते — हिरवे आत, लाल वर. तिन्ही आरामात आत आहेत.",
        },
        {
          label: 'बायोलॉजी', title: 'प्रत्येक बायोलॉजिकल टाकीची पातळी आणि आकारमान',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>बायोलॉजिकल सिस्टम परफॉर्मन्स</strong>पर्यंत स्क्रोल करा: टाकी 1–5 ची <strong>पातळी</strong>, आणि <strong>60 KL</strong> संदर्भासमोर प्रत्येक टाकीतील <strong>सांडपाण्याचे आकारमान</strong> — टाकी-1 <strong>58.50</strong>, टाकी-2 <strong>56.58</strong>, टाकी-4 <strong>50.52</strong>. टाकी 3 आणि 5 <strong>3,276.8%</strong> आणि <strong>1,966.08 KL</strong> दाखवतात, क्षमतेपेक्षा खूप जास्त — तपासण्याजोगे वाचन.",
          voice: "डॅशबोर्डवर बायोलॉजिकल परफॉर्मन्स पाचही टाक्यांची पातळी आणि आकारमान दाखवते. टाकी तीन आणि पाच क्षमतेपेक्षा खूप जास्त दाखवतात — तपासण्याजोगे.",
        },
        {
          label: 'pH आणि DO', title: 'प्रत्येक टप्प्याचा pH, आणि विरघळलेला ऑक्सिजन',
          body: "साइडबार → <strong>Dashboard</strong>, बायोलॉजिकल सिस्टम परफॉर्मन्समध्ये: <strong>स्टेज-वाइज pH</strong> पाणी प्लांटमधून पुढे जाताना दाखवते — मूल्यासाठी बारवर होव्हर करा: इनलेट <strong>14</strong>, बायोलॉजिकल टाकी-1 <strong>7.13</strong>, टाकी-3 <strong>5.83</strong>, आउटलेट <strong>6.37</strong>. <strong>टाकी-2 आणि टाकी-4 DO प्रोफाइल</strong> (संदर्भ 1.5–2.5 ppm) टाकी-2 वर <strong>20</strong> आणि टाकी-4 वर <strong>0</strong> दाखवते. खाली टाकी-3 चा <strong>MLSS ट्रेंड</strong> आणि टाकी-5 ची <strong>आउटलेट टर्बिडिटी</strong> (<strong>0.54</strong>, संदर्भ &lt;50 NTU).",
          voice: "डॅशबोर्डवरच, स्टेज-वाइज p H पाणी इनलेटपासून आउटलेटपर्यंत दाखवते, आणि D O प्रोफाइल टाकी दोन आणि चार त्यांच्या लक्ष्य पट्ट्यासमोर दाखवते.",
        },
        {
          label: 'आउटलेट', title: 'प्लांटमधून जे बाहेर पडते',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>आउटलेट क्वालिटी पॅरामीटर्स</strong>पर्यंत स्क्रोल करा: <strong>आउटलेट COD</strong> <strong>35.89</strong> (संदर्भ &lt;50), <strong>आउटलेट BOD</strong> <strong>2.88</strong> (संदर्भ &lt;10) आणि <strong>आउटलेट TSS</strong> <strong>4.31</strong> (संदर्भ &lt;10) — तिन्ही मर्यादेत.",
          voice: "डॅशबोर्डवर खाली, आउटलेट क्वालिटी प्रक्रिया केलेल्या पाण्याचे COD, BOD आणि TSS दाखवते — तिन्ही मर्यादेत.",
        },
        {
          label: 'फिल्ट्रेशन', title: 'फिल्टर प्रेशर',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>फिल्ट्रेशन सिस्टम परफॉर्मन्स</strong>पर्यंत स्क्रोल करा: प्रत्येक फिल्टरचा <strong>इनलेट आणि आउटलेट प्रेशर</strong>, शेजारी <strong>&lt;0.7 bar</strong> संदर्भासमोर त्याचा <strong>डेल्टा प्रेशर</strong> — <strong>ग्लास मीडिया फिल्टर-1</strong>, <strong>ग्लास मीडिया फिल्टर-2</strong> आणि <strong>ॲक्टिव्हेटेड कार्बन फिल्टर</strong>. तीन कार्ड विभाग पूर्ण करतात: फिल्टर आउटलेट <strong>टर्बिडिटी 0.54 NTU</strong>, आउटलेट <strong>TSS 4.31</strong> आणि फिल्टरची <strong>TSS रिडक्शन एफिशियन्सी</strong>.",
          voice: "डॅशबोर्डवर फिल्ट्रेशन प्रत्येक फिल्टरचा इनलेट-आउटलेट प्रेशर आणि प्रेशर ड्रॉप दाखवते — ग्लास मीडिया फिल्टर एक आणि दोन, आणि कार्बन फिल्टर.",
        },
        {
          label: 'ऊर्जा', title: 'उपकरणे, विजेच्या नजरेतून',
          body: "साइडबार → <strong>Dashboard</strong>, <strong>एनर्जी आणि इक्विपमेंट रनिंग स्टेटस</strong>पर्यंत स्क्रोल करा: प्रत्येक मशीनचा <strong>सरासरी करंट</strong> आणि <strong>सरासरी लाइन व्होल्टेज</strong> — SABRE सिस्टम सुमारे <strong>151–155 V</strong> वर, SABRE सिस्टम-2 <strong>0.49 A</strong> घेत — मग <strong>प्रत्येक उपकरणाचे रनिंग तास</strong> आणि <strong>प्रत्येक उपकरणाचा ऊर्जा वापर</strong>. ज्या पंपांचे या कालावधीत वाचन नाही ते <strong>No Data Available</strong> दाखवतात.",
          voice: "डॅशबोर्डच्या शेवटाजवळ, एनर्जी आणि इक्विपमेंट प्रत्येक मशीनचा करंट, व्होल्टेज, रनिंग तास आणि ऊर्जा दाखवते — SABRE सिस्टम सुमारे एकशे पन्नास व्होल्टवर चालतात.",
        },
        {
          label: 'स्टेटस', title: 'चालू की बंद, आणि त्यामागचे आकडे',
          body: "साइडबार → <strong>Dashboard</strong>, सर्वात खाली: रनिंग-स्टेटस चार्ट (<strong>1 = ON</strong>) कलेक्शन ट्रान्सफर आणि इनलाइन बूस्टर पंप, SABRE सिस्टम, टाकी 2–4 चे कॅव्हिटेटर, फिल्टर फीड पंप आणि बॅकवॉश पाणी दाखवतात. मग <strong>करंट/व्होल्टेज/ON-OFF [1=ON]/एनर्जी</strong> प्रत्येक मशीन एका टेबलमध्ये ठेवते — SABRE सिस्टम-3: व्होल्टेज <strong>151.74</strong>, ऊर्जा <strong>0.77</strong> — उपकरण निवडण्यासाठी <strong>फिल्टर</strong>सह.",
          voice: "डॅशबोर्डच्या सर्वात खाली, रनिंग-स्टेटस चार्ट प्रत्येक पंप आणि कॅव्हिटेटर कधी चालू होता ते दाखवतात, आणि एक टेबल प्रत्येक मशीनचा करंट, व्होल्टेज, ऑन-ऑफ वेळ आणि ऊर्जा एकत्र करते.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'साठा एका नजरेत',
          body: "साइडबारमधून <strong>Inventory</strong> उघडा. प्रत्येक वस्तू तिचे <strong>स्टोअर नाव</strong>, <strong>श्रेणी</strong>, <strong>उपलब्ध साठा</strong>, <strong>शेवटचा वापर</strong> आणि <strong>प्रत्यक्ष</strong> विरुद्ध <strong>अपेक्षित</strong> वापर दाखवते — इथे <strong>क्लोरीन बॅलन्स</strong> (रसायने, दिवसाला अपेक्षित <strong>25 Kg</strong>) आणि <strong>हातमोजे</strong> (स्वच्छतेची साधने). लाल इशारा लक्ष देण्याजोगी वस्तू दर्शवतो; सर्च आणि फिल्टर वर आहेत.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. प्रत्येक वस्तू तिचा साठा आणि प्रत्यक्ष विरुद्ध अपेक्षित वापर दाखवते — इथे क्लोरीन आणि हातमोजे, दोन्ही चिन्हांकित.",
        },
        {
          label: 'इनसाइट्स', title: 'प्लॅटफॉर्मने काय पाहिले',
          body: "साइडबारमधून <strong>Insight List</strong> उघडा. प्लॅटफॉर्मने नोंदवलेले सर्व मोजते: एकूण <strong>3187</strong>, <strong>11 उघडे अलार्म</strong>, <strong>2416 बंद अलार्म</strong> आणि <strong>760 यश</strong>. प्रत्येक ओळ समस्या, ॲसेट, उपकरण आणि प्रकार सांगते — जसे <em>कलेक्शन टँकचा pH मर्यादेबाहेर</em> किंवा टाकी-2 वर <em>DO 4 ppm पेक्षा जास्त, ऊर्जेचा अपव्यय</em>. प्रकार, प्राधान्य, वेळ, वर्कस्पेस किंवा ॲसेटनुसार फिल्टर करा, किंवा <strong>क्रिएट इनसाइट</strong>.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. प्लॅटफॉर्मने नोंदवलेले मोजते — आत्ता अकरा उघडे अलार्म — आणि प्रत्येक समस्या तिच्या उपकरणासह दाखवते.",
        },
        {
          label: 'डेटा इनपुट', title: 'हाताने नोंदवलेली वाचने',
          body: "साइडबारमधून <strong>Data Input</strong> उघडा. प्रत्येक सेन्सर — <strong>TSS</strong>, <strong>COD</strong>, <strong>BOD</strong> आणि <strong>pH वॉटर क्वालिटी कलेक्शन टँक</strong> — त्याची <strong>व्हॅलिड</strong> आणि <strong>सेफ रेंज</strong>, <strong>मूल्य नोंदवण्याचा</strong> बॉक्स, <strong>मीडिया अपलोड</strong> किंवा <strong>फोटो</strong>, <strong>वारंवारता</strong> (<em>दिवसातून एकदा</em>) आणि <strong>शेवटचे मूल्य</strong> दाखवतो. <strong>नोंदीची तारीख आणि वेळ</strong> निवडा, किंवा अनेक वाचनांसाठी <strong>फाइल अपलोड</strong> करा.",
          voice: "साइडबारमधून डेटा इनपुट उघडा. सेफ रेंजसमोर मूल्य नोंदवा, फोटो जोडा, किंवा अनेक वाचनांसाठी फाइल अपलोड करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'प्लांट, लाइव्ह',
          body: "साइडबारमधून <strong>ScadaView - Welspun SmartOps Worli</strong> उघडा. ते प्लांट <strong>लाइव्ह</strong> दाखवते: कलेक्शन टँक आणि बायोरिॲक्टर, कॅव्हिटेटरसह पाच बायोलॉजिकल टाक्या, कार्बन आणि ग्लास मीडिया फिल्टर, फिल्टर फीड टँक आणि प्रक्रिया केलेल्या पाण्याची टाकी, प्रत्येक त्याच्या लाइव्ह वाचनासह. <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong> आणि वेळ-प्लेबॅकसाठी <strong>प्ले</strong> बटण वर आहेत.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. ते संपूर्ण प्लांट लाइव्ह दाखवते — कलेक्शन टँकपासून पाच बायोलॉजिकल टाक्या आणि फिल्टरमधून प्रक्रिया केलेल्या पाण्यापर्यंत.",
        },
        {
          label: 'टास्क', title: 'करायचे काम',
          body: "साइडबारमधून <strong>Task</strong> → <strong>Task List</strong> उघडा. प्रत्येक ऑपरेटर टास्क त्याचे <strong>प्लांट नाव</strong>, <strong>प्राधान्य</strong>, <strong>असाइनी</strong>, <strong>टास्क कौशल्ये</strong> आणि <strong>पूर्णतेची स्थिती</strong> दाखवते — जसे <em>DO राखण्यासाठी जादा कॅव्हिटेटर सुरू करा</em>, हाय, <strong>PENDING</strong>. प्लांट, युजर, कौशल्य किंवा स्थितीनुसार फिल्टर करा, किंवा <strong>ॲड टास्क</strong>.",
          voice: "साइडबारमधून टास्क, मग टास्क लिस्ट उघडा. प्रत्येक ऑपरेटर टास्क त्याचे प्राधान्य, कौशल्ये आणि स्थिती दाखवते — जसे D O साठी जादा कॅव्हिटेटर सुरू करणे.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<strong>Dashboard</strong> वर (साइडबार → Dashboard) तारीख श्रेणीवर क्लिक करा. त्यात <strong>आज</strong> पासून <strong>मागील 6 महिने</strong> पर्यंत प्रीसेट किंवा <strong>कस्टम</strong> श्रेणी, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजच्या वेळ-स्लॉटसाठी <strong>स्मार्ट अवर्स</strong> आहेत. <strong>ग्रॅन्युलॅरिटी</strong> कालावधीनुसार बदलते — आजसाठी <strong>तास</strong> किंवा <strong>दिवस</strong>, सहा महिन्यांसाठी <strong>आठवडे</strong> किंवा <strong>महिने</strong> — आणि <strong>अप्लाय सिलेक्शन</strong> प्रत्येक विजेट पुन्हा काढते.",
          voice: "डॅशबोर्डवर तारीख श्रेणीवर क्लिक करा. प्रीसेट किंवा कस्टम श्रेणी निवडा — ग्रॅन्युलॅरिटी कालावधीनुसार बदलते, आणि अप्लाय सिलेक्शन प्रत्येक विजेट पुन्हा काढते.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "इथे <strong>मागील 6 महिने</strong>, <strong>आठवड्यां</strong>नुसार, आउटलेट फ्लो एकूण <strong>39,843 KL</strong>. सर्व साइडबारमधून: प्लांटच्या झलकेसाठी <strong>Dashboard</strong>, लक्ष देण्याच्या गोष्टींसाठी <strong>Insight List</strong>, नोंदींसाठी <strong>Data Input</strong> आणि <strong>Inventory</strong>, लाइव्ह प्रोसेससाठी <strong>ScadaView - Welspun SmartOps Worli</strong>, आणि कामासाठी <strong>Task</strong> → <strong>Task List</strong>.",
          voice: "सर्व साइडबारमधून: झलकेसाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी इनसाइट लिस्ट, नोंदींसाठी डेटा इनपुट आणि इन्व्हेंटरी, लाइव्ह स्काडाव्ह्यू, आणि पुढच्या कामासाठी टास्क लिस्ट.",
        },
      ],
    },
  },
};

export default lesson;
