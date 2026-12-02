import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amazon-isk-3-dashboard`;

/**
 * Demo — Amazon ISK 3 (60 KLD), platform tour. (hidden module-demos)
 *
 * Built from the 5:27 recording uploaded 2026-11-27 (Content Studio job
 * bd8adf57, demo_style=overview, no notes). New demo — no earlier ISK 3 demo.
 *
 * The recording: the portfolio Dashboard (Unified – Drag and Drop page) for
 * all eight Amazon sites, scrolled top to bottom — Map Widget and Manual
 * Tickets, Plant Efficiency gauges, Inlet and Outlet Water, Turbidity charts,
 * Aeration DO, Total Energy Consumption, Energy Per (KL), Total Inlet & Outlet
 * Water charts (one expanded, legend toggled, Table / Bar Graph menu) → side
 * menu → Inventory (store and asset tabs, Amazon DEL-4) → Tickets (counters,
 * list, one ISK 3 ticket opened) → menu → Amazon ISK 3 → Amazon ISK 3
 * Analytics: Water Quantity and Availability (Tank Levels expanded with
 * legend toggling; Choose chart → Table; Save Current View), Water Volume in
 * Tanks, Inlet and Outlet Water Quality, Biological Process Health, Energy
 * Consumption, Equipment Performance and Maintenance, Auto Manual and Trip
 * Status, granularity dropdown, range picker (12/24 hour, Smart Hours, Last
 * 30 Days, Last 3 Months, Weeks / Months) → the page redrawn by week.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo
 * on flat ground; cross-frame patches from neighbouring identical frames on
 * the water cards, DO card border, energy card corner, expanded charts,
 * inventory header, ticket history, trip chart and range buttons; an in-frame
 * clone on the menu row).
 *
 * Judgement calls:
 *  - The dashboard covers all eight Amazon sites; ISK 3's own numbers are
 *    called out on each card row, and ISK 3's analytics page gets the depth.
 *  - ScadaView – Amazon Workspace and ISK 3's Maintenance page appear in the
 *    menu only (never opened), so they are named, not demonstrated.
 *  - The ISK 3 pH and hardness tiles showed "No Data Available"; said so.
 *  - The Total Energy Consumption row and Energy Per (KL) share one step; the
 *    ISK 3 analytics energy widgets share the biology step.
 *  - The ticket's commenter is not named — the comment text is quoted.
 */
const lesson: Lesson = {
  id: 'demo-amazon-isk-3-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 10,
  estimatedMinutes: 3,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    map: `${BASE}/map.jpg`,
    efficiency: `${BASE}/efficiency.jpg`,
    water: `${BASE}/water.jpg`,
    turbdo: `${BASE}/turbdo.jpg`,
    energy: `${BASE}/energy.jpg`,
    expand: `${BASE}/expand.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    tankexp: `${BASE}/tankexp.jpg`,
    table: `${BASE}/table.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
    equip: `${BASE}/equip.jpg`,
    status: `${BASE}/status.jpg`,
    range: `${BASE}/range.jpg`,
    weeks: `${BASE}/weeks.jpg`,
  },
  layouts: [
    // S1 — side menu, ISK 3 expanded
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '8.5%', left: '0%', width: '15.8%', height: '91.5%' },
      cursor: [
        { at: 0, x: 5, y: 13.1 },
        { at: 0.12, x: 5, y: 20 },
        { at: 0.22, x: 5, y: 26.9 },
        { at: 0.32, x: 6, y: 35.5 },
        { at: 0.45, x: 6, y: 44.2 },
        { at: 0.6, x: 6, y: 78.7, click: true },
        { at: 0.78, x: 6, y: 85.7 },
        { at: 0.9, x: 7, y: 92.5 },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '10%', left: '1.5%', width: '97.5%', height: '22%' },
      cursor: [
        { at: 0, x: 11.2, y: 25.9 },
        { at: 0.2, x: 49.7, y: 25.9 },
        { at: 0.32, x: 58.2, y: 25.9 },
        { at: 0.44, x: 70.7, y: 25.9 },
        { at: 0.55, x: 85.9, y: 25.9 },
        { at: 0.68, x: 75.9, y: 14.3 },
        { at: 0.76, x: 80.9, y: 14.3 },
        { at: 0.84, x: 85.9, y: 14.3 },
        { at: 0.91, x: 90.9, y: 14.3 },
        { at: 0.97, x: 95.9, y: 14.3 },
      ],
    },
    // S3 — Map Widget and Manual Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'Every site on one map',
      spotlight: { top: '26.5%', left: '1.5%', width: '97.5%', height: '70%' },
      cursor: [
        { at: 0, x: 27.5, y: 57 },
        { at: 0.18, x: 24.2, y: 67.2 },
        { at: 0.32, x: 42.2, y: 30.1, click: true },
        { at: 0.55, x: 62.5, y: 43.9 },
        { at: 0.8, x: 62.5, y: 72 },
      ],
    },
    // S4 — Plant Efficiency
    {
      mode: 'detail', screenshot: 'efficiency', caption: 'Plant efficiency, site by site',
      spotlight: { top: '45.5%', left: '1.5%', width: '97.5%', height: '35%' },
      cursor: [
        { at: 0, x: 9.4, y: 64.6 },
        { at: 0.3, x: 41.9, y: 64.6 },
        { at: 0.5, x: 58.1, y: 64.6 },
        { at: 0.7, x: 74.2, y: 64.6 },
        { at: 0.88, x: 94.9, y: 76.2 },
      ],
    },
    // S5 — Inlet and Outlet Water
    {
      mode: 'detail', screenshot: 'water', caption: 'Water in, water out',
      spotlight: { top: '9.5%', left: '1.5%', width: '97.5%', height: '70%' },
      cursor: [
        { at: 0, x: 9, y: 23.8 },
        { at: 0.25, x: 41.4, y: 59.2 },
        { at: 0.45, x: 90.4, y: 59.2 },
        { at: 0.65, x: 9, y: 59.2 },
        { at: 0.82, x: 25.2, y: 59.2 },
      ],
    },
    // S6 — Turbidity + Aeration DO
    {
      mode: 'detail', screenshot: 'turbdo', caption: 'Turbidity and aeration DO',
      spotlight: { top: '47.5%', left: '1.5%', width: '97.5%', height: '52.5%' },
      cursor: [
        { at: 0, x: 17.2, y: 13.6 },
        { at: 0.2, x: 48.4, y: 13.6 },
        { at: 0.4, x: 9.4, y: 61.7 },
        { at: 0.6, x: 90.4, y: 61.7 },
        { at: 0.8, x: 9.5, y: 95 },
      ],
    },
    // S7 — Total Energy + Energy Per (KL)
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, and energy per KL',
      spotlight: { top: '39.5%', left: '1.5%', width: '97.5%', height: '40%' },
      cursor: [
        { at: 0, x: 9.5, y: 15.3 },
        { at: 0.3, x: 9.5, y: 59.2 },
        { at: 0.5, x: 74.2, y: 59.2 },
        { at: 0.7, x: 90.4, y: 59.2 },
        { at: 0.88, x: 58.1, y: 59.2 },
      ],
    },
    // S8 — expanded Total Inlet & Outlet Water chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, toggle a line',
      spotlight: { top: '14%', left: '5%', width: '90.2%', height: '71.5%' },
      cursor: [
        { at: 0, x: 60, y: 50 },
        { at: 0.25, x: 88.4, y: 31.5 },
        { at: 0.45, x: 50.8, y: 25, click: true },
        { at: 0.6, x: 44.1, y: 25 },
        { at: 0.82, x: 88.6, y: 16.8, click: true },
      ],
    },
    // S9 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock, store by store',
      spotlight: { top: '16%', left: '1.5%', width: '97.5%', height: '84%' },
      cursor: [
        { at: 0, x: 9.8, y: 21.3 },
        { at: 0.18, x: 37, y: 29.3, click: true },
        { at: 0.35, x: 23.4, y: 40.8 },
        { at: 0.55, x: 3.9, y: 62.6 },
        { at: 0.8, x: 70.2, y: 62.6 },
      ],
    },
    // S10 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '18%', left: '1.5%', width: '97.5%', height: '17.5%' },
      cursor: [
        { at: 0, x: 14.1, y: 23.8 },
        { at: 0.22, x: 42.8, y: 23.8 },
        { at: 0.45, x: 70.3, y: 25.5 },
        { at: 0.65, x: 19.5, y: 42 },
        { at: 0.85, x: 93.2, y: 14.3 },
      ],
    },
    // S11 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'One ticket, start to finish',
      spotlight: { top: '12%', left: '9.5%', width: '81%', height: '75.5%' },
      cursor: [
        { at: 0, x: 14.1, y: 47.3 },
        { at: 0.2, x: 14.5, y: 59.4 },
        { at: 0.38, x: 23.4, y: 71.3 },
        { at: 0.6, x: 71.9, y: 66.7 },
        { at: 0.85, x: 86.9, y: 82.3 },
      ],
    },
    // S12 — Amazon ISK 3 Analytics, Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Amazon ISK 3 Analytics',
      spotlight: { top: '40.5%', left: '2%', width: '96%', height: '52.5%' },
      cursor: [
        { at: 0, x: 12.5, y: 14.3 },
        { at: 0.2, x: 13.7, y: 68 },
        { at: 0.45, x: 37.9, y: 68 },
        { at: 0.65, x: 62, y: 68 },
        { at: 0.85, x: 86.2, y: 68 },
      ],
    },
    // S13 — Tank Levels expanded, legend toggling
    {
      mode: 'detail', screenshot: 'tankexp', caption: 'Read one tank at a time',
      spotlight: { top: '14%', left: '5%', width: '90.2%', height: '71.5%' },
      cursor: [
        { at: 0, x: 26.6, y: 25 },
        { at: 0.2, x: 39.1, y: 25, click: true },
        { at: 0.35, x: 53.9, y: 25, click: true },
        { at: 0.5, x: 68, y: 25, click: true },
        { at: 0.68, x: 90.6, y: 47.6 },
        { at: 0.88, x: 88.5, y: 16.8, click: true },
      ],
    },
    // S14 — Choose chart → Table, Save Current View
    {
      mode: 'detail', screenshot: 'table', caption: 'Change a widget, save the view',
      spotlight: { top: '40.5%', left: '2.2%', width: '23.2%', height: '52%' },
      cursor: [
        { at: 0, x: 20.8, y: 43.2, click: true },
        { at: 0.25, x: 13.7, y: 59.5 },
        { at: 0.4, x: 23.4, y: 59.5 },
        { at: 0.6, x: 12.5, y: 94.9 },
        { at: 0.75, x: 77.4, y: 94.9 },
        { at: 0.9, x: 87.1, y: 94.9 },
      ],
    },
    // S15 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality against its limits',
      spotlight: { top: '33%', left: '2%', width: '66.5%', height: '53.5%' },
      cursor: [
        { at: 0, x: 14, y: 29.3 },
        { at: 0.2, x: 23.4, y: 52.7 },
        { at: 0.4, x: 39.8, y: 63.9 },
        { at: 0.6, x: 51.2, y: 45 },
        { at: 0.82, x: 62.7, y: 70.6 },
      ],
    },
    // S16 — Biological Process Health (+ energy)
    {
      mode: 'detail', screenshot: 'bio', caption: 'Biology and energy',
      spotlight: { top: '34.5%', left: '2%', width: '96%', height: '52%' },
      cursor: [
        { at: 0, x: 12.9, y: 58.7 },
        { at: 0.35, x: 37.9, y: 56.1 },
        { at: 0.55, x: 68.8, y: 59.7 },
        { at: 0.75, x: 85.9, y: 56.1 },
      ],
    },
    // S17 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'equip', caption: 'Every pump and blower',
      spotlight: { top: '21%', left: '2%', width: '96%', height: '53%' },
      cursor: [
        { at: 0, x: 14.1, y: 49.7 },
        { at: 0.3, x: 37.9, y: 44.2 },
        { at: 0.5, x: 62, y: 44.2 },
        { at: 0.7, x: 86.2, y: 44.2 },
        { at: 0.88, x: 13.7, y: 78 },
      ],
    },
    // S18 — Auto Manual + Trip Status
    {
      mode: 'detail', screenshot: 'status', caption: 'Auto, manual and trips',
      spotlight: { top: '46%', left: '2%', width: '87%', height: '53%' },
      cursor: [
        { at: 0, x: 23.4, y: 62.9 },
        { at: 0.3, x: 42.6, y: 68 },
        { at: 0.55, x: 66.4, y: 62.9 },
        { at: 0.8, x: 86.3, y: 68 },
      ],
    },
    // S19 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6%', left: '14.3%', width: '71.6%', height: '85%' },
      cursor: [
        { at: 0, x: 52.6, y: 15.8 },
        { at: 0.12, x: 41.3, y: 22.4 },
        { at: 0.22, x: 49, y: 22.4 },
        { at: 0.32, x: 63.7, y: 22.4 },
        { at: 0.44, x: 50, y: 57 },
        { at: 0.56, x: 31.3, y: 31.1 },
        { at: 0.66, x: 18.5, y: 43.2 },
        { at: 0.78, x: 19.1, y: 68, click: true },
        { at: 0.92, x: 77.7, y: 85.9, click: true },
      ],
    },
    // S20 — page redrawn by week over 3 months
    {
      mode: 'detail', screenshot: 'weeks', caption: 'Three months, week by week',
      spotlight: { top: '19.5%', left: '1.8%', width: '96.5%', height: '73.5%' },
      cursor: [
        { at: 0, x: 49.1, y: 25.9 },
        { at: 0.15, x: 57.8, y: 25.9 },
        { at: 0.3, x: 70.7, y: 25.9 },
        { at: 0.5, x: 45.7, y: 56 },
        { at: 0.7, x: 93.8, y: 58.8 },
        { at: 0.88, x: 13.7, y: 71.4 },
      ],
    },
    // S21 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '8.5%', left: '0%', width: '15.8%', height: '91.5%' },
      cursor: [
        { at: 0, x: 5, y: 13.1 },
        { at: 0.2, x: 5, y: 26.9 },
        { at: 0.4, x: 5, y: 20 },
        { at: 0.6, x: 6, y: 35.5 },
        { at: 0.8, x: 7, y: 92.5 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amazon ISK 3,<br><em>and every site beside it.</em>',
      subtitle:
        'A quick tour of your platform — the dashboard for every Amazon site, inventory, tickets and the Amazon ISK 3 analytics page — and how to move between them.',
      chapter: 'Demo · Amazon ISK 3',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "Tap the <strong>menu icon</strong> at the top left to open the <strong>sidebar</strong>: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Amazon Workspace</strong>, then one entry per site — Lucknow, DED, DEL-5, DEL-2, DEL-4, <strong>ISK 3</strong>, AMD-2 and MBOX. Expand <strong>Amazon ISK 3</strong> for its <strong>Maintenance</strong> and <strong>Amazon ISK 3 Analytics</strong> pages.",
          voice: "Tap the menu icon at the top left to open the sidebar: dashboard, inventory, tickets, ScadaView, and each Amazon site. Expand I S K 3 for its maintenance and analytics pages.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector (here <strong>Unified – Drag and Drop page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>edit layout</strong> and <strong>share</strong>.",
          voice: "The page selector, granularity and date range drive every widget below. Refresh, download, settings, layout and share sit top right.",
        },
        {
          label: 'Map', title: 'Every site on one map',
          body: "From the sidebar, open <strong>Dashboard</strong>. <strong>Map Widget and Tickets</strong> pins each Amazon site with its reading — the dropdown is set to <strong>Turbidity</strong>, so the pins read <strong>15.1</strong>, <strong>9.3</strong>, <strong>4.1</strong> and <strong>0.6</strong>. Beside it, <strong>Manual Tickets</strong> lists each issue with its plant and type, like <em>EQT tank level is high (reached 90%)</em> at Amazon DEL-5.",
          voice: "From the sidebar, open the dashboard. The map pins every site with its reading — here, turbidity. Next to it, manual tickets list each issue with its plant.",
        },
        {
          label: 'Efficiency', title: 'Plant efficiency, site by site',
          body: "<strong>Plant Efficiency (%)</strong> gives each site a gauge: Amazon Lucknow <strong>78.58</strong> (up <strong>34%</strong>), <strong>ISK 3</strong> <strong>209.73</strong>, DEL-2 <strong>60</strong>, and <strong>NA</strong> where a site has no data. Each card shows its window and the change against the previous one.",
          voice: "Plant efficiency gives every site a gauge, with its change from the last period. N A means no data in this window.",
        },
        {
          label: 'Water', title: 'Water in, water out',
          body: "<strong>Inlet and Outlet Water</strong> puts every site side by side in KL: Lucknow inlet <strong>64.33</strong>, DEL-5 <strong>84</strong> in and <strong>83.07</strong> out, MBOX <strong>9.05</strong> in and <strong>24.91</strong> out, and <strong>ISK 3</strong> <strong>1.13</strong> in and <strong>2.37</strong> out. Matching colours pair each site's cards.",
          voice: "Inlet and outlet water puts every site side by side. I S K 3 took in 1.13 kilolitres and sent out 2.37 in this window.",
        },
        {
          label: 'Turbidity & DO', title: 'Turbidity and aeration DO',
          body: "<strong>Turbidity</strong> charts each site's <strong>Treated Water Turbidity (NTU)</strong> against a shaded band — green inside the limit, red outside it. <strong>Aeration DO</strong> cards follow: Lucknow <strong>0.1</strong>, DEL-5 <strong>1.44</strong>, DEL-4 <strong>1.63</strong>, DEL-2 <strong>9.68</strong>, <strong>ISK 3</strong> <strong>1.43</strong> and AMD-2 <strong>1.72</strong> ppm.",
          voice: "Turbidity charts are shaded green inside the limit and red outside it. Aeration D O cards follow — I S K 3 reads 1.43 p p m.",
        },
        {
          label: 'Energy', title: 'Energy, and energy per KL',
          body: "<strong>Total Energy Consumption</strong> gives each site's kWh — Lucknow <strong>288</strong>, DEL-5 <strong>284.78</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.3</strong>. <strong>Energy Per (KL)</strong> divides it by the water treated: DEL-5 <strong>10.12</strong>, Lucknow <strong>4.48</strong>, <strong>ISK 3</strong> <strong>3.66</strong>, DEL-4 <strong>1.32</strong>.",
          voice: "Total energy shows each site's consumption, and energy per kilolitre shows what each one spends. I S K 3 runs at 3.66.",
        },
        {
          label: 'Charts', title: 'Open a chart, toggle a line',
          body: "<strong>Total Inlet &amp; Outlet Water (KL)</strong> charts each site's cumulative flow. <strong>Expand</strong> one — here Amazon Lucknow, inlet <strong>64.33</strong> against outlet <strong>29.23</strong>. Click a legend entry to hide or show its line, drag to zoom, and <strong>Reset Zoom</strong> returns. <strong>Choose chart</strong> switches any widget to a <strong>Table</strong> or <strong>Bar Graph</strong>.",
          voice: "Expand any chart to read it full size. Click a legend entry to hide a line, zoom in, and reset.",
        },
        {
          label: 'Inventory', title: 'Stock, store by store',
          body: "From the sidebar, open <strong>Inventory</strong>. <strong>Inventory</strong> has a tab for every store and site — here <strong>Amazon DEL-4</strong>. Each item — <strong>Urea</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>DAP</strong>, Hypo, HCL, Caustic, and the pH and TDS kits — shows its store, category, <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> consumption. A warning icon flags items that need attention.",
          voice: "From the sidebar, open inventory. Inventory has a tab for every store and site. Each item shows its stock and use, and a warning flags anything that needs attention.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>Tickets</strong> counts <strong>47 open</strong> (2 critical, 41 overdue, 40 escalated) and <strong>192 closed</strong>, and splits both by category — 14 open <strong>Process</strong> and 4 <strong>Electrical</strong>. Each ticket shows its tags (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level</em>), created time, category and plant. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open tickets. Tickets counts open and closed issues across every site, by category. Each one shows its tags, its plant and its escalation.",
        },
        {
          label: 'Ticket', title: 'One ticket, start to finish',
          body: "Open a ticket for its details — here a <strong>manual</strong> ticket at <strong>Amazon ISK 3</strong>: problem <em>VFD have issue</em>, description <em>Communication error, urgently check both blowers</em>. The <strong>History</strong> records how it was opened and every comment — <em>Need urgent attention – Sev-High</em>. <strong>Resolve</strong> closes it.",
          voice: "Each ticket keeps the plant, the problem and a history of every comment. Resolve it when the work is done.",
        },
        {
          label: 'Analytics', title: 'Amazon ISK 3 Analytics',
          body: "In the sidebar, expand <strong>Amazon ISK 3</strong> and open <strong>Amazon ISK 3 Analytics</strong>. <strong>Amazon ISK 3 Analytics</strong> opens on <strong>Water Quantity and Availability</strong>: <strong>Tank Levels (%)</strong> — equalization <strong>39.28</strong>, chlorine contact <strong>51.76</strong>, sludge holding <strong>86.29</strong>, treated water <strong>68.19</strong> — then <strong>Inlet Flow</strong> against the <strong>60 KLD</strong> capacity (<strong>1.21 KL</strong>), <strong>Inlet Flow KL/hr</strong> and the <strong>Outlet Flow meter</strong> (<strong>2.56 KL</strong>). Below sit outlet flow per hour and <strong>Water Volume in Tanks</strong>.",
          voice: "In the sidebar, expand I S K 3 and open its analytics. I S K 3's analytics page opens on its tank levels, inlet flow against the 60 K L D capacity, and outlet flow.",
        },
        {
          label: 'Tanks', title: 'Read one tank at a time',
          body: "Expand <strong>Tank Levels (%)</strong> to read every tank across the day. Click a legend entry — <strong>Equalization Tank-1</strong>, <strong>Chlorine Contact Tank-1</strong>, <strong>Sludge Holding Tank-1</strong>, <strong>Treated Water Tank-1</strong> — to hide it; the axis rescales to what is left, so one tank can fill the chart. <strong>Reset Zoom</strong> returns.",
          voice: "Expand the tank chart and click a legend entry to hide a tank. The axis rescales, so one tank fills the chart.",
        },
        {
          label: 'Widgets', title: 'Change a widget, save the view',
          body: "Hover a widget for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>edit</strong> and <strong>info</strong>. Here Tank Levels is switched to a <strong>Table</strong>; it can also become a <strong>Bar Graph</strong> or go back to a <strong>Line Graph</strong>. Any change brings up <strong>Save Current View</strong> — <strong>Save</strong> keeps it, <strong>Save As</strong> makes a new view, <strong>Cancel</strong> discards it.",
          voice: "Hover any widget to download it, expand it, or switch it to a table or bar graph. Then save the view, or save it as a new one.",
        },
        {
          label: 'Quality', title: 'Quality against its limits',
          body: "<strong>Inlet and Outlet Water Quality</strong> charts <strong>Treated Water Turbidity (NTU)</strong> against its band — <strong>1.55</strong>, inside the green. Beside it sit tiles for <strong>Equalization Tank pH</strong>, <strong>Aeration pH</strong> and <strong>Treated Water pH</strong> (reference 6.5–7.5) and <strong>Hardness</strong>; they showed <em>No Data Available</em> in this window. Above, <strong>Water Volume in Tanks</strong> lists each tank in KL — treated water <strong>23.28</strong> of 34.",
          voice: "Treated water turbidity sits at 1.55, inside its green band. The p H and hardness tiles had no data in this window.",
        },
        {
          label: 'Biology', title: 'Biology and energy',
          body: "<strong>Biological Process Health</strong> charts <strong>DO at MBBR Tank</strong> against its 2–4 ppm reference — <strong>1.32</strong>, just under the band — with <strong>Aeration tank Sludge settling (SV-30)</strong>, <strong>Air demand</strong> and <strong>Sludge Generation</strong>. <strong>Energy Consumption</strong> follows: <strong>3.3 kW</strong>, <strong>Energy per KL</strong> <strong>2.73</strong> and the energy meter totalizer at <strong>3.30</strong>.",
          voice: "Biological health shows D O in the M B B R tank against its two to four p p m band — here 1.32, just under it. Energy and energy per kilolitre follow.",
        },
        {
          label: 'Equipment', title: 'Every pump and blower',
          body: "<strong>Equipment Performance and Maintenance</strong> starts with <strong>Equipment Running Hour</strong> — Blower-2, Reactor Feed Pump-1 and Filter Feed Pump-1 at <strong>0.93</strong> — then a chart per asset: <strong>Bar screen Chocking (%)</strong>, collection, reactor feed and filter feed pumps (1 = operating), blowers, <strong>VFD Blower</strong>, <strong>Blower Header Pressure</strong> (ref 0.6 kg/cm²), MGF–ACF pressure, backwash, delta pressure, sludge recirculation, irrigation, anoxic mixers, solenoid valve, centrifuge, UF feed and flushing pumps.",
          voice: "Equipment performance lists running hours, then a chart for every pump, blower and pressure point on the plant.",
        },
        {
          label: 'Status', title: 'Auto, manual and trips',
          body: "At the bottom, <strong>Auto Manual status (1=Auto)</strong> and <strong>Trip Status (1=Trip)</strong> plot every asset on one chart each — collection, reactor feed, filter feed, sludge recirculation, centrifuge feed and sludge transfer pumps, blowers, dosing pumps, anoxic mixers and the agitator — so anything left in manual, or tripped, stands out.",
          voice: "Auto-manual and trip status plot every asset together, so anything in manual or tripped stands out.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The date range opens a picker: presets from <strong>Today</strong> and <strong>Yesterday</strong> to <strong>Last 30 Days</strong>, <strong>Last 3 Months</strong> and <strong>Last 6 Months</strong>, or <strong>Custom</strong> dates on the calendar; a <strong>12</strong> or <strong>24 Hour</strong> clock; and <strong>Smart Hours</strong> to reuse one daily time slot. <strong>Granularity</strong> follows the window — <strong>Days</strong> or <strong>Weeks</strong> here, <strong>Weeks</strong> or <strong>Months</strong> for three months — and <strong>Apply Selection</strong> redraws the page.",
          voice: "Pick a preset or custom dates, a twelve or twenty-four hour clock, and the granularity. Apply selection redraws every chart.",
        },
        {
          label: 'Trends', title: 'Three months, week by week',
          body: "With <strong>Weeks</strong> over <strong>Last 3 Months</strong> (<strong>01 Aug – 26 Nov 2026</strong>), the same widgets show the trend: inlet flow's latest week at <strong>339.63 KL</strong>, outlet flow at <strong>258.53 KL</strong>, and every tank's level week by week.",
          voice: "Switch to weeks over three months and the same widgets show the trend — inlet and outlet flow, and every tank, week by week.",
        },
        {
          label: 'Wrap-up', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> for every Amazon site at a glance. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for stock. <strong>ScadaView</strong> for the live workspace. <strong>Amazon ISK 3 Analytics</strong> for the plant's flows, quality, equipment and status, over any window. Every one opens from the sidebar: <strong>Dashboard</strong>, <strong>Tickets</strong>, <strong>Inventory</strong>, <strong>ScadaView – Amazon Workspace</strong>, and <strong>Amazon ISK 3</strong> → <strong>Amazon ISK 3 Analytics</strong> or <strong>Maintenance</strong>.",
          voice: "The dashboard for every site at a glance, tickets for what needs attention, inventory for stock, ScadaView for live, and I S K 3 analytics for the detail. Every one opens from the sidebar.",
        },
      ],
    },
    hi: {
      title: 'Amazon ISK 3,<br><em>और उसके साथ हर साइट।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — हर Amazon साइट का डैशबोर्ड, इन्वेंटरी, टिकट और Amazon ISK 3 एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · Amazon ISK 3',
      steps: [
        {
          label: 'नेविगेट', title: 'सब कुछ, एक मेन्यू दूर',
          body: "ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> दबाकर <strong>साइडबार</strong> खोलें: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – Amazon वर्कस्पेस</strong>, फिर हर साइट की एक एंट्री — लखनऊ, DED, DEL-5, DEL-2, DEL-4, <strong>ISK 3</strong>, AMD-2 और MBOX। <strong>Amazon ISK 3</strong> खोलें तो उसके <strong>मेंटेनेंस</strong> और <strong>Amazon ISK 3 एनालिटिक्स</strong> पेज दिखते हैं।",
          voice: "ऊपर बाईं ओर मेन्यू आइकन दबाकर साइडबार खोलें — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू, और हर Amazon साइट। आई एस के 3 खोलें तो उसका मेंटेनेंस और एनालिटिक्स पेज मिलता है।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर (यहाँ <strong>यूनिफाइड – ड्रैग एंड ड्रॉप पेज</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट एडिट</strong> और <strong>शेयर</strong> हैं।",
          voice: "पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की रेंज नीचे के हर विजेट को चलाते हैं। रिफ्रेश, डाउनलोड, सेटिंग्स, लेआउट और शेयर ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'हर साइट एक मैप पर',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। <strong>मैप विजेट और टिकट</strong> हर Amazon साइट को उसकी रीडिंग के साथ मैप पर दिखाता है — ड्रॉपडाउन <strong>टर्बिडिटी</strong> पर है, इसलिए पिन <strong>15.1</strong>, <strong>9.3</strong>, <strong>4.1</strong> और <strong>0.6</strong> दिखाते हैं। साथ में <strong>मैन्युअल टिकट</strong> हर समस्या को उसके प्लांट और प्रकार के साथ सूचीबद्ध करता है, जैसे Amazon DEL-5 पर <em>EQT टैंक लेवल ज़्यादा है (90% तक)</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। मैप हर साइट को उसकी रीडिंग के साथ दिखाता है — यहाँ टर्बिडिटी। साथ में मैन्युअल टिकट हर समस्या को उसके प्लांट के साथ दिखाते हैं।",
        },
        {
          label: 'एफिशियंसी', title: 'साइट-दर-साइट प्लांट एफिशियंसी',
          body: "<strong>प्लांट एफिशियंसी (%)</strong> हर साइट को एक गेज देता है: Amazon लखनऊ <strong>78.58</strong> (<strong>34%</strong> ऊपर), <strong>ISK 3</strong> <strong>209.73</strong>, DEL-2 <strong>60</strong>, और जहाँ डेटा नहीं है वहाँ <strong>NA</strong>। हर कार्ड अपनी अवधि और पिछली अवधि से बदलाव दिखाता है।",
          voice: "प्लांट एफिशियंसी हर साइट को एक गेज देता है, पिछली अवधि से बदलाव के साथ। एन ए का मतलब है इस अवधि में डेटा नहीं।",
        },
        {
          label: 'पानी', title: 'पानी अंदर, पानी बाहर',
          body: "<strong>इनलेट और आउटलेट पानी</strong> हर साइट को KL में साथ-साथ रखता है: लखनऊ इनलेट <strong>64.33</strong>, DEL-5 <strong>84</strong> अंदर और <strong>83.07</strong> बाहर, MBOX <strong>9.05</strong> अंदर और <strong>24.91</strong> बाहर, और <strong>ISK 3</strong> <strong>1.13</strong> अंदर और <strong>2.37</strong> बाहर। एक जैसे रंग हर साइट के कार्डों की जोड़ी बताते हैं।",
          voice: "इनलेट और आउटलेट पानी हर साइट को साथ-साथ रखता है। आई एस के 3 में इस अवधि में 1.13 किलोलीटर आया और 2.37 बाहर गया।",
        },
        {
          label: 'टर्बिडिटी व DO', title: 'टर्बिडिटी और एरेशन DO',
          body: "<strong>टर्बिडिटी</strong> हर साइट की <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> को छायांकित सीमा के साथ दिखाती है — सीमा के अंदर हरा, बाहर लाल। फिर <strong>एरेशन DO</strong> कार्ड: लखनऊ <strong>0.1</strong>, DEL-5 <strong>1.44</strong>, DEL-4 <strong>1.63</strong>, DEL-2 <strong>9.68</strong>, <strong>ISK 3</strong> <strong>1.43</strong> और AMD-2 <strong>1.72</strong> ppm।",
          voice: "टर्बिडिटी चार्ट सीमा के अंदर हरे और बाहर लाल हैं। फिर एरेशन डी ओ कार्ड — आई एस के 3 पर 1.43 पी पी एम।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL ऊर्जा',
          body: "<strong>टोटल एनर्जी कंज़म्प्शन</strong> हर साइट का kWh बताता है — लखनऊ <strong>288</strong>, DEL-5 <strong>284.78</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.3</strong>। <strong>प्रति KL ऊर्जा</strong> इसे ट्रीट हुए पानी से भाग देती है: DEL-5 <strong>10.12</strong>, लखनऊ <strong>4.48</strong>, <strong>ISK 3</strong> <strong>3.66</strong>, DEL-4 <strong>1.32</strong>।",
          voice: "टोटल एनर्जी हर साइट की खपत दिखाती है, और प्रति किलोलीटर ऊर्जा बताती है कि हर साइट कितना खर्च करती है। आई एस के 3 पर यह 3.66 है।",
        },
        {
          label: 'चार्ट', title: 'चार्ट खोलें, लाइन छिपाएँ',
          body: "<strong>टोटल इनलेट और आउटलेट पानी (KL)</strong> हर साइट का क्यूम्युलेटिव फ्लो दिखाता है। किसी एक को <strong>एक्सपैंड</strong> करें — यहाँ Amazon लखनऊ, इनलेट <strong>64.33</strong> और आउटलेट <strong>29.23</strong>। लेजेंड पर क्लिक करके लाइन छिपाएँ या दिखाएँ, खींचकर ज़ूम करें, और <strong>रीसेट ज़ूम</strong> से वापस आएँ। <strong>चार्ट चुनें</strong> किसी भी विजेट को <strong>टेबल</strong> या <strong>बार ग्राफ</strong> में बदलता है।",
          voice: "कोई भी चार्ट पूरे आकार में खोलें। लेजेंड पर क्लिक करके लाइन छिपाएँ, ज़ूम करें, और रीसेट करें।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टोर-दर-स्टोर स्टॉक',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। <strong>इन्वेंटरी</strong> में हर स्टोर और साइट का टैब है — यहाँ <strong>Amazon DEL-4</strong>। हर आइटम — <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>पॉली</strong>, <strong>DAP</strong>, हाइपो, HCL, कॉस्टिक, और pH व TDS किट — अपना स्टोर, श्रेणी, <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के मुकाबले <strong>वास्तविक</strong> खपत दिखाता है। चेतावनी आइकन ध्यान देने वाले आइटम बताता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी में हर स्टोर और साइट का टैब है। हर आइटम अपना स्टॉक और खपत दिखाता है, और चेतावनी ध्यान देने वाली चीज़ें बताती है।",
        },
        {
          label: 'टिकट', title: 'गिने और छांटे गए टिकट',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>टिकट</strong> <strong>47 खुले</strong> (2 क्रिटिकल, 41 ओवरड्यू, 40 एस्केलेटेड) और <strong>192 बंद</strong> गिनता है, और दोनों को श्रेणी में बाँटता है — 14 खुले <strong>प्रोसेस</strong> और 4 <strong>इलेक्ट्रिकल</strong>। हर टिकट अपने टैग (<em>ऑटोमैटिक</em>, <em>ओवरड्यू</em>, <em>एस्केलेशन लेवल</em>), बनने का समय, श्रेणी और प्लांट दिखाता है। <strong>नया टिकट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। टिकट हर साइट के खुले और बंद मुद्दे श्रेणी के अनुसार गिनता है। हर टिकट अपने टैग, प्लांट और एस्केलेशन दिखाता है।",
        },
        {
          label: 'एक टिकट', title: 'एक टिकट, शुरू से अंत तक',
          body: "विवरण के लिए टिकट खोलें — यहाँ <strong>Amazon ISK 3</strong> का एक <strong>मैन्युअल</strong> टिकट: समस्या <em>VFD में दिक्कत</em>, विवरण <em>कम्युनिकेशन एरर, दोनों ब्लोअर तुरंत जाँचें</em>। <strong>हिस्ट्री</strong> बताती है कि यह कैसे खुला और हर टिप्पणी — <em>तुरंत ध्यान चाहिए – Sev-High</em>। <strong>रिज़ॉल्व</strong> इसे बंद करता है।",
          voice: "हर टिकट में प्लांट, समस्या और हर टिप्पणी की हिस्ट्री रहती है। काम पूरा होने पर उसे रिज़ॉल्व करें।",
        },
        {
          label: 'एनालिटिक्स', title: 'Amazon ISK 3 एनालिटिक्स',
          body: "साइडबार में <strong>Amazon ISK 3</strong> खोलकर <strong>Amazon ISK 3 एनालिटिक्स</strong> चुनें। <strong>Amazon ISK 3 एनालिटिक्स</strong> <strong>वॉटर क्वांटिटी एंड अवेलेबिलिटी</strong> पर खुलता है: <strong>टैंक लेवल (%)</strong> — इक्वलाइज़ेशन <strong>39.28</strong>, क्लोरीन कॉन्टैक्ट <strong>51.76</strong>, स्लज होल्डिंग <strong>86.29</strong>, ट्रीटेड वॉटर <strong>68.19</strong> — फिर <strong>60 KLD</strong> क्षमता के मुकाबले <strong>इनलेट फ्लो</strong> (<strong>1.21 KL</strong>), <strong>इनलेट फ्लो KL/घंटा</strong> और <strong>आउटलेट फ्लो मीटर</strong> (<strong>2.56 KL</strong>)। नीचे प्रति घंटा आउटलेट फ्लो और <strong>टैंकों में पानी की मात्रा</strong> है।",
          voice: "साइडबार में आई एस के 3 खोलकर उसका एनालिटिक्स चुनें। आई एस के 3 का एनालिटिक्स पेज टैंक लेवल, 60 के एल डी क्षमता के मुकाबले इनलेट फ्लो, और आउटलेट फ्लो पर खुलता है।",
        },
        {
          label: 'टैंक', title: 'एक बार में एक टैंक पढ़ें',
          body: "पूरे दिन हर टैंक पढ़ने के लिए <strong>टैंक लेवल (%)</strong> एक्सपैंड करें। लेजेंड एंट्री — <strong>इक्वलाइज़ेशन टैंक-1</strong>, <strong>क्लोरीन कॉन्टैक्ट टैंक-1</strong>, <strong>स्लज होल्डिंग टैंक-1</strong>, <strong>ट्रीटेड वॉटर टैंक-1</strong> — पर क्लिक करके उसे छिपाएँ; एक्सिस बाकी के हिसाब से बदल जाता है, तो एक टैंक पूरा चार्ट भर सकता है। <strong>रीसेट ज़ूम</strong> से वापस आएँ।",
          voice: "टैंक चार्ट खोलें और लेजेंड पर क्लिक करके कोई टैंक छिपाएँ। एक्सिस बदल जाता है, तो एक टैंक पूरा चार्ट भर देता है।",
        },
        {
          label: 'विजेट', title: 'विजेट बदलें, व्यू सेव करें',
          body: "विजेट पर होवर करें तो उसके टूल दिखते हैं — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong>, <strong>एडिट</strong> और <strong>जानकारी</strong>। यहाँ टैंक लेवल को <strong>टेबल</strong> में बदला गया है; यह <strong>बार ग्राफ</strong> भी बन सकता है या वापस <strong>लाइन ग्राफ</strong>। हर बदलाव पर <strong>सेव करंट व्यू</strong> आता है — <strong>सेव</strong> उसे रखता है, <strong>सेव ऐज़</strong> नया व्यू बनाता है, <strong>कैंसल</strong> हटाता है।",
          voice: "किसी भी विजेट पर होवर करके डाउनलोड करें, बड़ा करें, या टेबल या बार ग्राफ में बदलें। फिर व्यू सेव करें, या नए नाम से सेव करें।",
        },
        {
          label: 'क्वालिटी', title: 'सीमा के मुकाबले क्वालिटी',
          body: "<strong>इनलेट और आउटलेट वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> को उसकी सीमा के साथ दिखाती है — <strong>1.55</strong>, हरे के अंदर। साथ में <strong>इक्वलाइज़ेशन टैंक pH</strong>, <strong>एरेशन pH</strong> और <strong>ट्रीटेड वॉटर pH</strong> (संदर्भ 6.5–7.5) और <strong>हार्डनेस</strong> की टाइलें हैं; इस अवधि में इनमें <em>कोई डेटा उपलब्ध नहीं</em> था। ऊपर <strong>टैंकों में पानी की मात्रा</strong> हर टैंक KL में दिखाती है — ट्रीटेड वॉटर 34 में से <strong>23.28</strong>।",
          voice: "ट्रीटेड वॉटर टर्बिडिटी 1.55 है, हरी सीमा के अंदर। पी एच और हार्डनेस टाइलों में इस अवधि में डेटा नहीं था।",
        },
        {
          label: 'जैविक', title: 'जैविक स्वास्थ्य और ऊर्जा',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>MBBR टैंक में DO</strong> को 2–4 ppm संदर्भ के साथ दिखाता है — <strong>1.32</strong>, सीमा से थोड़ा नीचे — साथ में <strong>एरेशन टैंक स्लज सेटलिंग (SV-30)</strong>, <strong>एयर डिमांड</strong> और <strong>स्लज जनरेशन</strong>। फिर <strong>एनर्जी कंज़म्प्शन</strong>: <strong>3.3 kW</strong>, <strong>प्रति KL ऊर्जा</strong> <strong>2.73</strong> और एनर्जी मीटर टोटलाइज़र <strong>3.30</strong>।",
          voice: "जैविक स्वास्थ्य एम बी बी आर टैंक का डी ओ दो से चार पी पी एम की सीमा के साथ दिखाता है — यहाँ 1.32, उससे थोड़ा नीचे। फिर ऊर्जा और प्रति किलोलीटर ऊर्जा।",
        },
        {
          label: 'उपकरण', title: 'हर पंप और ब्लोअर',
          body: "<strong>इक्विपमेंट परफॉर्मेंस एंड मेंटेनेंस</strong> <strong>इक्विपमेंट रनिंग आवर</strong> से शुरू होता है — ब्लोअर-2, रिएक्टर फीड पंप-1 और फ़िल्टर फीड पंप-1 पर <strong>0.93</strong> — फिर हर एसेट का एक चार्ट: <strong>बार स्क्रीन चोकिंग (%)</strong>, कलेक्शन, रिएक्टर फीड और फ़िल्टर फीड पंप (1 = चालू), ब्लोअर, <strong>VFD ब्लोअर</strong>, <strong>ब्लोअर हेडर प्रेशर</strong> (संदर्भ 0.6 kg/cm²), MGF–ACF प्रेशर, बैकवॉश, डेल्टा प्रेशर, स्लज रीसर्कुलेशन, इरिगेशन, एनॉक्सिक मिक्सर, सोलेनॉइड वाल्व, सेंट्रीफ्यूज, UF फीड और फ्लशिंग पंप।",
          voice: "इक्विपमेंट परफॉर्मेंस रनिंग आवर दिखाता है, फिर प्लांट के हर पंप, ब्लोअर और प्रेशर पॉइंट का चार्ट।",
        },
        {
          label: 'स्टेटस', title: 'ऑटो, मैन्युअल और ट्रिप',
          body: "सबसे नीचे <strong>ऑटो मैन्युअल स्टेटस (1=ऑटो)</strong> और <strong>ट्रिप स्टेटस (1=ट्रिप)</strong> हर एसेट को एक-एक चार्ट पर दिखाते हैं — कलेक्शन, रिएक्टर फीड, फ़िल्टर फीड, स्लज रीसर्कुलेशन, सेंट्रीफ्यूज फीड और स्लज ट्रांसफर पंप, ब्लोअर, डोज़िंग पंप, एनॉक्सिक मिक्सर और एजिटेटर — ताकि मैन्युअल में छूटा या ट्रिप हुआ कुछ भी तुरंत दिखे।",
          voice: "ऑटो-मैन्युअल और ट्रिप स्टेटस हर एसेट को एक साथ दिखाते हैं, तो मैन्युअल में या ट्रिप हुआ कुछ भी तुरंत दिखता है।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "तारीख की रेंज एक पिकर खोलती है: <strong>आज</strong> और <strong>कल</strong> से लेकर <strong>पिछले 30 दिन</strong>, <strong>पिछले 3 महीने</strong> और <strong>पिछले 6 महीने</strong> तक प्रीसेट, या कैलेंडर पर <strong>कस्टम</strong> तारीखें; <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी; और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong>। <strong>ग्रैन्युलैरिटी</strong> अवधि के हिसाब से चलती है — यहाँ <strong>दिन</strong> या <strong>हफ़्ते</strong>, तीन महीनों के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong> — और <strong>अप्लाई सिलेक्शन</strong> पेज दोबारा बनाता है।",
          voice: "प्रीसेट या कस्टम तारीखें, बारह या चौबीस घंटे की घड़ी, और ग्रैन्युलैरिटी चुनें। अप्लाई सिलेक्शन हर चार्ट दोबारा बनाता है।",
        },
        {
          label: 'रुझान', title: 'तीन महीने, हफ़्ते-दर-हफ़्ते',
          body: "<strong>पिछले 3 महीने</strong> (<strong>01 अगस्त – 26 नवंबर 2026</strong>) पर <strong>हफ़्ते</strong> चुनें तो वही विजेट रुझान दिखाते हैं: इनलेट फ्लो का ताज़ा हफ़्ता <strong>339.63 KL</strong>, आउटलेट फ्लो <strong>258.53 KL</strong>, और हर टैंक का लेवल हफ़्ते-दर-हफ़्ते।",
          voice: "तीन महीनों पर हफ़्ते चुनें तो वही विजेट रुझान दिखाते हैं — इनलेट और आउटलेट फ्लो, और हर टैंक, हफ़्ते-दर-हफ़्ते।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "हर Amazon साइट की झलक के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। स्टॉक के लिए <strong>इन्वेंटरी</strong>। लाइव वर्कस्पेस के लिए <strong>स्काडाव्यू</strong>। प्लांट के फ्लो, क्वालिटी, उपकरण और स्टेटस के लिए, किसी भी अवधि में, <strong>Amazon ISK 3 एनालिटिक्स</strong>। ये सभी साइडबार से खुलते हैं: <strong>डैशबोर्ड</strong>, <strong>टिकट</strong>, <strong>इन्वेंटरी</strong>, <strong>स्काडाव्यू – Amazon वर्कस्पेस</strong>, और <strong>Amazon ISK 3</strong> → <strong>Amazon ISK 3 एनालिटिक्स</strong> या <strong>मेंटेनेंस</strong>।",
          voice: "हर साइट की झलक के लिए डैशबोर्ड, ज़रूरी बातों के लिए टिकट, स्टॉक के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और विस्तार के लिए आई एस के 3 एनालिटिक्स। ये सभी साइडबार से खुलते हैं।",
        },
      ],
    },
    ta: {
      title: 'Amazon ISK 3,<br><em>அதனுடன் ஒவ்வொரு தளமும்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுப்பயணம் — ஒவ்வொரு Amazon தளத்திற்கான டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள் மற்றும் Amazon ISK 3 அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி செல்வது.',
      chapter: 'டெமோ · Amazon ISK 3',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாமே, ஒரு மெனு தூரத்தில்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகானை</strong> அழுத்தி <strong>சைட்பாரைத்</strong> திறக்கவும்: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – Amazon பணியிடம்</strong>, பிறகு ஒவ்வொரு தளத்திற்கும் ஒரு பதிவு — லக்னோ, DED, DEL-5, DEL-2, DEL-4, <strong>ISK 3</strong>, AMD-2, MBOX. <strong>Amazon ISK 3</strong>-ஐ விரித்தால் அதன் <strong>பராமரிப்பு</strong> மற்றும் <strong>Amazon ISK 3 அனலிட்டிக்ஸ்</strong> பக்கங்கள் தெரியும்.",
          voice: "மேல் இடதுபுறம் உள்ள மெனு ஐகானை அழுத்தி சைட்பாரைத் திறக்கவும் — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, மற்றும் ஒவ்வொரு Amazon தளமும். ஐ எஸ் கே 3-ஐ விரித்தால் அதன் பராமரிப்பு மற்றும் அனலிட்டிக்ஸ் பக்கங்கள் கிடைக்கும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கம்</strong> தேர்வி (இங்கே <strong>யூனிஃபைட் – டிராக் அண்ட் டிராப் பக்கம்</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), முன்னமைவு <strong>கடந்த 24 மணிநேரம்</strong>, <strong>இருந்து</strong> / <strong>வரை</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதில் <strong>ரிஃப்ரெஷ்</strong>, <strong>பதிவிறக்கம்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>, <strong>பகிர்</strong>.",
          voice: "பக்கத் தேர்வி, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. ரிஃப்ரெஷ், பதிவிறக்கம், அமைப்புகள், லேஅவுட், பகிர் மேல் வலதில் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'ஒவ்வொரு தளமும் ஒரே வரைபடத்தில்',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong>-ஐத் திறக்கவும். <strong>மேப் விட்ஜெட் மற்றும் டிக்கெட்டுகள்</strong> ஒவ்வொரு Amazon தளத்தையும் அதன் அளவீட்டுடன் வரைபடத்தில் காட்டுகிறது — டிராப்டவுன் <strong>டர்பிடிட்டி</strong>-யில் உள்ளது, அதனால் பின்கள் <strong>15.1</strong>, <strong>9.3</strong>, <strong>4.1</strong>, <strong>0.6</strong> காட்டுகின்றன. அருகில் <strong>மேனுவல் டிக்கெட்டுகள்</strong> ஒவ்வொரு பிரச்சினையையும் அதன் ஆலை மற்றும் வகையுடன் பட்டியலிடுகிறது, எ.கா. Amazon DEL-5-இல் <em>EQT டேங்க் நிலை அதிகம் (90% எட்டியது)</em>.",
          voice: "சைட்பாரில் டாஷ்போர்டைத் திறக்கவும். வரைபடம் ஒவ்வொரு தளத்தையும் அதன் அளவீட்டுடன் காட்டுகிறது — இங்கே டர்பிடிட்டி. அருகில் மேனுவல் டிக்கெட்டுகள் ஒவ்வொரு பிரச்சினையையும் அதன் ஆலையுடன் காட்டுகின்றன.",
        },
        {
          label: 'செயல்திறன்', title: 'தளம் தளமாக ஆலை செயல்திறன்',
          body: "<strong>ஆலை செயல்திறன் (%)</strong> ஒவ்வொரு தளத்திற்கும் ஒரு கேஜ் தருகிறது: Amazon லக்னோ <strong>78.58</strong> (<strong>34%</strong> உயர்வு), <strong>ISK 3</strong> <strong>209.73</strong>, DEL-2 <strong>60</strong>, தரவு இல்லாத இடத்தில் <strong>NA</strong>. ஒவ்வொரு கார்டும் அதன் காலத்தையும் முந்தைய காலத்திலிருந்து மாற்றத்தையும் காட்டுகிறது.",
          voice: "ஆலை செயல்திறன் ஒவ்வொரு தளத்திற்கும் ஒரு கேஜ் தருகிறது, முந்தைய காலத்திலிருந்து மாற்றத்துடன். என் ஏ என்றால் இந்தக் காலத்தில் தரவு இல்லை.",
        },
        {
          label: 'நீர்', title: 'நீர் உள்ளே, நீர் வெளியே',
          body: "<strong>இன்லெட் மற்றும் அவுட்லெட் நீர்</strong> ஒவ்வொரு தளத்தையும் KL-இல் அருகருகே வைக்கிறது: லக்னோ இன்லெட் <strong>64.33</strong>, DEL-5 <strong>84</strong> உள்ளே <strong>83.07</strong> வெளியே, MBOX <strong>9.05</strong> உள்ளே <strong>24.91</strong> வெளியே, <strong>ISK 3</strong> <strong>1.13</strong> உள்ளே <strong>2.37</strong> வெளியே. ஒரே நிறம் ஒவ்வொரு தளத்தின் கார்டு ஜோடியைக் குறிக்கிறது.",
          voice: "இன்லெட் மற்றும் அவுட்லெட் நீர் ஒவ்வொரு தளத்தையும் அருகருகே வைக்கிறது. இந்தக் காலத்தில் ஐ எஸ் கே 3-க்கு 1.13 கிலோலிட்டர் வந்தது, 2.37 வெளியேறியது.",
        },
        {
          label: 'டர்பிடிட்டி & DO', title: 'டர்பிடிட்டி மற்றும் ஏரேஷன் DO',
          body: "<strong>டர்பிடிட்டி</strong> ஒவ்வொரு தளத்தின் <strong>சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி (NTU)</strong>-ஐ நிழலிட்ட வரம்புடன் காட்டுகிறது — வரம்புக்குள் பச்சை, வெளியே சிவப்பு. பிறகு <strong>ஏரேஷன் DO</strong> கார்டுகள்: லக்னோ <strong>0.1</strong>, DEL-5 <strong>1.44</strong>, DEL-4 <strong>1.63</strong>, DEL-2 <strong>9.68</strong>, <strong>ISK 3</strong> <strong>1.43</strong>, AMD-2 <strong>1.72</strong> ppm.",
          voice: "டர்பிடிட்டி வரைபடங்கள் வரம்புக்குள் பச்சையாகவும் வெளியே சிவப்பாகவும் உள்ளன. பிறகு ஏரேஷன் டி ஓ கார்டுகள் — ஐ எஸ் கே 3-இல் 1.43 பி பி எம்.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், மற்றும் ஒரு KL-க்கு ஆற்றல்',
          body: "<strong>மொத்த ஆற்றல் நுகர்வு</strong> ஒவ்வொரு தளத்தின் kWh-ஐத் தருகிறது — லக்னோ <strong>288</strong>, DEL-5 <strong>284.78</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.3</strong>. <strong>ஒரு KL-க்கு ஆற்றல்</strong> அதைச் சுத்திகரித்த நீரால் வகுக்கிறது: DEL-5 <strong>10.12</strong>, லக்னோ <strong>4.48</strong>, <strong>ISK 3</strong> <strong>3.66</strong>, DEL-4 <strong>1.32</strong>.",
          voice: "மொத்த ஆற்றல் ஒவ்வொரு தளத்தின் நுகர்வைக் காட்டுகிறது, ஒரு கிலோலிட்டருக்கு ஆற்றல் ஒவ்வொன்றும் எவ்வளவு செலவிடுகிறது என்று காட்டுகிறது. ஐ எஸ் கே 3-இல் இது 3.66.",
        },
        {
          label: 'வரைபடங்கள்', title: 'வரைபடத்தைத் திறந்து, கோட்டை மறைக்கவும்',
          body: "<strong>மொத்த இன்லெட் & அவுட்லெட் நீர் (KL)</strong> ஒவ்வொரு தளத்தின் ஒட்டுமொத்த ஓட்டத்தைக் காட்டுகிறது. ஒன்றை <strong>விரிவாக்குங்கள்</strong> — இங்கே Amazon லக்னோ, இன்லெட் <strong>64.33</strong>, அவுட்லெட் <strong>29.23</strong>. லெஜெண்டைக் கிளிக் செய்து கோட்டை மறைக்கவோ காட்டவோ செய்யுங்கள், இழுத்து ஜூம் செய்யுங்கள், <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும். <strong>சார்ட் தேர்வு</strong> எந்த விட்ஜெட்டையும் <strong>அட்டவணை</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆக மாற்றுகிறது.",
          voice: "எந்த வரைபடத்தையும் முழு அளவில் திறக்கலாம். லெஜெண்டைக் கிளிக் செய்து கோட்டை மறைக்கலாம், ஜூம் செய்து ரீசெட் செய்யலாம்.",
        },
        {
          label: 'இன்வென்டரி', title: 'கடை வாரியாக இருப்பு',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong>-ஐத் திறக்கவும். <strong>இன்வென்டரி</strong>-யில் ஒவ்வொரு கடைக்கும் தளத்திற்கும் ஒரு டேப் உள்ளது — இங்கே <strong>Amazon DEL-4</strong>. ஒவ்வொரு பொருளும் — <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>பாலி</strong>, <strong>DAP</strong>, ஹைப்போ, HCL, காஸ்டிக், pH மற்றும் TDS கிட்கள் — அதன் கடை, வகை, <strong>கிடைக்கும் இருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்த்த</strong> நுகர்வுக்கு எதிராக <strong>உண்மையான</strong> நுகர்வைக் காட்டுகிறது. எச்சரிக்கை ஐகான் கவனம் தேவைப்படும் பொருட்களைக் குறிக்கிறது.",
          voice: "சைட்பாரில் இன்வென்டரியைத் திறக்கவும். இன்வென்டரியில் ஒவ்வொரு கடைக்கும் தளத்திற்கும் ஒரு டேப் உள்ளது. ஒவ்வொரு பொருளும் அதன் இருப்பையும் பயன்பாட்டையும் காட்டுகிறது, எச்சரிக்கை கவனம் தேவைப்படுவதைக் குறிக்கிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'எண்ணப்பட்டு வரிசைப்படுத்தப்பட்ட டிக்கெட்டுகள்',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong>-ஐத் திறக்கவும். <strong>டிக்கெட்டுகள்</strong> <strong>47 திறந்தவை</strong> (2 முக்கியமானவை, 41 காலாவதி, 40 எஸ்கலேட்டட்) மற்றும் <strong>192 மூடியவை</strong>-ஐ எண்ணி, இரண்டையும் வகை வாரியாகப் பிரிக்கிறது — 14 திறந்த <strong>செயல்முறை</strong>, 4 <strong>மின்சாரம்</strong>. ஒவ்வொரு டிக்கெட்டும் அதன் குறிச்சொற்கள் (<em>தானியங்கி</em>, <em>காலாவதி</em>, <em>எஸ்கலேஷன் நிலை</em>), உருவான நேரம், வகை, ஆலையைக் காட்டுகிறது. <strong>புதிய டிக்கெட் உருவாக்கு</strong> மேல் வலதில் உள்ளது.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறக்கவும். டிக்கெட்டுகள் ஒவ்வொரு தளத்தின் திறந்த மற்றும் மூடிய பிரச்சினைகளை வகை வாரியாக எண்ணுகிறது. ஒவ்வொன்றும் அதன் குறிச்சொற்கள், ஆலை, எஸ்கலேஷனைக் காட்டுகிறது.",
        },
        {
          label: 'ஒரு டிக்கெட்', title: 'ஒரு டிக்கெட், தொடக்கம் முதல் முடிவு வரை',
          body: "விவரங்களுக்கு டிக்கெட்டைத் திறக்கவும் — இங்கே <strong>Amazon ISK 3</strong>-இல் ஒரு <strong>மேனுவல்</strong> டிக்கெட்: பிரச்சினை <em>VFD-இல் கோளாறு</em>, விவரம் <em>கம்யூனிகேஷன் பிழை, இரண்டு ப்ளோயர்களையும் உடனே சரிபார்க்கவும்</em>. <strong>வரலாறு</strong> அது எப்படித் திறக்கப்பட்டது, ஒவ்வொரு கருத்தையும் பதிவு செய்கிறது — <em>உடனடி கவனம் தேவை – Sev-High</em>. <strong>தீர்வு</strong> அதை மூடுகிறது.",
          voice: "ஒவ்வொரு டிக்கெட்டிலும் ஆலை, பிரச்சினை, ஒவ்வொரு கருத்தின் வரலாறு உள்ளது. வேலை முடிந்ததும் தீர்வு செய்யுங்கள்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'Amazon ISK 3 அனலிட்டிக்ஸ்',
          body: "சைட்பாரில் <strong>Amazon ISK 3</strong>-ஐ விரித்து <strong>Amazon ISK 3 அனலிட்டிக்ஸ்</strong>-ஐத் திறக்கவும். <strong>Amazon ISK 3 அனலிட்டிக்ஸ்</strong> <strong>நீர் அளவு மற்றும் கிடைப்பு</strong>-இல் திறக்கிறது: <strong>டேங்க் நிலைகள் (%)</strong> — ஈக்வலைசேஷன் <strong>39.28</strong>, குளோரின் காண்டாக்ட் <strong>51.76</strong>, ஸ்லட்ஜ் ஹோல்டிங் <strong>86.29</strong>, சுத்திகரிக்கப்பட்ட நீர் <strong>68.19</strong> — பிறகு <strong>60 KLD</strong> திறனுக்கு எதிராக <strong>இன்லெட் ஓட்டம்</strong> (<strong>1.21 KL</strong>), <strong>இன்லெட் ஓட்டம் KL/மணி</strong>, <strong>அவுட்லெட் ஓட்ட மீட்டர்</strong> (<strong>2.56 KL</strong>). கீழே மணிநேர அவுட்லெட் ஓட்டம் மற்றும் <strong>டேங்குகளில் நீர் அளவு</strong>.",
          voice: "சைட்பாரில் ஐ எஸ் கே 3-ஐ விரித்து அதன் அனலிட்டிக்ஸைத் திறக்கவும். ஐ எஸ் கே 3-இன் அனலிட்டிக்ஸ் பக்கம் டேங்க் நிலைகள், 60 கே எல் டி திறனுக்கு எதிரான இன்லெட் ஓட்டம், அவுட்லெட் ஓட்டத்துடன் திறக்கிறது.",
        },
        {
          label: 'டேங்குகள்', title: 'ஒரு நேரத்தில் ஒரு டேங்க்',
          body: "நாள் முழுவதும் ஒவ்வொரு டேங்கையும் படிக்க <strong>டேங்க் நிலைகள் (%)</strong>-ஐ விரிவாக்குங்கள். லெஜெண்ட் பதிவை — <strong>ஈக்வலைசேஷன் டேங்க்-1</strong>, <strong>குளோரின் காண்டாக்ட் டேங்க்-1</strong>, <strong>ஸ்லட்ஜ் ஹோல்டிங் டேங்க்-1</strong>, <strong>சுத்திகரிக்கப்பட்ட நீர் டேங்க்-1</strong> — கிளிக் செய்து மறைக்கவும்; மீதமுள்ளவற்றுக்கு ஏற்ப அச்சு மாறுவதால் ஒரு டேங்க் முழு வரைபடத்தையும் நிரப்பலாம். <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும்.",
          voice: "டேங்க் வரைபடத்தை விரிவாக்கி, லெஜெண்டைக் கிளிக் செய்து ஒரு டேங்கை மறைக்கவும். அச்சு மாறுவதால் ஒரு டேங்க் முழு வரைபடத்தையும் நிரப்புகிறது.",
        },
        {
          label: 'விட்ஜெட்', title: 'விட்ஜெட்டை மாற்றி, காட்சியைச் சேமிக்கவும்',
          body: "விட்ஜெட் மீது ஹோவர் செய்தால் அதன் கருவிகள் தெரியும் — <strong>பதிவிறக்கம்</strong>, <strong>விரிவாக்கு</strong>, <strong>சார்ட் தேர்வு</strong>, <strong>திருத்து</strong>, <strong>தகவல்</strong>. இங்கே டேங்க் நிலைகள் <strong>அட்டவணை</strong> ஆக மாற்றப்பட்டுள்ளது; அது <strong>பார் கிராஃப்</strong> ஆகவோ மீண்டும் <strong>லைன் கிராஃப்</strong> ஆகவோ மாறலாம். எந்த மாற்றமும் <strong>தற்போதைய காட்சியைச் சேமி</strong>-ஐக் கொண்டுவரும் — <strong>சேமி</strong> அதை வைத்திருக்கும், <strong>இவ்வாறு சேமி</strong> புதிய காட்சியை உருவாக்கும், <strong>ரத்து</strong> அதை நீக்கும்.",
          voice: "எந்த விட்ஜெட் மீதும் ஹோவர் செய்து பதிவிறக்கலாம், விரிவாக்கலாம், அல்லது அட்டவணை அல்லது பார் கிராஃப் ஆக மாற்றலாம். பிறகு காட்சியைச் சேமிக்கவும், அல்லது புதியதாகச் சேமிக்கவும்.",
        },
        {
          label: 'தரம்', title: 'வரம்புகளுக்கு எதிராக தரம்',
          body: "<strong>இன்லெட் மற்றும் அவுட்லெட் நீர் தரம்</strong> <strong>சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி (NTU)</strong>-ஐ அதன் வரம்புடன் காட்டுகிறது — <strong>1.55</strong>, பச்சைக்குள். அருகில் <strong>ஈக்வலைசேஷன் டேங்க் pH</strong>, <strong>ஏரேஷன் pH</strong>, <strong>சுத்திகரிக்கப்பட்ட நீர் pH</strong> (குறிப்பு 6.5–7.5), <strong>கடினத்தன்மை</strong> டைல்கள் உள்ளன; இந்தக் காலத்தில் அவற்றில் <em>தரவு இல்லை</em>. மேலே <strong>டேங்குகளில் நீர் அளவு</strong> ஒவ்வொரு டேங்கையும் KL-இல் காட்டுகிறது — சுத்திகரிக்கப்பட்ட நீர் 34-இல் <strong>23.28</strong>.",
          voice: "சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி 1.55, பச்சை வரம்புக்குள். பி எச் மற்றும் கடினத்தன்மை டைல்களில் இந்தக் காலத்தில் தரவு இல்லை.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியல் மற்றும் ஆற்றல்',
          body: "<strong>உயிரியல் செயல்முறை ஆரோக்கியம்</strong> <strong>MBBR டேங்கில் DO</strong>-ஐ அதன் 2–4 ppm குறிப்புடன் காட்டுகிறது — <strong>1.32</strong>, வரம்புக்கு சற்றுக் கீழே — உடன் <strong>ஏரேஷன் டேங்க் ஸ்லட்ஜ் செட்லிங் (SV-30)</strong>, <strong>காற்றுத் தேவை</strong>, <strong>ஸ்லட்ஜ் உற்பத்தி</strong>. பிறகு <strong>ஆற்றல் நுகர்வு</strong>: <strong>3.3 kW</strong>, <strong>ஒரு KL-க்கு ஆற்றல்</strong> <strong>2.73</strong>, ஆற்றல் மீட்டர் டோட்டலைசர் <strong>3.30</strong>.",
          voice: "உயிரியல் ஆரோக்கியம் எம் பி பி ஆர் டேங்கின் டி ஓ-வை இரண்டு முதல் நான்கு பி பி எம் வரம்புடன் காட்டுகிறது — இங்கே 1.32, சற்றுக் கீழே. பிறகு ஆற்றல் மற்றும் ஒரு கிலோலிட்டருக்கு ஆற்றல்.",
        },
        {
          label: 'உபகரணங்கள்', title: 'ஒவ்வொரு பம்பும் ப்ளோயரும்',
          body: "<strong>உபகரண செயல்திறன் மற்றும் பராமரிப்பு</strong> <strong>உபகரண இயங்கு நேரம்</strong>-உடன் தொடங்குகிறது — ப்ளோயர்-2, ரியாக்டர் ஃபீட் பம்ப்-1, ஃபில்டர் ஃபீட் பம்ப்-1 <strong>0.93</strong> — பிறகு ஒவ்வொரு சொத்துக்கும் ஒரு வரைபடம்: <strong>பார் ஸ்கிரீன் அடைப்பு (%)</strong>, கலெக்ஷன், ரியாக்டர் ஃபீட், ஃபில்டர் ஃபீட் பம்புகள் (1 = இயங்குகிறது), ப்ளோயர்கள், <strong>VFD ப்ளோயர்</strong>, <strong>ப்ளோயர் ஹெடர் அழுத்தம்</strong> (குறிப்பு 0.6 kg/cm²), MGF–ACF அழுத்தம், பேக்வாஷ், டெல்டா அழுத்தம், ஸ்லட்ஜ் மறுசுழற்சி, பாசனம், அனாக்ஸிக் மிக்சர்கள், சோலனாய்டு வால்வ், சென்ட்ரிஃபியூஜ், UF ஃபீட், ஃப்ளஷிங் பம்புகள்.",
          voice: "உபகரண செயல்திறன் இயங்கு நேரத்தைக் காட்டுகிறது, பிறகு ஆலையின் ஒவ்வொரு பம்ப், ப்ளோயர், அழுத்தப் புள்ளிக்கும் ஒரு வரைபடம்.",
        },
        {
          label: 'நிலை', title: 'ஆட்டோ, மேனுவல் மற்றும் ட்ரிப்',
          body: "கீழே <strong>ஆட்டோ மேனுவல் நிலை (1=ஆட்டோ)</strong> மற்றும் <strong>ட்ரிப் நிலை (1=ட்ரிப்)</strong> ஒவ்வொரு சொத்தையும் தலா ஒரு வரைபடத்தில் காட்டுகின்றன — கலெக்ஷன், ரியாக்டர் ஃபீட், ஃபில்டர் ஃபீட், ஸ்லட்ஜ் மறுசுழற்சி, சென்ட்ரிஃபியூஜ் ஃபீட், ஸ்லட்ஜ் டிரான்ஸ்ஃபர் பம்புகள், ப்ளோயர்கள், டோசிங் பம்புகள், அனாக்ஸிக் மிக்சர்கள், அஜிடேட்டர் — மேனுவலில் விடப்பட்டதோ ட்ரிப் ஆனதோ உடனே தெரியும்.",
          voice: "ஆட்டோ-மேனுவல் மற்றும் ட்ரிப் நிலை ஒவ்வொரு சொத்தையும் ஒன்றாகக் காட்டுகின்றன, எனவே மேனுவலில் உள்ளதோ ட்ரிப் ஆனதோ உடனே தெரியும்.",
        },
        {
          label: 'காலம்', title: 'எந்தக் காலமும், எந்தத் தெளிவும்',
          body: "தேதி வரம்பு ஒரு தேர்வியைத் திறக்கிறது: <strong>இன்று</strong>, <strong>நேற்று</strong> முதல் <strong>கடந்த 30 நாட்கள்</strong>, <strong>கடந்த 3 மாதங்கள்</strong>, <strong>கடந்த 6 மாதங்கள்</strong> வரை முன்னமைவுகள், அல்லது நாட்காட்டியில் <strong>தனிப்பயன்</strong> தேதிகள்; <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம்; தினசரி ஒரு நேர இடைவெளியை மீண்டும் பயன்படுத்த <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. <strong>கிரானுலாரிட்டி</strong> காலத்தைப் பின்பற்றுகிறது — இங்கே <strong>நாட்கள்</strong> அல்லது <strong>வாரங்கள்</strong>, மூன்று மாதங்களுக்கு <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong> — <strong>தேர்வைப் பயன்படுத்து</strong> பக்கத்தை மீண்டும் வரைகிறது.",
          voice: "முன்னமைவு அல்லது தனிப்பயன் தேதிகள், பன்னிரண்டு அல்லது இருபத்து நான்கு மணிநேரக் கடிகாரம், கிரானுலாரிட்டியைத் தேர்ந்தெடுக்கவும். தேர்வைப் பயன்படுத்து ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'போக்குகள்', title: 'மூன்று மாதங்கள், வாரம் வாரமாக',
          body: "<strong>கடந்த 3 மாதங்கள்</strong> (<strong>01 ஆக – 26 நவ 2026</strong>) மீது <strong>வாரங்கள்</strong> தேர்ந்தெடுத்தால் அதே விட்ஜெட்டுகள் போக்கைக் காட்டுகின்றன: இன்லெட் ஓட்டத்தின் சமீபத்திய வாரம் <strong>339.63 KL</strong>, அவுட்லெட் ஓட்டம் <strong>258.53 KL</strong>, ஒவ்வொரு டேங்கின் நிலையும் வாரம் வாரமாக.",
          voice: "மூன்று மாதங்களுக்கு வாரங்களைத் தேர்ந்தெடுத்தால் அதே விட்ஜெட்டுகள் போக்கைக் காட்டுகின்றன — இன்லெட், அவுட்லெட் ஓட்டம், ஒவ்வொரு டேங்கும், வாரம் வாரமாக.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்தப் பக்கம் எந்த வேலைக்கு',
          body: "ஒவ்வொரு Amazon தளத்தையும் ஒரே பார்வையில் பார்க்க <strong>டாஷ்போர்டு</strong>. கவனம் தேவைப்படுவதற்கு <strong>டிக்கெட்டுகள்</strong>. இருப்புக்கு <strong>இன்வென்டரி</strong>. நேரடிப் பணியிடத்திற்கு <strong>ஸ்காடாவியூ</strong>. ஆலையின் ஓட்டம், தரம், உபகரணங்கள், நிலை — எந்தக் காலத்திலும் — <strong>Amazon ISK 3 அனலிட்டிக்ஸ்</strong>. இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும்: <strong>டாஷ்போர்டு</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>இன்வென்டரி</strong>, <strong>ஸ்காடாவியூ – Amazon பணியிடம்</strong>, மற்றும் <strong>Amazon ISK 3</strong> → <strong>Amazon ISK 3 அனலிட்டிக்ஸ்</strong> அல்லது <strong>பராமரிப்பு</strong>.",
          voice: "ஒவ்வொரு தளத்தையும் பார்க்க டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு டிக்கெட்டுகள், இருப்புக்கு இன்வென்டரி, நேரடிக்கு ஸ்காடாவியூ, விவரங்களுக்கு ஐ எஸ் கே 3 அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும்.",
        },
      ],
    },
    mr: {
      title: 'Amazon ISK 3,<br><em>आणि त्यासोबत प्रत्येक साइट.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — प्रत्येक Amazon साइटचा डॅशबोर्ड, इन्व्हेंटरी, तिकिटे आणि Amazon ISK 3 ॲनालिटिक्स पेज — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · Amazon ISK 3',
      steps: [
        {
          label: 'नेव्हिगेट', title: 'सगळे काही, एका मेन्यूवर',
          body: "वर डावीकडील <strong>मेन्यू आयकॉन</strong> दाबून <strong>साइडबार</strong> उघडा: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – Amazon वर्कस्पेस</strong>, मग प्रत्येक साइटची एक नोंद — लखनऊ, DED, DEL-5, DEL-2, DEL-4, <strong>ISK 3</strong>, AMD-2 आणि MBOX. <strong>Amazon ISK 3</strong> उघडल्यावर त्याची <strong>मेंटेनन्स</strong> आणि <strong>Amazon ISK 3 ॲनालिटिक्स</strong> पेजेस दिसतात.",
          voice: "वर डावीकडील मेन्यू आयकॉन दाबून साइडबार उघडा — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू, आणि प्रत्येक Amazon साइट. आय एस के 3 उघडल्यावर त्याची मेंटेनन्स आणि ॲनालिटिक्स पेजेस मिळतात.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "प्रत्येक पेजवर एकच बार: <strong>पेज</strong> सिलेक्टर (इथे <strong>युनिफाइड – ड्रॅग अँड ड्रॉप पेज</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — एकत्रितपणे ते खालचा प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट एडिट</strong> आणि <strong>शेअर</strong>.",
          voice: "पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखांची रेंज खालचा प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज, लेआउट आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'प्रत्येक साइट एका नकाशावर',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. <strong>मॅप विजेट आणि तिकिटे</strong> प्रत्येक Amazon साइट तिच्या रीडिंगसह नकाशावर दाखवतो — ड्रॉपडाउन <strong>टर्बिडिटी</strong>वर आहे, म्हणून पिन <strong>15.1</strong>, <strong>9.3</strong>, <strong>4.1</strong> आणि <strong>0.6</strong> दाखवतात. शेजारी <strong>मॅन्युअल तिकिटे</strong> प्रत्येक समस्या तिच्या प्लांट आणि प्रकारासह दाखवतात, उदा. Amazon DEL-5 वर <em>EQT टाकीची पातळी जास्त आहे (90% गाठली)</em>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. नकाशा प्रत्येक साइट तिच्या रीडिंगसह दाखवतो — इथे टर्बिडिटी. शेजारी मॅन्युअल तिकिटे प्रत्येक समस्या तिच्या प्लांटसह दाखवतात.",
        },
        {
          label: 'कार्यक्षमता', title: 'साइटनिहाय प्लांट कार्यक्षमता',
          body: "<strong>प्लांट एफिशियन्सी (%)</strong> प्रत्येक साइटला एक गेज देते: Amazon लखनऊ <strong>78.58</strong> (<strong>34%</strong> वाढ), <strong>ISK 3</strong> <strong>209.73</strong>, DEL-2 <strong>60</strong>, आणि डेटा नसलेल्या ठिकाणी <strong>NA</strong>. प्रत्येक कार्ड त्याचा कालावधी आणि मागील कालावधीपासूनचा बदल दाखवते.",
          voice: "प्लांट एफिशियन्सी प्रत्येक साइटला एक गेज देते, मागील कालावधीपासूनच्या बदलासह. एन ए म्हणजे या कालावधीत डेटा नाही.",
        },
        {
          label: 'पाणी', title: 'पाणी आत, पाणी बाहेर',
          body: "<strong>इनलेट आणि आउटलेट पाणी</strong> प्रत्येक साइट KL मध्ये शेजारी ठेवते: लखनऊ इनलेट <strong>64.33</strong>, DEL-5 <strong>84</strong> आत आणि <strong>83.07</strong> बाहेर, MBOX <strong>9.05</strong> आत आणि <strong>24.91</strong> बाहेर, आणि <strong>ISK 3</strong> <strong>1.13</strong> आत आणि <strong>2.37</strong> बाहेर. सारखे रंग प्रत्येक साइटच्या कार्डांची जोडी दाखवतात.",
          voice: "इनलेट आणि आउटलेट पाणी प्रत्येक साइट शेजारी ठेवते. या कालावधीत आय एस के 3 मध्ये 1.13 किलोलिटर आले आणि 2.37 बाहेर गेले.",
        },
        {
          label: 'टर्बिडिटी व DO', title: 'टर्बिडिटी आणि एरेशन DO',
          body: "<strong>टर्बिडिटी</strong> प्रत्येक साइटची <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> छायांकित मर्यादेसह दाखवते — मर्यादेत हिरवा, बाहेर लाल. मग <strong>एरेशन DO</strong> कार्ड: लखनऊ <strong>0.1</strong>, DEL-5 <strong>1.44</strong>, DEL-4 <strong>1.63</strong>, DEL-2 <strong>9.68</strong>, <strong>ISK 3</strong> <strong>1.43</strong> आणि AMD-2 <strong>1.72</strong> ppm.",
          voice: "टर्बिडिटी चार्ट मर्यादेत हिरवे आणि बाहेर लाल आहेत. मग एरेशन डी ओ कार्ड — आय एस के 3 वर 1.43 पी पी एम.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL ऊर्जा',
          body: "<strong>टोटल एनर्जी कंझम्प्शन</strong> प्रत्येक साइटचे kWh देते — लखनऊ <strong>288</strong>, DEL-5 <strong>284.78</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.3</strong>. <strong>प्रति KL ऊर्जा</strong> ती ट्रीट झालेल्या पाण्याने भागते: DEL-5 <strong>10.12</strong>, लखनऊ <strong>4.48</strong>, <strong>ISK 3</strong> <strong>3.66</strong>, DEL-4 <strong>1.32</strong>.",
          voice: "टोटल एनर्जी प्रत्येक साइटचा वापर दाखवते, आणि प्रति किलोलिटर ऊर्जा प्रत्येक साइट किती खर्च करते ते दाखवते. आय एस के 3 वर ती 3.66 आहे.",
        },
        {
          label: 'चार्ट', title: 'चार्ट उघडा, रेषा लपवा',
          body: "<strong>टोटल इनलेट आणि आउटलेट पाणी (KL)</strong> प्रत्येक साइटचा क्युम्युलेटिव्ह फ्लो दाखवते. एखादा <strong>एक्सपँड</strong> करा — इथे Amazon लखनऊ, इनलेट <strong>64.33</strong> आणि आउटलेट <strong>29.23</strong>. लेजेंडवर क्लिक करून रेषा लपवा किंवा दाखवा, ओढून झूम करा, आणि <strong>रीसेट झूम</strong>ने परत या. <strong>चार्ट निवडा</strong> कोणताही विजेट <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्ये बदलतो.",
          voice: "कोणताही चार्ट पूर्ण आकारात उघडा. लेजेंडवर क्लिक करून रेषा लपवा, झूम करा, आणि रीसेट करा.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'स्टोअरनिहाय साठा',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. <strong>इन्व्हेंटरी</strong>मध्ये प्रत्येक स्टोअर आणि साइटसाठी टॅब आहे — इथे <strong>Amazon DEL-4</strong>. प्रत्येक वस्तू — <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>पॉली</strong>, <strong>DAP</strong>, हायपो, HCL, कॉस्टिक, आणि pH व TDS किट — तिचे स्टोअर, श्रेणी, <strong>उपलब्ध साठा</strong>, <strong>शेवटचा वापर</strong>, आणि <strong>अपेक्षित</strong> विरुद्ध <strong>प्रत्यक्ष</strong> वापर दाखवते. इशारा आयकॉन लक्ष द्यायच्या वस्तू दाखवतो.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरीमध्ये प्रत्येक स्टोअर आणि साइटसाठी टॅब आहे. प्रत्येक वस्तू तिचा साठा आणि वापर दाखवते, आणि इशारा लक्ष द्यायच्या गोष्टी दाखवतो.",
        },
        {
          label: 'तिकिटे', title: 'मोजलेली आणि वर्गीकृत तिकिटे',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>तिकिटे</strong> <strong>47 उघडी</strong> (2 क्रिटिकल, 41 ओव्हरड्यू, 40 एस्कलेटेड) आणि <strong>192 बंद</strong> मोजतात, आणि दोन्ही श्रेणीनुसार विभागतात — 14 उघडी <strong>प्रोसेस</strong> आणि 4 <strong>इलेक्ट्रिकल</strong>. प्रत्येक तिकीट त्याचे टॅग (<em>ऑटोमॅटिक</em>, <em>ओव्हरड्यू</em>, <em>एस्कलेशन लेव्हल</em>), तयार झाल्याची वेळ, श्रेणी आणि प्लांट दाखवते. <strong>नवीन तिकीट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे प्रत्येक साइटच्या उघड्या आणि बंद समस्या श्रेणीनुसार मोजतात. प्रत्येक तिकीट त्याचे टॅग, प्लांट आणि एस्कलेशन दाखवते.",
        },
        {
          label: 'तिकीट', title: 'एक तिकीट, सुरुवातीपासून शेवटपर्यंत',
          body: "तपशीलासाठी तिकीट उघडा — इथे <strong>Amazon ISK 3</strong> चे एक <strong>मॅन्युअल</strong> तिकीट: समस्या <em>VFD मध्ये अडचण</em>, वर्णन <em>कम्युनिकेशन एरर, दोन्ही ब्लोअर तातडीने तपासा</em>. <strong>हिस्ट्री</strong> ते कसे उघडले आणि प्रत्येक टिप्पणी नोंदवते — <em>तातडीने लक्ष हवे – Sev-High</em>. <strong>रिझॉल्व्ह</strong> ते बंद करते.",
          voice: "प्रत्येक तिकिटात प्लांट, समस्या आणि प्रत्येक टिप्पणीची हिस्ट्री असते. काम पूर्ण झाल्यावर ते रिझॉल्व्ह करा.",
        },
        {
          label: 'ॲनालिटिक्स', title: 'Amazon ISK 3 ॲनालिटिक्स',
          body: "साइडबारमध्ये <strong>Amazon ISK 3</strong> उघडून <strong>Amazon ISK 3 ॲनालिटिक्स</strong> निवडा. <strong>Amazon ISK 3 ॲनालिटिक्स</strong> <strong>वॉटर क्वांटिटी अँड अव्हेलेबिलिटी</strong>वर उघडते: <strong>टाकी पातळी (%)</strong> — इक्वलायझेशन <strong>39.28</strong>, क्लोरीन कॉन्टॅक्ट <strong>51.76</strong>, स्लज होल्डिंग <strong>86.29</strong>, ट्रीटेड वॉटर <strong>68.19</strong> — मग <strong>60 KLD</strong> क्षमतेसमोर <strong>इनलेट फ्लो</strong> (<strong>1.21 KL</strong>), <strong>इनलेट फ्लो KL/तास</strong> आणि <strong>आउटलेट फ्लो मीटर</strong> (<strong>2.56 KL</strong>). खाली तासाचा आउटलेट फ्लो आणि <strong>टाक्यांमधील पाण्याचे प्रमाण</strong>.",
          voice: "साइडबारमध्ये आय एस के 3 उघडून त्याचे ॲनालिटिक्स निवडा. आय एस के 3 चे ॲनालिटिक्स पेज टाकी पातळी, 60 के एल डी क्षमतेसमोर इनलेट फ्लो, आणि आउटलेट फ्लोवर उघडते.",
        },
        {
          label: 'टाक्या', title: 'एका वेळी एक टाकी वाचा',
          body: "दिवसभरातील प्रत्येक टाकी वाचण्यासाठी <strong>टाकी पातळी (%)</strong> एक्सपँड करा. लेजेंड नोंद — <strong>इक्वलायझेशन टँक-1</strong>, <strong>क्लोरीन कॉन्टॅक्ट टँक-1</strong>, <strong>स्लज होल्डिंग टँक-1</strong>, <strong>ट्रीटेड वॉटर टँक-1</strong> — क्लिक करून ती लपवा; उरलेल्यांनुसार ॲक्सिस बदलतो, त्यामुळे एक टाकी पूर्ण चार्ट भरू शकते. <strong>रीसेट झूम</strong>ने परत या.",
          voice: "टाकी चार्ट उघडा आणि लेजेंडवर क्लिक करून एखादी टाकी लपवा. ॲक्सिस बदलतो, त्यामुळे एक टाकी पूर्ण चार्ट भरते.",
        },
        {
          label: 'विजेट', title: 'विजेट बदला, व्ह्यू सेव्ह करा',
          body: "विजेटवर होव्हर करा म्हणजे त्याची साधने दिसतात — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong>, <strong>एडिट</strong> आणि <strong>माहिती</strong>. इथे टाकी पातळी <strong>टेबल</strong>मध्ये बदलली आहे; ती <strong>बार ग्राफ</strong> किंवा परत <strong>लाइन ग्राफ</strong> होऊ शकते. कोणताही बदल केल्यावर <strong>सेव्ह करंट व्ह्यू</strong> येतो — <strong>सेव्ह</strong> तो ठेवतो, <strong>सेव्ह ॲज</strong> नवीन व्ह्यू बनवतो, <strong>कॅन्सल</strong> तो रद्द करतो.",
          voice: "कोणत्याही विजेटवर होव्हर करून डाउनलोड करा, मोठा करा, किंवा टेबल किंवा बार ग्राफमध्ये बदला. मग व्ह्यू सेव्ह करा, किंवा नवीन म्हणून सेव्ह करा.",
        },
        {
          label: 'गुणवत्ता', title: 'मर्यादांसमोर गुणवत्ता',
          body: "<strong>इनलेट आणि आउटलेट वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> तिच्या मर्यादेसह दाखवते — <strong>1.55</strong>, हिरव्यात. शेजारी <strong>इक्वलायझेशन टँक pH</strong>, <strong>एरेशन pH</strong> आणि <strong>ट्रीटेड वॉटर pH</strong> (संदर्भ 6.5–7.5) आणि <strong>हार्डनेस</strong>च्या टाइल्स आहेत; या कालावधीत त्यांमध्ये <em>डेटा उपलब्ध नव्हता</em>. वर <strong>टाक्यांमधील पाण्याचे प्रमाण</strong> प्रत्येक टाकी KL मध्ये दाखवते — ट्रीटेड वॉटर 34 पैकी <strong>23.28</strong>.",
          voice: "ट्रीटेड वॉटर टर्बिडिटी 1.55 आहे, हिरव्या मर्यादेत. पी एच आणि हार्डनेस टाइल्समध्ये या कालावधीत डेटा नव्हता.",
        },
        {
          label: 'जैविक', title: 'जैविक आरोग्य आणि ऊर्जा',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>MBBR टाकीतील DO</strong> 2–4 ppm संदर्भासह दाखवते — <strong>1.32</strong>, मर्यादेच्या किंचित खाली — सोबत <strong>एरेशन टँक स्लज सेटलिंग (SV-30)</strong>, <strong>एअर डिमांड</strong> आणि <strong>स्लज जनरेशन</strong>. मग <strong>एनर्जी कंझम्प्शन</strong>: <strong>3.3 kW</strong>, <strong>प्रति KL ऊर्जा</strong> <strong>2.73</strong> आणि एनर्जी मीटर टोटलायझर <strong>3.30</strong>.",
          voice: "जैविक आरोग्य एम बी बी आर टाकीतील डी ओ दोन ते चार पी पी एम मर्यादेसह दाखवते — इथे 1.32, किंचित खाली. मग ऊर्जा आणि प्रति किलोलिटर ऊर्जा.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप आणि ब्लोअर',
          body: "<strong>इक्विपमेंट परफॉर्मन्स अँड मेंटेनन्स</strong> <strong>इक्विपमेंट रनिंग अवर</strong>ने सुरू होते — ब्लोअर-2, रिॲक्टर फीड पंप-1 आणि फिल्टर फीड पंप-1 वर <strong>0.93</strong> — मग प्रत्येक ॲसेटचा एक चार्ट: <strong>बार स्क्रीन चोकिंग (%)</strong>, कलेक्शन, रिॲक्टर फीड आणि फिल्टर फीड पंप (1 = चालू), ब्लोअर, <strong>VFD ब्लोअर</strong>, <strong>ब्लोअर हेडर प्रेशर</strong> (संदर्भ 0.6 kg/cm²), MGF–ACF प्रेशर, बॅकवॉश, डेल्टा प्रेशर, स्लज रीसर्क्युलेशन, इरिगेशन, ॲनॉक्सिक मिक्सर, सोलेनॉइड व्हॉल्व्ह, सेंट्रीफ्यूज, UF फीड आणि फ्लशिंग पंप.",
          voice: "इक्विपमेंट परफॉर्मन्स रनिंग अवर दाखवते, मग प्लांटवरील प्रत्येक पंप, ब्लोअर आणि प्रेशर पॉइंटचा चार्ट.",
        },
        {
          label: 'स्थिती', title: 'ऑटो, मॅन्युअल आणि ट्रिप',
          body: "सर्वात खाली <strong>ऑटो मॅन्युअल स्टेटस (1=ऑटो)</strong> आणि <strong>ट्रिप स्टेटस (1=ट्रिप)</strong> प्रत्येक ॲसेट एकेका चार्टवर दाखवतात — कलेक्शन, रिॲक्टर फीड, फिल्टर फीड, स्लज रीसर्क्युलेशन, सेंट्रीफ्यूज फीड आणि स्लज ट्रान्सफर पंप, ब्लोअर, डोझिंग पंप, ॲनॉक्सिक मिक्सर आणि ॲजिटेटर — म्हणजे मॅन्युअलमध्ये राहिलेले किंवा ट्रिप झालेले काहीही लगेच दिसते.",
          voice: "ऑटो-मॅन्युअल आणि ट्रिप स्टेटस प्रत्येक ॲसेट एकत्र दाखवतात, त्यामुळे मॅन्युअलमधील किंवा ट्रिप झालेले काहीही लगेच दिसते.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "तारखांची रेंज एक पिकर उघडते: <strong>आज</strong> आणि <strong>काल</strong> पासून <strong>मागील 30 दिवस</strong>, <strong>मागील 3 महिने</strong> आणि <strong>मागील 6 महिने</strong> पर्यंत प्रीसेट, किंवा कॅलेंडरवर <strong>कस्टम</strong> तारखा; <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ; आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong>. <strong>ग्रॅन्युलॅरिटी</strong> कालावधीनुसार चालते — इथे <strong>दिवस</strong> किंवा <strong>आठवडे</strong>, तीन महिन्यांसाठी <strong>आठवडे</strong> किंवा <strong>महिने</strong> — आणि <strong>अप्लाय सिलेक्शन</strong> पेज पुन्हा काढते.",
          voice: "प्रीसेट किंवा कस्टम तारखा, बारा किंवा चोवीस तासांचे घड्याळ, आणि ग्रॅन्युलॅरिटी निवडा. अप्लाय सिलेक्शन प्रत्येक चार्ट पुन्हा काढते.",
        },
        {
          label: 'कल', title: 'तीन महिने, आठवड्यानुसार',
          body: "<strong>मागील 3 महिने</strong> (<strong>01 ऑगस्ट – 26 नोव्हेंबर 2026</strong>) वर <strong>आठवडे</strong> निवडल्यास तेच विजेट कल दाखवतात: इनलेट फ्लोचा ताजा आठवडा <strong>339.63 KL</strong>, आउटलेट फ्लो <strong>258.53 KL</strong>, आणि प्रत्येक टाकीची पातळी आठवड्यानुसार.",
          voice: "तीन महिन्यांवर आठवडे निवडल्यास तेच विजेट कल दाखवतात — इनलेट आणि आउटलेट फ्लो, आणि प्रत्येक टाकी, आठवड्यानुसार.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्रत्येक Amazon साइटच्या झलकेसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. साठ्यासाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह वर्कस्पेससाठी <strong>स्काडाव्ह्यू</strong>. प्लांटचा फ्लो, गुणवत्ता, उपकरणे आणि स्थिती, कोणत्याही कालावधीत — <strong>Amazon ISK 3 ॲनालिटिक्स</strong>. ही सगळी पेजेस साइडबारमधून उघडतात: <strong>डॅशबोर्ड</strong>, <strong>तिकिटे</strong>, <strong>इन्व्हेंटरी</strong>, <strong>स्काडाव्ह्यू – Amazon वर्कस्पेस</strong>, आणि <strong>Amazon ISK 3</strong> → <strong>Amazon ISK 3 ॲनालिटिक्स</strong> किंवा <strong>मेंटेनन्स</strong>.",
          voice: "प्रत्येक साइटच्या झलकेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी तिकिटे, साठ्यासाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि तपशीलासाठी आय एस के 3 ॲनालिटिक्स. ही सगळी पेजेस साइडबारमधून उघडतात.",
        },
      ],
    },
  },
};

export default lesson;
