import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-tata-steel-150kld-dashboard`;

/**
 * Demo — Tata Steel UISL 150 KLD, platform tour. (hidden module-demos)
 *
 * Built from the 4:35 recording uploaded 2026-11-28 (Content Studio job
 * 43016667, demo_style=overview, no notes). New demo — no earlier Tata Steel
 * demo. A sibling job covers the 50 KLD plant from a different recording.
 *
 * The recording: Dashboard (page controls, Map Widget & Ticket Widget, Flow of
 * Each Plant for 50 / 150 / 1000 KLD, Outlet Quality Parameter turbidity
 * charts with one expanded and the Table / Bar Graph chooser, Energy
 * Consumption cards, Automation Status tables) → side menu → Inventory (All
 * Store + per-plant TATA JUSCO tabs) → Tickets (counters, list, one ticket
 * opened with its history and comment box) → ScadaView for the 150 KLD
 * process → Tata Steel UISL 150 KLD Analytics (Plant Summary, Level and Flow,
 * Quality, Safety and Pressure, Energy Consumption, Equipment Performance and
 * Automation, an expanded turbidity chart, the expanded tank-level chart with
 * series toggling, Table view with Save Current View, granularity and preset
 * dropdowns, the range picker with 12 / 24 hour, Smart Hours, Last 6 Months
 * and Yesterday).
 *
 * Style: `overview` — one step per page or feature area, short voices,
 * ~3 minutes. Real 1280px frames; the baked OS cursor is erased from every one
 * (delogo on flat ground, cross-frame patches from neighbouring frames for the
 * map ticket text, the turbidity line, the ticket counter, the ticket history,
 * the expanded chart and the pressure band, and an in-frame clone on the
 * granularity box border).
 *
 * Judgement calls:
 *  - The account spans three Tata Steel UISL plants (50, 150 and 1000 KLD);
 *    dashboard steps compare all three, and the 150 KLD analytics page gets
 *    the in-depth steps.
 *  - The dashboard's expanded turbidity chart and Table / Bar Graph chooser
 *    are covered once, in the analytics expanded-chart step.
 *  - Energy Consumption cards and Automation Status share one frame/step;
 *    the 150 KLD energy chart is named in the equipment step.
 *  - Air blowers read 0 on the equipment chart at the end of the window,
 *    matching the open "none of the blowers running" ticket — said plainly.
 *  - The Quality Parameters table read "No Data Available" for every row in
 *    the window, and Delta Pressure read "No Metric Selected"; the copy says so.
 *  - Maintenance (under the 150 KLD menu) and Task appear in the menu only and
 *    are named, not demonstrated.
 *  - Every page step states how to reach it from the sidebar (body: an
 *    italic "Sidebar → …" path using the exact drawer labels, kept in English
 *    in all four languages since that is what the app shows; voice: one short
 *    clause). Step 1 walks the drawer top to bottom.
 */
const lesson: Lesson = {
  id: 'demo-tata-steel-150kld-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 21,
  estimatedMinutes: 3,
  expiresAt: '2026-12-28', // 30 days after the job's upload (2026-11-28) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    map: `${BASE}/map.jpg`,
    flow: `${BASE}/flow.jpg`,
    turbidity: `${BASE}/turbidity.jpg`,
    automation: `${BASE}/automation.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    summary: `${BASE}/summary.jpg`,
    level: `${BASE}/level.jpg`,
    expand: `${BASE}/expand.jpg`,
    quality: `${BASE}/quality.jpg`,
    safety: `${BASE}/safety.jpg`,
    equipment: `${BASE}/equipment.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.9%', height: '74%' },
      cursor: [
        { at: 0, x: 5, y: 13.2 },
        { at: 0.12, x: 5, y: 20.2 },
        { at: 0.22, x: 5, y: 27 },
        { at: 0.32, x: 7, y: 33.9 },
        { at: 0.45, x: 7, y: 47.6 },
        { at: 0.58, x: 7, y: 54.6 },
        { at: 0.7, x: 6, y: 61.4 },
        { at: 0.82, x: 8, y: 70, click: true },
        { at: 0.94, x: 4, y: 78.5 },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '10%', left: '1.5%', width: '97.3%', height: '22%' },
      cursor: [
        { at: 0, x: 11, y: 26 },
        { at: 0.2, x: 49, y: 26 },
        { at: 0.32, x: 58, y: 26 },
        { at: 0.45, x: 69, y: 26 },
        { at: 0.56, x: 85, y: 26 },
        { at: 0.7, x: 75.9, y: 14.4 },
        { at: 0.8, x: 80.9, y: 14.4 },
        { at: 0.9, x: 85.9, y: 14.4 },
      ],
    },
    // S3 — Map Widget & Ticket Widget
    {
      mode: 'detail', screenshot: 'map', caption: 'Your plants, and what needs attention',
      spotlight: { top: '18%', left: '1.5%', width: '97.5%', height: '70%' },
      cursor: [
        { at: 0, x: 27.4, y: 56.4 },
        { at: 0.25, x: 42, y: 21.7 },
        { at: 0.45, x: 62.5, y: 35 },
        { at: 0.6, x: 62.5, y: 47.5 },
        { at: 0.75, x: 62.5, y: 60 },
        { at: 0.9, x: 60, y: 84 },
      ],
    },
    // S4 — Flow of Each Plant
    {
      mode: 'detail', screenshot: 'flow', caption: 'Water in, water out, per plant',
      spotlight: { top: '30%', left: '1.5%', width: '97.5%', height: '35%' },
      cursor: [
        { at: 0, x: 9.5, y: 45 },
        { at: 0.25, x: 41.8, y: 45 },
        { at: 0.42, x: 58, y: 45 },
        { at: 0.58, x: 63, y: 61 },
        { at: 0.75, x: 74.2, y: 45 },
        { at: 0.9, x: 90.5, y: 45 },
      ],
    },
    // S5 — Outlet Quality Parameter (turbidity, three plants)
    {
      mode: 'detail', screenshot: 'turbidity', caption: 'Turbidity against its limit',
      spotlight: { top: '22%', left: '1.5%', width: '97.5%', height: '70%' },
      cursor: [
        { at: 0, x: 23.4, y: 43 },
        { at: 0.3, x: 30, y: 69.7 },
        { at: 0.55, x: 62.5, y: 63.4 },
        { at: 0.8, x: 94.7, y: 70.7 },
      ],
    },
    // S6 — Energy Consumption cards + Automation Status
    {
      mode: 'detail', screenshot: 'automation', caption: 'Energy, and what runs in Auto',
      spotlight: { top: '9%', left: '1.5%', width: '97.5%', height: '89%' },
      cursor: [
        { at: 0, x: 25.7, y: 14.4 },
        { at: 0.3, x: 43.8, y: 46 },
        { at: 0.5, x: 63.8, y: 68.3 },
        { at: 0.65, x: 63.8, y: 74.7 },
        { at: 0.85, x: 82, y: 55 },
      ],
    },
    // S7 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Chemicals, plant by plant',
      spotlight: { top: '17%', left: '1.5%', width: '97.5%', height: '72%' },
      cursor: [
        { at: 0, x: 28, y: 21.4 },
        { at: 0.2, x: 5.2, y: 21.4 },
        { at: 0.4, x: 5.9, y: 60.5 },
        { at: 0.62, x: 32.5, y: 71.2 },
        { at: 0.85, x: 88.4, y: 58.8 },
      ],
    },
    // S8 — Tickets list
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Every issue, counted and tracked',
      spotlight: { top: '17.5%', left: '1.5%', width: '97.5%', height: '81%' },
      cursor: [
        { at: 0, x: 14, y: 23.2 },
        { at: 0.18, x: 42.2, y: 23.2 },
        { at: 0.34, x: 65.6, y: 25.4 },
        { at: 0.48, x: 89, y: 25.4 },
        { at: 0.62, x: 93, y: 14.4 },
        { at: 0.78, x: 18, y: 42 },
        { at: 0.92, x: 34.4, y: 57.6, click: true },
      ],
    },
    // S9 — one ticket opened
    {
      mode: 'detail', screenshot: 'ticket', caption: 'One ticket, start to finish',
      spotlight: { top: '12%', left: '9.3%', width: '81.4%', height: '76%' },
      cursor: [
        { at: 0, x: 22.7, y: 25 },
        { at: 0.15, x: 30, y: 25 },
        { at: 0.3, x: 15.6, y: 47.3 },
        { at: 0.45, x: 23.4, y: 60.7 },
        { at: 0.6, x: 67.2, y: 52 },
        { at: 0.7, x: 67.2, y: 62 },
        { at: 0.8, x: 67.2, y: 72 },
        { at: 0.93, x: 87, y: 82.2 },
      ],
    },
    // S10 — ScadaView, 150 KLD process
    {
      mode: 'detail', screenshot: 'scada', caption: 'The plant, live',
      spotlight: { top: '15%', left: '1.5%', width: '97.5%', height: '84%' },
      cursor: [
        { at: 0, x: 16.4, y: 18.3 },
        { at: 0.15, x: 65.3, y: 18.3 },
        { at: 0.28, x: 79.8, y: 18.3 },
        { at: 0.42, x: 45.5, y: 58.5 },
        { at: 0.55, x: 53, y: 56 },
        { at: 0.66, x: 61, y: 56 },
        { at: 0.78, x: 54.5, y: 85.6 },
        { at: 0.9, x: 65.2, y: 85.6 },
      ],
    },
    // S11 — 150 KLD Analytics, Plant Summary
    {
      mode: 'detail', screenshot: 'summary', caption: '150 KLD at a glance',
      spotlight: { top: '39%', left: '1.5%', width: '97.5%', height: '54%' },
      cursor: [
        { at: 0, x: 76, y: 14.4 },
        { at: 0.2, x: 19.1, y: 75.8 },
        { at: 0.45, x: 43.4, y: 56 },
        { at: 0.65, x: 68.4, y: 54.4 },
        { at: 0.85, x: 92.4, y: 53.6 },
      ],
    },
    // S12 — Level and Flow
    {
      mode: 'detail', screenshot: 'level', caption: 'Tanks and flow',
      spotlight: { top: '33%', left: '1.5%', width: '97.5%', height: '52%' },
      cursor: [
        { at: 0, x: 23.4, y: 55.3 },
        { at: 0.2, x: 23.4, y: 61.7 },
        { at: 0.42, x: 46, y: 57.6 },
        { at: 0.65, x: 70.3, y: 51.5 },
        { at: 0.85, x: 94.5, y: 54.4 },
      ],
    },
    // S13 — expanded chart, series toggle, Table / Save Current View
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open any chart up',
      spotlight: { top: '14%', left: '5%', width: '90.2%', height: '72%' },
      cursor: [
        { at: 0, x: 23.4, y: 25 },
        { at: 0.2, x: 48, y: 25, click: true },
        { at: 0.38, x: 73.4, y: 25 },
        { at: 0.58, x: 91.4, y: 41.2 },
        { at: 0.78, x: 88.6, y: 17 },
        { at: 0.92, x: 94.2, y: 17 },
      ],
    },
    // S14 — Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality, inside the band',
      spotlight: { top: '33.5%', left: '1.5%', width: '88%', height: '54%' },
      cursor: [
        { at: 0, x: 23.4, y: 50.8 },
        { at: 0.3, x: 41.4, y: 64.4 },
        { at: 0.55, x: 50, y: 51 },
        { at: 0.75, x: 84.5, y: 44.6 },
        { at: 0.9, x: 84.5, y: 83.7 },
      ],
    },
    // S15 — Safety and Pressure
    {
      mode: 'detail', screenshot: 'safety', caption: 'Pressures and safety sensors',
      spotlight: { top: '27.5%', left: '1.5%', width: '97.5%', height: '72%' },
      cursor: [
        { at: 0, x: 22, y: 57.3 },
        { at: 0.2, x: 46.5, y: 46 },
        { at: 0.35, x: 46.5, y: 59.7 },
        { at: 0.5, x: 62, y: 66.4 },
        { at: 0.65, x: 95.5, y: 65 },
        { at: 0.8, x: 7, y: 91.5 },
        { at: 0.92, x: 18.8, y: 91.5 },
      ],
    },
    // S16 — Equipment Performance and Automation
    {
      mode: 'detail', screenshot: 'equipment', caption: 'Every pump and blower',
      spotlight: { top: '25%', left: '1.5%', width: '97.5%', height: '74.5%' },
      cursor: [
        { at: 0, x: 23, y: 43.2 },
        { at: 0.2, x: 46.9, y: 62.7 },
        { at: 0.4, x: 61.7, y: 50.8 },
        { at: 0.55, x: 86, y: 50.8 },
        { at: 0.72, x: 37.5, y: 89 },
        { at: 0.88, x: 86, y: 89 },
      ],
    },
    // S17 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6%', left: '14.2%', width: '71.8%', height: '85%' },
      cursor: [
        { at: 0, x: 52.6, y: 16 },
        { at: 0.14, x: 56.9, y: 22.5 },
        { at: 0.26, x: 63.7, y: 22.5 },
        { at: 0.38, x: 31.3, y: 31.2 },
        { at: 0.5, x: 18.5, y: 43.2 },
        { at: 0.62, x: 19, y: 62 },
        { at: 0.72, x: 19, y: 68 },
        { at: 0.82, x: 50, y: 57 },
        { at: 0.94, x: 77.7, y: 85.8, click: true },
      ],
    },
    // S18 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.9%', height: '74%' },
      cursor: [
        { at: 0, x: 5, y: 13.2 },
        { at: 0.18, x: 5, y: 27 },
        { at: 0.34, x: 5, y: 20.2 },
        { at: 0.5, x: 7, y: 33.9 },
        { at: 0.68, x: 8, y: 70 },
        { at: 0.86, x: 6, y: 61.4 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Tata Steel UISL 150 KLD,<br><em>the whole plant on one screen.</em>',
      subtitle:
        'A quick tour of your platform — dashboard, inventory, tickets, ScadaView and the 150 KLD analytics — and how to reach each one from the sidebar.',
      chapter: 'Demo · Tata Steel UISL 150 KLD',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "The <strong>menu icon</strong> (top left) opens the sidebar. Top to bottom: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, one entry per plant — <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — and <strong>Task</strong>. Expand <strong>Tata Steel UISL 150 KLD</strong> for <strong>Maintenance</strong> and <strong>Tata Steel UISL 150 KLD Analytics</strong>.",
          voice: "Click the menu icon to open the sidebar: Dashboard, Inventory, Tickets, ScadaView, one entry per plant, and Task. Expand Tata Steel 150 K L D for its Maintenance and Analytics pages.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "<em>Sidebar → Dashboard, or any plant's Analytics.</em> Every page shares one bar: the <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "From the sidebar, open Dashboard or any Analytics page. The page selector, granularity and date range on top drive every widget; refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Your plants, and what needs attention',
          body: "<em>Sidebar → Dashboard.</em> It opens on the <strong>Map Widget</strong> — your site pinned with its <strong>Outlet Turbidity</strong> (<strong>1.4</strong>) — beside the <strong>Ticket Widget</strong>: each open issue with its plant, time and type, like <em>Blower pressure is low, even though blowers are running</em> at 150 KLD.",
          voice: "From the sidebar, open Dashboard. It starts with a map of your site and its outlet turbidity, next to the open tickets for every plant.",
        },
        {
          label: 'Flow', title: 'Water in, water out, per plant',
          body: "<em>Sidebar → Dashboard, scroll down.</em> <strong>Flow of Each Plant</strong> puts all three side by side for the last 24 hours: 50 KLD inlet <strong>42.68</strong> / outlet <strong>56.68</strong>, 150 KLD inlet <strong>97.19</strong> / outlet <strong>90.89</strong>, and 1000 KLD inlet <strong>1004</strong> / outlet <strong>1007.41</strong> KLD. Each card shows its window and the change against the previous one.",
          voice: "Scroll down the Dashboard, from the sidebar, to flow of each plant — inlet and outlet side by side. 150 K L D took in about 97 and sent out about 91.",
        },
        {
          label: 'Turbidity', title: 'Turbidity against its limit',
          body: "<em>Sidebar → Dashboard, scroll down.</em> <strong>Outlet Quality Parameter</strong> charts outlet turbidity for each plant against its <strong>&lt;10 NTU</strong> reference — green inside the limit, red above it. All three stay well inside: 50 KLD <strong>1.36</strong>, 150 KLD <strong>3.85</strong> and 1000 KLD <strong>0.72</strong> NTU.",
          voice: "Further down the Dashboard, outlet turbidity is charted against its ten N T U limit. All three plants stay well inside the green band.",
        },
        {
          label: 'Automation', title: 'Energy, and what runs in Auto',
          body: "<em>Sidebar → Dashboard, bottom of the page.</em> <strong>Energy Consumption</strong> cards show <strong>90.8</strong> KWh/day at 150 KLD. <strong>Automation Status</strong> then lists every pump and blower per plant — <strong>1</strong> means it runs in <strong>Auto</strong>, <strong>0</strong> in manual — so a lifting pump or blower left in manual stands out at once.",
          voice: "At the bottom of the Dashboard, energy cards show each plant's daily use, and automation status shows which pumps and blowers run in auto — a one means auto.",
        },
        {
          label: 'Inventory', title: 'Chemicals, plant by plant',
          body: "<em>Sidebar → Inventory.</em> It has an <strong>All Store</strong> tab and one tab per plant. For <strong>TATA JUSCO 150 KLD</strong>: <strong>Urea</strong>, <strong>Chlorine Balance</strong> (<strong>53 Kg</strong> in stock) and <strong>DAP</strong>, each with its last consumption and expected daily use — <strong>4.89</strong>, <strong>3.75</strong> and <strong>1 Kg</strong>. The warning sign flags stock to check.",
          voice: "From the sidebar, open Inventory. Each plant has a tab showing every chemical's stock, last consumption and expected daily use, with a warning sign where stock needs checking.",
        },
        {
          label: 'Tickets', title: 'Every issue, counted and tracked',
          body: "<em>Sidebar → Tickets.</em> It counts <strong>14 open</strong> (all overdue and escalated) and <strong>61 closed</strong>, split by category — <strong>Process</strong>, <strong>Electrical</strong>, <strong>Mechanical</strong> and more. Below, each ticket carries its tags, time, category and plant. <strong>Create New Ticket</strong> raises one by hand.",
          voice: "From the sidebar, open Tickets. It counts open and closed issues by category and lists each with its tags, plant and time. You can also raise one by hand.",
        },
        {
          label: 'Ticket', title: 'One ticket, start to finish',
          body: "<em>Sidebar → Tickets → click a ticket.</em> You get the full story: tags (<strong>automatic</strong>, <strong>overdue</strong>, <strong>Escalation Level 3</strong>), the plant, the problem — <em>none of the blowers have run for 35 minutes</em> — and the action, <em>Turn ON the Blower</em>. <strong>History</strong> logs when it arose, went overdue and escalated; add a comment or <strong>Resolve</strong> it here.",
          voice: "In Tickets, click any ticket to see the problem, the action to take and its history — when it arose, went overdue and escalated. Resolve it right here.",
        },
        {
          label: 'ScadaView', title: 'The plant, live',
          body: "<em>Sidebar → ScadaView - Tata Steel UISL → Tata Steel UISL 150 KLD.</em> The 150 KLD process runs <strong>LIVE</strong>: grit and bar screen chambers, oil &amp; grease tank, <strong>equalization tank</strong>, two <strong>MBBR reactors</strong>, <strong>tube settler</strong>, chlorine contact and treated water tanks, then <strong>ACF</strong> and <strong>MGF</strong> — with pump ON/OFF, flow and pressure readings. The clock and play button replay any past moment; <strong>Unit Processes</strong> jumps to a stage.",
          voice: "From the sidebar, open ScadaView, then the 150 K L D plant. It draws the process live, from the grit chamber through the reactors to the filters, with every pump, flow and pressure.",
        },
        {
          label: 'Analytics', title: '150 KLD at a glance',
          body: "<em>Sidebar → Tata Steel UISL 150 KLD → Tata Steel UISL 150 KLD Analytics.</em> It opens on the <strong>Plant Summary</strong>: outlet turbidity <strong>3.81</strong> NTU, energy <strong>90.5</strong> KWh/day, STP inlet <strong>97</strong> and outlet <strong>90</strong> KLD. The same controls bar sits on top.",
          voice: "From the sidebar, expand Tata Steel 150 K L D and open its Analytics. It starts with a plant summary — turbidity, energy, and inlet and outlet flow.",
        },
        {
          label: 'Level', title: 'Tanks and flow',
          body: "<em>Sidebar → Tata Steel UISL 150 KLD → Analytics, scroll down.</em> <strong>Level and Flow</strong> lists tank volumes against reference — <strong>EQT 68.52</strong> of 94.80 KL, <strong>CCT 5.21</strong> and <strong>TWT 5.37</strong> — then charts each tank's level in metres (equalization <strong>2.08</strong>), inlet flow <strong>3.69</strong> and outlet flow <strong>5.18</strong> m³/hour.",
          voice: "Scroll the 150 K L D Analytics page to level and flow — each tank's volume and level, with hourly inlet and outlet flow.",
        },
        {
          label: 'Expand', title: 'Open any chart up',
          body: "<em>Sidebar → Tata Steel UISL 150 KLD → Analytics, hover a widget.</em> Its tools: <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (<strong>Table</strong> or <strong>Bar Graph</strong>), <strong>edit</strong> and <strong>info</strong>. Expanded, click a legend entry to hide or show that tank, drag to zoom and <strong>Reset Zoom</strong> to return. Changed a chart? <strong>Save Current View</strong> keeps it.",
          voice: "On the Analytics page, hover any chart to download, expand or switch it to a table. Expanded, click a legend to hide a line, and save the view you like.",
        },
        {
          label: 'Quality', title: 'Quality, inside the band',
          body: "<em>Sidebar → Tata Steel UISL 150 KLD → Analytics, scroll down.</em> <strong>Quality</strong> charts outlet turbidity inside its green band (<strong>3.81</strong> NTU). The <strong>Quality Parameters (Inlet &amp; Outlet)</strong> table — inlet pH and TDS, MBBR pH and DO, outlet pH and FRC — read <strong>No Data Available</strong> for this window.",
          voice: "Further down the Analytics page, quality shows turbidity inside its band. The inlet and outlet parameter table had no data in this window.",
        },
        {
          label: 'Safety', title: 'Pressures and safety sensors',
          body: "<em>Sidebar → Tata Steel UISL 150 KLD → Analytics, scroll down.</em> <strong>Safety and Pressure</strong> tracks <strong>blower header pressure</strong> (<strong>0.33</strong>), <strong>MGF</strong> and <strong>ACF</strong> inlet pressure (<strong>1.11</strong> and <strong>0.31</strong>), and <strong>Bar Screen Choking</strong> (<strong>0</strong>%, limit 75%). Delta Pressure has no metric selected yet; the <strong>Flooding sensor</strong> and <strong>Hooter</strong> tiles sit below.",
          voice: "Next on the Analytics page, safety and pressure tracks the blower header, the filter inlets and bar screen choking, with flooding and hooter alarms below.",
        },
        {
          label: 'Equipment', title: 'Every pump and blower',
          body: "<em>Sidebar → Tata Steel UISL 150 KLD → Analytics, near the bottom.</em> After the <strong>Energy Consumption</strong> chart, <strong>Equipment Performance and Automation</strong> charts each machine on or off: raw sewage lifting, <strong>air blowers</strong>, filter feed, chlorine dosing and backwash pumps. Both air blowers read <strong>0</strong> at the end of the window — the same story as the open blower ticket. <strong>Running hours</strong>, <strong>Auto Manual</strong> and <strong>Trip Status</strong> follow.",
          voice: "Near the bottom of the Analytics page, equipment charts show every pump and blower on or off — both air blowers are off, matching the open ticket. Running hours, auto-manual and trips follow.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "<em>Any page → the calendar icon at the end of the controls bar.</em> The range picker offers <strong>Today</strong>, <strong>Yesterday</strong>, <strong>Last 24 Hours</strong> through <strong>Last 6 Months</strong>, or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. Granularity follows the window — <strong>Days</strong> or <strong>Weeks</strong> here — and <strong>Apply Selection</strong> redraws every chart.",
          voice: "On any page, click the calendar icon at the end of the controls bar. Pick a preset or custom dates; granularity follows the window, and apply selection redraws every chart.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "All from the sidebar: <strong>Dashboard</strong> for all three plants at a glance. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemicals. <strong>ScadaView - Tata Steel UISL</strong> for the live process. <strong>Tata Steel UISL 150 KLD → Analytics</strong> for trends, and <strong>Maintenance</strong> and <strong>Task</strong> beside them.",
          voice: "All from the sidebar: Dashboard for the overview, Tickets for what needs attention, Inventory for chemicals, ScadaView live, and each plant's Analytics for the trends.",
        },
      ],
    },
    hi: {
      title: 'टाटा स्टील UISL 150 KLD,<br><em>पूरा प्लांट एक स्क्रीन पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और 150 KLD एनालिटिक्स — और साइडबार से हर एक तक कैसे पहुँचें।',
      chapter: 'डेमो · टाटा स्टील UISL 150 KLD',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेन्यू दूर',
          body: "<strong>मेन्यू आइकन</strong> (ऊपर बाएँ) साइडबार खोलता है। ऊपर से नीचे: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, हर प्लांट की एक एंट्री — <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — और <strong>Task</strong>। <strong>Tata Steel UISL 150 KLD</strong> खोलें तो <strong>Maintenance</strong> और <strong>Tata Steel UISL 150 KLD Analytics</strong> मिलते हैं।",
          voice: "मेन्यू आइकन पर क्लिक करके साइडबार खोलें: डैशबोर्ड, इन्वेंटरी, टिकट्स, स्काडाव्यू, हर प्लांट की एक एंट्री, और टास्क। टाटा स्टील 150 के एल डी खोलें तो उसके मेंटेनेंस और एनालिटिक्स पेज मिलते हैं।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज चलाने वाले कंट्रोल',
          body: "<em>साइडबार → Dashboard, या किसी प्लांट का Analytics।</em> हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "साइडबार से डैशबोर्ड या कोई भी एनालिटिक्स पेज खोलें। ऊपर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख सीमा हर विजेट चलाते हैं; रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'आपके प्लांट, और किस पर ध्यान चाहिए',
          body: "<em>साइडबार → Dashboard।</em> यह <strong>मैप विजेट</strong> पर खुलता है — आपकी साइट अपनी <strong>आउटलेट टर्बिडिटी</strong> (<strong>1.4</strong>) के साथ — और बगल में <strong>टिकट विजेट</strong>: हर खुली समस्या उसके प्लांट, समय और प्रकार के साथ, जैसे 150 KLD पर <em>ब्लोअर चलने के बावजूद ब्लोअर प्रेशर कम है</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। यह आपकी साइट के मैप और आउटलेट टर्बिडिटी से शुरू होता है, साथ में हर प्लांट के खुले टिकट हैं।",
        },
        {
          label: 'फ्लो', title: 'हर प्लांट का पानी अंदर, पानी बाहर',
          body: "<em>साइडबार → Dashboard, नीचे स्क्रॉल करें।</em> <strong>फ्लो ऑफ़ ईच प्लांट</strong> पिछले 24 घंटों के लिए तीनों को साथ रखता है: 50 KLD इनलेट <strong>42.68</strong> / आउटलेट <strong>56.68</strong>, 150 KLD इनलेट <strong>97.19</strong> / आउटलेट <strong>90.89</strong>, और 1000 KLD इनलेट <strong>1004</strong> / आउटलेट <strong>1007.41</strong> KLD। हर कार्ड अपनी अवधि और पिछली अवधि से बदलाव दिखाता है।",
          voice: "साइडबार वाले डैशबोर्ड में नीचे फ्लो ऑफ़ ईच प्लांट तक स्क्रॉल करें — इनलेट और आउटलेट साथ-साथ। 150 के एल डी ने लगभग 97 लिया और लगभग 91 बाहर भेजा।",
        },
        {
          label: 'टर्बिडिटी', title: 'सीमा के सामने टर्बिडिटी',
          body: "<em>साइडबार → Dashboard, नीचे स्क्रॉल करें।</em> <strong>आउटलेट क्वालिटी पैरामीटर</strong> हर प्लांट की आउटलेट टर्बिडिटी को <strong>&lt;10 NTU</strong> संदर्भ के सामने दिखाता है — सीमा के भीतर हरा, ऊपर लाल। तीनों आराम से भीतर हैं: 50 KLD <strong>1.36</strong>, 150 KLD <strong>3.85</strong> और 1000 KLD <strong>0.72</strong> NTU।",
          voice: "डैशबोर्ड में और नीचे, आउटलेट टर्बिडिटी दस एन टी यू की सीमा के सामने दिखती है। तीनों प्लांट हरे बैंड में आराम से हैं।",
        },
        {
          label: 'ऑटोमेशन', title: 'ऊर्जा, और क्या ऑटो में चलता है',
          body: "<em>साइडबार → Dashboard, पेज के नीचे।</em> <strong>एनर्जी कंजम्प्शन</strong> कार्ड 150 KLD पर <strong>90.8</strong> KWh/दिन दिखाते हैं। फिर <strong>ऑटोमेशन स्टेटस</strong> हर प्लांट का हर पंप और ब्लोअर दिखाता है — <strong>1</strong> यानी <strong>ऑटो</strong>, <strong>0</strong> यानी मैनुअल — ताकि मैनुअल में छूटा पंप या ब्लोअर तुरंत दिखे।",
          voice: "डैशबोर्ड के नीचे, एनर्जी कार्ड हर प्लांट की रोज़ की खपत दिखाते हैं, और ऑटोमेशन स्टेटस बताता है कौन से पंप और ब्लोअर ऑटो में हैं — एक यानी ऑटो।",
        },
        {
          label: 'इन्वेंटरी', title: 'प्लांट-वार केमिकल',
          body: "<em>साइडबार → Inventory।</em> इसमें <strong>ऑल स्टोर</strong> टैब और हर प्लांट का एक टैब है। <strong>TATA JUSCO 150 KLD</strong> के लिए: <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong> (<strong>53 Kg</strong> स्टॉक) और <strong>DAP</strong>, हर एक की आखिरी खपत और अपेक्षित रोज़ की खपत — <strong>4.89</strong>, <strong>3.75</strong> और <strong>1 Kg</strong>। चेतावनी चिह्न जाँचने लायक स्टॉक बताता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। हर प्लांट के टैब में हर केमिकल का स्टॉक, आखिरी खपत और अपेक्षित रोज़ की खपत है, और जाँचने लायक स्टॉक पर चेतावनी चिह्न।",
        },
        {
          label: 'टिकट', title: 'हर समस्या, गिनी और ट्रैक की हुई',
          body: "<em>साइडबार → Tickets।</em> यह <strong>14 खुले</strong> (सभी ओवरड्यू और एस्केलेटेड) और <strong>61 बंद</strong> गिनता है, श्रेणी अनुसार — <strong>प्रोसेस</strong>, <strong>इलेक्ट्रिकल</strong>, <strong>मैकेनिकल</strong> आदि। नीचे हर टिकट अपने टैग, समय, श्रेणी और प्लांट के साथ है। <strong>Create New Ticket</strong> से हाथ से टिकट बनाएँ।",
          voice: "साइडबार से टिकट्स खोलें। यह खुली और बंद समस्याएँ श्रेणी अनुसार गिनता है, और हर एक को टैग, प्लांट और समय के साथ दिखाता है। आप हाथ से भी टिकट बना सकते हैं।",
        },
        {
          label: 'टिकट', title: 'एक टिकट, शुरू से अंत तक',
          body: "<em>साइडबार → Tickets → किसी टिकट पर क्लिक करें।</em> पूरी कहानी मिलती है: टैग (<strong>ऑटोमैटिक</strong>, <strong>ओवरड्यू</strong>, <strong>एस्केलेशन लेवल 3</strong>), प्लांट, समस्या — <em>35 मिनट से कोई ब्लोअर नहीं चला</em> — और कार्रवाई, <em>ब्लोअर चालू करें</em>। <strong>हिस्ट्री</strong> बताती है कब समस्या आई, कब ओवरड्यू हुई और कब एस्केलेट हुई; यहीं कमेंट जोड़ें या <strong>Resolve</strong> करें।",
          voice: "टिकट्स में किसी भी टिकट पर क्लिक करें तो समस्या, करने वाली कार्रवाई और पूरी हिस्ट्री दिखती है — कब आई, कब ओवरड्यू और कब एस्केलेट हुई। इसे यहीं रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'प्लांट, लाइव',
          body: "<em>साइडबार → ScadaView - Tata Steel UISL → Tata Steel UISL 150 KLD।</em> 150 KLD प्रोसेस <strong>लाइव</strong> चलता है: ग्रिट और बार स्क्रीन चैंबर, ऑयल व ग्रीस टैंक, <strong>इक्वलाइज़ेशन टैंक</strong>, दो <strong>MBBR रिएक्टर</strong>, <strong>ट्यूब सेटलर</strong>, क्लोरीन कॉन्टैक्ट और ट्रीटेड वॉटर टैंक, फिर <strong>ACF</strong> और <strong>MGF</strong> — पंप ON/OFF, फ्लो और प्रेशर रीडिंग के साथ। घड़ी और प्ले बटन कोई भी पिछला पल दोहराते हैं; <strong>Unit Processes</strong> किसी चरण पर ले जाता है।",
          voice: "साइडबार से स्काडाव्यू खोलें, फिर 150 के एल डी प्लांट। यह प्रोसेस लाइव दिखाता है, ग्रिट चैंबर से रिएक्टर होते हुए फ़िल्टर तक, हर पंप, फ्लो और प्रेशर के साथ।",
        },
        {
          label: 'एनालिटिक्स', title: '150 KLD एक नज़र में',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Tata Steel UISL 150 KLD Analytics।</em> यह <strong>प्लांट समरी</strong> पर खुलता है: आउटलेट टर्बिडिटी <strong>3.81</strong> NTU, ऊर्जा <strong>90.5</strong> KWh/दिन, STP इनलेट <strong>97</strong> और आउटलेट <strong>90</strong> KLD। ऊपर वही कंट्रोल बार है।",
          voice: "साइडबार में टाटा स्टील 150 के एल डी खोलें और उसका एनालिटिक्स चुनें। यह प्लांट समरी से शुरू होता है — टर्बिडिटी, ऊर्जा, और इनलेट व आउटलेट फ्लो।",
        },
        {
          label: 'लेवल', title: 'टैंक और फ्लो',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, नीचे स्क्रॉल करें।</em> <strong>लेवल एंड फ्लो</strong> टैंक वॉल्यूम को संदर्भ के सामने दिखाता है — <strong>EQT 68.52</strong> / 94.80 KL, <strong>CCT 5.21</strong> और <strong>TWT 5.37</strong> — फिर हर टैंक का लेवल मीटर में (इक्वलाइज़ेशन <strong>2.08</strong>), इनलेट फ्लो <strong>3.69</strong> और आउटलेट फ्लो <strong>5.18</strong> m³/घंटा।",
          voice: "150 के एल डी एनालिटिक्स पेज पर लेवल एंड फ्लो तक स्क्रॉल करें — हर टैंक का वॉल्यूम और लेवल, साथ में घंटेवार इनलेट और आउटलेट फ्लो।",
        },
        {
          label: 'एक्सपैंड', title: 'कोई भी चार्ट खोलें',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, किसी विजेट पर होवर करें।</em> टूल: <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>Choose chart</strong> (<strong>Table</strong> या <strong>Bar Graph</strong>), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। एक्सपैंड करके लेजेंड पर क्लिक करें तो वह टैंक छिपे या दिखे, ड्रैग करके ज़ूम करें और <strong>Reset Zoom</strong> से लौटें। चार्ट बदला? <strong>Save Current View</strong> उसे रखता है।",
          voice: "एनालिटिक्स पेज पर किसी भी चार्ट पर होवर करके डाउनलोड, एक्सपैंड या टेबल में बदलें। एक्सपैंड करके लेजेंड पर क्लिक से लाइन छिपाएँ, और पसंद का व्यू सेव करें।",
        },
        {
          label: 'क्वालिटी', title: 'क्वालिटी, बैंड के भीतर',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, नीचे स्क्रॉल करें।</em> <strong>क्वालिटी</strong> आउटलेट टर्बिडिटी को हरे बैंड के भीतर दिखाता है (<strong>3.81</strong> NTU)। <strong>क्वालिटी पैरामीटर (इनलेट और आउटलेट)</strong> टेबल — इनलेट pH और TDS, MBBR pH और DO, आउटलेट pH और FRC — इस अवधि में <strong>No Data Available</strong> दिखाती है।",
          voice: "एनालिटिक्स पेज पर और नीचे, क्वालिटी में टर्बिडिटी बैंड के भीतर है। इनलेट और आउटलेट पैरामीटर टेबल में इस अवधि का डेटा नहीं था।",
        },
        {
          label: 'सेफ़्टी', title: 'प्रेशर और सेफ़्टी सेंसर',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, नीचे स्क्रॉल करें।</em> <strong>सेफ़्टी एंड प्रेशर</strong> <strong>ब्लोअर हेडर प्रेशर</strong> (<strong>0.33</strong>), <strong>MGF</strong> और <strong>ACF</strong> इनलेट प्रेशर (<strong>1.11</strong> और <strong>0.31</strong>), और <strong>बार स्क्रीन चोकिंग</strong> (<strong>0</strong>%, सीमा 75%) ट्रैक करता है। डेल्टा प्रेशर में अभी कोई मेट्रिक नहीं चुना गया; नीचे <strong>फ़्लडिंग सेंसर</strong> और <strong>हूटर</strong> टाइल हैं।",
          voice: "एनालिटिक्स पेज पर आगे, सेफ़्टी एंड प्रेशर ब्लोअर हेडर, फ़िल्टर इनलेट और बार स्क्रीन चोकिंग ट्रैक करता है, नीचे फ़्लडिंग और हूटर अलार्म हैं।",
        },
        {
          label: 'उपकरण', title: 'हर पंप और ब्लोअर',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, पेज के नीचे की ओर।</em> <strong>एनर्जी कंजम्प्शन</strong> चार्ट के बाद <strong>इक्विपमेंट परफ़ॉर्मेंस एंड ऑटोमेशन</strong> हर मशीन को ON या OFF दिखाता है: रॉ सीवेज लिफ़्टिंग, <strong>एयर ब्लोअर</strong>, फ़िल्टर फ़ीड, क्लोरीन डोज़िंग और बैकवॉश पंप। अवधि के अंत में दोनों एयर ब्लोअर <strong>0</strong> पर हैं — वही बात जो खुला ब्लोअर टिकट कहता है। फिर <strong>रनिंग आवर्स</strong>, <strong>ऑटो मैनुअल</strong> और <strong>ट्रिप स्टेटस</strong>।",
          voice: "एनालिटिक्स पेज के नीचे, उपकरण चार्ट हर पंप और ब्लोअर को ON या OFF दिखाते हैं — दोनों एयर ब्लोअर बंद हैं, जैसा खुला टिकट कहता है। फिर रनिंग आवर्स, ऑटो-मैनुअल और ट्रिप।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रेज़ोल्यूशन',
          body: "<em>कोई भी पेज → कंट्रोल बार के अंत में कैलेंडर आइकन।</em> रेंज पिकर में <strong>आज</strong>, <strong>कल</strong>, <strong>पिछले 24 घंटे</strong> से <strong>पिछले 6 महीने</strong> तक, या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong> हैं। ग्रैन्युलैरिटी अवधि के अनुसार बदलती है — यहाँ <strong>दिन</strong> या <strong>हफ़्ते</strong> — और <strong>Apply Selection</strong> हर चार्ट दोबारा बनाता है।",
          voice: "किसी भी पेज पर कंट्रोल बार के अंत में कैलेंडर आइकन पर क्लिक करें। प्रीसेट या कस्टम तारीखें चुनें; ग्रैन्युलैरिटी अवधि के अनुसार बदलती है, और अप्लाई सिलेक्शन हर चार्ट दोबारा बनाता है।",
        },
        {
          label: 'सारांश', title: 'किस काम के लिए कौन-सा पेज',
          body: "सब साइडबार से: तीनों प्लांट एक नज़र में देखने के लिए <strong>Dashboard</strong>। ध्यान चाहने वाली बातों के लिए <strong>Tickets</strong>। केमिकल के लिए <strong>Inventory</strong>। लाइव प्रोसेस के लिए <strong>ScadaView - Tata Steel UISL</strong>। ट्रेंड के लिए <strong>Tata Steel UISL 150 KLD → Analytics</strong>, और साथ में <strong>Maintenance</strong> और <strong>Task</strong>।",
          voice: "सब साइडबार से: ओवरव्यू के लिए डैशबोर्ड, ध्यान चाहने वाली बातों के लिए टिकट्स, केमिकल के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और ट्रेंड के लिए हर प्लांट का एनालिटिक्स।",
        },
      ],
    },
    ta: {
      title: 'டாடா ஸ்டீல் UISL 150 KLD,<br><em>முழு ஆலையும் ஒரே திரையில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் 150 KLD அனலிட்டிக்ஸ் — சைட்பாரிலிருந்து ஒவ்வொன்றையும் எப்படி அடைவது.',
      chapter: 'டெமோ · டாடா ஸ்டீல் UISL 150 KLD',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாம், ஒரு மெனு தூரத்தில்',
          body: "<strong>மெனு ஐகான்</strong> (மேல் இடது) சைட்பாரைத் திறக்கிறது. மேலிருந்து கீழாக: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, ஒவ்வொரு ஆலைக்கும் ஒரு பதிவு — <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — மற்றும் <strong>Task</strong>. <strong>Tata Steel UISL 150 KLD</strong> ஐ விரித்தால் <strong>Maintenance</strong> மற்றும் <strong>Tata Steel UISL 150 KLD Analytics</strong>.",
          voice: "மெனு ஐகானைக் கிளிக் செய்து சைட்பாரைத் திறக்கவும்: டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்ஸ், ஸ்காடாவியூ, ஒவ்வொரு ஆலைக்கும் ஒரு பதிவு, மற்றும் டாஸ்க். டாடா ஸ்டீல் 150 கே எல் டி யை விரித்தால் அதன் மெயின்டெனன்ஸ், அனலிட்டிக்ஸ் பக்கங்கள்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "<em>சைட்பார் → Dashboard, அல்லது ஏதேனும் ஆலையின் Analytics.</em> ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கம்</strong> தேர்வு, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong> முன்னமைவு, <strong>இருந்து</strong> / <strong>வரை</strong> தேதிகள் — இவை கீழே உள்ள எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டு அல்லது எந்த அனலிட்டிக்ஸ் பக்கத்தையும் திறக்கவும். மேலே பக்கத் தேர்வு, கிரானுலாரிட்டி, தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன; ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள் மேல் வலதுபுறம்.",
        },
        {
          label: 'வரைபடம்', title: 'உங்கள் ஆலைகள், கவனிக்க வேண்டியவை',
          body: "<em>சைட்பார் → Dashboard.</em> இது <strong>மேப் விட்ஜெட்</strong> உடன் திறக்கிறது — உங்கள் தளம் அதன் <strong>அவுட்லெட் கலங்கல்</strong> (<strong>1.4</strong>) உடன் — அருகில் <strong>டிக்கெட் விட்ஜெட்</strong>: ஒவ்வொரு திறந்த பிரச்சினையும் ஆலை, நேரம், வகையுடன், உதாரணமாக 150 KLD இல் <em>ப்ளோயர்கள் ஓடியும் ப்ளோயர் அழுத்தம் குறைவு</em>.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டைத் திறக்கவும். இது உங்கள் தளத்தின் வரைபடம் மற்றும் அவுட்லெட் கலங்கலுடன் தொடங்குகிறது, அருகில் ஒவ்வொரு ஆலையின் திறந்த டிக்கெட்டுகள்.",
        },
        {
          label: 'ஓட்டம்', title: 'ஒவ்வொரு ஆலைக்கும் உள்ளே, வெளியே',
          body: "<em>சைட்பார் → Dashboard, கீழே உருட்டவும்.</em> <strong>ஃப்ளோ ஆஃப் ஈச் பிளான்ட்</strong> கடந்த 24 மணிநேரத்துக்கு மூன்றையும் அருகருகே காட்டுகிறது: 50 KLD இன்லெட் <strong>42.68</strong> / அவுட்லெட் <strong>56.68</strong>, 150 KLD இன்லெட் <strong>97.19</strong> / அவுட்லெட் <strong>90.89</strong>, 1000 KLD இன்லெட் <strong>1004</strong> / அவுட்லெட் <strong>1007.41</strong> KLD. ஒவ்வொரு அட்டையும் அதன் காலம் மற்றும் முந்தைய காலத்திலிருந்து மாற்றத்தைக் காட்டுகிறது.",
          voice: "சைட்பாரின் டாஷ்போர்டில் கீழே உருட்டினால், ஒவ்வொரு ஆலையின் இன்லெட், அவுட்லெட் அருகருகே. 150 கே எல் டி சுமார் 97 உள்வாங்கி சுமார் 91 வெளியேற்றியது.",
        },
        {
          label: 'கலங்கல்', title: 'வரம்புக்கு எதிரான கலங்கல்',
          body: "<em>சைட்பார் → Dashboard, கீழே உருட்டவும்.</em> <strong>அவுட்லெட் தர அளவுரு</strong> ஒவ்வொரு ஆலையின் அவுட்லெட் கலங்கலை <strong>&lt;10 NTU</strong> குறிப்புக்கு எதிராக வரைகிறது — வரம்புக்குள் பச்சை, மேலே சிவப்பு. மூன்றும் நன்றாக உள்ளே: 50 KLD <strong>1.36</strong>, 150 KLD <strong>3.85</strong>, 1000 KLD <strong>0.72</strong> NTU.",
          voice: "டாஷ்போர்டில் இன்னும் கீழே, அவுட்லெட் கலங்கல் பத்து என் டி யு வரம்புக்கு எதிராக வரையப்படுகிறது. மூன்று ஆலைகளும் பச்சைப் பட்டைக்குள் நன்றாக உள்ளன.",
        },
        {
          label: 'ஆட்டோமேஷன்', title: 'ஆற்றல், ஆட்டோவில் இயங்குபவை',
          body: "<em>சைட்பார் → Dashboard, பக்கத்தின் அடியில்.</em> <strong>ஆற்றல் நுகர்வு</strong> அட்டைகள் 150 KLD இல் <strong>90.8</strong> KWh/நாள் காட்டுகின்றன. பின் <strong>ஆட்டோமேஷன் நிலை</strong> ஒவ்வொரு ஆலையின் ஒவ்வொரு பம்ப், ப்ளோயரையும் பட்டியலிடுகிறது — <strong>1</strong> என்றால் <strong>ஆட்டோ</strong>, <strong>0</strong> என்றால் மேனுவல் — மேனுவலில் விடப்பட்ட பம்ப் உடனே தெரியும்.",
          voice: "டாஷ்போர்டின் அடியில், ஆற்றல் அட்டைகள் ஒவ்வொரு ஆலையின் தினசரி பயன்பாட்டைக் காட்டுகின்றன, ஆட்டோமேஷன் நிலை எந்த பம்புகள், ப்ளோயர்கள் ஆட்டோவில் உள்ளன என்று காட்டுகிறது — ஒன்று என்றால் ஆட்டோ.",
        },
        {
          label: 'இன்வென்டரி', title: 'ஆலை வாரியாக ரசாயனங்கள்',
          body: "<em>சைட்பார் → Inventory.</em> இதில் <strong>ஆல் ஸ்டோர்</strong> தாவலும் ஒவ்வொரு ஆலைக்கும் ஒரு தாவலும் உள்ளன. <strong>TATA JUSCO 150 KLD</strong> க்கு: <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong> (<strong>53 Kg</strong> இருப்பு), <strong>DAP</strong> — ஒவ்வொன்றின் கடைசி நுகர்வு மற்றும் எதிர்பார்க்கப்படும் தினசரி பயன்பாடு — <strong>4.89</strong>, <strong>3.75</strong>, <strong>1 Kg</strong>. எச்சரிக்கை குறி சரிபார்க்க வேண்டிய இருப்பைக் காட்டுகிறது.",
          voice: "சைட்பாரிலிருந்து இன்வென்டரியைத் திறக்கவும். ஒவ்வொரு ஆலையின் தாவலிலும் ஒவ்வொரு ரசாயனத்தின் இருப்பு, கடைசி நுகர்வு, எதிர்பார்க்கப்படும் தினசரி பயன்பாடு, சரிபார்க்க வேண்டிய இடத்தில் எச்சரிக்கை குறியுடன்.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'ஒவ்வொரு பிரச்சினையும், எண்ணி கண்காணிக்கப்படுகிறது',
          body: "<em>சைட்பார் → Tickets.</em> இது <strong>14 திறந்தவை</strong> (அனைத்தும் தாமதம், உயர்த்தப்பட்டவை) மற்றும் <strong>61 மூடியவை</strong> எண்ணுகிறது, வகை வாரியாக — <strong>ப்ராசஸ்</strong>, <strong>எலக்ட்ரிகல்</strong>, <strong>மெக்கானிக்கல்</strong> போன்றவை. கீழே ஒவ்வொரு டிக்கெட்டும் அதன் குறிச்சொற்கள், நேரம், வகை, ஆலையுடன். <strong>Create New Ticket</strong> கையால் ஒன்றை எழுப்புகிறது.",
          voice: "சைட்பாரிலிருந்து டிக்கெட்ஸைத் திறக்கவும். இது திறந்த மற்றும் மூடிய பிரச்சினைகளை வகை வாரியாக எண்ணி, ஒவ்வொன்றையும் குறிச்சொற்கள், ஆலை, நேரத்துடன் காட்டுகிறது. கையாலும் ஒன்றை உருவாக்கலாம்.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட், தொடக்கம் முதல் முடிவு வரை',
          body: "<em>சைட்பார் → Tickets → ஒரு டிக்கெட்டைக் கிளிக் செய்யவும்.</em> முழுக் கதை: குறிச்சொற்கள் (<strong>ஆட்டோமேட்டிக்</strong>, <strong>தாமதம்</strong>, <strong>எஸ்கலேஷன் நிலை 3</strong>), ஆலை, பிரச்சினை — <em>35 நிமிடங்களாக எந்த ப்ளோயரும் ஓடவில்லை</em> — மற்றும் செயல், <em>ப்ளோயரை இயக்கவும்</em>. <strong>வரலாறு</strong> அது எப்போது எழுந்தது, தாமதமானது, உயர்த்தப்பட்டது என்று பதிவு செய்கிறது; இங்கேயே கருத்து சேர்க்கவும் அல்லது <strong>Resolve</strong> செய்யவும்.",
          voice: "டிக்கெட்ஸில் எந்த டிக்கெட்டையும் கிளிக் செய்தால் பிரச்சினை, எடுக்க வேண்டிய செயல், முழு வரலாறு தெரியும் — எப்போது எழுந்தது, தாமதமானது, உயர்த்தப்பட்டது. இங்கேயே தீர்க்கலாம்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'ஆலை, நேரலையில்',
          body: "<em>சைட்பார் → ScadaView - Tata Steel UISL → Tata Steel UISL 150 KLD.</em> 150 KLD செயல்முறை <strong>நேரலையில்</strong>: கிரிட், பார் ஸ்கிரீன் அறைகள், எண்ணெய் மற்றும் கிரீஸ் தொட்டி, <strong>சமன்படுத்தும் தொட்டி</strong>, இரண்டு <strong>MBBR உலைகள்</strong>, <strong>ட்யூப் செட்லர்</strong>, குளோரின் தொடர்பு மற்றும் சுத்திகரிக்கப்பட்ட நீர் தொட்டிகள், பின் <strong>ACF</strong>, <strong>MGF</strong> — பம்ப் ON/OFF, ஓட்டம், அழுத்த அளவீடுகளுடன். கடிகாரமும் ப்ளே பொத்தானும் கடந்த எந்தத் தருணத்தையும் மீண்டும் காட்டும்; <strong>Unit Processes</strong> ஒரு நிலைக்குச் செல்லும்.",
          voice: "சைட்பாரிலிருந்து ஸ்காடாவியூவைத் திறந்து, 150 கே எல் டி ஆலையைத் தேர்ந்தெடுக்கவும். இது செயல்முறையை நேரலையில் வரைகிறது, கிரிட் அறையிலிருந்து உலைகள் வழியாக வடிகட்டிகள் வரை, ஒவ்வொரு பம்ப், ஓட்டம், அழுத்தத்துடன்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: '150 KLD ஒரே பார்வையில்',
          body: "<em>சைட்பார் → Tata Steel UISL 150 KLD → Tata Steel UISL 150 KLD Analytics.</em> இது <strong>ஆலைச் சுருக்கத்துடன்</strong> திறக்கிறது: அவுட்லெட் கலங்கல் <strong>3.81</strong> NTU, ஆற்றல் <strong>90.5</strong> KWh/நாள், STP இன்லெட் <strong>97</strong>, அவுட்லெட் <strong>90</strong> KLD. அதே கட்டுப்பாட்டுப் பட்டை மேலே உள்ளது.",
          voice: "சைட்பாரில் டாடா ஸ்டீல் 150 கே எல் டி யை விரித்து அதன் அனலிட்டிக்ஸைத் திறக்கவும். இது ஆலைச் சுருக்கத்துடன் தொடங்குகிறது — கலங்கல், ஆற்றல், இன்லெட் மற்றும் அவுட்லெட் ஓட்டம்.",
        },
        {
          label: 'நிலை', title: 'தொட்டிகளும் ஓட்டமும்',
          body: "<em>சைட்பார் → Tata Steel UISL 150 KLD → Analytics, கீழே உருட்டவும்.</em> <strong>லெவல் அண்ட் ஃப்ளோ</strong> தொட்டி அளவுகளை குறிப்புக்கு எதிராகப் பட்டியலிடுகிறது — <strong>EQT 68.52</strong> / 94.80 KL, <strong>CCT 5.21</strong>, <strong>TWT 5.37</strong> — பின் ஒவ்வொரு தொட்டியின் நிலை மீட்டரில் (சமன்படுத்தல் <strong>2.08</strong>), இன்லெட் ஓட்டம் <strong>3.69</strong>, அவுட்லெட் ஓட்டம் <strong>5.18</strong> m³/மணி.",
          voice: "150 கே எல் டி அனலிட்டிக்ஸ் பக்கத்தில் லெவல் அண்ட் ஃப்ளோ வரை உருட்டவும் — ஒவ்வொரு தொட்டியின் அளவும் நிலையும், மணிநேர இன்லெட் மற்றும் அவுட்லெட் ஓட்டத்துடன்.",
        },
        {
          label: 'விரிவாக்கம்', title: 'எந்த வரைபடத்தையும் திறக்கவும்',
          body: "<em>சைட்பார் → Tata Steel UISL 150 KLD → Analytics, ஒரு விட்ஜெட் மீது வைக்கவும்.</em> கருவிகள்: <strong>டவுன்லோட்</strong>, <strong>விரிவாக்கு</strong>, <strong>Choose chart</strong> (<strong>Table</strong> அல்லது <strong>Bar Graph</strong>), <strong>திருத்து</strong>, <strong>தகவல்</strong>. விரிவாக்கியதும், லெஜெண்ட் பதிவைக் கிளிக் செய்து அந்தத் தொட்டியை மறைக்கவும் காட்டவும், இழுத்து ஜூம் செய்து <strong>Reset Zoom</strong> மூலம் திரும்பவும். வரைபடத்தை மாற்றினீர்களா? <strong>Save Current View</strong>.",
          voice: "அனலிட்டிக்ஸ் பக்கத்தில், எந்த வரைபடத்தின் மீதும் வைத்து டவுன்லோட், விரிவாக்கம் அல்லது அட்டவணையாக மாற்றலாம். விரிவாக்கி லெஜெண்டைக் கிளிக் செய்து கோட்டை மறைக்கலாம், பிடித்த காட்சியைச் சேமிக்கலாம்.",
        },
        {
          label: 'தரம்', title: 'தரம், பட்டைக்குள்',
          body: "<em>சைட்பார் → Tata Steel UISL 150 KLD → Analytics, கீழே உருட்டவும்.</em> <strong>தரம்</strong> அவுட்லெட் கலங்கலை பச்சைப் பட்டைக்குள் காட்டுகிறது (<strong>3.81</strong> NTU). <strong>தர அளவுருக்கள் (இன்லெட் & அவுட்லெட்)</strong> அட்டவணை — இன்லெட் pH, TDS, MBBR pH, DO, அவுட்லெட் pH, FRC — இந்தக் காலத்தில் <strong>No Data Available</strong> எனக் காட்டியது.",
          voice: "அனலிட்டிக்ஸ் பக்கத்தில் இன்னும் கீழே, தரம் கலங்கலைப் பட்டைக்குள் காட்டுகிறது. இன்லெட் மற்றும் அவுட்லெட் அளவுரு அட்டவணையில் இந்தக் காலத்துக்கு தரவு இல்லை.",
        },
        {
          label: 'பாதுகாப்பு', title: 'அழுத்தங்களும் பாதுகாப்பு சென்சார்களும்',
          body: "<em>சைட்பார் → Tata Steel UISL 150 KLD → Analytics, கீழே உருட்டவும்.</em> <strong>பாதுகாப்பு மற்றும் அழுத்தம்</strong> <strong>ப்ளோயர் ஹெடர் அழுத்தம்</strong> (<strong>0.33</strong>), <strong>MGF</strong>, <strong>ACF</strong> இன்லெட் அழுத்தம் (<strong>1.11</strong>, <strong>0.31</strong>), <strong>பார் ஸ்கிரீன் அடைப்பு</strong> (<strong>0</strong>%, வரம்பு 75%) கண்காணிக்கிறது. டெல்டா அழுத்தத்துக்கு இன்னும் மெட்ரிக் தேர்வு செய்யப்படவில்லை; கீழே <strong>வெள்ள சென்சார்</strong>, <strong>ஹூட்டர்</strong> ஓடுகள்.",
          voice: "அனலிட்டிக்ஸ் பக்கத்தில் அடுத்து, பாதுகாப்பு மற்றும் அழுத்தம் ப்ளோயர் ஹெடர், வடிகட்டி இன்லெட்டுகள், பார் ஸ்கிரீன் அடைப்பைக் கண்காணிக்கிறது, கீழே வெள்ள மற்றும் ஹூட்டர் அலாரங்கள்.",
        },
        {
          label: 'உபகரணங்கள்', title: 'ஒவ்வொரு பம்பும் ப்ளோயரும்',
          body: "<em>சைட்பார் → Tata Steel UISL 150 KLD → Analytics, பக்கத்தின் அடிப்பகுதியில்.</em> <strong>ஆற்றல் நுகர்வு</strong> வரைபடத்துக்குப் பின், <strong>உபகரண செயல்திறன் மற்றும் ஆட்டோமேஷன்</strong> ஒவ்வொரு இயந்திரத்தையும் ON அல்லது OFF என வரைகிறது: கழிவுநீர் தூக்கும், <strong>காற்று ப்ளோயர்கள்</strong>, வடிகட்டி ஊட்டம், குளோரின் டோசிங், பேக்வாஷ் பம்புகள். காலத்தின் முடிவில் இரண்டு காற்று ப்ளோயர்களும் <strong>0</strong> — திறந்த ப்ளோயர் டிக்கெட் சொல்லும் அதே கதை. பின் <strong>இயங்கும் மணிநேரம்</strong>, <strong>ஆட்டோ மேனுவல்</strong>, <strong>ட்ரிப் நிலை</strong>.",
          voice: "அனலிட்டிக்ஸ் பக்கத்தின் அடியில், உபகரண வரைபடங்கள் ஒவ்வொரு பம்பும் ப்ளோயரும் ON அல்லது OFF எனக் காட்டுகின்றன — இரண்டு காற்று ப்ளோயர்களும் நின்றுள்ளன, திறந்த டிக்கெட்டைப் போலவே. பின் இயங்கும் மணிநேரம், ஆட்டோ-மேனுவல், ட்ரிப்.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "<em>எந்தப் பக்கமும் → கட்டுப்பாட்டுப் பட்டையின் முடிவில் உள்ள காலண்டர் ஐகான்.</em> வரம்புத் தேர்வியில் <strong>இன்று</strong>, <strong>நேற்று</strong>, <strong>கடந்த 24 மணிநேரம்</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை, அல்லது <strong>தனிப்பயன்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் செய்ய <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது — இங்கே <strong>நாட்கள்</strong> அல்லது <strong>வாரங்கள்</strong> — <strong>Apply Selection</strong> ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
          voice: "எந்தப் பக்கத்திலும், கட்டுப்பாட்டுப் பட்டையின் முடிவில் உள்ள காலண்டர் ஐகானைக் கிளிக் செய்யவும். முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்தெடுக்கவும்; கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, அப்ளை செலக்ஷன் ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "அனைத்தும் சைட்பாரிலிருந்து: மூன்று ஆலைகளையும் ஒரே பார்வையில் காண <strong>Dashboard</strong>. கவனம் தேவைப்படுவதற்கு <strong>Tickets</strong>. ரசாயனங்களுக்கு <strong>Inventory</strong>. நேரலை செயல்முறைக்கு <strong>ScadaView - Tata Steel UISL</strong>. போக்குகளுக்கு <strong>Tata Steel UISL 150 KLD → Analytics</strong>, அருகில் <strong>Maintenance</strong>, <strong>Task</strong>.",
          voice: "அனைத்தும் சைட்பாரிலிருந்து: கண்ணோட்டத்துக்கு டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு டிக்கெட்ஸ், ரசாயனங்களுக்கு இன்வென்டரி, நேரலைக்கு ஸ்காடாவியூ, போக்குகளுக்கு ஒவ்வொரு ஆலையின் அனலிட்டிக்ஸ்.",
        },
      ],
    },
    mr: {
      title: 'टाटा स्टील UISL 150 KLD,<br><em>संपूर्ण प्लांट एका स्क्रीनवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि 150 KLD ॲनालिटिक्स — आणि साइडबारवरून प्रत्येकापर्यंत कसे पोहोचायचे.',
      chapter: 'डेमो · टाटा स्टील UISL 150 KLD',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सर्व काही, एका मेन्यूवर',
          body: "<strong>मेन्यू आयकॉन</strong> (वर डावीकडे) साइडबार उघडतो. वरून खाली: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Tata Steel UISL</strong>, प्रत्येक प्लांटची एक नोंद — <strong>Tata Steel UISL 50 KLD</strong>, <strong>Tata Steel UISL1000 KLD</strong>, <strong>Tata Steel UISL 150 KLD</strong> — आणि <strong>Task</strong>. <strong>Tata Steel UISL 150 KLD</strong> उघडल्यावर <strong>Maintenance</strong> आणि <strong>Tata Steel UISL 150 KLD Analytics</strong> मिळतात.",
          voice: "मेन्यू आयकॉनवर क्लिक करून साइडबार उघडा: डॅशबोर्ड, इन्व्हेंटरी, तिकिट्स, स्काडाव्ह्यू, प्रत्येक प्लांटची एक नोंद, आणि टास्क. टाटा स्टील 150 के एल डी उघडल्यावर त्याची मेंटेनन्स आणि ॲनालिटिक्स पेजेस मिळतात.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "<em>साइडबार → Dashboard, किंवा कोणत्याही प्लांटचे Analytics.</em> प्रत्येक पेजवर एकच बार आहे: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — हे मिळून खालील प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "साइडबारवरून डॅशबोर्ड किंवा कोणतेही ॲनालिटिक्स पेज उघडा. वरचा पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख कालावधी प्रत्येक विजेट चालवतात; रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'तुमचे प्लांट, आणि कशाकडे लक्ष हवे',
          body: "<em>साइडबार → Dashboard.</em> तो <strong>मॅप विजेट</strong>वर उघडतो — तुमची साइट तिच्या <strong>आउटलेट टर्बिडिटी</strong>सह (<strong>1.4</strong>) — शेजारी <strong>तिकीट विजेट</strong>: प्रत्येक खुली समस्या तिच्या प्लांट, वेळ आणि प्रकारासह, जसे 150 KLD वर <em>ब्लोअर चालू असूनही ब्लोअर प्रेशर कमी आहे</em>.",
          voice: "साइडबारवरून डॅशबोर्ड उघडा. तो तुमच्या साइटच्या नकाशा आणि आउटलेट टर्बिडिटीने सुरू होतो, शेजारी प्रत्येक प्लांटची खुली तिकिटे आहेत.",
        },
        {
          label: 'फ्लो', title: 'प्रत्येक प्लांटचे पाणी आत, पाणी बाहेर',
          body: "<em>साइडबार → Dashboard, खाली स्क्रोल करा.</em> <strong>फ्लो ऑफ ईच प्लांट</strong> मागील 24 तासांसाठी तिन्ही शेजारी ठेवतो: 50 KLD इनलेट <strong>42.68</strong> / आउटलेट <strong>56.68</strong>, 150 KLD इनलेट <strong>97.19</strong> / आउटलेट <strong>90.89</strong>, आणि 1000 KLD इनलेट <strong>1004</strong> / आउटलेट <strong>1007.41</strong> KLD. प्रत्येक कार्ड त्याचा कालावधी आणि मागील कालावधीपासूनचा बदल दाखवते.",
          voice: "साइडबारमधील डॅशबोर्डवर खाली फ्लो ऑफ ईच प्लांटपर्यंत स्क्रोल करा — इनलेट आणि आउटलेट शेजारी. 150 के एल डी ने सुमारे 97 घेतले आणि सुमारे 91 बाहेर पाठवले.",
        },
        {
          label: 'टर्बिडिटी', title: 'मर्यादेसमोर टर्बिडिटी',
          body: "<em>साइडबार → Dashboard, खाली स्क्रोल करा.</em> <strong>आउटलेट क्वालिटी पॅरामीटर</strong> प्रत्येक प्लांटची आउटलेट टर्बिडिटी <strong>&lt;10 NTU</strong> संदर्भासमोर दाखवतो — मर्यादेत हिरवा, वर लाल. तिन्ही आरामात आत आहेत: 50 KLD <strong>1.36</strong>, 150 KLD <strong>3.85</strong> आणि 1000 KLD <strong>0.72</strong> NTU.",
          voice: "डॅशबोर्डवर आणखी खाली, आउटलेट टर्बिडिटी दहा एन टी यू मर्यादेसमोर दाखवली जाते. तिन्ही प्लांट हिरव्या पट्ट्यात आरामात आहेत.",
        },
        {
          label: 'ऑटोमेशन', title: 'ऊर्जा, आणि काय ऑटोमध्ये चालते',
          body: "<em>साइडबार → Dashboard, पेजच्या तळाशी.</em> <strong>एनर्जी कन्झम्प्शन</strong> कार्ड 150 KLD वर <strong>90.8</strong> KWh/दिवस दाखवतात. मग <strong>ऑटोमेशन स्टेटस</strong> प्रत्येक प्लांटचा प्रत्येक पंप आणि ब्लोअर दाखवतो — <strong>1</strong> म्हणजे <strong>ऑटो</strong>, <strong>0</strong> म्हणजे मॅन्युअल — त्यामुळे मॅन्युअलमध्ये राहिलेला पंप किंवा ब्लोअर लगेच दिसतो.",
          voice: "डॅशबोर्डच्या तळाशी, एनर्जी कार्ड प्रत्येक प्लांटचा रोजचा वापर दाखवतात, आणि ऑटोमेशन स्टेटस कोणते पंप आणि ब्लोअर ऑटोमध्ये आहेत ते दाखवतो — एक म्हणजे ऑटो.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'प्लांटनिहाय केमिकल',
          body: "<em>साइडबार → Inventory.</em> यात <strong>ऑल स्टोअर</strong> टॅब आणि प्रत्येक प्लांटचा एक टॅब आहे. <strong>TATA JUSCO 150 KLD</strong> साठी: <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong> (<strong>53 Kg</strong> साठा) आणि <strong>DAP</strong>, प्रत्येकाचा शेवटचा वापर आणि अपेक्षित रोजचा वापर — <strong>4.89</strong>, <strong>3.75</strong> आणि <strong>1 Kg</strong>. चेतावणी चिन्ह तपासण्याजोगा साठा दाखवते.",
          voice: "साइडबारवरून इन्व्हेंटरी उघडा. प्रत्येक प्लांटच्या टॅबमध्ये प्रत्येक केमिकलचा साठा, शेवटचा वापर आणि अपेक्षित रोजचा वापर आहे, आणि तपासण्याजोग्या साठ्यावर चेतावणी चिन्ह.",
        },
        {
          label: 'तिकिटे', title: 'प्रत्येक समस्या, मोजलेली आणि ट्रॅक केलेली',
          body: "<em>साइडबार → Tickets.</em> हे <strong>14 खुली</strong> (सर्व ओव्हरड्यू आणि एस्केलेटेड) आणि <strong>61 बंद</strong> मोजते, श्रेणीनुसार — <strong>प्रोसेस</strong>, <strong>इलेक्ट्रिकल</strong>, <strong>मेकॅनिकल</strong> इत्यादी. खाली प्रत्येक तिकीट त्याचे टॅग, वेळ, श्रेणी आणि प्लांटसह आहे. <strong>Create New Ticket</strong> ने हाताने तिकीट तयार करा.",
          voice: "साइडबारवरून तिकिट्स उघडा. ते खुल्या आणि बंद समस्या श्रेणीनुसार मोजते, आणि प्रत्येक टॅग, प्लांट आणि वेळेसह दाखवते. तुम्ही हाताने देखील तिकीट तयार करू शकता.",
        },
        {
          label: 'तिकीट', title: 'एक तिकीट, सुरुवातीपासून शेवटपर्यंत',
          body: "<em>साइडबार → Tickets → एखाद्या तिकिटावर क्लिक करा.</em> संपूर्ण कथा मिळते: टॅग (<strong>ऑटोमॅटिक</strong>, <strong>ओव्हरड्यू</strong>, <strong>एस्केलेशन लेव्हल 3</strong>), प्लांट, समस्या — <em>35 मिनिटांपासून एकही ब्लोअर चाललेला नाही</em> — आणि कृती, <em>ब्लोअर चालू करा</em>. <strong>हिस्ट्री</strong> ती कधी आली, कधी ओव्हरड्यू झाली आणि कधी एस्केलेट झाली ते नोंदवते; इथेच कमेंट जोडा किंवा <strong>Resolve</strong> करा.",
          voice: "तिकिट्समध्ये कोणत्याही तिकिटावर क्लिक केल्यावर समस्या, करायची कृती आणि संपूर्ण हिस्ट्री दिसते — कधी आली, कधी ओव्हरड्यू आणि कधी एस्केलेट झाली. ते इथेच रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'प्लांट, लाइव्ह',
          body: "<em>साइडबार → ScadaView - Tata Steel UISL → Tata Steel UISL 150 KLD.</em> 150 KLD प्रोसेस <strong>लाइव्ह</strong> चालतो: ग्रिट आणि बार स्क्रीन चेंबर, ऑइल व ग्रीस टँक, <strong>इक्वलायझेशन टँक</strong>, दोन <strong>MBBR रिॲक्टर</strong>, <strong>ट्यूब सेटलर</strong>, क्लोरीन कॉन्टॅक्ट आणि ट्रीटेड वॉटर टँक, मग <strong>ACF</strong> आणि <strong>MGF</strong> — पंप ON/OFF, फ्लो आणि प्रेशर रीडिंगसह. घड्याळ आणि प्ले बटण कोणताही मागील क्षण पुन्हा दाखवतात; <strong>Unit Processes</strong> एखाद्या टप्प्यावर नेतो.",
          voice: "साइडबारवरून स्काडाव्ह्यू उघडा, मग 150 के एल डी प्लांट. तो प्रोसेस लाइव्ह दाखवतो, ग्रिट चेंबरपासून रिॲक्टरमधून फिल्टरपर्यंत, प्रत्येक पंप, फ्लो आणि प्रेशरसह.",
        },
        {
          label: 'ॲनालिटिक्स', title: '150 KLD एका नजरेत',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Tata Steel UISL 150 KLD Analytics.</em> तो <strong>प्लांट समरी</strong>वर उघडतो: आउटलेट टर्बिडिटी <strong>3.81</strong> NTU, ऊर्जा <strong>90.5</strong> KWh/दिवस, STP इनलेट <strong>97</strong> आणि आउटलेट <strong>90</strong> KLD. वर तोच कंट्रोल बार आहे.",
          voice: "साइडबारमध्ये टाटा स्टील 150 के एल डी उघडा आणि त्याचे ॲनालिटिक्स निवडा. ते प्लांट समरीने सुरू होते — टर्बिडिटी, ऊर्जा, आणि इनलेट व आउटलेट फ्लो.",
        },
        {
          label: 'लेव्हल', title: 'टँक आणि फ्लो',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, खाली स्क्रोल करा.</em> <strong>लेव्हल अँड फ्लो</strong> टँक व्हॉल्यूम संदर्भासमोर दाखवतो — <strong>EQT 68.52</strong> / 94.80 KL, <strong>CCT 5.21</strong> आणि <strong>TWT 5.37</strong> — मग प्रत्येक टँकची लेव्हल मीटरमध्ये (इक्वलायझेशन <strong>2.08</strong>), इनलेट फ्लो <strong>3.69</strong> आणि आउटलेट फ्लो <strong>5.18</strong> m³/तास.",
          voice: "150 के एल डी ॲनालिटिक्स पेजवर लेव्हल अँड फ्लोपर्यंत स्क्रोल करा — प्रत्येक टँकचा व्हॉल्यूम आणि लेव्हल, तासानुसार इनलेट आणि आउटलेट फ्लोसह.",
        },
        {
          label: 'एक्सपँड', title: 'कोणताही चार्ट उघडा',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, एखाद्या विजेटवर होव्हर करा.</em> साधने: <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>Choose chart</strong> (<strong>Table</strong> किंवा <strong>Bar Graph</strong>), <strong>एडिट</strong> आणि <strong>इन्फो</strong>. एक्सपँड केल्यावर लेजेंडवर क्लिक करून तो टँक लपवा किंवा दाखवा, ड्रॅग करून झूम करा आणि <strong>Reset Zoom</strong>ने परत या. चार्ट बदलला? <strong>Save Current View</strong> तो जपतो.",
          voice: "ॲनालिटिक्स पेजवर कोणत्याही चार्टवर होव्हर करून डाउनलोड, एक्सपँड किंवा टेबलमध्ये बदला. एक्सपँड करून लेजेंडवर क्लिक करून रेषा लपवा, आणि आवडलेला व्ह्यू सेव्ह करा.",
        },
        {
          label: 'गुणवत्ता', title: 'गुणवत्ता, पट्ट्याच्या आत',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, खाली स्क्रोल करा.</em> <strong>क्वालिटी</strong> आउटलेट टर्बिडिटी हिरव्या पट्ट्यात दाखवतो (<strong>3.81</strong> NTU). <strong>क्वालिटी पॅरामीटर्स (इनलेट आणि आउटलेट)</strong> टेबल — इनलेट pH आणि TDS, MBBR pH आणि DO, आउटलेट pH आणि FRC — या कालावधीत <strong>No Data Available</strong> दाखवते.",
          voice: "ॲनालिटिक्स पेजवर आणखी खाली, क्वालिटीत टर्बिडिटी पट्ट्याच्या आत आहे. इनलेट आणि आउटलेट पॅरामीटर टेबलमध्ये या कालावधीचा डेटा नव्हता.",
        },
        {
          label: 'सेफ्टी', title: 'प्रेशर आणि सेफ्टी सेन्सर',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, खाली स्क्रोल करा.</em> <strong>सेफ्टी अँड प्रेशर</strong> <strong>ब्लोअर हेडर प्रेशर</strong> (<strong>0.33</strong>), <strong>MGF</strong> आणि <strong>ACF</strong> इनलेट प्रेशर (<strong>1.11</strong> आणि <strong>0.31</strong>), आणि <strong>बार स्क्रीन चोकिंग</strong> (<strong>0</strong>%, मर्यादा 75%) ट्रॅक करतो. डेल्टा प्रेशरसाठी अजून मेट्रिक निवडलेला नाही; खाली <strong>फ्लडिंग सेन्सर</strong> आणि <strong>हूटर</strong> टाइल्स आहेत.",
          voice: "ॲनालिटिक्स पेजवर पुढे, सेफ्टी अँड प्रेशर ब्लोअर हेडर, फिल्टर इनलेट आणि बार स्क्रीन चोकिंग ट्रॅक करतो, खाली फ्लडिंग आणि हूटर अलार्म आहेत.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप आणि ब्लोअर',
          body: "<em>साइडबार → Tata Steel UISL 150 KLD → Analytics, पेजच्या तळाकडे.</em> <strong>एनर्जी कन्झम्प्शन</strong> चार्टनंतर <strong>इक्विपमेंट परफॉर्मन्स अँड ऑटोमेशन</strong> प्रत्येक मशीन ON किंवा OFF दाखवतो: रॉ सीवेज लिफ्टिंग, <strong>एअर ब्लोअर</strong>, फिल्टर फीड, क्लोरीन डोसिंग आणि बॅकवॉश पंप. कालावधीच्या शेवटी दोन्ही एअर ब्लोअर <strong>0</strong> वर आहेत — खुले ब्लोअर तिकीट जे सांगते तेच. मग <strong>रनिंग अवर्स</strong>, <strong>ऑटो मॅन्युअल</strong> आणि <strong>ट्रिप स्टेटस</strong>.",
          voice: "ॲनालिटिक्स पेजच्या तळाशी, उपकरण चार्ट प्रत्येक पंप आणि ब्लोअर ON किंवा OFF दाखवतात — दोन्ही एअर ब्लोअर बंद आहेत, खुल्या तिकिटाप्रमाणेच. मग रनिंग अवर्स, ऑटो-मॅन्युअल आणि ट्रिप.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<em>कोणतेही पेज → कंट्रोल बारच्या शेवटी कॅलेंडर आयकॉन.</em> रेंज पिकरमध्ये <strong>आज</strong>, <strong>काल</strong>, <strong>मागील 24 तास</strong> ते <strong>मागील 6 महिने</strong>, किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तास</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> आहेत. ग्रॅन्युलॅरिटी कालावधीनुसार बदलते — इथे <strong>दिवस</strong> किंवा <strong>आठवडे</strong> — आणि <strong>Apply Selection</strong> प्रत्येक चार्ट पुन्हा काढतो.",
          voice: "कोणत्याही पेजवर कंट्रोल बारच्या शेवटी कॅलेंडर आयकॉनवर क्लिक करा. प्रीसेट किंवा कस्टम तारखा निवडा; ग्रॅन्युलॅरिटी कालावधीनुसार बदलते, आणि अप्लाय सिलेक्शन प्रत्येक चार्ट पुन्हा काढतो.",
        },
        {
          label: 'सारांश', title: 'कोणत्या कामासाठी कोणते पेज',
          body: "सर्व साइडबारवरून: तिन्ही प्लांट एका नजरेत पाहण्यासाठी <strong>Dashboard</strong>. लक्ष हवे असलेल्या गोष्टींसाठी <strong>Tickets</strong>. केमिकलसाठी <strong>Inventory</strong>. लाइव्ह प्रोसेससाठी <strong>ScadaView - Tata Steel UISL</strong>. ट्रेंडसाठी <strong>Tata Steel UISL 150 KLD → Analytics</strong>, आणि शेजारी <strong>Maintenance</strong> आणि <strong>Task</strong>.",
          voice: "सर्व साइडबारवरून: ओव्हरव्ह्यूसाठी डॅशबोर्ड, लक्ष हवे त्यासाठी तिकिट्स, केमिकलसाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि ट्रेंडसाठी प्रत्येक प्लांटचे ॲनालिटिक्स.",
        },
      ],
    },
  },
};

export default lesson;
