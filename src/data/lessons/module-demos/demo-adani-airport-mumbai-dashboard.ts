import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-adani-airport-mumbai-dashboard`;

/**
 * Demo — Adani Airport Mumbai (STP + filtration, UF and RO), platform tour.
 * (hidden module-demos)
 *
 * Built from the 4:11 recording uploaded 2026-11-27 (Content Studio job
 * fd4c1692, demo_style=overview, no notes). New demo — no earlier Adani
 * Mumbai demo.
 *
 * The recording: Dashboard "Plant Health and water treatment summary" (Map
 * Widget with the RO Outlet Conductivity selector, STP / Total UF inlet flow,
 * Hydraulic Efficiency, UF-1/2/3 inlet flow cards, RO-1 / RO-2 Flow and
 * Recovery, Flushing Outlet Flowmeter) → Water Quality Parameters gauges
 * (CASS DO and MLSS, filter inlet pH / FRC, UF outlet turbidity, RO feed /
 * permeate conductivity and pH) → Bio Health Track (empty) → Equipment Running
 * and Energy Consumption (Total Energy Consumption expanded, series toggled,
 * Reset Zoom; chart switched Table / Line Graph with Save Current View;
 * Running Hours as a table and a bar graph; Auto Status; Trip Status) → side
 * menu → Inventory → Chemical Logs → Insights (All / Open / Closed alarms,
 * Achievements) → Data Input (sensor list, Upload File) → ScadaView – Adani
 * Mumbai workspace and the full process diagram, zoomed and panned → Task →
 * Roster Planning / Task List.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground, in-frame clones beside text, cross-frame patches from
 * neighbouring frames for the energy modal edge, the widget icon row, the
 * hamburger icon and the workspace canvas). A Windows "Energy saver is on"
 * toast over the trip-status frame was removed and the Save Current View bar
 * restored from the frame before it.
 *
 * Judgement calls:
 *  - The dashboard's page header (and any granularity / range bar) is never on
 *    screen — the recording starts scrolled to the summary — so there is no
 *    separate page-controls step. The controls the presenter actually used
 *    (widget tools, chart type, Save Current View; the ScadaView time bar)
 *    get their own steps instead.
 *  - Bio Health Track had no data in the window; it is shown with the RO
 *    quality gauges and the copy says so.
 *  - Several gauges sit outside their printed reference (MLSS, FRC, UF outlet
 *    turbidity, RO permeate conductivity); the copy names them plainly as
 *    things to watch rather than as faults.
 *  - Chemical Logs had no entries in the 27 Oct – 27 Nov window; said so.
 *  - Roster Planning appears in the menu only (never opened) — named, not shown.
 */
const lesson: Lesson = {
  id: 'demo-adani-airport-mumbai-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 13,
  estimatedMinutes: 3,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    summary: `${BASE}/summary.jpg`,
    ro: `${BASE}/ro.jpg`,
    quality: `${BASE}/quality.jpg`,
    roquality: `${BASE}/roquality.jpg`,
    energy: `${BASE}/energy.jpg`,
    expand: `${BASE}/expand.jpg`,
    tools: `${BASE}/tools.jpg`,
    status: `${BASE}/status.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    chemlogs: `${BASE}/chemlogs.jpg`,
    insights: `${BASE}/insights.jpg`,
    datainput: `${BASE}/datainput.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    tasks: `${BASE}/tasks.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '10%', left: '0%', width: '15.9%', height: '55%' },
      cursor: [
        { at: 0, x: 5, y: 13.7 },
        { at: 0.14, x: 5, y: 20.6 },
        { at: 0.28, x: 6, y: 27.3 },
        { at: 0.42, x: 5, y: 34.2 },
        { at: 0.56, x: 10, y: 40.9 },
        { at: 0.7, x: 4, y: 47.7 },
        { at: 0.82, x: 6, y: 54.6 },
        { at: 0.93, x: 5, y: 61.3 },
      ],
    },
    // S2 — plant summary: map + flow cards
    {
      mode: 'detail', screenshot: 'summary', caption: 'The plant, summed up',
      spotlight: { top: '14.6%', left: '1.6%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 27.3, y: 51.9 },
        { at: 0.18, x: 42.8, y: 17.6 },
        { at: 0.34, x: 57.6, y: 28.5 },
        { at: 0.48, x: 73.7, y: 28.5 },
        { at: 0.62, x: 90, y: 28.5 },
        { at: 0.75, x: 57.6, y: 63.1 },
        { at: 0.85, x: 73.7, y: 63.1 },
        { at: 0.94, x: 90, y: 63.1 },
      ],
    },
    // S3 — RO flow & recovery + flushing flowmeter
    {
      mode: 'detail', screenshot: 'ro', caption: 'RO trains, feed to recovery',
      spotlight: { top: '32%', left: '1.6%', width: '80.6%', height: '33.3%' },
      cursor: [
        { at: 0, x: 8, y: 43.2 },
        { at: 0.15, x: 8, y: 49.7 },
        { at: 0.3, x: 31, y: 56.3 },
        { at: 0.45, x: 8, y: 62.6 },
        { at: 0.6, x: 40, y: 42.6 },
        { at: 0.75, x: 40, y: 62 },
        { at: 0.9, x: 73.7, y: 45.7 },
      ],
    },
    // S4 — Water Quality Parameters (first row of gauges)
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality against its reference',
      spotlight: { top: '35.5%', left: '1.6%', width: '97%', height: '40%' },
      cursor: [
        { at: 0, x: 9.5, y: 59.5 },
        { at: 0.15, x: 25.6, y: 59.5 },
        { at: 0.3, x: 41.8, y: 59.5 },
        { at: 0.45, x: 58.1, y: 59.5 },
        { at: 0.6, x: 74.3, y: 59.5 },
        { at: 0.75, x: 90.4, y: 59.5 },
        { at: 0.9, x: 86.7, y: 44.7 },
      ],
    },
    // S5 — RO conductivity / pH gauges + Bio Health Track
    {
      mode: 'detail', screenshot: 'roquality', caption: 'RO quality, and the biology',
      spotlight: { top: '23%', left: '1.6%', width: '80.6%', height: '77%' },
      cursor: [
        { at: 0, x: 9.5, y: 41.5 },
        { at: 0.15, x: 25.6, y: 41.5 },
        { at: 0.3, x: 41.8, y: 41.5 },
        { at: 0.45, x: 58.1, y: 41.5 },
        { at: 0.6, x: 74.3, y: 41.5 },
        { at: 0.8, x: 33.6, y: 85 },
        { at: 0.92, x: 64.5, y: 60.5 },
      ],
    },
    // S6 — Equipment Running and Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, hours and auto mode',
      spotlight: { top: '29.5%', left: '1.6%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 12.1, y: 40.7 },
        { at: 0.15, x: 22.5, y: 40.7 },
        { at: 0.3, x: 30.6, y: 46.9 },
        { at: 0.45, x: 63.8, y: 39.9 },
        { at: 0.6, x: 50, y: 52.8 },
        { at: 0.75, x: 96.3, y: 40.7 },
        { at: 0.88, x: 96.3, y: 53.7 },
        { at: 0.96, x: 96.3, y: 60.1 },
      ],
    },
    // S7 — expanded energy chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read every bar',
      spotlight: { top: '14.7%', left: '5%', width: '90.1%', height: '70.5%' },
      cursor: [
        { at: 0, x: 16.5, y: 17.4 },
        { at: 0.2, x: 43.5, y: 22.6 },
        { at: 0.35, x: 55, y: 22.6 },
        { at: 0.55, x: 90.2, y: 30.2 },
        { at: 0.7, x: 60, y: 55 },
        { at: 0.82, x: 88.6, y: 17.4 },
        { at: 0.94, x: 94.2, y: 17.4 },
      ],
    },
    // S8 — widget tools, chart type, Save Current View
    {
      mode: 'detail', screenshot: 'tools', caption: 'Change a chart, keep the view',
      spotlight: { top: '27.5%', left: '34.2%', width: '31.5%', height: '63%' },
      cursor: [
        { at: 0, x: 58.2, y: 29.8 },
        { at: 0.15, x: 59.7, y: 29.8 },
        { at: 0.3, x: 61.2, y: 29.8 },
        { at: 0.45, x: 62.6, y: 29.8 },
        { at: 0.55, x: 64.1, y: 29.8 },
        { at: 0.7, x: 50, y: 55 },
        { at: 0.85, x: 77.4, y: 94.3 },
        { at: 0.95, x: 87.2, y: 94.3 },
      ],
    },
    // S9 — running hours, auto status, trip status
    {
      mode: 'detail', screenshot: 'status', caption: 'What ran, and what tripped',
      spotlight: { top: '52%', left: '1.6%', width: '31.6%', height: '39%' },
      cursor: [
        { at: 0, x: 9.6, y: 54.6 },
        { at: 0.2, x: 63.7, y: 19.8 },
        { at: 0.35, x: 63.7, y: 26.2 },
        { at: 0.5, x: 96.3, y: 16.2 },
        { at: 0.65, x: 31.4, y: 63.6 },
        { at: 0.82, x: 31.4, y: 82.7 },
        { at: 0.94, x: 9, y: 82.7 },
      ],
    },
    // S10 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock and consumption',
      spotlight: { top: '29%', left: '1.9%', width: '96.3%', height: '71%' },
      cursor: [
        { at: 0, x: 44, y: 21.8 },
        { at: 0.12, x: 91, y: 21.8 },
        { at: 0.25, x: 5, y: 51.4 },
        { at: 0.4, x: 46.2, y: 51.4 },
        { at: 0.55, x: 62.6, y: 49.8 },
        { at: 0.7, x: 80.3, y: 49.8 },
        { at: 0.82, x: 89.8, y: 49.8 },
        { at: 0.93, x: 5.5, y: 62 },
      ],
    },
    // S11 — Chemical Logs
    {
      mode: 'detail', screenshot: 'chemlogs', caption: 'Every movement, logged',
      spotlight: { top: '25%', left: '1.9%', width: '96.6%', height: '49%' },
      cursor: [
        { at: 0, x: 4.5, y: 12.2 },
        { at: 0.12, x: 52.3, y: 18.8 },
        { at: 0.24, x: 61.6, y: 18.8 },
        { at: 0.36, x: 38.4, y: 29 },
        { at: 0.48, x: 62.7, y: 29 },
        { at: 0.58, x: 87, y: 29 },
        { at: 0.7, x: 13.7, y: 39.5 },
        { at: 0.82, x: 13.7, y: 60.5 },
        { at: 0.93, x: 62.7, y: 49.7 },
      ],
    },
    // S12 — Insights
    {
      mode: 'detail', screenshot: 'insights', caption: 'Alarms, counted and sorted',
      spotlight: { top: '39.5%', left: '1.8%', width: '96%', height: '10.7%' },
      cursor: [
        { at: 0, x: 13.4, y: 44.7 },
        { at: 0.18, x: 37.7, y: 44.7 },
        { at: 0.33, x: 62, y: 44.7 },
        { at: 0.47, x: 86.2, y: 44.7 },
        { at: 0.62, x: 22, y: 61.8 },
        { at: 0.75, x: 55.2, y: 65 },
        { at: 0.86, x: 90.8, y: 65 },
        { at: 0.95, x: 93.6, y: 13.7 },
      ],
    },
    // S13 — Data Input
    {
      mode: 'detail', screenshot: 'datainput', caption: 'Manual readings, sensor by sensor',
      spotlight: { top: '11.4%', left: '1.9%', width: '96.5%', height: '39%' },
      cursor: [
        { at: 0, x: 17.6, y: 24.5 },
        { at: 0.12, x: 46, y: 24.5 },
        { at: 0.24, x: 70.3, y: 24.5 },
        { at: 0.36, x: 90.6, y: 24.5 },
        { at: 0.48, x: 94.1, y: 15.2 },
        { at: 0.6, x: 87.3, y: 15.2 },
        { at: 0.72, x: 10.5, y: 42 },
        { at: 0.82, x: 41.4, y: 43.3 },
        { at: 0.92, x: 78, y: 43.3 },
      ],
    },
    // S14 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Your plant, live',
      spotlight: { top: '37%', left: '34%', width: '26.5%', height: '42%' },
      cursor: [
        { at: 0, x: 5.9, y: 14.2 },
        { at: 0.15, x: 11.7, y: 14.2 },
        { at: 0.32, x: 47, y: 55 },
        { at: 0.5, x: 46.1, y: 76 },
        { at: 0.65, x: 75.2, y: 14.2 },
        { at: 0.75, x: 83, y: 14.2 },
        { at: 0.87, x: 91.1, y: 14.2 },
        { at: 0.95, x: 93.4, y: 91.5 },
      ],
    },
    // S15 — process diagram
    {
      mode: 'detail', screenshot: 'process', caption: 'The process, end to end',
      spotlight: { top: '23%', left: '1.9%', width: '96.4%', height: '75%' },
      cursor: [
        { at: 0, x: 12, y: 47.4 },
        { at: 0.15, x: 22.3, y: 40 },
        { at: 0.3, x: 40, y: 52 },
        { at: 0.45, x: 49.5, y: 57 },
        { at: 0.58, x: 60, y: 52 },
        { at: 0.7, x: 87.5, y: 55 },
        { at: 0.8, x: 70.9, y: 18.8 },
        { at: 0.88, x: 79.8, y: 18.8 },
        { at: 0.95, x: 91, y: 82.7 },
      ],
    },
    // S16 — Task List
    {
      mode: 'detail', screenshot: 'tasks', caption: 'Tasks, assigned and tracked',
      spotlight: { top: '31.7%', left: '1.9%', width: '96.5%', height: '66.5%' },
      cursor: [
        { at: 0, x: 11.8, y: 24.1 },
        { at: 0.12, x: 30.9, y: 24.1 },
        { at: 0.22, x: 69, y: 24.1 },
        { at: 0.32, x: 88.3, y: 24.1 },
        { at: 0.45, x: 16, y: 40.9 },
        { at: 0.58, x: 53.1, y: 42.5 },
        { at: 0.7, x: 65.3, y: 42.5 },
        { at: 0.82, x: 80.9, y: 42.5 },
        { at: 0.9, x: 95.6, y: 42.5 },
        { at: 0.97, x: 94.2, y: 13.7 },
      ],
    },
    // S17 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '10%', left: '0%', width: '15.9%', height: '55%' },
      cursor: [
        { at: 0, x: 5, y: 13.7 },
        { at: 0.18, x: 6, y: 27.3 },
        { at: 0.34, x: 5, y: 20.6 },
        { at: 0.5, x: 5, y: 34.2 },
        { at: 0.66, x: 10, y: 40.9 },
        { at: 0.84, x: 5, y: 61.3 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Adani Airport Mumbai,<br><em>the whole plant on one screen.</em>',
      subtitle:
        'A quick tour of your platform — the plant summary, quality, energy and equipment, inventory, insights, data input, ScadaView and tasks — and how to move between them.',
      chapter: 'Demo · Adani Airport Mumbai',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "Tap the <strong>menu icon</strong> at the top left to open the <strong>sidebar</strong>: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>ScadaView – Adani Mumbai</strong> and <strong>Task</strong>, which expands to <strong>Roster Planning</strong> and <strong>Task List</strong>. Every page in this tour opens from here — each step tells you which entry to click.",
          voice: "Tap the menu icon at the top left to open the sidebar. From there you reach the dashboard, inventory, insight list, data input, ScadaView, and your tasks.",
        },
        {
          label: 'Summary', title: 'The plant, summed up',
          body: "<em>Sidebar → <strong>Dashboard</strong>.</em> The <strong>Dashboard</strong> opens on <strong>Plant Health and water treatment summary</strong>. The <strong>Map Widget</strong> pins the plant with a live reading you choose — here <strong>RO Outlet Conductivity</strong>, <strong>210.2</strong>. Beside it, the flow cards for the last 24 hours: <strong>STP Inlet Flow 506.78 KL</strong>, <strong>Total UF Inlet Flow</strong>, <strong>Hydraulic Efficiency</strong> and <strong>UF-1, UF-2 and UF-3</strong> inlet flow, each stamped with its time window.",
          voice: "From the sidebar, open Dashboard. The dashboard opens on the plant summary: a map with a live reading, and flow cards for the S T P inlet, the U F trains and hydraulic efficiency over the last day.",
        },
        {
          label: 'RO', title: 'RO trains, feed to recovery',
          body: "<strong>RO-1</strong> and <strong>RO-2 Flow and Recovery</strong> list feed, permeate and reject flow with the recovery percentage — RO-1 shows feed <strong>0.99</strong> and reject <strong>37.42</strong> in this window, RO-2 was idle. The <strong>Flushing Outlet Flowmeter</strong> reads <strong>0.39 KL</strong>.",
          voice: "Each R O train shows its feed, permeate, reject and recovery, next to the flushing outlet flowmeter.",
        },
        {
          label: 'Quality', title: 'Quality against its reference',
          body: "<strong>Water Quality Parameters</strong> are gauges with the reference printed in each title: CASS-1 and CASS-2 <strong>DO</strong> (2.6 and 5.5), <strong>CASS MLSS</strong> 2004.99 against 2500–3000, <strong>Filter Inlet pH</strong> 6.4, <strong>Filter Inlet FRC</strong> 0.13 and <strong>UF outlet Turbidity</strong> 6.2 against &lt;1 NTU. The card colours and the references make the ones to watch easy to spot.",
          voice: "Quality gauges carry their reference in the title, so it's easy to see what to watch — like M L S S below its band, or U F outlet turbidity.",
        },
        {
          label: 'RO quality', title: 'RO quality, and the biology',
          body: "The second row covers the RO: <strong>RO Feed Conductivity</strong> 511.8, <strong>RO-1</strong> and <strong>RO-2 Permeate Conductivity</strong> 210.2 and 258.1 against &lt;120, and <strong>RO Feed</strong> and <strong>Permeate pH</strong>. Below sits <strong>Bio Health Track</strong> — it had no data in the recorded window.",
          voice: "The next row tracks R O conductivity and pH. Bio Health Track sits below — it was empty in this window.",
        },
        {
          label: 'Energy', title: 'Energy, hours and auto mode',
          body: "<strong>Equipment Running and Energy Consumption</strong> puts three widgets side by side: <strong>Total Energy Consumption</strong> for <strong>Energy Meter 1</strong> and <strong>2</strong> (meter 2 reached <strong>3155 kWh</strong>), <strong>Equipment Running Hours</strong> for every pump, blower and screen, and <strong>Equipment Auto Status</strong>, where <strong>1 means Auto</strong>.",
          voice: "Energy, running hours and auto status sit side by side — one glance shows what's consuming, what's running, and what's in auto.",
        },
        {
          label: 'Expand', title: 'Open a chart, read every bar',
          body: "<strong>Expanded View</strong> opens any chart full width — here the hourly <strong>Total Energy Consumption</strong> from 26 Nov 10:29 pm to 27 Nov 9:29 pm. Click a legend entry to hide or show that meter, drag to zoom, and <strong>Reset Zoom</strong> to go back.",
          voice: "Expand any chart to read it full width. Toggle a meter in the legend, zoom in, and reset when you're done.",
        },
        {
          label: 'Tools', title: 'Change a chart, keep the view',
          body: "Hover a widget for its tools: <strong>download</strong>, <strong>expand</strong>, <strong>choose chart</strong>, <strong>edit</strong> and <strong>info</strong>. The menu switches it between <strong>Table</strong>, <strong>Line Graph</strong> or <strong>Bar Graph</strong> — here Running Hours as a bar graph. <strong>Save Current View</strong> then keeps your layout with <strong>Save</strong> or <strong>Save As</strong>.",
          voice: "Hover a widget to download, expand or switch it to a table, line or bar graph — then save the view so it stays that way.",
        },
        {
          label: 'Status', title: 'What ran, and what tripped',
          body: "Scrolled down, <strong>Running Hours</strong> shows <strong>RAS Pump 1 (CASS Basin 1)</strong> at <strong>12.08 h</strong> and RAS Pump 2 at <strong>4.02 h</strong>, and <strong>Auto Status</strong> covers the filter blowers and pumps. <strong>Equipment Trip Status</strong>, where <strong>1 means Trip</strong>, flags <strong>Fine Screen 2</strong> here.",
          voice: "Running hours show which pumps actually ran, and trip status flags anything that tripped — here, fine screen two.",
        },
        {
          label: 'Inventory', title: 'Stock and consumption',
          body: "<em>Sidebar → <strong>Inventory</strong>.</em> <strong>Inventory</strong> lists every chemical and consumable at <strong>Adani Mumbai Airport</strong> — <strong>Urea 75 Kg</strong>, <strong>Sodium Hypo Chloride 670 Kg</strong>, <strong>SMBS 258 Kg</strong>, <strong>Antiscalant 293.5 Kg</strong> and more — with stock, last consumption and <strong>Actual</strong> versus <strong>Expected</strong> use. A red triangle marks items that need attention; search and filter sit on top.",
          voice: "From the sidebar, open Inventory. Inventory lists every chemical with its stock, last consumption, and actual against expected use. Red triangles flag what needs attention.",
        },
        {
          label: 'Chemical logs', title: 'Every movement, logged',
          body: "<em>Sidebar → <strong>Inventory</strong> → open an item.</em> <strong>Chemical Logs</strong> opens from Store Details: <strong>All Asset</strong> or <strong>Adani Mumbai</strong>, the <strong>Current Balance</strong> (75 kg), <strong>Current</strong> and <strong>Last Month Usage</strong>, a date range and filters by remarks and amount. There were no entries between 27 Oct and 27 Nov.",
          voice: "From the sidebar, open Inventory, then pick an item. Chemical logs record every addition and use, with balance and monthly usage on top. This month had no entries yet.",
        },
        {
          label: 'Insights', title: 'Alarms, counted and sorted',
          body: "<em>Sidebar → <strong>Insight List</strong>.</em> <strong>Insights</strong> counts everything the platform has raised: <strong>6443</strong> insights, <strong>14 Open Alarms</strong>, <strong>6429 Closed</strong> and <strong>Achievements</strong>. Each one says what happened and why it matters — like <em>MLSS of CASS Basin-1 was less than 3000 ppm during Aeration phase</em> — with priority, asset and type. Filter by type, priority or time, or <strong>Create Insight</strong>.",
          voice: "From the sidebar, open Insight List. Insights count every alarm — fourteen open right now — and explain each one, like M L S S dropping below three thousand during aeration.",
        },
        {
          label: 'Data input', title: 'Manual readings, sensor by sensor',
          body: "<em>Sidebar → <strong>Data Input</strong>.</em> <strong>Data Input</strong> lists every manual reading — <strong>BOD</strong>, <strong>TSS</strong>, <strong>pH</strong>, <strong>TDS</strong> and <strong>COD</strong> at the CASS distribution chamber and more — with its range, frequency, last value and status. Search or filter by asset and equipment, set the entry time, type a value, or <strong>Upload File</strong> to add many at once.",
          voice: "From the sidebar, open Data Input. Data input lists every manual reading with its frequency and last value. Type a value, or upload a file to add many at once.",
        },
        {
          label: 'ScadaView', title: 'Your plant, live',
          body: "<em>Sidebar → <strong>ScadaView – Adani Mumbai</strong>.</em> <strong>ScadaView – Adani Mumbai</strong> opens the workspace with the plant marked <strong>LIVE</strong>. The time bar replays any moment, <strong>Select Page</strong> jumps to a saved view, and zoom and the minimap move around the canvas. Click the plant to open its process.",
          voice: "From the sidebar, open ScadaView. ScadaView shows your plant live. Click it to open the full process.",
        },
        {
          label: 'Process', title: 'The process, end to end',
          body: "The process diagram follows the water from the inlet and <strong>CASS basins</strong>, through the filters and the <strong>sump for UF feed pumps</strong>, to the <strong>UF</strong> and <strong>RO</strong> trains, with sludge handling below. <strong>Group Control</strong> and <strong>Unit Processes</strong> sit in the bar, and you can zoom in on any section.",
          voice: "The diagram follows the water from the C A S S basins through filtration, U F and R O. Zoom into any section, or use group control and unit processes.",
        },
        {
          label: 'Tasks', title: 'Tasks, assigned and tracked',
          body: "<em>Sidebar → <strong>Task</strong> → <strong>Task List</strong> or <strong>Roster Planning</strong>.</em> <strong>Task</strong> holds <strong>Roster Planning</strong> and the <strong>Task List</strong>. Each task has its plant, priority, assignee, skill and completion status — like <em>Check if Cartridge feed pumps are running in Auto mode</em>, High priority, for an Operator. Filter by plant, user, skill or status, or <strong>Add Task</strong>.",
          voice: "From the sidebar, open Task, then Task List. The task list tracks every job with its priority, skill and status. Filter it, or add a task of your own.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "The <strong>Dashboard</strong> for the plant at a glance. <strong>Insight List</strong> for what needs attention. <strong>Data Input</strong> and <strong>Inventory</strong> for records. <strong>ScadaView</strong> for the live process. <strong>Task List</strong> for the work to do.",
          voice: "The dashboard for a glance, insights for what needs attention, data input and inventory for records, ScadaView for the live plant, and the task list for the work.",
        },
      ],
    },
    hi: {
      title: 'अदाणी एयरपोर्ट मुंबई,<br><em>पूरा प्लांट एक स्क्रीन पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — प्लांट सारांश, क्वालिटी, ऊर्जा और उपकरण, इन्वेंटरी, इनसाइट्स, डेटा इनपुट, स्काडाव्यू और टास्क — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अदाणी एयरपोर्ट मुंबई',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेन्यू दूर',
          body: "ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> दबाकर <strong>साइडबार</strong> खोलें: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>डेटा इनपुट</strong>, <strong>स्काडाव्यू – अदाणी मुंबई</strong> और <strong>टास्क</strong>, जिसमें <strong>रोस्टर प्लानिंग</strong> और <strong>टास्क लिस्ट</strong> हैं। इस टूर का हर पेज यहीं से खुलता है — हर स्टेप बताता है कि कौन सी एंट्री चुननी है।",
          voice: "ऊपर बाईं ओर मेन्यू आइकन दबाकर साइडबार खोलें। यहीं से डैशबोर्ड, इन्वेंटरी, इनसाइट लिस्ट, डेटा इनपुट, स्काडाव्यू और आपके टास्क खुलते हैं।",
        },
        {
          label: 'सारांश', title: 'पूरा प्लांट, एक नज़र में',
          body: "<em>साइडबार → <strong>डैशबोर्ड</strong>।</em> <strong>डैशबोर्ड</strong> <strong>प्लांट हेल्थ और वॉटर ट्रीटमेंट सारांश</strong> पर खुलता है। <strong>मैप विजेट</strong> प्लांट को आपकी चुनी लाइव रीडिंग के साथ दिखाता है — यहाँ <strong>RO आउटलेट कंडक्टिविटी</strong>, <strong>210.2</strong>। साथ में पिछले 24 घंटे के फ़्लो कार्ड: <strong>STP इनलेट फ़्लो 506.78 KL</strong>, <strong>कुल UF इनलेट फ़्लो</strong>, <strong>हाइड्रॉलिक एफ़िशिएंसी</strong> और <strong>UF-1, UF-2, UF-3</strong> इनलेट फ़्लो, हर कार्ड पर उसकी समय-सीमा।",
          voice: "साइडबार से डैशबोर्ड खोलें। डैशबोर्ड प्लांट सारांश पर खुलता है: लाइव रीडिंग वाला मैप, और पिछले दिन के एस टी पी इनलेट, यू एफ और हाइड्रॉलिक एफ़िशिएंसी के फ़्लो कार्ड।",
        },
        {
          label: 'RO', title: 'RO ट्रेन, फ़ीड से रिकवरी तक',
          body: "<strong>RO-1</strong> और <strong>RO-2 फ़्लो और रिकवरी</strong> में फ़ीड, परमिएट और रिजेक्ट फ़्लो के साथ रिकवरी प्रतिशत है — इस अवधि में RO-1 का फ़ीड <strong>0.99</strong> और रिजेक्ट <strong>37.42</strong>, RO-2 बंद था। <strong>फ़्लशिंग आउटलेट फ़्लोमीटर</strong> <strong>0.39 KL</strong> दिखाता है।",
          voice: "हर आर ओ ट्रेन अपना फ़ीड, परमिएट, रिजेक्ट और रिकवरी दिखाती है, साथ में फ़्लशिंग आउटलेट फ़्लोमीटर।",
        },
        {
          label: 'क्वालिटी', title: 'रेफ़रेंस के सामने क्वालिटी',
          body: "<strong>वॉटर क्वालिटी पैरामीटर</strong> गेज हैं, हर शीर्षक में रेफ़रेंस लिखा है: CASS-1 और CASS-2 <strong>DO</strong> (2.6 और 5.5), <strong>CASS MLSS</strong> 2004.99 बनाम 2500–3000, <strong>फ़िल्टर इनलेट pH</strong> 6.4, <strong>फ़िल्टर इनलेट FRC</strong> 0.13 और <strong>UF आउटलेट टर्बिडिटी</strong> 6.2 बनाम &lt;1 NTU। कार्ड के रंग और रेफ़रेंस से ध्यान देने वाले मान तुरंत दिखते हैं।",
          voice: "क्वालिटी गेज के शीर्षक में रेफ़रेंस लिखा होता है, इसलिए ध्यान देने वाली चीज़ें तुरंत दिखती हैं — जैसे रेंज से कम एम एल एस एस, या यू एफ आउटलेट टर्बिडिटी।",
        },
        {
          label: 'RO क्वालिटी', title: 'RO क्वालिटी, और बायोलॉजी',
          body: "दूसरी पंक्ति RO की है: <strong>RO फ़ीड कंडक्टिविटी</strong> 511.8, <strong>RO-1</strong> और <strong>RO-2 परमिएट कंडक्टिविटी</strong> 210.2 और 258.1 बनाम &lt;120, और <strong>RO फ़ीड</strong> व <strong>परमिएट pH</strong>। नीचे <strong>बायो हेल्थ ट्रैक</strong> है — रिकॉर्ड की गई अवधि में इसमें डेटा नहीं था।",
          voice: "अगली पंक्ति आर ओ की कंडक्टिविटी और पी एच दिखाती है। नीचे बायो हेल्थ ट्रैक है — इस अवधि में वह खाली था।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, घंटे और ऑटो मोड',
          body: "<strong>इक्विपमेंट रनिंग और एनर्जी कंजम्प्शन</strong> में तीन विजेट साथ-साथ हैं: <strong>एनर्जी मीटर 1</strong> और <strong>2</strong> का <strong>कुल ऊर्जा उपभोग</strong> (मीटर 2 <strong>3155 kWh</strong> तक पहुँचा), हर पंप, ब्लोअर और स्क्रीन के <strong>रनिंग आवर्स</strong>, और <strong>इक्विपमेंट ऑटो स्टेटस</strong>, जहाँ <strong>1 का मतलब ऑटो</strong>।",
          voice: "ऊर्जा, रनिंग आवर्स और ऑटो स्टेटस साथ-साथ हैं — एक नज़र में दिखता है कि क्या खपत कर रहा है, क्या चल रहा है, और क्या ऑटो में है।",
        },
        {
          label: 'बड़ा करें', title: 'चार्ट खोलें, हर बार पढ़ें',
          body: "<strong>एक्सपैंडेड व्यू</strong> किसी भी चार्ट को पूरी चौड़ाई में खोलता है — यहाँ 26 नवंबर रात 10:29 से 27 नवंबर रात 9:29 तक का घंटेवार <strong>कुल ऊर्जा उपभोग</strong>। लेजेंड पर क्लिक कर मीटर छिपाएँ या दिखाएँ, खींचकर ज़ूम करें, और <strong>रीसेट ज़ूम</strong> से वापस आएँ।",
          voice: "कोई भी चार्ट बड़ा करके पूरी चौड़ाई में पढ़ें। लेजेंड से मीटर चालू-बंद करें, ज़ूम करें, और फिर रीसेट करें।",
        },
        {
          label: 'टूल्स', title: 'चार्ट बदलें, व्यू सहेजें',
          body: "विजेट पर होवर करें तो उसके टूल्स दिखते हैं: <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। मेन्यू से उसे <strong>टेबल</strong>, <strong>लाइन ग्राफ़</strong> या <strong>बार ग्राफ़</strong> में बदलें — यहाँ रनिंग आवर्स बार ग्राफ़ में। फिर <strong>सेव करंट व्यू</strong> से <strong>सेव</strong> या <strong>सेव ऐज़</strong> कर लेआउट रख लें।",
          voice: "विजेट पर होवर करके डाउनलोड करें, बड़ा करें, या टेबल, लाइन या बार ग्राफ़ में बदलें — फिर व्यू सेव करें ताकि वह वैसा ही रहे।",
        },
        {
          label: 'स्टेटस', title: 'क्या चला, क्या ट्रिप हुआ',
          body: "नीचे स्क्रॉल करने पर <strong>रनिंग आवर्स</strong> में <strong>RAS पंप 1 (CASS बेसिन 1)</strong> <strong>12.08 घंटे</strong> और RAS पंप 2 <strong>4.02 घंटे</strong> दिखते हैं, और <strong>ऑटो स्टेटस</strong> फ़िल्टर ब्लोअर और पंप दिखाता है। <strong>इक्विपमेंट ट्रिप स्टेटस</strong>, जहाँ <strong>1 का मतलब ट्रिप</strong>, यहाँ <strong>फ़ाइन स्क्रीन 2</strong> को दिखाता है।",
          voice: "रनिंग आवर्स बताते हैं कि कौन से पंप सच में चले, और ट्रिप स्टेटस ट्रिप हुई चीज़ दिखाता है — यहाँ फ़ाइन स्क्रीन दो।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक और खपत',
          body: "<em>साइडबार → <strong>इन्वेंटरी</strong>।</em> <strong>इन्वेंटरी</strong> <strong>अदाणी मुंबई एयरपोर्ट</strong> के हर केमिकल और कंज़्यूमेबल की सूची है — <strong>यूरिया 75 Kg</strong>, <strong>सोडियम हाइपो क्लोराइड 670 Kg</strong>, <strong>SMBS 258 Kg</strong>, <strong>एंटीस्केलेंट 293.5 Kg</strong> आदि — स्टॉक, आख़िरी खपत और <strong>वास्तविक</strong> बनाम <strong>अपेक्षित</strong> उपयोग के साथ। लाल त्रिकोण ध्यान देने वाली चीज़ें दिखाता है; ऊपर सर्च और फ़िल्टर हैं।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी हर केमिकल का स्टॉक, आख़िरी खपत, और अपेक्षित के सामने वास्तविक उपयोग दिखाती है। लाल त्रिकोण ध्यान देने वाली चीज़ें बताते हैं।",
        },
        {
          label: 'केमिकल लॉग', title: 'हर आवाजाही दर्ज',
          body: "<em>साइडबार → <strong>इन्वेंटरी</strong> → कोई आइटम खोलें।</em> <strong>केमिकल लॉग्स</strong> स्टोर डिटेल्स से खुलते हैं: <strong>ऑल एसेट</strong> या <strong>अदाणी मुंबई</strong>, <strong>करंट बैलेंस</strong> (75 kg), <strong>इस महीने</strong> और <strong>पिछले महीने का उपयोग</strong>, तारीख़ की सीमा और रिमार्क्स व मात्रा के फ़िल्टर। 27 अक्टूबर से 27 नवंबर के बीच कोई एंट्री नहीं थी।",
          voice: "साइडबार से इन्वेंटरी खोलें, फिर कोई आइटम चुनें। केमिकल लॉग हर डोज़िंग और उपयोग दर्ज करते हैं, ऊपर बैलेंस और मासिक उपयोग के साथ। इस महीने अभी कोई एंट्री नहीं थी।",
        },
        {
          label: 'इनसाइट्स', title: 'अलार्म, गिने और छाँटे',
          body: "<em>साइडबार → <strong>इनसाइट लिस्ट</strong>।</em> <strong>इनसाइट्स</strong> प्लेटफ़ॉर्म की हर सूचना गिनता है: <strong>6443</strong> इनसाइट्स, <strong>14 ओपन अलार्म</strong>, <strong>6429 बंद</strong> और <strong>अचीवमेंट्स</strong>। हर एक बताता है क्या हुआ और क्यों ज़रूरी है — जैसे <em>एरेशन फ़ेज़ में CASS बेसिन-1 का MLSS 3000 ppm से कम था</em> — प्राथमिकता, एसेट और प्रकार के साथ। प्रकार, प्राथमिकता या समय से फ़िल्टर करें, या <strong>क्रिएट इनसाइट</strong>।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। इनसाइट्स हर अलार्म गिनते हैं — अभी चौदह खुले हैं — और हर एक समझाते हैं, जैसे एरेशन के दौरान एम एल एस एस का तीन हज़ार से नीचे जाना।",
        },
        {
          label: 'डेटा इनपुट', title: 'मैनुअल रीडिंग, सेंसर दर सेंसर',
          body: "<em>साइडबार → <strong>डेटा इनपुट</strong>।</em> <strong>डेटा इनपुट</strong> हर मैनुअल रीडिंग की सूची है — CASS डिस्ट्रीब्यूशन चैंबर पर <strong>BOD</strong>, <strong>TSS</strong>, <strong>pH</strong>, <strong>TDS</strong> और <strong>COD</strong> आदि — रेंज, आवृत्ति, आख़िरी मान और स्टेटस के साथ। एसेट और उपकरण से सर्च या फ़िल्टर करें, एंट्री का समय चुनें, मान लिखें, या एक साथ कई जोड़ने के लिए <strong>अपलोड फ़ाइल</strong>।",
          voice: "साइडबार से डेटा इनपुट खोलें। डेटा इनपुट हर मैनुअल रीडिंग उसकी आवृत्ति और आख़िरी मान के साथ दिखाता है। मान लिखें, या फ़ाइल अपलोड करके कई एक साथ जोड़ें।",
        },
        {
          label: 'स्काडाव्यू', title: 'आपका प्लांट, लाइव',
          body: "<em>साइडबार → <strong>स्काडाव्यू – अदाणी मुंबई</strong>।</em> <strong>स्काडाव्यू – अदाणी मुंबई</strong> वर्कस्पेस खोलता है, जिसमें प्लांट <strong>LIVE</strong> दिखता है। टाइम बार किसी भी पल को दोबारा चलाता है, <strong>सेलेक्ट पेज</strong> सहेजे व्यू पर ले जाता है, और ज़ूम व मिनीमैप से कैनवास में घूमें। प्लांट पर क्लिक कर उसका प्रोसेस खोलें।",
          voice: "साइडबार से स्काडाव्यू खोलें। स्काडाव्यू आपका प्लांट लाइव दिखाता है। पूरा प्रोसेस खोलने के लिए उस पर क्लिक करें।",
        },
        {
          label: 'प्रोसेस', title: 'शुरू से अंत तक प्रोसेस',
          body: "प्रोसेस डायग्राम पानी को इनलेट और <strong>CASS बेसिन</strong> से, फ़िल्टर और <strong>UF फ़ीड पंप के संप</strong> से होते हुए <strong>UF</strong> और <strong>RO</strong> ट्रेन तक दिखाता है, नीचे स्लज हैंडलिंग। बार में <strong>ग्रुप कंट्रोल</strong> और <strong>यूनिट प्रोसेसेज़</strong> हैं, और किसी भी हिस्से पर ज़ूम कर सकते हैं।",
          voice: "डायग्राम पानी को सी ए एस एस बेसिन से फ़िल्ट्रेशन, यू एफ और आर ओ तक दिखाता है। किसी भी हिस्से पर ज़ूम करें, या ग्रुप कंट्रोल और यूनिट प्रोसेसेज़ इस्तेमाल करें।",
        },
        {
          label: 'टास्क', title: 'टास्क, सौंपे और ट्रैक किए',
          body: "<em>साइडबार → <strong>टास्क</strong> → <strong>टास्क लिस्ट</strong> या <strong>रोस्टर प्लानिंग</strong>।</em> <strong>टास्क</strong> में <strong>रोस्टर प्लानिंग</strong> और <strong>टास्क लिस्ट</strong> हैं। हर टास्क के साथ प्लांट, प्राथमिकता, असाइनी, स्किल और पूरा होने का स्टेटस है — जैसे <em>जाँचें कि कार्ट्रिज फ़ीड पंप ऑटो मोड में चल रहे हैं</em>, हाई प्राथमिकता, ऑपरेटर के लिए। प्लांट, यूज़र, स्किल या स्टेटस से फ़िल्टर करें, या <strong>ऐड टास्क</strong>।",
          voice: "साइडबार से टास्क खोलें, फिर टास्क लिस्ट। टास्क लिस्ट हर काम को उसकी प्राथमिकता, स्किल और स्टेटस के साथ ट्रैक करती है। फ़िल्टर करें, या अपना टास्क जोड़ें।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "प्लांट की झलक के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>इनसाइट लिस्ट</strong>। रिकॉर्ड के लिए <strong>डेटा इनपुट</strong> और <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। करने वाले काम के लिए <strong>टास्क लिस्ट</strong>।",
          voice: "झलक के लिए डैशबोर्ड, ज़रूरी बातों के लिए इनसाइट्स, रिकॉर्ड के लिए डेटा इनपुट और इन्वेंटरी, लाइव प्लांट के लिए स्काडाव्यू, और काम के लिए टास्क लिस्ट।",
        },
      ],
    },
    ta: {
      title: 'அதானி ஏர்போர்ட் மும்பை,<br><em>முழு ஆலையும் ஒரே திரையில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சிறு சுற்றுலா — ஆலைச் சுருக்கம், தரம், ஆற்றல் மற்றும் உபகரணங்கள், இன்வென்டரி, இன்சைட்ஸ், டேட்டா இன்புட், ஸ்காடாவியூ, டாஸ்க்குகள் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · அதானி ஏர்போர்ட் மும்பை',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாமே ஒரு மெனு தூரத்தில்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகானைத்</strong> தட்டி <strong>சைட்பாரைத்</strong> திறக்கவும்: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டேட்டா இன்புட்</strong>, <strong>ஸ்காடாவியூ – அதானி மும்பை</strong> மற்றும் <strong>டாஸ்க்</strong> — அதில் <strong>ரோஸ்டர் பிளானிங்</strong>, <strong>டாஸ்க் லிஸ்ட்</strong>. இந்தச் சுற்றுலாவின் ஒவ்வொரு பக்கமும் இங்கிருந்தே திறக்கும் — எதைக் கிளிக் செய்ய வேண்டும் என்று ஒவ்வொரு படியும் சொல்லும்.",
          voice: "மேல் இடதுபுறம் உள்ள மெனு ஐகானைத் தட்டி சைட்பாரைத் திறக்கவும். அங்கிருந்து டாஷ்போர்டு, இன்வென்டரி, இன்சைட் லிஸ்ட், டேட்டா இன்புட், ஸ்காடாவியூ, உங்கள் டாஸ்க்குகள் ஆகியவற்றை அடையலாம்.",
        },
        {
          label: 'சுருக்கம்', title: 'ஆலை, ஒரே பார்வையில்',
          body: "<em>சைட்பார் → <strong>டாஷ்போர்டு</strong>.</em> <strong>டாஷ்போர்டு</strong> <strong>பிளான்ட் ஹெல்த் மற்றும் நீர் சுத்திகரிப்புச் சுருக்கம்</strong> பக்கத்தில் திறக்கிறது. <strong>மேப் விட்ஜெட்</strong> நீங்கள் தேர்ந்தெடுத்த நேரடி அளவீட்டுடன் ஆலையைக் காட்டுகிறது — இங்கே <strong>RO அவுட்லெட் கண்டக்டிவிட்டி</strong>, <strong>210.2</strong>. அருகில் கடந்த 24 மணிநேர ஓட்ட அட்டைகள்: <strong>STP இன்லெட் ஓட்டம் 506.78 KL</strong>, <strong>மொத்த UF இன்லெட் ஓட்டம்</strong>, <strong>ஹைட்ராலிக் திறன்</strong>, <strong>UF-1, UF-2, UF-3</strong> இன்லெட் ஓட்டம் — ஒவ்வொன்றிலும் அதன் நேர வரம்பு.",
          voice: "சைட்பாரில் டாஷ்போர்டு என்பதைத் திறக்கவும். டாஷ்போர்டு ஆலைச் சுருக்கத்தில் திறக்கிறது: நேரடி அளவீட்டுடன் ஒரு வரைபடம், கடந்த நாளின் எஸ் டி பி இன்லெட், யு எஃப், ஹைட்ராலிக் திறன் ஓட்ட அட்டைகள்.",
        },
        {
          label: 'RO', title: 'RO ட்ரெயின்கள், ஃபீட் முதல் ரிகவரி வரை',
          body: "<strong>RO-1</strong>, <strong>RO-2 ஃப்ளோ அண்ட் ரிகவரி</strong> ஃபீட், பெர்மியேட், ரிஜெக்ட் ஓட்டத்துடன் ரிகவரி சதவீதத்தைக் காட்டுகின்றன — இந்தக் காலத்தில் RO-1 ஃபீட் <strong>0.99</strong>, ரிஜெக்ட் <strong>37.42</strong>; RO-2 இயங்கவில்லை. <strong>ஃப்ளஷிங் அவுட்லெட் ஃப்ளோமீட்டர்</strong> <strong>0.39 KL</strong>.",
          voice: "ஒவ்வொரு ஆர் ஓ ட்ரெயினும் அதன் ஃபீட், பெர்மியேட், ரிஜெக்ட், ரிகவரியைக் காட்டுகிறது, அருகில் ஃப்ளஷிங் அவுட்லெட் ஃப்ளோமீட்டர்.",
        },
        {
          label: 'தரம்', title: 'குறிப்பு அளவுக்கு எதிரே தரம்',
          body: "<strong>நீர் தர அளவுருக்கள்</strong> கேஜ்களாக உள்ளன, ஒவ்வொரு தலைப்பிலும் குறிப்பு அளவு: CASS-1, CASS-2 <strong>DO</strong> (2.6, 5.5), <strong>CASS MLSS</strong> 2004.99 — குறிப்பு 2500–3000, <strong>ஃபில்டர் இன்லெட் pH</strong> 6.4, <strong>ஃபில்டர் இன்லெட் FRC</strong> 0.13, <strong>UF அவுட்லெட் டர்பிடிட்டி</strong> 6.2 — குறிப்பு &lt;1 NTU. அட்டை நிறங்களும் குறிப்புகளும் கவனிக்க வேண்டியவற்றை எளிதாகக் காட்டுகின்றன.",
          voice: "தர கேஜ்களின் தலைப்பிலேயே குறிப்பு அளவு இருப்பதால் கவனிக்க வேண்டியது உடனே தெரியும் — வரம்புக்குக் கீழே எம் எல் எஸ் எஸ், அல்லது யு எஃப் அவுட்லெட் கலங்கல் போல.",
        },
        {
          label: 'RO தரம்', title: 'RO தரம், மற்றும் உயிரியல்',
          body: "இரண்டாம் வரிசை RO-வுக்கானது: <strong>RO ஃபீட் கண்டக்டிவிட்டி</strong> 511.8, <strong>RO-1</strong>, <strong>RO-2 பெர்மியேட் கண்டக்டிவிட்டி</strong> 210.2, 258.1 — குறிப்பு &lt;120, மற்றும் <strong>RO ஃபீட்</strong>, <strong>பெர்மியேட் pH</strong>. கீழே <strong>பயோ ஹெல்த் ட்ராக்</strong> — பதிவான காலத்தில் அதில் தரவு இல்லை.",
          voice: "அடுத்த வரிசை ஆர் ஓ கண்டக்டிவிட்டியையும் பி எச்-ஐயும் காட்டுகிறது. கீழே பயோ ஹெல்த் ட்ராக் — இந்தக் காலத்தில் அது காலியாக இருந்தது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், மணிநேரம், ஆட்டோ மோடு',
          body: "<strong>உபகரண இயக்கம் மற்றும் ஆற்றல் நுகர்வு</strong> மூன்று விட்ஜெட்களை அருகருகே வைக்கிறது: <strong>எனர்ஜி மீட்டர் 1</strong>, <strong>2</strong>-இன் <strong>மொத்த ஆற்றல் நுகர்வு</strong> (மீட்டர் 2 <strong>3155 kWh</strong> எட்டியது), ஒவ்வொரு பம்ப், ப்ளோயர், ஸ்கிரீனின் <strong>இயங்கிய மணிநேரம்</strong>, மற்றும் <strong>ஆட்டோ ஸ்டேட்டஸ்</strong> — இதில் <strong>1 என்றால் ஆட்டோ</strong>.",
          voice: "ஆற்றல், இயங்கிய மணிநேரம், ஆட்டோ ஸ்டேட்டஸ் அருகருகே — எது நுகர்கிறது, எது இயங்குகிறது, எது ஆட்டோவில் உள்ளது என ஒரே பார்வையில் தெரியும்.",
        },
        {
          label: 'விரிவாக்கு', title: 'சார்ட்டைத் திறந்து ஒவ்வொரு பாரையும் படியுங்கள்',
          body: "<strong>எக்ஸ்பாண்டட் வியூ</strong> எந்த சார்ட்டையும் முழு அகலத்தில் திறக்கிறது — இங்கே நவம்பர் 26 இரவு 10:29 முதல் நவம்பர் 27 இரவு 9:29 வரையிலான மணிநேர <strong>மொத்த ஆற்றல் நுகர்வு</strong>. லெஜெண்டில் கிளிக் செய்து மீட்டரை மறைக்கவும் காட்டவும், இழுத்து ஜூம் செய்யவும், <strong>ரீசெட் ஜூம்</strong> மூலம் திரும்பவும்.",
          voice: "எந்த சார்ட்டையும் விரிவாக்கி முழு அகலத்தில் படியுங்கள். லெஜெண்டில் மீட்டரை மாற்றுங்கள், ஜூம் செய்யுங்கள், பிறகு ரீசெட் செய்யுங்கள்.",
        },
        {
          label: 'கருவிகள்', title: 'சார்ட்டை மாற்றுங்கள், வியூவைச் சேமியுங்கள்',
          body: "விட்ஜெட் மேல் ஹோவர் செய்தால் கருவிகள் தெரியும்: <strong>டவுன்லோடு</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>சார்ட் தேர்வு</strong>, <strong>எடிட்</strong>, <strong>இன்ஃபோ</strong>. மெனு அதை <strong>டேபிள்</strong>, <strong>லைன் கிராஃப்</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆக மாற்றுகிறது — இங்கே இயங்கிய மணிநேரம் பார் கிராஃப் ஆக. பிறகு <strong>சேவ் கரண்ட் வியூ</strong> — <strong>சேவ்</strong> அல்லது <strong>சேவ் அஸ்</strong>.",
          voice: "விட்ஜெட் மேல் ஹோவர் செய்து டவுன்லோடு, விரிவாக்கம், அல்லது டேபிள், லைன், பார் கிராஃப் ஆக மாற்றுங்கள் — பிறகு வியூவைச் சேமியுங்கள்.",
        },
        {
          label: 'நிலை', title: 'எது இயங்கியது, எது ட்ரிப் ஆனது',
          body: "கீழே உருட்டினால், <strong>இயங்கிய மணிநேரம்</strong> <strong>RAS பம்ப் 1 (CASS பேசின் 1)</strong> <strong>12.08 மணி</strong>, RAS பம்ப் 2 <strong>4.02 மணி</strong> எனக் காட்டுகிறது; <strong>ஆட்டோ ஸ்டேட்டஸ்</strong> ஃபில்டர் ப்ளோயர்கள், பம்ப்களை உள்ளடக்குகிறது. <strong>ட்ரிப் ஸ்டேட்டஸ்</strong> — <strong>1 என்றால் ட்ரிப்</strong> — இங்கே <strong>ஃபைன் ஸ்கிரீன் 2</strong>-ஐக் குறிக்கிறது.",
          voice: "எந்த பம்ப்கள் உண்மையில் இயங்கின என இயங்கிய மணிநேரம் சொல்கிறது, ட்ரிப் ஸ்டேட்டஸ் ட்ரிப் ஆனதைக் காட்டுகிறது — இங்கே ஃபைன் ஸ்கிரீன் இரண்டு.",
        },
        {
          label: 'இன்வென்டரி', title: 'கையிருப்பும் நுகர்வும்',
          body: "<em>சைட்பார் → <strong>இன்வென்டரி</strong>.</em> <strong>இன்வென்டரி</strong> <strong>அதானி மும்பை ஏர்போர்ட்</strong>-இன் ஒவ்வொரு ரசாயனம், நுகர்பொருளையும் பட்டியலிடுகிறது — <strong>யூரியா 75 Kg</strong>, <strong>சோடியம் ஹைப்போ குளோரைடு 670 Kg</strong>, <strong>SMBS 258 Kg</strong>, <strong>ஆன்டிஸ்கேலன்ட் 293.5 Kg</strong> மற்றும் பல — கையிருப்பு, கடைசி நுகர்வு, <strong>உண்மை</strong> எதிர் <strong>எதிர்பார்ப்பு</strong> பயன்பாட்டுடன். சிவப்பு முக்கோணம் கவனிக்க வேண்டியவற்றைக் குறிக்கிறது; மேலே தேடலும் வடிகட்டியும்.",
          voice: "சைட்பாரில் இன்வென்டரி என்பதைத் திறக்கவும். இன்வென்டரி ஒவ்வொரு ரசாயனத்தின் கையிருப்பு, கடைசி நுகர்வு, எதிர்பார்ப்புக்கு எதிரான உண்மைப் பயன்பாட்டைக் காட்டுகிறது. சிவப்பு முக்கோணங்கள் கவனிக்க வேண்டியதைக் குறிக்கின்றன.",
        },
        {
          label: 'ரசாயனப் பதிவு', title: 'ஒவ்வொரு நகர்வும் பதிவில்',
          body: "<em>சைட்பார் → <strong>இன்வென்டரி</strong> → ஒரு பொருளைத் திறக்கவும்.</em> <strong>கெமிக்கல் லாக்ஸ்</strong> ஸ்டோர் டீடெய்ல்ஸ் வழியாகத் திறக்கிறது: <strong>ஆல் அசெட்</strong> அல்லது <strong>அதானி மும்பை</strong>, <strong>தற்போதைய இருப்பு</strong> (75 kg), <strong>இந்த மாதம்</strong>, <strong>கடந்த மாதப் பயன்பாடு</strong>, தேதி வரம்பு, குறிப்பு மற்றும் அளவு வடிகட்டிகள். அக்டோபர் 27 முதல் நவம்பர் 27 வரை பதிவுகள் இல்லை.",
          voice: "சைட்பாரில் இன்வென்டரி என்பதைத் திறந்து, ஒரு பொருளைத் தேர்ந்தெடுக்கவும். ரசாயனப் பதிவுகள் ஒவ்வொரு சேர்ப்பையும் பயன்பாட்டையும் பதிவு செய்கின்றன, மேலே இருப்பும் மாதப் பயன்பாடும். இந்த மாதம் இன்னும் பதிவுகள் இல்லை.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'அலாரங்கள், எண்ணி வரிசைப்படுத்தி',
          body: "<em>சைட்பார் → <strong>இன்சைட் லிஸ்ட்</strong>.</em> <strong>இன்சைட்ஸ்</strong> தளம் எழுப்பிய அனைத்தையும் எண்ணுகிறது: <strong>6443</strong> இன்சைட்ஸ், <strong>14 திறந்த அலாரங்கள்</strong>, <strong>6429 மூடியவை</strong>, <strong>சாதனைகள்</strong>. ஒவ்வொன்றும் என்ன நடந்தது, ஏன் முக்கியம் எனச் சொல்கிறது — உதா. <em>ஏரேஷன் கட்டத்தில் CASS பேசின்-1 MLSS 3000 ppm-க்குக் குறைவாக இருந்தது</em> — முன்னுரிமை, அசெட், வகையுடன். வகை, முன்னுரிமை, நேரம் கொண்டு வடிகட்டுங்கள், அல்லது <strong>கிரியேட் இன்சைட்</strong>.",
          voice: "சைட்பாரில் இன்சைட் லிஸ்ட் என்பதைத் திறக்கவும். இன்சைட்ஸ் ஒவ்வொரு அலாரத்தையும் எண்ணுகிறது — இப்போது பதினான்கு திறந்துள்ளன — ஒவ்வொன்றையும் விளக்குகிறது, ஏரேஷனின்போது எம் எல் எஸ் எஸ் மூவாயிரத்துக்குக் கீழே போனது போல.",
        },
        {
          label: 'டேட்டா இன்புட்', title: 'கைமுறை அளவீடுகள், சென்சார் வாரியாக',
          body: "<em>சைட்பார் → <strong>டேட்டா இன்புட்</strong>.</em> <strong>டேட்டா இன்புட்</strong> ஒவ்வொரு கைமுறை அளவீட்டையும் பட்டியலிடுகிறது — CASS டிஸ்ட்ரிப்யூஷன் சேம்பரில் <strong>BOD</strong>, <strong>TSS</strong>, <strong>pH</strong>, <strong>TDS</strong>, <strong>COD</strong> மற்றும் பல — வரம்பு, அதிர்வெண், கடைசி மதிப்பு, நிலையுடன். அசெட், உபகரணம் கொண்டு தேடுங்கள், பதிவு நேரம் அமைத்து மதிப்பை உள்ளிடுங்கள், அல்லது பலவற்றை ஒரே முறையில் சேர்க்க <strong>அப்லோடு ஃபைல்</strong>.",
          voice: "சைட்பாரில் டேட்டா இன்புட் என்பதைத் திறக்கவும். டேட்டா இன்புட் ஒவ்வொரு கைமுறை அளவீட்டையும் அதன் அதிர்வெண், கடைசி மதிப்புடன் காட்டுகிறது. மதிப்பை உள்ளிடுங்கள், அல்லது கோப்பை அப்லோடு செய்து பலவற்றைச் சேருங்கள்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'உங்கள் ஆலை, நேரலையில்',
          body: "<em>சைட்பார் → <strong>ஸ்காடாவியூ – அதானி மும்பை</strong>.</em> <strong>ஸ்காடாவியூ – அதானி மும்பை</strong> வொர்க்ஸ்பேஸைத் திறக்கிறது, ஆலை <strong>LIVE</strong> எனக் குறிக்கப்பட்டுள்ளது. நேரப் பட்டை எந்தக் கணத்தையும் மீண்டும் இயக்குகிறது, <strong>செலக்ட் பேஜ்</strong> சேமித்த வியூவுக்குச் செல்கிறது, ஜூம், மினிமேப் மூலம் கேன்வாஸில் நகரலாம். ஆலையைக் கிளிக் செய்து அதன் செயல்முறையைத் திறக்கவும்.",
          voice: "சைட்பாரில் ஸ்காடாவியூ என்பதைத் திறக்கவும். ஸ்காடாவியூ உங்கள் ஆலையை நேரலையில் காட்டுகிறது. முழு செயல்முறையைத் திறக்க அதைக் கிளிக் செய்யுங்கள்.",
        },
        {
          label: 'செயல்முறை', title: 'தொடக்கம் முதல் முடிவு வரை',
          body: "செயல்முறை வரைபடம் நீரை இன்லெட், <strong>CASS பேசின்கள்</strong> முதல் ஃபில்டர்கள், <strong>UF ஃபீட் பம்ப் சம்ப்</strong> வழியாக <strong>UF</strong>, <strong>RO</strong> ட்ரெயின்கள் வரை பின்தொடர்கிறது, கீழே கசடு கையாளுதல். பட்டையில் <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong> உள்ளன, எந்தப் பகுதியிலும் ஜூம் செய்யலாம்.",
          voice: "வரைபடம் நீரை சி ஏ எஸ் எஸ் பேசின்களிலிருந்து வடிகட்டுதல், யு எஃப், ஆர் ஓ வரை காட்டுகிறது. எந்தப் பகுதியிலும் ஜூம் செய்யுங்கள், அல்லது குரூப் கண்ட்ரோல், யூனிட் ப்ராசஸஸ் பயன்படுத்துங்கள்.",
        },
        {
          label: 'டாஸ்க்', title: 'பணிகள், ஒதுக்கி கண்காணித்து',
          body: "<em>சைட்பார் → <strong>டாஸ்க்</strong> → <strong>டாஸ்க் லிஸ்ட்</strong> அல்லது <strong>ரோஸ்டர் பிளானிங்</strong>.</em> <strong>டாஸ்க்</strong>-இல் <strong>ரோஸ்டர் பிளானிங்</strong>, <strong>டாஸ்க் லிஸ்ட்</strong> உள்ளன. ஒவ்வொரு பணிக்கும் ஆலை, முன்னுரிமை, பொறுப்பாளர், திறன், நிறைவு நிலை — உதா. <em>கார்ட்ரிட்ஜ் ஃபீட் பம்ப்கள் ஆட்டோ மோடில் இயங்குகின்றனவா எனச் சரிபார்க்கவும்</em>, உயர் முன்னுரிமை, ஆப்பரேட்டருக்கு. ஆலை, பயனர், திறன், நிலை கொண்டு வடிகட்டுங்கள், அல்லது <strong>ஆட் டாஸ்க்</strong>.",
          voice: "சைட்பாரில் டாஸ்க் என்பதைத் திறந்து, டாஸ்க் லிஸ்ட்டைத் தேர்ந்தெடுக்கவும். டாஸ்க் லிஸ்ட் ஒவ்வொரு பணியையும் அதன் முன்னுரிமை, திறன், நிலையுடன் கண்காணிக்கிறது. வடிகட்டுங்கள், அல்லது உங்கள் சொந்தப் பணியைச் சேருங்கள்.",
        },
        {
          label: 'நிறைவு', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஆலையை ஒரே பார்வையில் காண <strong>டாஷ்போர்டு</strong>. கவனிக்க வேண்டியவற்றுக்கு <strong>இன்சைட் லிஸ்ட்</strong>. பதிவுகளுக்கு <strong>டேட்டா இன்புட்</strong>, <strong>இன்வென்டரி</strong>. நேரடி செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>. செய்ய வேண்டிய வேலைக்கு <strong>டாஸ்க் லிஸ்ட்</strong>.",
          voice: "ஒரு பார்வைக்கு டாஷ்போர்டு, கவனிக்க வேண்டியதற்கு இன்சைட்ஸ், பதிவுகளுக்கு டேட்டா இன்புட், இன்வென்டரி, நேரடி ஆலைக்கு ஸ்காடாவியூ, வேலைக்கு டாஸ்க் லிஸ்ட்.",
        },
      ],
    },
    mr: {
      title: 'अदाणी एअरपोर्ट मुंबई,<br><em>संपूर्ण प्लांट एका स्क्रीनवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — प्लांट सारांश, गुणवत्ता, ऊर्जा आणि उपकरणे, इन्व्हेंटरी, इनसाइट्स, डेटा इनपुट, स्काडाव्ह्यू आणि टास्क — आणि त्यांच्यात कसे फिरायचे.',
      chapter: 'डेमो · अदाणी एअरपोर्ट मुंबई',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सर्व काही, एका मेन्यूवर',
          body: "वर डावीकडील <strong>मेन्यू आयकॉन</strong> दाबून <strong>साइडबार</strong> उघडा: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>डेटा इनपुट</strong>, <strong>स्काडाव्ह्यू – अदाणी मुंबई</strong> आणि <strong>टास्क</strong>, ज्यात <strong>रोस्टर प्लॅनिंग</strong> आणि <strong>टास्क लिस्ट</strong> आहेत. या सफरीतील प्रत्येक पेज इथूनच उघडते — कोणती एंट्री निवडायची ते प्रत्येक स्टेप सांगते.",
          voice: "वर डावीकडील मेन्यू आयकॉन दाबून साइडबार उघडा. इथूनच डॅशबोर्ड, इन्व्हेंटरी, इनसाइट लिस्ट, डेटा इनपुट, स्काडाव्ह्यू आणि तुमचे टास्क उघडतात.",
        },
        {
          label: 'सारांश', title: 'संपूर्ण प्लांट, एका नजरेत',
          body: "<em>साइडबार → <strong>डॅशबोर्ड</strong>.</em> <strong>डॅशबोर्ड</strong> <strong>प्लांट हेल्थ आणि वॉटर ट्रीटमेंट सारांश</strong> वर उघडतो. <strong>मॅप विजेट</strong> तुम्ही निवडलेल्या लाइव्ह रीडिंगसह प्लांट दाखवतो — इथे <strong>RO आउटलेट कंडक्टिव्हिटी</strong>, <strong>210.2</strong>. शेजारी मागील 24 तासांचे फ्लो कार्ड: <strong>STP इनलेट फ्लो 506.78 KL</strong>, <strong>एकूण UF इनलेट फ्लो</strong>, <strong>हायड्रॉलिक एफिशियन्सी</strong> आणि <strong>UF-1, UF-2, UF-3</strong> इनलेट फ्लो, प्रत्येकावर त्याची वेळ-मर्यादा.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. डॅशबोर्ड प्लांट सारांशावर उघडतो: लाइव्ह रीडिंगसह नकाशा, आणि मागील दिवसाचे एस टी पी इनलेट, यू एफ आणि हायड्रॉलिक एफिशियन्सीचे फ्लो कार्ड.",
        },
        {
          label: 'RO', title: 'RO ट्रेन, फीडपासून रिकव्हरीपर्यंत',
          body: "<strong>RO-1</strong> आणि <strong>RO-2 फ्लो आणि रिकव्हरी</strong> मध्ये फीड, परमिएट आणि रिजेक्ट फ्लोसह रिकव्हरी टक्केवारी आहे — या कालावधीत RO-1 चा फीड <strong>0.99</strong> आणि रिजेक्ट <strong>37.42</strong>, RO-2 बंद होता. <strong>फ्लशिंग आउटलेट फ्लोमीटर</strong> <strong>0.39 KL</strong> दाखवतो.",
          voice: "प्रत्येक आर ओ ट्रेन तिचा फीड, परमिएट, रिजेक्ट आणि रिकव्हरी दाखवते, शेजारी फ्लशिंग आउटलेट फ्लोमीटर.",
        },
        {
          label: 'गुणवत्ता', title: 'संदर्भाच्या तुलनेत गुणवत्ता',
          body: "<strong>वॉटर क्वालिटी पॅरामीटर्स</strong> गेज आहेत, प्रत्येक शीर्षकात संदर्भ लिहिलेला: CASS-1 आणि CASS-2 <strong>DO</strong> (2.6 आणि 5.5), <strong>CASS MLSS</strong> 2004.99 विरुद्ध 2500–3000, <strong>फिल्टर इनलेट pH</strong> 6.4, <strong>फिल्टर इनलेट FRC</strong> 0.13 आणि <strong>UF आउटलेट टर्बिडिटी</strong> 6.2 विरुद्ध &lt;1 NTU. कार्डचे रंग आणि संदर्भ यांमुळे लक्ष देण्यासारखे मूल्य लगेच दिसतात.",
          voice: "गुणवत्ता गेजच्या शीर्षकातच संदर्भ असतो, त्यामुळे लक्ष देण्यासारखे लगेच दिसते — जसे मर्यादेपेक्षा कमी एम एल एस एस, किंवा यू एफ आउटलेट टर्बिडिटी.",
        },
        {
          label: 'RO गुणवत्ता', title: 'RO गुणवत्ता, आणि बायोलॉजी',
          body: "दुसरी ओळ RO ची आहे: <strong>RO फीड कंडक्टिव्हिटी</strong> 511.8, <strong>RO-1</strong> आणि <strong>RO-2 परमिएट कंडक्टिव्हिटी</strong> 210.2 आणि 258.1 विरुद्ध &lt;120, आणि <strong>RO फीड</strong> व <strong>परमिएट pH</strong>. खाली <strong>बायो हेल्थ ट्रॅक</strong> आहे — रेकॉर्ड केलेल्या कालावधीत त्यात डेटा नव्हता.",
          voice: "पुढची ओळ आर ओ ची कंडक्टिव्हिटी आणि पी एच दाखवते. खाली बायो हेल्थ ट्रॅक आहे — या कालावधीत तो रिकामा होता.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, तास आणि ऑटो मोड',
          body: "<strong>इक्विपमेंट रनिंग आणि एनर्जी कंझम्प्शन</strong> मध्ये तीन विजेट शेजारी आहेत: <strong>एनर्जी मीटर 1</strong> आणि <strong>2</strong> चा <strong>एकूण ऊर्जा वापर</strong> (मीटर 2 <strong>3155 kWh</strong> पर्यंत पोहोचला), प्रत्येक पंप, ब्लोअर आणि स्क्रीनचे <strong>रनिंग अवर्स</strong>, आणि <strong>इक्विपमेंट ऑटो स्टेटस</strong>, जिथे <strong>1 म्हणजे ऑटो</strong>.",
          voice: "ऊर्जा, रनिंग अवर्स आणि ऑटो स्टेटस शेजारी — एका नजरेत कळते की काय वापरत आहे, काय चालू आहे, आणि काय ऑटोमध्ये आहे.",
        },
        {
          label: 'मोठे करा', title: 'चार्ट उघडा, प्रत्येक बार वाचा',
          body: "<strong>एक्सपँडेड व्ह्यू</strong> कोणताही चार्ट पूर्ण रुंदीत उघडतो — इथे 26 नोव्हेंबर रात्री 10:29 ते 27 नोव्हेंबर रात्री 9:29 पर्यंतचा तासनिहाय <strong>एकूण ऊर्जा वापर</strong>. लेजेंडवर क्लिक करून मीटर लपवा किंवा दाखवा, ओढून झूम करा, आणि <strong>रीसेट झूम</strong> ने परत या.",
          voice: "कोणताही चार्ट मोठा करून पूर्ण रुंदीत वाचा. लेजेंडमधून मीटर चालू-बंद करा, झूम करा, आणि मग रीसेट करा.",
        },
        {
          label: 'टूल्स', title: 'चार्ट बदला, व्ह्यू जतन करा',
          body: "विजेटवर होव्हर केल्यावर त्याची टूल्स दिसतात: <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong>, <strong>एडिट</strong> आणि <strong>इन्फो</strong>. मेन्यूमधून त्याला <strong>टेबल</strong>, <strong>लाइन ग्राफ</strong> किंवा <strong>बार ग्राफ</strong> मध्ये बदला — इथे रनिंग अवर्स बार ग्राफमध्ये. मग <strong>सेव्ह करंट व्ह्यू</strong> ने <strong>सेव्ह</strong> किंवा <strong>सेव्ह ॲज</strong> करून लेआउट ठेवा.",
          voice: "विजेटवर होव्हर करून डाउनलोड करा, मोठे करा, किंवा टेबल, लाइन किंवा बार ग्राफमध्ये बदला — मग व्ह्यू सेव्ह करा म्हणजे तो तसाच राहील.",
        },
        {
          label: 'स्टेटस', title: 'काय चालले, काय ट्रिप झाले',
          body: "खाली स्क्रोल केल्यावर <strong>रनिंग अवर्स</strong> मध्ये <strong>RAS पंप 1 (CASS बेसिन 1)</strong> <strong>12.08 तास</strong> आणि RAS पंप 2 <strong>4.02 तास</strong> दिसतात, आणि <strong>ऑटो स्टेटस</strong> फिल्टर ब्लोअर व पंप दाखवतो. <strong>इक्विपमेंट ट्रिप स्टेटस</strong>, जिथे <strong>1 म्हणजे ट्रिप</strong>, इथे <strong>फाइन स्क्रीन 2</strong> दाखवतो.",
          voice: "रनिंग अवर्स सांगतात कोणते पंप खरोखर चालले, आणि ट्रिप स्टेटस ट्रिप झालेले दाखवतो — इथे फाइन स्क्रीन दोन.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'साठा आणि वापर',
          body: "<em>साइडबार → <strong>इन्व्हेंटरी</strong>.</em> <strong>इन्व्हेंटरी</strong> <strong>अदाणी मुंबई एअरपोर्ट</strong> मधील प्रत्येक केमिकल आणि कंझ्युमेबलची यादी आहे — <strong>युरिया 75 Kg</strong>, <strong>सोडियम हायपो क्लोराइड 670 Kg</strong>, <strong>SMBS 258 Kg</strong>, <strong>अँटिस्केलंट 293.5 Kg</strong> इत्यादी — साठा, शेवटचा वापर आणि <strong>प्रत्यक्ष</strong> विरुद्ध <strong>अपेक्षित</strong> वापरासह. लाल त्रिकोण लक्ष देण्यासारख्या गोष्टी दाखवतो; वर सर्च आणि फिल्टर आहेत.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरी प्रत्येक केमिकलचा साठा, शेवटचा वापर, आणि अपेक्षितच्या तुलनेत प्रत्यक्ष वापर दाखवते. लाल त्रिकोण लक्ष देण्यासारखे सांगतात.",
        },
        {
          label: 'केमिकल लॉग', title: 'प्रत्येक हालचाल नोंदवलेली',
          body: "<em>साइडबार → <strong>इन्व्हेंटरी</strong> → एखादा आयटम उघडा.</em> <strong>केमिकल लॉग्स</strong> स्टोअर डिटेल्समधून उघडतात: <strong>ऑल ॲसेट</strong> किंवा <strong>अदाणी मुंबई</strong>, <strong>करंट बॅलन्स</strong> (75 kg), <strong>या महिन्याचा</strong> आणि <strong>मागील महिन्याचा वापर</strong>, तारखेची मर्यादा आणि रिमार्क्स व प्रमाणाचे फिल्टर. 27 ऑक्टोबर ते 27 नोव्हेंबर दरम्यान कोणतीही नोंद नव्हती.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा, मग एखादा आयटम निवडा. केमिकल लॉग प्रत्येक डोसिंग आणि वापर नोंदवतात, वर बॅलन्स आणि मासिक वापरासह. या महिन्यात अजून नोंद नव्हती.",
        },
        {
          label: 'इनसाइट्स', title: 'अलार्म, मोजलेले आणि वर्गीकृत',
          body: "<em>साइडबार → <strong>इनसाइट लिस्ट</strong>.</em> <strong>इनसाइट्स</strong> प्लॅटफॉर्मने उठवलेले सर्व मोजते: <strong>6443</strong> इनसाइट्स, <strong>14 ओपन अलार्म</strong>, <strong>6429 बंद</strong> आणि <strong>अचिव्हमेंट्स</strong>. प्रत्येक सांगते काय झाले आणि का महत्त्वाचे — जसे <em>एरेशन टप्प्यात CASS बेसिन-1 चे MLSS 3000 ppm पेक्षा कमी होते</em> — प्राधान्य, ॲसेट आणि प्रकारासह. प्रकार, प्राधान्य किंवा वेळेनुसार फिल्टर करा, किंवा <strong>क्रिएट इनसाइट</strong>.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. इनसाइट्स प्रत्येक अलार्म मोजतात — आत्ता चौदा उघडे आहेत — आणि प्रत्येक समजावतात, जसे एरेशनदरम्यान एम एल एस एस तीन हजारांखाली जाणे.",
        },
        {
          label: 'डेटा इनपुट', title: 'मॅन्युअल रीडिंग, सेन्सरनिहाय',
          body: "<em>साइडबार → <strong>डेटा इनपुट</strong>.</em> <strong>डेटा इनपुट</strong> प्रत्येक मॅन्युअल रीडिंगची यादी आहे — CASS डिस्ट्रिब्युशन चेंबरवर <strong>BOD</strong>, <strong>TSS</strong>, <strong>pH</strong>, <strong>TDS</strong> आणि <strong>COD</strong> इत्यादी — रेंज, वारंवारता, शेवटचे मूल्य आणि स्टेटससह. ॲसेट आणि उपकरणानुसार सर्च किंवा फिल्टर करा, नोंदीची वेळ निवडा, मूल्य लिहा, किंवा एकाच वेळी अनेक जोडण्यासाठी <strong>अपलोड फाइल</strong>.",
          voice: "साइडबारमधून डेटा इनपुट उघडा. डेटा इनपुट प्रत्येक मॅन्युअल रीडिंग तिच्या वारंवारता आणि शेवटच्या मूल्यासह दाखवते. मूल्य लिहा, किंवा फाइल अपलोड करून अनेक एकदम जोडा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'तुमचा प्लांट, लाइव्ह',
          body: "<em>साइडबार → <strong>स्काडाव्ह्यू – अदाणी मुंबई</strong>.</em> <strong>स्काडाव्ह्यू – अदाणी मुंबई</strong> वर्कस्पेस उघडतो, ज्यात प्लांट <strong>LIVE</strong> दिसतो. टाइम बार कोणताही क्षण पुन्हा चालवतो, <strong>सिलेक्ट पेज</strong> जतन केलेल्या व्ह्यूवर नेतो, आणि झूम व मिनीमॅपने कॅनव्हासमध्ये फिरा. प्लांटवर क्लिक करून त्याची प्रोसेस उघडा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. स्काडाव्ह्यू तुमचा प्लांट लाइव्ह दाखवतो. संपूर्ण प्रोसेस उघडण्यासाठी त्यावर क्लिक करा.",
        },
        {
          label: 'प्रोसेस', title: 'सुरुवातीपासून शेवटपर्यंत प्रोसेस',
          body: "प्रोसेस डायग्राम पाण्याला इनलेट आणि <strong>CASS बेसिन</strong> पासून, फिल्टर आणि <strong>UF फीड पंपच्या संप</strong> मधून <strong>UF</strong> आणि <strong>RO</strong> ट्रेनपर्यंत दाखवतो, खाली स्लज हँडलिंग. बारमध्ये <strong>ग्रुप कंट्रोल</strong> आणि <strong>युनिट प्रोसेसेस</strong> आहेत, आणि कोणत्याही भागावर झूम करता येते.",
          voice: "डायग्राम पाण्याला सी ए एस एस बेसिनपासून फिल्ट्रेशन, यू एफ आणि आर ओ पर्यंत दाखवतो. कोणत्याही भागावर झूम करा, किंवा ग्रुप कंट्रोल आणि युनिट प्रोसेसेस वापरा.",
        },
        {
          label: 'टास्क', title: 'टास्क, सोपवलेले आणि ट्रॅक केलेले',
          body: "<em>साइडबार → <strong>टास्क</strong> → <strong>टास्क लिस्ट</strong> किंवा <strong>रोस्टर प्लॅनिंग</strong>.</em> <strong>टास्क</strong> मध्ये <strong>रोस्टर प्लॅनिंग</strong> आणि <strong>टास्क लिस्ट</strong> आहेत. प्रत्येक टास्कसोबत प्लांट, प्राधान्य, असाइनी, स्किल आणि पूर्णतेचा स्टेटस आहे — जसे <em>कार्ट्रिज फीड पंप ऑटो मोडमध्ये चालू आहेत का ते तपासा</em>, उच्च प्राधान्य, ऑपरेटरसाठी. प्लांट, युजर, स्किल किंवा स्टेटसनुसार फिल्टर करा, किंवा <strong>ॲड टास्क</strong>.",
          voice: "साइडबारमधून टास्क उघडा, मग टास्क लिस्ट. टास्क लिस्ट प्रत्येक काम त्याच्या प्राधान्य, स्किल आणि स्टेटससह ट्रॅक करते. फिल्टर करा, किंवा तुमचा स्वतःचा टास्क जोडा.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्लांटच्या झलकेसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>इनसाइट लिस्ट</strong>. नोंदींसाठी <strong>डेटा इनपुट</strong> आणि <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>. करायच्या कामासाठी <strong>टास्क लिस्ट</strong>.",
          voice: "झलकेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी इनसाइट्स, नोंदींसाठी डेटा इनपुट आणि इन्व्हेंटरी, लाइव्ह प्लांटसाठी स्काडाव्ह्यू, आणि कामासाठी टास्क लिस्ट.",
        },
      ],
    },
  },
};

export default lesson;
