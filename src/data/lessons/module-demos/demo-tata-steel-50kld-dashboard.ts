import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-tata-steel-50kld-dashboard`;

/**
 * Demo — Tata Steel UISL 50 KLD, platform tour. (hidden module-demos)
 *
 * Built from the 4:24 recording uploaded 2026-11-28 (Content Studio job
 * b95fa55b, demo_style=overview, no notes). New demo — no earlier one.
 *
 * The recording: the Tata Steel UISL group Dashboard (Map Widget and Tickets,
 * Flow of Each Plant for 50 / 150 / 1000 KLD, Outlet Quality Parameter with
 * an expanded turbidity chart and Choose chart → Table / Bar Graph, Energy
 * Consumption, Automation Status) → side menu → Inventory (All Store / All
 * Asset and per-plant tabs) → Tickets (counters, list, one 50 KLD ticket
 * with its full history and comment box, scrolling the older list) →
 * ScadaView – Tata Steel UISL workspace → the 50 KLD process diagram → menu
 * → Tata Steel UISL 50 KLD Analytics (Plant Summary, Level and Flow with an
 * expanded tank chart, legend toggles, Table / Bar / Line switch and Save
 * Current View, Quality Parameters, Safety and Pressure, Energy Consumption,
 * Equipment Performance and Automation) → granularity and range presets →
 * the range picker (Smart Hours, 12/24 hour, Days / Weeks / Months, Last 6
 * Months, Yesterday).
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo
 * on flat ground, cross-frame patches from neighbouring frames, and in-frame
 * clones of the gap between two cards).
 *
 * Judgement calls:
 *  - The dashboard is the Tata Steel UISL group view (50, 150 and 1000 KLD);
 *    its steps compare the three plants, and the 50 KLD analytics page gets
 *    the in-depth steps, since that is the plant the recording opens.
 *  - The analytics page header and Plant Summary share one frame with two
 *    different highlights (the controls bar only shows at the top).
 *  - The expanded tank chart, legend toggles and Table / Bar / Line switch
 *    are folded into the Level and Flow step — the expand step on the
 *    dashboard already teaches opening a chart.
 *  - Maintenance (under each plant) and Task appear in the menu only, so
 *    they are named, not demonstrated. The 150 KLD and 1000 KLD analytics
 *    pages were never opened.
 *  - The Quality Parameters (Inlet & Outlet) table read "No Data Available"
 *    for every row in the window, and the 50 KLD energy card read 0; the copy
 *    says so rather than inventing values.
 */
// data-paths-applied: every step carries its sidebar path (body + voice)
const lesson: Lesson = {
  id: 'demo-tata-steel-50kld-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 20,
  estimatedMinutes: 3,
  expiresAt: '2026-12-28', // 30 days after the job's upload (2026-11-28) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    map: `${BASE}/map.jpg`,
    flow: `${BASE}/flow.jpg`,
    quality: `${BASE}/quality.jpg`,
    expand: `${BASE}/expand.jpg`,
    energy: `${BASE}/energy.jpg`,
    automation: `${BASE}/automation.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    level: `${BASE}/level.jpg`,
    qualsafety: `${BASE}/qualsafety.jpg`,
    equip: `${BASE}/equip.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9.5%', left: '0%', width: '15.8%', height: '56%' },
      cursor: [
        { at: 0, x: 5, y: 13.4 },
        { at: 0.12, x: 5, y: 20.4 },
        { at: 0.24, x: 4, y: 27.2 },
        { at: 0.36, x: 7, y: 34.2 },
        { at: 0.5, x: 8, y: 41 },
        { at: 0.62, x: 8, y: 47.9 },
        { at: 0.74, x: 8, y: 54.8 },
        { at: 0.88, x: 3, y: 61.7 },
      ],
    },
    // S2 — page controls (analytics page header)
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '10%', left: '1.5%', width: '97%', height: '22.5%' },
      cursor: [
        { at: 0, x: 11, y: 26.2 },
        { at: 0.2, x: 49, y: 26.2 },
        { at: 0.32, x: 58, y: 26.2 },
        { at: 0.44, x: 70, y: 26.2 },
        { at: 0.56, x: 85, y: 26.2 },
        { at: 0.7, x: 80.9, y: 14.6 },
        { at: 0.8, x: 85.9, y: 14.6 },
        { at: 0.9, x: 90.9, y: 14.6 },
      ],
    },
    // S3 — Map Widget and Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'Your plants on a map',
      spotlight: { top: '13%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 27.3, y: 50.5 },
        { at: 0.25, x: 42, y: 15.9 },
        { at: 0.45, x: 62.5, y: 29.6 },
        { at: 0.6, x: 62.5, y: 41.7 },
        { at: 0.75, x: 62.5, y: 66.7 },
        { at: 0.9, x: 61, y: 78.6 },
      ],
    },
    // S4 — Flow of Each Plant
    {
      mode: 'detail', screenshot: 'flow', caption: 'Water in, water out, per plant',
      spotlight: { top: '39.5%', left: '1.5%', width: '96.6%', height: '33.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 53.6 },
        { at: 0.15, x: 25.5, y: 53.6 },
        { at: 0.32, x: 41.8, y: 53.6 },
        { at: 0.47, x: 58, y: 53.6 },
        { at: 0.62, x: 74.2, y: 53.6 },
        { at: 0.77, x: 90.4, y: 53.6 },
        { at: 0.9, x: 77, y: 69.6 },
      ],
    },
    // S5 — Outlet Quality Parameter
    {
      mode: 'detail', screenshot: 'quality', caption: 'Turbidity against its limit',
      spotlight: { top: '31.5%', left: '1.5%', width: '96.6%', height: '68%' },
      cursor: [
        { at: 0, x: 23.4, y: 52 },
        { at: 0.25, x: 22.2, y: 69.5 },
        { at: 0.45, x: 27, y: 78.4 },
        { at: 0.65, x: 59.4, y: 71.4 },
        { at: 0.85, x: 91.8, y: 80.4 },
      ],
    },
    // S6 — expanded chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read any point',
      spotlight: { top: '14.5%', left: '4.9%', width: '90.2%', height: '71.4%' },
      cursor: [
        { at: 0, x: 23.4, y: 33.2 },
        { at: 0.3, x: 69.8, y: 55.8 },
        { at: 0.55, x: 88.8, y: 66.8 },
        { at: 0.8, x: 88.5, y: 17.2 },
      ],
    },
    // S7 — Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, plant by plant',
      spotlight: { top: '39.4%', left: '1.8%', width: '47.7%', height: '33.4%' },
      cursor: [
        { at: 0, x: 9.4, y: 53.6 },
        { at: 0.3, x: 25.5, y: 53.6 },
        { at: 0.55, x: 30.5, y: 69.4 },
        { at: 0.8, x: 41.8, y: 53.6 },
      ],
    },
    // S8 — Automation Status
    {
      mode: 'detail', screenshot: 'automation', caption: 'Auto or manual, pump by pump',
      spotlight: { top: '30.6%', left: '1.5%', width: '96.6%', height: '68.4%' },
      cursor: [
        { at: 0, x: 11, y: 33 },
        { at: 0.2, x: 31.6, y: 42 },
        { at: 0.4, x: 31.6, y: 55.1 },
        { at: 0.6, x: 50, y: 43.7 },
        { at: 0.8, x: 96, y: 74.7 },
      ],
    },
    // S9 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock and consumption',
      spotlight: { top: '18.5%', left: '1.5%', width: '97%', height: '81%' },
      cursor: [
        { at: 0, x: 5.2, y: 21.6 },
        { at: 0.15, x: 15.5, y: 21.6 },
        { at: 0.3, x: 5.2, y: 29.6 },
        { at: 0.45, x: 16.4, y: 29.6 },
        { at: 0.6, x: 10.8, y: 71.1 },
        { at: 0.75, x: 43, y: 71.1 },
        { at: 0.9, x: 89.7, y: 69.6 },
      ],
    },
    // S10 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '18.4%', left: '1.5%', width: '96.6%', height: '33.5%' },
      cursor: [
        { at: 0, x: 14.1, y: 23.5 },
        { at: 0.2, x: 42.2, y: 23.5 },
        { at: 0.4, x: 68, y: 25.5 },
        { at: 0.55, x: 88.3, y: 25.5 },
        { at: 0.75, x: 23.4, y: 46 },
        { at: 0.9, x: 93.1, y: 14.6 },
      ],
    },
    // S11 — one ticket opened
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '12.6%', left: '9.4%', width: '81.2%', height: '75%' },
      cursor: [
        { at: 0, x: 22.7, y: 25.5 },
        { at: 0.2, x: 20.3, y: 47.4 },
        { at: 0.35, x: 21.1, y: 59.5 },
        { at: 0.55, x: 70.3, y: 42.5 },
        { at: 0.75, x: 66.4, y: 72.8 },
        { at: 0.9, x: 86.8, y: 82.5 },
      ],
    },
    // S12 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'All three plants, live',
      spotlight: { top: '35%', left: '5.5%', width: '85.5%', height: '45%' },
      cursor: [
        { at: 0, x: 12, y: 14 },
        { at: 0.25, x: 18.8, y: 57 },
        { at: 0.5, x: 47.2, y: 57 },
        { at: 0.7, x: 78.1, y: 57 },
        { at: 0.88, x: 83, y: 14 },
      ],
    },
    // S13 — 50 KLD process diagram
    {
      mode: 'detail', screenshot: 'process', caption: 'The process, end to end',
      spotlight: { top: '23%', left: '21.5%', width: '57.5%', height: '76%' },
      cursor: [
        { at: 0, x: 27.7, y: 58.7 },
        { at: 0.15, x: 43.2, y: 59.9 },
        { at: 0.3, x: 50.8, y: 58.7 },
        { at: 0.45, x: 57.7, y: 58.7 },
        { at: 0.6, x: 64, y: 58.7 },
        { at: 0.72, x: 68.8, y: 80 },
        { at: 0.85, x: 70.9, y: 18.5 },
        { at: 0.95, x: 79.8, y: 18.5 },
      ],
    },
    // S14 — 50 KLD Analytics, Plant Summary
    {
      mode: 'detail', screenshot: 'controls', caption: 'The 50 KLD plant at a glance',
      spotlight: { top: '40.8%', left: '2%', width: '95.6%', height: '52%' },
      cursor: [
        { at: 0, x: 31.6, y: 75 },
        { at: 0.25, x: 69.5, y: 65.8 },
        { at: 0.45, x: 77.1, y: 53.7 },
        { at: 0.6, x: 88.6, y: 53.7 },
        { at: 0.75, x: 78.1, y: 80.8 },
        { at: 0.9, x: 89.1, y: 79.3 },
      ],
    },
    // S15 — Level and Flow
    {
      mode: 'detail', screenshot: 'level', caption: 'Tank levels and flow',
      spotlight: { top: '31.3%', left: '2%', width: '95.6%', height: '51.7%' },
      cursor: [
        { at: 0, x: 22.3, y: 49.7 },
        { at: 0.2, x: 46.9, y: 54.4 },
        { at: 0.4, x: 60.8, y: 46.3 },
        { at: 0.55, x: 90.6, y: 46.4 },
        { at: 0.75, x: 43.4, y: 35 },
        { at: 0.9, x: 24, y: 33.6 },
      ],
    },
    // S16 — Quality Parameters + Safety and Pressure
    {
      mode: 'detail', screenshot: 'qualsafety', caption: 'Quality, safety and pressure',
      spotlight: { top: '12.2%', left: '2%', width: '95.6%', height: '87.4%' },
      cursor: [
        { at: 0, x: 38.7, y: 46 },
        { at: 0.25, x: 84.4, y: 35 },
        { at: 0.45, x: 19, y: 86.4 },
        { at: 0.6, x: 37.5, y: 90 },
        { at: 0.75, x: 67.6, y: 90 },
        { at: 0.9, x: 93, y: 98 },
      ],
    },
    // S17 — Equipment Performance and Automation
    {
      mode: 'detail', screenshot: 'equip', caption: 'Equipment, hour by hour',
      spotlight: { top: '46.6%', left: '2%', width: '95.6%', height: '51.8%' },
      cursor: [
        { at: 0, x: 15.6, y: 18.7 },
        { at: 0.2, x: 13.3, y: 68 },
        { at: 0.4, x: 37.5, y: 54.8 },
        { at: 0.55, x: 47.8, y: 87.6 },
        { at: 0.72, x: 61.7, y: 76.5 },
        { at: 0.88, x: 86, y: 79.4 },
      ],
    },
    // S18 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6.3%', left: '14.2%', width: '71.6%', height: '86.4%' },
      cursor: [
        { at: 0, x: 39.8, y: 16.2 },
        { at: 0.15, x: 56.9, y: 22.8 },
        { at: 0.28, x: 63.6, y: 22.8 },
        { at: 0.42, x: 31.3, y: 31.3 },
        { at: 0.55, x: 18.4, y: 43.5 },
        { at: 0.68, x: 19, y: 65.3 },
        { at: 0.8, x: 50, y: 57.3 },
        { at: 0.92, x: 77.7, y: 86 },
      ],
    },
    // S19 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9.5%', left: '0%', width: '15.8%', height: '56%' },
      cursor: [
        { at: 0, x: 5, y: 13.4 },
        { at: 0.2, x: 4, y: 27.2 },
        { at: 0.4, x: 5, y: 20.4 },
        { at: 0.55, x: 7, y: 34.2 },
        { at: 0.75, x: 8, y: 41 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Tata Steel UISL 50 KLD,<br><em>the whole plant in one place.</em>',
      subtitle:
        'A quick tour of your platform — the group dashboard, inventory, tickets, ScadaView and the 50 KLD analytics page — and how to move between them.',
      chapter: 'Demo · Tata Steel UISL 50 KLD',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "Open the sidebar with the <strong>menu icon (☰)</strong>. Its entries, top to bottom: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — each plant expands to <strong>Maintenance</strong> and its <strong>Analytics</strong> page, e.g. <strong>Tata Steel UISL 50 KLD Analytics</strong> — and <strong>Task</strong>.",
          voice: "Open the sidebar with the menu icon: Dashboard, Inventory, Tickets, ScadaView, then each Tata Steel plant with its Analytics and Maintenance, and Task.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "<em>Sidebar → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> Every page shares one bar: the <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "Open the sidebar, then Tata Steel fifty K L D, then Analytics. On every page, the page selector, granularity and date range drive all the widgets. Refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Your plants on a map',
          body: "<em>Sidebar → Dashboard.</em> The <strong>Dashboard</strong> opens on <strong>Map Widget and Tickets</strong>. The map pins your Tata Steel UISL plants with their score — here <strong>1.3</strong> — and can switch metric, like <strong>Outlet Turbidity</strong>. Beside it, the <strong>Ticket Widget</strong> lists recent issues by plant, like <em>Any of the Reactor feed pump in Manual mode</em> at the 50 KLD plant.",
          voice: "From the sidebar, open Dashboard. The dashboard opens on a map of your plants, next to the latest tickets for each one.",
        },
        {
          label: 'Flow', title: 'Water in, water out, per plant',
          body: "<em>Sidebar → Dashboard.</em> <strong>Flow of Each Plant</strong> puts all three side by side for the last day: <strong>50 KLD</strong> inlet <strong>42.91</strong> and outlet <strong>56.99 KL</strong>; <strong>150 KLD</strong> <strong>97.13</strong> and <strong>90.38</strong>; <strong>1000 KLD</strong> <strong>1004</strong> and <strong>1007.32</strong>. Each card shows its window and the change against the previous one.",
          voice: "In the sidebar's Dashboard, flow cards put inlet and outlet for all three plants side by side, each with its change from the last period.",
        },
        {
          label: 'Quality', title: 'Turbidity against its limit',
          body: "<em>Sidebar → Dashboard.</em> <strong>Outlet Quality Parameter</strong> charts outlet turbidity for each plant against its <strong>&lt;10 NTU</strong> reference — green is inside the limit, red above it. The 50 KLD plant ends at <strong>1.34 NTU</strong> after a brief rise in the afternoon; 150 KLD reads <strong>3.97</strong> and 1000 KLD <strong>0.71</strong>.",
          voice: "In the sidebar's Dashboard, turbidity charts are shaded against the ten N T U limit. All three plants stay well inside it.",
        },
        {
          label: 'Expand', title: 'Open a chart, read any point',
          body: "<em>Sidebar → Dashboard.</em> <strong>Expand</strong> any widget to read it full size — here the <strong>50 KLD Outlet Turbidity</strong> over 24 hours. Hover a point for its value, drag to zoom, and <strong>Reset Zoom</strong> returns. The widget menu also switches a chart to a <strong>Table</strong> or <strong>Bar Graph</strong>.",
          voice: "In the sidebar's Dashboard, expand any chart to read each point and zoom in, or switch it to a table or bar graph.",
        },
        {
          label: 'Energy', title: 'Energy, plant by plant',
          body: "<em>Sidebar → Dashboard.</em> <strong>Energy Consumption</strong> gives each plant its kWh per day: <strong>150 KLD</strong> used <strong>91.21</strong>, down <strong>19%</strong> on the previous day, while the <strong>50 KLD</strong> and <strong>1000 KLD</strong> cards read <strong>0</strong> in this window.",
          voice: "In the sidebar's Dashboard, energy cards give each plant's daily consumption and its change — here the one-fifty K L D used about ninety-one units.",
        },
        {
          label: 'Automation', title: 'Auto or manual, pump by pump',
          body: "<em>Sidebar → Dashboard.</em> <strong>Automation Status</strong> lists every pump and blower with <strong>1 = AUTO</strong>: at the 50 KLD plant, Raw Sewage Lifting Pump-2, Air Blower-1, the filter feed, TWT transfer and chlorine dosing pumps run on auto, while Lifting Pump-1 and Air Blower-2 read <strong>0</strong> — manual.",
          voice: "In the sidebar's Dashboard, automation status shows which pumps and blowers run on auto. A zero means manual — worth a look.",
        },
        {
          label: 'Inventory', title: 'Stock and consumption',
          body: "<em>Sidebar → Inventory.</em> <strong>Inventory</strong> has tabs for <strong>All Store</strong> and each Tata Jusco store, and for <strong>All Asset</strong> and each plant. Every chemical — <strong>Chlorine Balance</strong>, <strong>Urea</strong>, <strong>DAP</strong> — shows its store, <strong>Stock Available</strong> (chlorine <strong>45 Kg</strong>), <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> use. A warning icon flags items that need attention.",
          voice: "From the sidebar, open Inventory. Inventory tracks each chemical's stock and use, actual against expected, store by store and plant by plant.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "<em>Sidebar → Tickets.</em> <strong>Tickets</strong> counts <strong>14 open</strong> (14 overdue, 14 escalated) and <strong>61 closed</strong>, split by category — 11 open Process and 1 Electrical. Each ticket shows its tags (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), created time, category and plant. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Tickets counts open and closed issues by category. Each one shows its tags, its plant and its escalation level.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "<em>Sidebar → Tickets → click a ticket.</em> A ticket opens with its plant — <strong>Tata Steel UISL 50 KLD</strong> — the <strong>Problem</strong>, <em>Any of the Reactor feed pump in Manual mode</em>, and the <strong>Description</strong>: <em>Check the pump and report to client and Supervisor</em>. The <strong>History</strong> records each step, from overdue to Escalation Level 3; add a comment, or <strong>Resolve</strong> it.",
          voice: "In the sidebar's Tickets, click any ticket. Each ticket keeps the problem, what to do, and a history of every escalation. Comment on it, then resolve it.",
        },
        {
          label: 'ScadaView', title: 'All three plants, live',
          body: "<em>Sidebar → ScadaView - Tata Steel UISL.</em> <strong>ScadaView – Tata Steel UISL</strong> shows <strong>50 KLD</strong>, <strong>150 KLD</strong> and <strong>1000 KLD</strong> on one <strong>LIVE</strong> canvas. Pick a time and press <strong>play</strong> to replay it; click a plant to open its process.",
          voice: "From the sidebar, open ScadaView. ScadaView puts all three plants on one live canvas. Click a plant to open its process.",
        },
        {
          label: 'Process', title: 'The process, end to end',
          body: "<em>Sidebar → ScadaView - Tata Steel UISL → Tata Steel UISL 50 KLD.</em> <strong>Tata Steel UISL 50 KLD</strong> opens as a live process diagram — grit and bar screen chambers, oil and grease trap, equalization tank, <strong>MBBR-1</strong> and <strong>MBBR-2</strong>, tube settler, chlorine contact tank, hypo dosing, the <strong>ACF</strong> and <strong>MGF</strong> filters and the treated water tank. Use <strong>Group Control</strong>, <strong>Unit Processes</strong> and <strong>Set as Default</strong>.",
          voice: "In the sidebar's ScadaView, click the fifty K L D plant. The fifty K L D opens as a live process diagram, from the grit chamber through the M B B R tanks to the filters.",
        },
        {
          label: 'Analytics', title: 'The 50 KLD plant at a glance',
          body: "<em>Sidebar → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>Tata Steel UISL 50 KLD Analytics</strong> opens on <strong>Plant Summary</strong>: outlet turbidity ending at <strong>1.37 NTU</strong>, <strong>Energy Consumption</strong> per day, and tiles for <strong>STP Inlet</strong> <strong>43 m³</strong>, <strong>STP Outlet</strong> <strong>57 m³</strong>, <strong>Hydraulic Efficiency</strong> <strong>89.64%</strong> and <strong>Energy per KL</strong>.",
          voice: "From the sidebar, open Tata Steel fifty K L D, then Analytics. The fifty K L D analytics page opens on its summary — inlet, outlet, and hydraulic efficiency near ninety percent.",
        },
        {
          label: 'Level & flow', title: 'Tank levels and flow',
          body: "<em>Sidebar → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>Level and Flow</strong> charts <strong>Level of Tanks</strong> — EQT <strong>3.39 m</strong>, CCT <strong>0.54</strong>, TWT <strong>0.24</strong> — beside the <strong>Volume of water present in each tank</strong> (equalization <strong>20.17 KL</strong> of 25) and hourly <strong>Inlet</strong> and <strong>Outlet Flow</strong>. Expand a chart and click legend items to hide a series, switch it to a <strong>Table</strong> or <strong>Line Graph</strong>, and <strong>Save Current View</strong> to keep it.",
          voice: "In the sidebar's fifty K L D Analytics, level and flow show each tank's level and volume with hourly inlet and outlet flow. Switch any chart to a table, then save the view.",
        },
        {
          label: 'Quality & safety', title: 'Quality, safety and pressure',
          body: "<em>Sidebar → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>Quality Parameters</strong> pairs outlet turbidity with the <strong>Inlet &amp; Outlet</strong> table — MBBR DO, pH and SV30, outlet pH, TDS and FRC — which showed <strong>No Data Available</strong> in this window. <strong>Safety and Pressure</strong> follows: <strong>Blower Header Pressure</strong> (ref &lt;0.5 kg/cm²), <strong>MGF and ACF Inlet Pressure</strong>, <strong>Delta Pressure</strong> (ref &lt;0.7) and <strong>Bar Screen Choking %</strong>.",
          voice: "In the sidebar's fifty K L D Analytics, the quality table and the safety charts follow —blower header pressure, filter inlet pressure, delta pressure and bar screen choking.",
        },
        {
          label: 'Equipment', title: 'Equipment, hour by hour',
          body: "<em>Sidebar → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>Equipment Performance and Automation</strong> charts ON/OFF status for lifting, filter feed, dosing and transfer pumps and the blowers, then <strong>Equipment Running Hours</strong> — Lifting Pump-2 <strong>7.08</strong>, Filter Feed Pump-2 <strong>7.53</strong>, TWT Transfer Pump-1 <strong>2.35</strong> — with <strong>Auto Manual status</strong> and <strong>Trip Status</strong>.",
          voice: "In the sidebar's fifty K L D Analytics, equipment shows when each pump ran, its running hours, auto or manual status, and any trips.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "<em>Sidebar → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics → From / To range.</em> Granularity switches between <strong>Hours</strong> and <strong>Days</strong>, and presets run from <strong>Today</strong> to <strong>Last 30 Days</strong> — over <strong>Last 10 Days</strong> the plant took <strong>822 m³</strong> in and sent <strong>782 m³</strong> out. The range picker adds <strong>Last 3</strong> and <strong>6 Months</strong>, <strong>Custom</strong> dates, a <strong>12 / 24 Hour</strong> clock and <strong>Smart Hours</strong>; <strong>Apply Selection</strong> redraws every chart.",
          voice: "On the Analytics page from the sidebar, open the date range. Pick a preset or custom dates. Granularity follows the window, and apply selection redraws every chart.",
        },
        {
          label: 'Wrap-up', title: 'Which page for which job',
          body: "<em>Every page is in the sidebar.</em> The <strong>Dashboard</strong> for all three plants at a glance. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemicals. <strong>ScadaView</strong> for the live process. Each plant's <strong>Analytics</strong> for unit-by-unit trends.",
          voice: "From the sidebar: the dashboard for a glance, tickets for what needs attention, inventory for chemicals, ScadaView live, and each plant's analytics.",
        },
      ],
    },
    hi: {
      title: 'टाटा स्टील UISL 50 KLD,<br><em>पूरा प्लांट एक जगह।</em>',
      subtitle:
        'आपके प्लैटफ़ॉर्म का छोटा टूर — ग्रुप डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और 50 KLD एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · टाटा स्टील UISL 50 KLD',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेनू दूर',
          body: "<strong>मेनू आइकन (☰)</strong> से साइडबार खोलें। ऊपर से नीचे इसकी एंट्री: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — हर प्लांट खुलकर <strong>Maintenance</strong> और अपना <strong>Analytics</strong> पेज दिखाता है, जैसे <strong>Tata Steel UISL 50 KLD Analytics</strong> — और <strong>Task</strong>।",
          voice: "मेनू आइकन से साइडबार खोलें: डैशबोर्ड, इन्वेंटरी, टिकट्स, स्काडाव्यू, फिर हर टाटा स्टील प्लांट अपने एनालिटिक्स और मेंटेनेंस के साथ, और टास्क।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> तारीख़ें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "साइडबार खोलें, फिर टाटा स्टील पचास के एल डी, फिर एनालिटिक्स। हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख़ की रेंज सभी विजेट चलाते हैं। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'मैप पर आपके प्लांट',
          body: "<em>साइडबार → Dashboard.</em> <strong>डैशबोर्ड</strong> <strong>मैप विजेट और टिकट</strong> पर खुलता है। मैप आपके टाटा स्टील UISL प्लांट उनके स्कोर के साथ दिखाता है — यहाँ <strong>1.3</strong> — और मेट्रिक बदल सकता है, जैसे <strong>आउटलेट टर्बिडिटी</strong>। बगल में <strong>टिकट विजेट</strong> प्लांट के हिसाब से हाल की समस्याएँ दिखाता है, जैसे 50 KLD प्लांट पर <em>कोई रिएक्टर फ़ीड पंप मैनुअल मोड में है</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। डैशबोर्ड आपके प्लांट के मैप पर खुलता है, और साथ में हर प्लांट के ताज़ा टिकट।",
        },
        {
          label: 'फ़्लो', title: 'हर प्लांट का पानी अंदर, पानी बाहर',
          body: "<em>साइडबार → Dashboard.</em> <strong>हर प्लांट का फ़्लो</strong> पिछले दिन के लिए तीनों को साथ रखता है: <strong>50 KLD</strong> इनलेट <strong>42.91</strong> और आउटलेट <strong>56.99 KL</strong>; <strong>150 KLD</strong> <strong>97.13</strong> और <strong>90.38</strong>; <strong>1000 KLD</strong> <strong>1004</strong> और <strong>1007.32</strong>। हर कार्ड अपनी अवधि और पिछली अवधि से बदलाव दिखाता है।",
          voice: "साइडबार के डैशबोर्ड पर, फ़्लो कार्ड तीनों प्लांट का इनलेट और आउटलेट साथ दिखाते हैं, हर एक पिछली अवधि से बदलाव के साथ।",
        },
        {
          label: 'क्वालिटी', title: 'सीमा के सामने टर्बिडिटी',
          body: "<em>साइडबार → Dashboard.</em> <strong>आउटलेट क्वालिटी पैरामीटर</strong> हर प्लांट की आउटलेट टर्बिडिटी उसके <strong>&lt;10 NTU</strong> संदर्भ के सामने दिखाता है — हरा सीमा के अंदर, लाल ऊपर। 50 KLD प्लांट दोपहर की थोड़ी बढ़त के बाद <strong>1.34 NTU</strong> पर ख़त्म होता है; 150 KLD <strong>3.97</strong> और 1000 KLD <strong>0.71</strong> पढ़ता है।",
          voice: "साइडबार के डैशबोर्ड पर, टर्बिडिटी चार्ट दस एन टी यू की सीमा के साथ रंगे हैं। तीनों प्लांट इसके काफ़ी अंदर हैं।",
        },
        {
          label: 'एक्सपैंड', title: 'चार्ट खोलें, हर पॉइंट पढ़ें',
          body: "<em>साइडबार → Dashboard.</em> किसी भी विजेट को <strong>एक्सपैंड</strong> करके पूरे आकार में पढ़ें — यहाँ 24 घंटे की <strong>50 KLD आउटलेट टर्बिडिटी</strong>। किसी पॉइंट पर होवर करें तो उसकी वैल्यू दिखती है, ड्रैग करके ज़ूम करें, और <strong>रीसेट ज़ूम</strong> वापस लाता है। विजेट मेनू चार्ट को <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में भी बदलता है।",
          voice: "साइडबार के डैशबोर्ड पर, कोई भी चार्ट एक्सपैंड करके हर पॉइंट पढ़ें और ज़ूम करें, या उसे टेबल या बार ग्राफ़ में बदलें।",
        },
        {
          label: 'ऊर्जा', title: 'प्लांट-दर-प्लांट ऊर्जा',
          body: "<em>साइडबार → Dashboard.</em> <strong>एनर्जी कंज़म्प्शन</strong> हर प्लांट का प्रति दिन kWh देता है: <strong>150 KLD</strong> ने <strong>91.21</strong> इस्तेमाल किया, पिछले दिन से <strong>19%</strong> कम, जबकि <strong>50 KLD</strong> और <strong>1000 KLD</strong> के कार्ड इस अवधि में <strong>0</strong> पढ़ते हैं।",
          voice: "साइडबार के डैशबोर्ड पर, एनर्जी कार्ड हर प्लांट की रोज़ की खपत और उसका बदलाव देते हैं — यहाँ एक सौ पचास के एल डी ने लगभग इक्यानवे यूनिट इस्तेमाल किए।",
        },
        {
          label: 'ऑटोमेशन', title: 'हर पंप — ऑटो या मैनुअल',
          body: "<em>साइडबार → Dashboard.</em> <strong>ऑटोमेशन स्टेटस</strong> हर पंप और ब्लोअर को <strong>1 = ऑटो</strong> के साथ दिखाता है: 50 KLD प्लांट पर रॉ सीवेज लिफ़्टिंग पंप-2, एयर ब्लोअर-1, फ़िल्टर फ़ीड, TWT ट्रांसफ़र और क्लोरीन डोज़िंग पंप ऑटो पर हैं, जबकि लिफ़्टिंग पंप-1 और एयर ब्लोअर-2 <strong>0</strong> — मैनुअल — पढ़ते हैं।",
          voice: "साइडबार के डैशबोर्ड पर, ऑटोमेशन स्टेटस बताता है कि कौन से पंप और ब्लोअर ऑटो पर हैं। शून्य मतलब मैनुअल — इसे देखना चाहिए।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक और खपत',
          body: "<em>साइडबार → Inventory.</em> <strong>इन्वेंटरी</strong> में <strong>ऑल स्टोर</strong> और हर टाटा जुस्को स्टोर के टैब हैं, और <strong>ऑल एसेट</strong> व हर प्लांट के। हर केमिकल — <strong>क्लोरीन बैलेंस</strong>, <strong>यूरिया</strong>, <strong>DAP</strong> — अपना स्टोर, <strong>उपलब्ध स्टॉक</strong> (क्लोरीन <strong>45 Kg</strong>), <strong>आख़िरी खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> इस्तेमाल दिखाता है। चेतावनी आइकन ध्यान देने वाली चीज़ें बताता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी हर केमिकल का स्टॉक और इस्तेमाल दिखाती है, अपेक्षित के सामने वास्तविक, स्टोर और प्लांट के हिसाब से।",
        },
        {
          label: 'टिकट', title: 'गिने और छाँटे हुए टिकट',
          body: "<em>साइडबार → Tickets.</em> <strong>टिकट</strong> <strong>14 खुले</strong> (14 ओवरड्यू, 14 एस्केलेटेड) और <strong>61 बंद</strong> गिनता है, कैटेगरी के हिसाब से — 11 खुले प्रोसेस और 1 इलेक्ट्रिकल। हर टिकट अपने टैग (<em>ऑटोमैटिक</em>, <em>ओवरड्यू</em>, <em>एस्केलेशन लेवल 3</em>), बनने का समय, कैटेगरी और प्लांट दिखाता है। <strong>नया टिकट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट्स खोलें। टिकट खुली और बंद समस्याएँ कैटेगरी के हिसाब से गिनता है। हर एक अपने टैग, प्लांट और एस्केलेशन लेवल दिखाता है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "<em>साइडबार → Tickets → किसी टिकट पर क्लिक.</em> टिकट अपने प्लांट — <strong>टाटा स्टील UISL 50 KLD</strong> — <strong>समस्या</strong>, <em>कोई रिएक्टर फ़ीड पंप मैनुअल मोड में है</em>, और <strong>विवरण</strong> के साथ खुलता है: <em>पंप जाँचें और क्लाइंट व सुपरवाइज़र को बताएँ</em>। <strong>हिस्ट्री</strong> हर कदम दर्ज करती है, ओवरड्यू से एस्केलेशन लेवल 3 तक; कमेंट जोड़ें, या उसे <strong>रिज़ॉल्व</strong> करें।",
          voice: "साइडबार के टिकट्स में, किसी भी टिकट पर क्लिक करें। हर टिकट में समस्या, क्या करना है, और हर एस्केलेशन की हिस्ट्री रहती है। उस पर कमेंट करें, फिर रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'तीनों प्लांट, लाइव',
          body: "<em>साइडबार → ScadaView - Tata Steel UISL.</em> <strong>स्काडाव्यू – टाटा स्टील UISL</strong> <strong>50 KLD</strong>, <strong>150 KLD</strong> और <strong>1000 KLD</strong> को एक <strong>लाइव</strong> कैनवास पर दिखाता है। कोई समय चुनें और दोबारा चलाने के लिए <strong>प्ले</strong> दबाएँ; प्रोसेस खोलने के लिए प्लांट पर क्लिक करें।",
          voice: "साइडबार से स्काडाव्यू खोलें। स्काडाव्यू तीनों प्लांट को एक लाइव कैनवास पर रखता है। प्रोसेस खोलने के लिए किसी प्लांट पर क्लिक करें।",
        },
        {
          label: 'प्रोसेस', title: 'शुरू से आख़िर तक प्रोसेस',
          body: "<em>साइडबार → ScadaView - Tata Steel UISL → Tata Steel UISL 50 KLD.</em> <strong>टाटा स्टील UISL 50 KLD</strong> लाइव प्रोसेस डायग्राम के रूप में खुलता है — ग्रिट और बार स्क्रीन चैंबर, ऑयल एंड ग्रीस ट्रैप, इक्वलाइज़ेशन टैंक, <strong>MBBR-1</strong> और <strong>MBBR-2</strong>, ट्यूब सेटलर, क्लोरीन कॉन्टैक्ट टैंक, हाइपो डोज़िंग, <strong>ACF</strong> और <strong>MGF</strong> फ़िल्टर और ट्रीटेड वॉटर टैंक। <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong> और <strong>डिफ़ॉल्ट सेट करें</strong> का इस्तेमाल करें।",
          voice: "साइडबार के स्काडाव्यू में, पचास के एल डी प्लांट पर क्लिक करें। पचास के एल डी एक लाइव प्रोसेस डायग्राम के रूप में खुलता है, ग्रिट चैंबर से एम बी बी आर टैंक होते हुए फ़िल्टर तक।",
        },
        {
          label: 'एनालिटिक्स', title: '50 KLD प्लांट एक नज़र में',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>टाटा स्टील UISL 50 KLD एनालिटिक्स</strong> <strong>प्लांट समरी</strong> पर खुलता है: आउटलेट टर्बिडिटी <strong>1.37 NTU</strong> पर ख़त्म, प्रति दिन <strong>एनर्जी कंज़म्प्शन</strong>, और <strong>STP इनलेट</strong> <strong>43 m³</strong>, <strong>STP आउटलेट</strong> <strong>57 m³</strong>, <strong>हाइड्रॉलिक एफ़िशिएंसी</strong> <strong>89.64%</strong> और <strong>प्रति KL ऊर्जा</strong> की टाइलें।",
          voice: "साइडबार से टाटा स्टील पचास के एल डी, फिर एनालिटिक्स खोलें। पचास के एल डी का एनालिटिक्स पेज अपनी समरी पर खुलता है — इनलेट, आउटलेट, और लगभग नब्बे प्रतिशत हाइड्रॉलिक एफ़िशिएंसी।",
        },
        {
          label: 'लेवल व फ़्लो', title: 'टैंक लेवल और फ़्लो',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>लेवल एंड फ़्लो</strong> <strong>टैंकों का लेवल</strong> दिखाता है — EQT <strong>3.39 m</strong>, CCT <strong>0.54</strong>, TWT <strong>0.24</strong> — साथ में <strong>हर टैंक में पानी की मात्रा</strong> (इक्वलाइज़ेशन 25 में से <strong>20.17 KL</strong>) और घंटेवार <strong>इनलेट</strong> व <strong>आउटलेट फ़्लो</strong>। चार्ट एक्सपैंड करें, लेजेंड पर क्लिक कर सीरीज़ छिपाएँ, उसे <strong>टेबल</strong> या <strong>लाइन ग्राफ़</strong> में बदलें, और <strong>करंट व्यू सेव करें</strong>।",
          voice: "साइडबार के पचास के एल डी एनालिटिक्स में, लेवल और फ़्लो हर टैंक का लेवल और मात्रा, घंटेवार इनलेट और आउटलेट फ़्लो के साथ दिखाते हैं। किसी भी चार्ट को टेबल में बदलें, फिर व्यू सेव करें।",
        },
        {
          label: 'क्वालिटी व सुरक्षा', title: 'क्वालिटी, सुरक्षा और प्रेशर',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>क्वालिटी पैरामीटर</strong> आउटलेट टर्बिडिटी को <strong>इनलेट और आउटलेट</strong> टेबल के साथ रखता है — MBBR DO, pH और SV30, आउटलेट pH, TDS और FRC — जो इस अवधि में <strong>डेटा उपलब्ध नहीं</strong> दिखाता है। फिर <strong>सेफ़्टी एंड प्रेशर</strong>: <strong>ब्लोअर हेडर प्रेशर</strong> (संदर्भ &lt;0.5 kg/cm²), <strong>MGF और ACF इनलेट प्रेशर</strong>, <strong>डेल्टा प्रेशर</strong> (संदर्भ &lt;0.7) और <strong>बार स्क्रीन चोकिंग %</strong>।",
          voice: "साइडबार के पचास के एल डी एनालिटिक्स में, इसके बाद क्वालिटी टेबल और सुरक्षा चार्ट आते हैं — ब्लोअर हेडर प्रेशर, फ़िल्टर इनलेट प्रेशर, डेल्टा प्रेशर और बार स्क्रीन चोकिंग।",
        },
        {
          label: 'उपकरण', title: 'घंटे-दर-घंटे उपकरण',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>इक्विपमेंट परफ़ॉर्मेंस एंड ऑटोमेशन</strong> लिफ़्टिंग, फ़िल्टर फ़ीड, डोज़िंग और ट्रांसफ़र पंपों और ब्लोअरों का ON/OFF स्टेटस दिखाता है, फिर <strong>इक्विपमेंट रनिंग आवर्स</strong> — लिफ़्टिंग पंप-2 <strong>7.08</strong>, फ़िल्टर फ़ीड पंप-2 <strong>7.53</strong>, TWT ट्रांसफ़र पंप-1 <strong>2.35</strong> — साथ में <strong>ऑटो मैनुअल स्टेटस</strong> और <strong>ट्रिप स्टेटस</strong>।",
          voice: "साइडबार के पचास के एल डी एनालिटिक्स में, उपकरण सेक्शन बताता है कि हर पंप कब चला, उसके रनिंग आवर्स, ऑटो या मैनुअल स्टेटस, और कोई ट्रिप।",
        },
        {
          label: 'रेंज', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics → से / तक रेंज.</em> ग्रैन्युलैरिटी <strong>घंटे</strong> और <strong>दिन</strong> के बीच बदलती है, और प्रीसेट <strong>आज</strong> से <strong>पिछले 30 दिन</strong> तक हैं — <strong>पिछले 10 दिन</strong> में प्लांट ने <strong>822 m³</strong> लिया और <strong>782 m³</strong> बाहर भेजा। रेंज पिकर में <strong>पिछले 3</strong> और <strong>6 महीने</strong>, <strong>कस्टम</strong> तारीख़ें, <strong>12 / 24 घंटे</strong> की घड़ी और <strong>स्मार्ट आवर्स</strong> भी हैं; <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है।",
          voice: "साइडबार के एनालिटिक्स पेज पर, तारीख़ की रेंज खोलें। प्रीसेट या कस्टम तारीख़ें चुनें। ग्रैन्युलैरिटी अवधि के हिसाब से चलती है, और अप्लाई सिलेक्शन हर चार्ट दोबारा बनाता है।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "<em>हर पेज साइडबार में है.</em> तीनों प्लांट की झलक के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली चीज़ों के लिए <strong>टिकट</strong>। केमिकल के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। यूनिट-दर-यूनिट ट्रेंड के लिए हर प्लांट का <strong>एनालिटिक्स</strong>।",
          voice: "साइडबार से: झलक के लिए डैशबोर्ड, ज़रूरी चीज़ों के लिए टिकट, केमिकल के लिए इन्वेंटरी, लाइव स्काडाव्यू, और हर प्लांट का एनालिटिक्स।",
        },
      ],
    },
    ta: {
      title: 'டாடா ஸ்டீல் UISL 50 KLD,<br><em>முழு ஆலையும் ஒரே இடத்தில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் விரைவான சுற்றுலா — குழு டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் 50 KLD அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படிச் செல்வது.',
      chapter: 'டெமோ · டாடா ஸ்டீல் UISL 50 KLD',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாம், ஒரு மெனு தூரத்தில்',
          body: "<strong>மெனு ஐகான் (☰)</strong> மூலம் சைட்பாரைத் திறக்கவும். மேலிருந்து கீழ் அதன் பதிவுகள்: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — ஒவ்வொரு ஆலையும் விரிந்து <strong>Maintenance</strong> மற்றும் அதன் <strong>Analytics</strong> பக்கத்தைக் காட்டும், எ.கா. <strong>Tata Steel UISL 50 KLD Analytics</strong> — மற்றும் <strong>Task</strong>.",
          voice: "மெனு ஐகானால் சைட்பாரைத் திறக்கவும்: டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்ஸ், ஸ்காடாவியூ, பிறகு ஒவ்வொரு டாடா ஸ்டீல் ஆலையும் அதன் அனலிட்டிக்ஸ், மெயின்டனன்ஸுடன், மற்றும் டாஸ்க்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "<em>சைட்பார் → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கம்</strong> தேர்வி, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணிநேரம்</strong>), முன்னமைவு <strong>கடந்த 24 மணிநேரம்</strong>, <strong>இருந்து</strong> / <strong>வரை</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>புதுப்பி</strong>, <strong>பதிவிறக்கம்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "சைட்பாரைத் திறந்து, டாடா ஸ்டீல் ஐம்பது கே எல் டி, பிறகு அனலிட்டிக்ஸ். ஒவ்வொரு பக்கத்திலும், பக்கத் தேர்வி, கிரானுலாரிட்டி, தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. புதுப்பி, பதிவிறக்கம், அமைப்புகள் மேல் வலதுபுறம்.",
        },
        {
          label: 'வரைபடம்', title: 'வரைபடத்தில் உங்கள் ஆலைகள்',
          body: "<em>சைட்பார் → Dashboard.</em> <strong>டாஷ்போர்டு</strong> <strong>மேப் விட்ஜெட் மற்றும் டிக்கெட்டுகள்</strong> உடன் திறக்கிறது. வரைபடம் உங்கள் டாடா ஸ்டீல் UISL ஆலைகளை அவற்றின் மதிப்பெண்ணுடன் காட்டுகிறது — இங்கே <strong>1.3</strong> — <strong>அவுட்லெட் டர்பிடிட்டி</strong> போன்ற அளவீட்டுக்கு மாறலாம். அருகில் <strong>டிக்கெட் விட்ஜெட்</strong> ஆலை வாரியாக சமீபத்திய பிரச்சனைகளைப் பட்டியலிடுகிறது, 50 KLD ஆலையில் <em>ரியாக்டர் ஃபீட் பம்ப் ஏதேனும் மேனுவல் மோடில் உள்ளது</em> போல.",
          voice: "சைட்பாரில் டாஷ்போர்டைத் திறக்கவும். டாஷ்போர்டு உங்கள் ஆலைகளின் வரைபடத்துடன், ஒவ்வொன்றின் சமீபத்திய டிக்கெட்டுகளுடன் திறக்கிறது.",
        },
        {
          label: 'ஓட்டம்', title: 'ஒவ்வொரு ஆலையிலும் நீர் உள்ளே, வெளியே',
          body: "<em>சைட்பார் → Dashboard.</em> <strong>ஒவ்வொரு ஆலையின் ஓட்டம்</strong> கடந்த நாளுக்கு மூன்றையும் அருகருகே வைக்கிறது: <strong>50 KLD</strong> இன்லெட் <strong>42.91</strong>, அவுட்லெட் <strong>56.99 KL</strong>; <strong>150 KLD</strong> <strong>97.13</strong>, <strong>90.38</strong>; <strong>1000 KLD</strong> <strong>1004</strong>, <strong>1007.32</strong>. ஒவ்வொரு கார்டும் அதன் காலத்தையும் முந்தையதிலிருந்து மாற்றத்தையும் காட்டுகிறது.",
          voice: "சைட்பாரின் டாஷ்போர்டில், ஓட்ட கார்டுகள் மூன்று ஆலைகளின் இன்லெட், அவுட்லெட்டை அருகருகே, கடந்த காலத்திலிருந்து மாற்றத்துடன் காட்டுகின்றன.",
        },
        {
          label: 'தரம்', title: 'வரம்புக்கு எதிராக டர்பிடிட்டி',
          body: "<em>சைட்பார் → Dashboard.</em> <strong>அவுட்லெட் தர அளவுரு</strong> ஒவ்வொரு ஆலையின் அவுட்லெட் டர்பிடிட்டியை அதன் <strong>&lt;10 NTU</strong> குறிப்புக்கு எதிராக வரைகிறது — பச்சை வரம்புக்குள், சிவப்பு அதற்கு மேல். 50 KLD ஆலை மதியம் சிறு உயர்வுக்குப் பிறகு <strong>1.34 NTU</strong>-இல் முடிகிறது; 150 KLD <strong>3.97</strong>, 1000 KLD <strong>0.71</strong>.",
          voice: "சைட்பாரின் டாஷ்போர்டில், டர்பிடிட்டி வரைபடங்கள் பத்து என் டி யு வரம்புடன் நிழலிடப்பட்டுள்ளன. மூன்று ஆலைகளும் அதற்குள் நன்றாக உள்ளன.",
        },
        {
          label: 'விரிவாக்கு', title: 'வரைபடத்தைத் திறந்து, எந்தப் புள்ளியையும் படிக்கவும்',
          body: "<em>சைட்பார் → Dashboard.</em> எந்த விட்ஜெட்டையும் <strong>விரிவாக்கி</strong> முழு அளவில் படிக்கவும் — இங்கே 24 மணிநேர <strong>50 KLD அவுட்லெட் டர்பிடிட்டி</strong>. ஒரு புள்ளியின் மேல் வைத்தால் அதன் மதிப்பு தெரியும், இழுத்து பெரிதாக்கவும், <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும். விட்ஜெட் மெனு வரைபடத்தை <strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆகவும் மாற்றும்.",
          voice: "சைட்பாரின் டாஷ்போர்டில், எந்த வரைபடத்தையும் விரிவாக்கி ஒவ்வொரு புள்ளியையும் படிக்கவும், பெரிதாக்கவும், அல்லது டேபிள், பார் கிராஃப் ஆக மாற்றவும்.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆலை வாரியாக ஆற்றல்',
          body: "<em>சைட்பார் → Dashboard.</em> <strong>ஆற்றல் நுகர்வு</strong> ஒவ்வொரு ஆலைக்கும் நாளொன்றுக்கு kWh தருகிறது: <strong>150 KLD</strong> <strong>91.21</strong> பயன்படுத்தியது, முந்தைய நாளை விட <strong>19%</strong> குறைவு; <strong>50 KLD</strong>, <strong>1000 KLD</strong> கார்டுகள் இந்தக் காலத்தில் <strong>0</strong> காட்டுகின்றன.",
          voice: "சைட்பாரின் டாஷ்போர்டில், ஆற்றல் கார்டுகள் ஒவ்வொரு ஆலையின் தினசரி நுகர்வையும் மாற்றத்தையும் தருகின்றன — இங்கே நூற்றைம்பது கே எல் டி சுமார் தொண்ணூற்றொன்று யூனிட் பயன்படுத்தியது.",
        },
        {
          label: 'ஆட்டோமேஷன்', title: 'ஒவ்வொரு பம்பும் — ஆட்டோவா மேனுவலா',
          body: "<em>சைட்பார் → Dashboard.</em> <strong>ஆட்டோமேஷன் நிலை</strong> ஒவ்வொரு பம்ப், ப்ளோயரையும் <strong>1 = ஆட்டோ</strong> உடன் பட்டியலிடுகிறது: 50 KLD ஆலையில் ரா சீவேஜ் லிஃப்டிங் பம்ப்-2, ஏர் ப்ளோயர்-1, ஃபில்டர் ஃபீட், TWT டிரான்ஸ்ஃபர், குளோரின் டோசிங் பம்புகள் ஆட்டோவில் இயங்குகின்றன; லிஃப்டிங் பம்ப்-1, ஏர் ப்ளோயர்-2 <strong>0</strong> — மேனுவல்.",
          voice: "சைட்பாரின் டாஷ்போர்டில், ஆட்டோமேஷன் நிலை எந்த பம்புகளும் ப்ளோயர்களும் ஆட்டோவில் இயங்குகின்றன என்று காட்டுகிறது. பூஜ்யம் என்றால் மேனுவல் — கவனிக்க வேண்டியது.",
        },
        {
          label: 'இன்வென்டரி', title: 'இருப்பு மற்றும் நுகர்வு',
          body: "<em>சைட்பார் → Inventory.</em> <strong>இன்வென்டரி</strong>-யில் <strong>ஆல் ஸ்டோர்</strong>, ஒவ்வொரு டாடா ஜுஸ்கோ ஸ்டோர், <strong>ஆல் அசெட்</strong>, ஒவ்வொரு ஆலைக்கும் டேப்கள் உள்ளன. ஒவ்வொரு ரசாயனமும் — <strong>குளோரின் பேலன்ஸ்</strong>, <strong>யூரியா</strong>, <strong>DAP</strong> — அதன் ஸ்டோர், <strong>கிடைக்கும் இருப்பு</strong> (குளோரின் <strong>45 Kg</strong>), <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்த்த</strong> அளவுக்கு எதிராக <strong>உண்மையான</strong> பயன்பாட்டைக் காட்டுகிறது. எச்சரிக்கை ஐகான் கவனம் தேவைப்படுவதைக் குறிக்கிறது.",
          voice: "சைட்பாரில் இன்வென்டரியைத் திறக்கவும். இன்வென்டரி ஒவ்வொரு ரசாயனத்தின் இருப்பையும் பயன்பாட்டையும், எதிர்பார்த்ததற்கு எதிராக உண்மையானதை, ஸ்டோர், ஆலை வாரியாகக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'எண்ணி வகைப்படுத்திய டிக்கெட்டுகள்',
          body: "<em>சைட்பார் → Tickets.</em> <strong>டிக்கெட்டுகள்</strong> <strong>14 திறந்தவை</strong> (14 தாமதம், 14 எஸ்கலேட்) மற்றும் <strong>61 மூடியவை</strong> என எண்ணுகிறது, வகை வாரியாக — 11 திறந்த ப்ராசஸ், 1 எலக்ட்ரிக்கல். ஒவ்வொரு டிக்கெட்டும் அதன் குறிச்சொற்கள் (<em>ஆட்டோமேட்டிக்</em>, <em>ஓவர்டியூ</em>, <em>எஸ்கலேஷன் லெவல் 3</em>), உருவான நேரம், வகை, ஆலையைக் காட்டுகிறது. <strong>புதிய டிக்கெட் உருவாக்கு</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரில் டிக்கெட்ஸைத் திறக்கவும். டிக்கெட்டுகள் திறந்த, மூடிய பிரச்சனைகளை வகை வாரியாக எண்ணுகின்றன. ஒவ்வொன்றும் அதன் குறிச்சொற்கள், ஆலை, எஸ்கலேஷன் நிலையைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "<em>சைட்பார் → Tickets → ஒரு டிக்கெட்டைக் கிளிக்.</em> டிக்கெட் அதன் ஆலை — <strong>டாடா ஸ்டீல் UISL 50 KLD</strong> — <strong>பிரச்சனை</strong>, <em>ரியாக்டர் ஃபீட் பம்ப் ஏதேனும் மேனுவல் மோடில் உள்ளது</em>, மற்றும் <strong>விளக்கம்</strong> உடன் திறக்கிறது: <em>பம்பைச் சரிபார்த்து கிளையன்ட், சூப்பர்வைசரிடம் தெரிவிக்கவும்</em>. <strong>வரலாறு</strong> ஒவ்வொரு படியையும் பதிவு செய்கிறது, ஓவர்டியூ முதல் எஸ்கலேஷன் லெவல் 3 வரை; கருத்து சேர்க்கவும், அல்லது <strong>தீர்க்கவும்</strong>.",
          voice: "சைட்பாரின் டிக்கெட்ஸில், எந்த டிக்கெட்டையும் கிளிக் செய்யவும். ஒவ்வொரு டிக்கெட்டும் பிரச்சனை, செய்ய வேண்டியது, ஒவ்வொரு எஸ்கலேஷனின் வரலாற்றை வைத்திருக்கிறது. கருத்து சேர்த்து, பிறகு தீர்க்கவும்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'மூன்று ஆலைகளும், நேரலையில்',
          body: "<em>சைட்பார் → ScadaView - Tata Steel UISL.</em> <strong>ஸ்காடாவியூ – டாடா ஸ்டீல் UISL</strong> <strong>50 KLD</strong>, <strong>150 KLD</strong>, <strong>1000 KLD</strong> ஆகியவற்றை ஒரே <strong>லைவ்</strong> கேன்வாஸில் காட்டுகிறது. ஒரு நேரத்தைத் தேர்ந்து மீண்டும் இயக்க <strong>ப்ளே</strong> அழுத்தவும்; அதன் ப்ராசஸைத் திறக்க ஆலையைக் கிளிக் செய்யவும்.",
          voice: "சைட்பாரில் ஸ்காடாவியூவைத் திறக்கவும். ஸ்காடாவியூ மூன்று ஆலைகளையும் ஒரே நேரலை கேன்வாஸில் வைக்கிறது. ப்ராசஸைத் திறக்க ஒரு ஆலையைக் கிளிக் செய்யவும்.",
        },
        {
          label: 'ப்ராசஸ்', title: 'தொடக்கம் முதல் முடிவு வரை ப்ராசஸ்',
          body: "<em>சைட்பார் → ScadaView - Tata Steel UISL → Tata Steel UISL 50 KLD.</em> <strong>டாடா ஸ்டீல் UISL 50 KLD</strong> நேரலை ப்ராசஸ் வரைபடமாகத் திறக்கிறது — கிரிட், பார் ஸ்கிரீன் அறைகள், ஆயில் அண்ட் கிரீஸ் ட்ராப், ஈக்வலைசேஷன் டேங்க், <strong>MBBR-1</strong>, <strong>MBBR-2</strong>, டியூப் செட்லர், குளோரின் காண்டாக்ட் டேங்க், ஹைப்போ டோசிங், <strong>ACF</strong>, <strong>MGF</strong> ஃபில்டர்கள், சுத்திகரிக்கப்பட்ட நீர்த் தொட்டி. <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong>, <strong>இயல்புநிலையாக அமை</strong> பயன்படுத்தவும்.",
          voice: "சைட்பாரின் ஸ்காடாவியூவில், ஐம்பது கே எல் டி ஆலையைக் கிளிக் செய்யவும். ஐம்பது கே எல் டி நேரலை ப்ராசஸ் வரைபடமாகத் திறக்கிறது, கிரிட் அறையிலிருந்து எம் பி பி ஆர் தொட்டிகள் வழியாக ஃபில்டர்கள் வரை.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: '50 KLD ஆலை ஒரே பார்வையில்',
          body: "<em>சைட்பார் → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>டாடா ஸ்டீல் UISL 50 KLD அனலிட்டிக்ஸ்</strong> <strong>ஆலைச் சுருக்கம்</strong> உடன் திறக்கிறது: அவுட்லெட் டர்பிடிட்டி <strong>1.37 NTU</strong>-இல் முடிகிறது, நாளொன்றுக்கு <strong>ஆற்றல் நுகர்வு</strong>, மற்றும் <strong>STP இன்லெட்</strong> <strong>43 m³</strong>, <strong>STP அவுட்லெட்</strong> <strong>57 m³</strong>, <strong>ஹைட்ராலிக் திறன்</strong> <strong>89.64%</strong>, <strong>ஒரு KL-க்கு ஆற்றல்</strong> டைல்கள்.",
          voice: "சைட்பாரில் டாடா ஸ்டீல் ஐம்பது கே எல் டி, பிறகு அனலிட்டிக்ஸைத் திறக்கவும். ஐம்பது கே எல் டி அனலிட்டிக்ஸ் பக்கம் அதன் சுருக்கத்துடன் திறக்கிறது — இன்லெட், அவுட்லெட், கிட்டத்தட்ட தொண்ணூறு சதவீத ஹைட்ராலிக் திறன்.",
        },
        {
          label: 'நிலை, ஓட்டம்', title: 'தொட்டி நிலைகள் மற்றும் ஓட்டம்',
          body: "<em>சைட்பார் → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>லெவல் அண்ட் ஃப்ளோ</strong> <strong>தொட்டிகளின் நிலை</strong>யை வரைகிறது — EQT <strong>3.39 m</strong>, CCT <strong>0.54</strong>, TWT <strong>0.24</strong> — அருகில் <strong>ஒவ்வொரு தொட்டியிலும் உள்ள நீரின் அளவு</strong> (ஈக்வலைசேஷன் 25-இல் <strong>20.17 KL</strong>), மணிநேர <strong>இன்லெட்</strong>, <strong>அவுட்லெட் ஓட்டம்</strong>. வரைபடத்தை விரிவாக்கி, லெஜண்டைக் கிளிக் செய்து ஒரு தொடரை மறைக்கவும், <strong>டேபிள்</strong> அல்லது <strong>லைன் கிராஃப்</strong> ஆக மாற்றவும், <strong>தற்போதைய காட்சியைச் சேமிக்கவும்</strong>.",
          voice: "சைட்பாரின் ஐம்பது கே எல் டி அனலிட்டிக்ஸில், நிலை, ஓட்டம் ஒவ்வொரு தொட்டியின் நிலையையும் அளவையும், மணிநேர இன்லெட், அவுட்லெட் ஓட்டத்துடன் காட்டுகின்றன. எந்த வரைபடத்தையும் டேபிளாக மாற்றி, காட்சியைச் சேமிக்கவும்.",
        },
        {
          label: 'தரம், பாதுகாப்பு', title: 'தரம், பாதுகாப்பு, அழுத்தம்',
          body: "<em>சைட்பார் → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>தர அளவுருக்கள்</strong> அவுட்லெட் டர்பிடிட்டியை <strong>இன்லெட் &amp; அவுட்லெட்</strong> அட்டவணையுடன் இணைக்கிறது — MBBR DO, pH, SV30, அவுட்லெட் pH, TDS, FRC — இந்தக் காலத்தில் <strong>தரவு இல்லை</strong> என்று காட்டியது. பிறகு <strong>பாதுகாப்பு மற்றும் அழுத்தம்</strong>: <strong>ப்ளோயர் ஹெடர் அழுத்தம்</strong> (குறிப்பு &lt;0.5 kg/cm²), <strong>MGF, ACF இன்லெட் அழுத்தம்</strong>, <strong>டெல்டா அழுத்தம்</strong> (குறிப்பு &lt;0.7), <strong>பார் ஸ்கிரீன் அடைப்பு %</strong>.",
          voice: "சைட்பாரின் ஐம்பது கே எல் டி அனலிட்டிக்ஸில், அடுத்து தர அட்டவணையும் பாதுகாப்பு வரைபடங்களும் — ப்ளோயர் ஹெடர் அழுத்தம், ஃபில்டர் இன்லெட் அழுத்தம், டெல்டா அழுத்தம், பார் ஸ்கிரீன் அடைப்பு.",
        },
        {
          label: 'உபகரணம்', title: 'மணிநேர வாரியாக உபகரணங்கள்',
          body: "<em>சைட்பார் → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>உபகரண செயல்திறன் மற்றும் ஆட்டோமேஷன்</strong> லிஃப்டிங், ஃபில்டர் ஃபீட், டோசிங், டிரான்ஸ்ஃபர் பம்புகள், ப்ளோயர்களின் ON/OFF நிலையை வரைகிறது, பிறகு <strong>உபகரண இயக்க நேரம்</strong> — லிஃப்டிங் பம்ப்-2 <strong>7.08</strong>, ஃபில்டர் ஃபீட் பம்ப்-2 <strong>7.53</strong>, TWT டிரான்ஸ்ஃபர் பம்ப்-1 <strong>2.35</strong> — <strong>ஆட்டோ மேனுவல் நிலை</strong>, <strong>ட்ரிப் நிலை</strong> உடன்.",
          voice: "சைட்பாரின் ஐம்பது கே எல் டி அனலிட்டிக்ஸில், உபகரணப் பகுதி ஒவ்வொரு பம்பும் எப்போது இயங்கியது, அதன் இயக்க நேரம், ஆட்டோ அல்லது மேனுவல் நிலை, ட்ரிப்புகளைக் காட்டுகிறது.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "<em>சைட்பார் → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics → இருந்து / வரை வரம்பு.</em> கிரானுலாரிட்டி <strong>மணிநேரம்</strong>, <strong>நாள்</strong> இடையே மாறுகிறது; முன்னமைவுகள் <strong>இன்று</strong> முதல் <strong>கடந்த 30 நாட்கள்</strong> வரை — <strong>கடந்த 10 நாட்களில்</strong> ஆலை <strong>822 m³</strong> உள்ளே எடுத்து <strong>782 m³</strong> வெளியே அனுப்பியது. வரம்புத் தேர்வியில் <strong>கடந்த 3</strong>, <strong>6 மாதங்கள்</strong>, <strong>தனிப்பயன்</strong> தேதிகள், <strong>12 / 24 மணிநேர</strong> கடிகாரம், <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> உள்ளன; <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
          voice: "சைட்பாரின் அனலிட்டிக்ஸ் பக்கத்தில், தேதி வரம்பைத் திறக்கவும். முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்வு செய்யவும். கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, அப்ளை செலக்ஷன் ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "<em>ஒவ்வொரு பக்கமும் சைட்பாரில் உள்ளது.</em> மூன்று ஆலைகளின் ஒரு பார்வைக்கு <strong>டாஷ்போர்டு</strong>. கவனம் தேவைப்படுவதற்கு <strong>டிக்கெட்டுகள்</strong>. ரசாயனங்களுக்கு <strong>இன்வென்டரி</strong>. நேரலை ப்ராசஸுக்கு <strong>ஸ்காடாவியூ</strong>. யூனிட் வாரியான போக்குகளுக்கு ஒவ்வொரு ஆலையின் <strong>அனலிட்டிக்ஸ்</strong>.",
          voice: "சைட்பாரிலிருந்து: ஒரு பார்வைக்கு டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு டிக்கெட்டுகள், ரசாயனங்களுக்கு இன்வென்டரி, நேரலை ஸ்காடாவியூ, ஒவ்வொரு ஆலையின் அனலிட்டிக்ஸ்.",
        },
      ],
    },
    mr: {
      title: 'टाटा स्टील UISL 50 KLD,<br><em>संपूर्ण प्लांट एका ठिकाणी.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची झटपट सफर — ग्रुप डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि 50 KLD ॲनालिटिक्स पेज — आणि त्यांच्यात कसे फिरायचे.',
      chapter: 'डेमो · टाटा स्टील UISL 50 KLD',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सगळे काही, एका मेनूवर',
          body: "<strong>मेनू आयकन (☰)</strong> ने साइडबार उघडा. वरपासून खाली त्याच्या नोंदी: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — प्रत्येक प्लांट उघडल्यावर <strong>Maintenance</strong> आणि त्याचे <strong>Analytics</strong> पेज दाखवतो, उदा. <strong>Tata Steel UISL 50 KLD Analytics</strong> — आणि <strong>Task</strong>.",
          voice: "मेनू आयकनने साइडबार उघडा: डॅशबोर्ड, इन्व्हेंटरी, तिकिट्स, स्काडाव्ह्यू, मग प्रत्येक टाटा स्टील प्लांट त्याच्या ॲनालिटिक्स आणि मेंटेनन्ससह, आणि टास्क.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> प्रत्येक पेजवर एकच बार आहे: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — एकत्र ते खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "साइडबार उघडा, मग टाटा स्टील पन्नास के एल डी, मग ॲनालिटिक्स. प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखेची रेंज सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'नकाशावर तुमचे प्लांट',
          body: "<em>साइडबार → Dashboard.</em> <strong>डॅशबोर्ड</strong> <strong>मॅप विजेट आणि तिकिटे</strong> वर उघडतो. नकाशा तुमचे टाटा स्टील UISL प्लांट त्यांच्या स्कोअरसह दाखवतो — इथे <strong>1.3</strong> — आणि <strong>आउटलेट टर्बिडिटी</strong> सारखा मेट्रिक बदलू शकतो. शेजारी <strong>तिकीट विजेट</strong> प्लांटनुसार अलीकडच्या समस्या दाखवतो, जसे 50 KLD प्लांटवर <em>एखादा रिॲक्टर फीड पंप मॅन्युअल मोडमध्ये आहे</em>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. डॅशबोर्ड तुमच्या प्लांटच्या नकाशावर उघडतो, आणि शेजारी प्रत्येक प्लांटची ताजी तिकिटे.",
        },
        {
          label: 'फ्लो', title: 'प्रत्येक प्लांटचे पाणी आत, पाणी बाहेर',
          body: "<em>साइडबार → Dashboard.</em> <strong>प्रत्येक प्लांटचा फ्लो</strong> मागील दिवसासाठी तिन्ही शेजारी ठेवतो: <strong>50 KLD</strong> इनलेट <strong>42.91</strong> आणि आउटलेट <strong>56.99 KL</strong>; <strong>150 KLD</strong> <strong>97.13</strong> आणि <strong>90.38</strong>; <strong>1000 KLD</strong> <strong>1004</strong> आणि <strong>1007.32</strong>. प्रत्येक कार्ड त्याचा कालावधी आणि आधीच्या कालावधीपासूनचा बदल दाखवते.",
          voice: "साइडबारच्या डॅशबोर्डवर, फ्लो कार्ड तिन्ही प्लांटचे इनलेट आणि आउटलेट शेजारी दाखवतात, प्रत्येक आधीच्या कालावधीपासूनच्या बदलासह.",
        },
        {
          label: 'गुणवत्ता', title: 'मर्यादेच्या तुलनेत टर्बिडिटी',
          body: "<em>साइडबार → Dashboard.</em> <strong>आउटलेट क्वालिटी पॅरामीटर</strong> प्रत्येक प्लांटची आउटलेट टर्बिडिटी त्याच्या <strong>&lt;10 NTU</strong> संदर्भाच्या तुलनेत दाखवतो — हिरवा मर्यादेत, लाल तिच्या वर. 50 KLD प्लांट दुपारच्या थोड्या वाढीनंतर <strong>1.34 NTU</strong> वर संपतो; 150 KLD <strong>3.97</strong> आणि 1000 KLD <strong>0.71</strong> वाचतो.",
          voice: "साइडबारच्या डॅशबोर्डवर, टर्बिडिटी चार्ट दहा एन टी यू मर्यादेसह छायांकित आहेत. तिन्ही प्लांट तिच्या चांगलेच आत आहेत.",
        },
        {
          label: 'एक्स्पांड', title: 'चार्ट उघडा, कोणताही पॉइंट वाचा',
          body: "<em>साइडबार → Dashboard.</em> कोणतेही विजेट <strong>एक्स्पांड</strong> करून पूर्ण आकारात वाचा — इथे 24 तासांची <strong>50 KLD आउटलेट टर्बिडिटी</strong>. पॉइंटवर होव्हर करा म्हणजे त्याची व्हॅल्यू दिसते, ड्रॅग करून झूम करा, आणि <strong>रीसेट झूम</strong> परत आणतो. विजेट मेनू चार्टला <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong> मध्येही बदलतो.",
          voice: "साइडबारच्या डॅशबोर्डवर, कोणताही चार्ट एक्स्पांड करून प्रत्येक पॉइंट वाचा आणि झूम करा, किंवा तो टेबल किंवा बार ग्राफमध्ये बदला.",
        },
        {
          label: 'ऊर्जा', title: 'प्लांटनिहाय ऊर्जा',
          body: "<em>साइडबार → Dashboard.</em> <strong>एनर्जी कंझम्प्शन</strong> प्रत्येक प्लांटचा दररोजचा kWh देतो: <strong>150 KLD</strong> ने <strong>91.21</strong> वापरले, आधीच्या दिवसापेक्षा <strong>19%</strong> कमी, तर <strong>50 KLD</strong> आणि <strong>1000 KLD</strong> ची कार्डे या कालावधीत <strong>0</strong> वाचतात.",
          voice: "साइडबारच्या डॅशबोर्डवर, एनर्जी कार्डे प्रत्येक प्लांटचा दैनिक वापर आणि त्यातील बदल देतात — इथे एकशे पन्नास के एल डी ने सुमारे एक्याण्णव युनिट वापरले.",
        },
        {
          label: 'ऑटोमेशन', title: 'प्रत्येक पंप — ऑटो की मॅन्युअल',
          body: "<em>साइडबार → Dashboard.</em> <strong>ऑटोमेशन स्टेटस</strong> प्रत्येक पंप आणि ब्लोअर <strong>1 = ऑटो</strong> सह दाखवतो: 50 KLD प्लांटवर रॉ सीवेज लिफ्टिंग पंप-2, एअर ब्लोअर-1, फिल्टर फीड, TWT ट्रान्सफर आणि क्लोरीन डोसिंग पंप ऑटोवर चालतात, तर लिफ्टिंग पंप-1 आणि एअर ब्लोअर-2 <strong>0</strong> — मॅन्युअल — वाचतात.",
          voice: "साइडबारच्या डॅशबोर्डवर, ऑटोमेशन स्टेटस दाखवतो की कोणते पंप आणि ब्लोअर ऑटोवर चालतात. शून्य म्हणजे मॅन्युअल — हे तपासायला हवे.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'साठा आणि वापर',
          body: "<em>साइडबार → Inventory.</em> <strong>इन्व्हेंटरी</strong> मध्ये <strong>ऑल स्टोअर</strong> आणि प्रत्येक टाटा जुस्को स्टोअरचे, तसेच <strong>ऑल ॲसेट</strong> आणि प्रत्येक प्लांटचे टॅब आहेत. प्रत्येक केमिकल — <strong>क्लोरीन बॅलन्स</strong>, <strong>युरिया</strong>, <strong>DAP</strong> — त्याचे स्टोअर, <strong>उपलब्ध साठा</strong> (क्लोरीन <strong>45 Kg</strong>), <strong>शेवटचा वापर</strong>, आणि <strong>अपेक्षित</strong> विरुद्ध <strong>प्रत्यक्ष</strong> वापर दाखवते. चेतावणी आयकन लक्ष देण्याच्या गोष्टी दाखवतो.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरी प्रत्येक केमिकलचा साठा आणि वापर, अपेक्षित विरुद्ध प्रत्यक्ष, स्टोअर आणि प्लांटनुसार दाखवते.",
        },
        {
          label: 'तिकिटे', title: 'मोजलेली आणि वर्गीकृत तिकिटे',
          body: "<em>साइडबार → Tickets.</em> <strong>तिकिटे</strong> <strong>14 उघडी</strong> (14 ओव्हरड्यू, 14 एस्केलेटेड) आणि <strong>61 बंद</strong> मोजते, कॅटेगरीनुसार — 11 उघडी प्रोसेस आणि 1 इलेक्ट्रिकल. प्रत्येक तिकीट त्याचे टॅग (<em>ऑटोमॅटिक</em>, <em>ओव्हरड्यू</em>, <em>एस्केलेशन लेव्हल 3</em>), तयार होण्याची वेळ, कॅटेगरी आणि प्लांट दाखवते. <strong>नवीन तिकीट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिट्स उघडा. तिकिटे उघड्या आणि बंद समस्या कॅटेगरीनुसार मोजतात. प्रत्येक तिकीट त्याचे टॅग, प्लांट आणि एस्केलेशन लेव्हल दाखवते.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची पूर्ण कहाणी',
          body: "<em>साइडबार → Tickets → एखाद्या तिकिटावर क्लिक.</em> तिकीट त्याच्या प्लांटसह — <strong>टाटा स्टील UISL 50 KLD</strong> — <strong>समस्या</strong>, <em>एखादा रिॲक्टर फीड पंप मॅन्युअल मोडमध्ये आहे</em>, आणि <strong>वर्णन</strong> घेऊन उघडते: <em>पंप तपासा आणि क्लायंट व सुपरवायझरला कळवा</em>. <strong>हिस्ट्री</strong> प्रत्येक टप्पा नोंदवते, ओव्हरड्यूपासून एस्केलेशन लेव्हल 3 पर्यंत; कमेंट जोडा, किंवा ते <strong>रिझॉल्व्ह</strong> करा.",
          voice: "साइडबारच्या तिकिट्समध्ये, कोणत्याही तिकिटावर क्लिक करा. प्रत्येक तिकिटात समस्या, काय करायचे, आणि प्रत्येक एस्केलेशनची हिस्ट्री असते. त्यावर कमेंट करा, मग रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'तिन्ही प्लांट, लाइव्ह',
          body: "<em>साइडबार → ScadaView - Tata Steel UISL.</em> <strong>स्काडाव्ह्यू – टाटा स्टील UISL</strong> <strong>50 KLD</strong>, <strong>150 KLD</strong> आणि <strong>1000 KLD</strong> एका <strong>लाइव्ह</strong> कॅनव्हासवर दाखवतो. एक वेळ निवडा आणि पुन्हा पाहण्यासाठी <strong>प्ले</strong> दाबा; प्रोसेस उघडण्यासाठी प्लांटवर क्लिक करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. स्काडाव्ह्यू तिन्ही प्लांट एका लाइव्ह कॅनव्हासवर ठेवतो. प्रोसेस उघडण्यासाठी प्लांटवर क्लिक करा.",
        },
        {
          label: 'प्रोसेस', title: 'सुरुवातीपासून शेवटपर्यंत प्रोसेस',
          body: "<em>साइडबार → ScadaView - Tata Steel UISL → Tata Steel UISL 50 KLD.</em> <strong>टाटा स्टील UISL 50 KLD</strong> लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो — ग्रिट आणि बार स्क्रीन चेंबर, ऑइल अँड ग्रीस ट्रॅप, इक्वलायझेशन टँक, <strong>MBBR-1</strong> आणि <strong>MBBR-2</strong>, ट्यूब सेटलर, क्लोरीन कॉन्टॅक्ट टँक, हायपो डोसिंग, <strong>ACF</strong> आणि <strong>MGF</strong> फिल्टर आणि ट्रीटेड वॉटर टँक. <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong> आणि <strong>डिफॉल्ट म्हणून सेट करा</strong> वापरा.",
          voice: "साइडबारच्या स्काडाव्ह्यूमध्ये, पन्नास के एल डी प्लांटवर क्लिक करा. पन्नास के एल डी लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो, ग्रिट चेंबरपासून एम बी बी आर टाक्यांमधून फिल्टरपर्यंत.",
        },
        {
          label: 'ॲनालिटिक्स', title: '50 KLD प्लांट एका नजरेत',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>टाटा स्टील UISL 50 KLD ॲनालिटिक्स</strong> <strong>प्लांट समरी</strong> वर उघडते: आउटलेट टर्बिडिटी <strong>1.37 NTU</strong> वर संपते, दररोजचे <strong>एनर्जी कंझम्प्शन</strong>, आणि <strong>STP इनलेट</strong> <strong>43 m³</strong>, <strong>STP आउटलेट</strong> <strong>57 m³</strong>, <strong>हायड्रॉलिक एफिशियन्सी</strong> <strong>89.64%</strong> आणि <strong>प्रति KL ऊर्जा</strong> च्या टाइल.",
          voice: "साइडबारमधून टाटा स्टील पन्नास के एल डी, मग ॲनालिटिक्स उघडा. पन्नास के एल डी चे ॲनालिटिक्स पेज त्याच्या समरीवर उघडते — इनलेट, आउटलेट, आणि जवळपास नव्वद टक्के हायड्रॉलिक एफिशियन्सी.",
        },
        {
          label: 'लेव्हल व फ्लो', title: 'टाकी पातळी आणि फ्लो',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>लेव्हल अँड फ्लो</strong> <strong>टाक्यांची पातळी</strong> दाखवते — EQT <strong>3.39 m</strong>, CCT <strong>0.54</strong>, TWT <strong>0.24</strong> — शेजारी <strong>प्रत्येक टाकीतील पाण्याचे प्रमाण</strong> (इक्वलायझेशन 25 पैकी <strong>20.17 KL</strong>) आणि तासाचा <strong>इनलेट</strong> व <strong>आउटलेट फ्लो</strong>. चार्ट एक्स्पांड करा, लेजेंडवर क्लिक करून सीरिज लपवा, त्याला <strong>टेबल</strong> किंवा <strong>लाइन ग्राफ</strong> मध्ये बदला, आणि <strong>करंट व्ह्यू सेव्ह करा</strong>.",
          voice: "साइडबारच्या पन्नास के एल डी ॲनालिटिक्समध्ये, लेव्हल आणि फ्लो प्रत्येक टाकीची पातळी आणि प्रमाण, तासाच्या इनलेट आणि आउटलेट फ्लोसह दाखवतात. कोणताही चार्ट टेबलमध्ये बदला, मग व्ह्यू सेव्ह करा.",
        },
        {
          label: 'गुणवत्ता व सुरक्षा', title: 'गुणवत्ता, सुरक्षा आणि प्रेशर',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>क्वालिटी पॅरामीटर्स</strong> आउटलेट टर्बिडिटीला <strong>इनलेट आणि आउटलेट</strong> टेबलसोबत ठेवतो — MBBR DO, pH आणि SV30, आउटलेट pH, TDS आणि FRC — ज्यात या कालावधीत <strong>डेटा उपलब्ध नाही</strong> दिसले. मग <strong>सेफ्टी अँड प्रेशर</strong>: <strong>ब्लोअर हेडर प्रेशर</strong> (संदर्भ &lt;0.5 kg/cm²), <strong>MGF आणि ACF इनलेट प्रेशर</strong>, <strong>डेल्टा प्रेशर</strong> (संदर्भ &lt;0.7) आणि <strong>बार स्क्रीन चोकिंग %</strong>.",
          voice: "साइडबारच्या पन्नास के एल डी ॲनालिटिक्समध्ये, यानंतर क्वालिटी टेबल आणि सुरक्षा चार्ट येतात — ब्लोअर हेडर प्रेशर, फिल्टर इनलेट प्रेशर, डेल्टा प्रेशर आणि बार स्क्रीन चोकिंग.",
        },
        {
          label: 'उपकरणे', title: 'तासागणिक उपकरणे',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics.</em> <strong>इक्विपमेंट परफॉर्मन्स अँड ऑटोमेशन</strong> लिफ्टिंग, फिल्टर फीड, डोसिंग आणि ट्रान्सफर पंप आणि ब्लोअरचा ON/OFF स्टेटस दाखवतो, मग <strong>इक्विपमेंट रनिंग अवर्स</strong> — लिफ्टिंग पंप-2 <strong>7.08</strong>, फिल्टर फीड पंप-2 <strong>7.53</strong>, TWT ट्रान्सफर पंप-1 <strong>2.35</strong> — सोबत <strong>ऑटो मॅन्युअल स्टेटस</strong> आणि <strong>ट्रिप स्टेटस</strong>.",
          voice: "साइडबारच्या पन्नास के एल डी ॲनालिटिक्समध्ये, उपकरण विभाग दाखवतो की प्रत्येक पंप कधी चालला, त्याचे रनिंग अवर्स, ऑटो किंवा मॅन्युअल स्टेटस, आणि कोणतेही ट्रिप.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<em>साइडबार → Tata Steel UISL 50 KLD → Tata Steel UISL 50 KLD Analytics → पासून / पर्यंत रेंज.</em> ग्रॅन्युलॅरिटी <strong>तास</strong> आणि <strong>दिवस</strong> यात बदलते, आणि प्रीसेट <strong>आज</strong> पासून <strong>मागील 30 दिवस</strong> पर्यंत आहेत — <strong>मागील 10 दिवसांत</strong> प्लांटने <strong>822 m³</strong> घेतले आणि <strong>782 m³</strong> बाहेर पाठवले. रेंज पिकरमध्ये <strong>मागील 3</strong> आणि <strong>6 महिने</strong>, <strong>कस्टम</strong> तारखा, <strong>12 / 24 तासांचे</strong> घड्याळ आणि <strong>स्मार्ट अवर्स</strong> आहेत; <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते.",
          voice: "साइडबारच्या ॲनालिटिक्स पेजवर, तारखेची रेंज उघडा. प्रीसेट किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी कालावधीनुसार चालते, आणि अप्लाय सिलेक्शन प्रत्येक चार्ट पुन्हा काढते.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "<em>प्रत्येक पेज साइडबारमध्ये आहे.</em> तिन्ही प्लांटच्या झलकेसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. केमिकलसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>. युनिटनिहाय ट्रेंडसाठी प्रत्येक प्लांटचे <strong>ॲनालिटिक्स</strong>.",
          voice: "साइडबारमधून: झलकेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी तिकिटे, केमिकलसाठी इन्व्हेंटरी, लाइव्ह स्काडाव्ह्यू, आणि प्रत्येक प्लांटचे ॲनालिटिक्स.",
        },
      ],
    },
  },
};

export default lesson;
