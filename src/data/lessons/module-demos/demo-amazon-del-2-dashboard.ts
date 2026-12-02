import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amazon-del-2-dashboard`;

/**
 * Demo — Amazon DEL-2, platform tour.  (hidden module-demos)
 *
 * Built from the 5:20 recording uploaded 2026-11-27 (Content Studio job
 * e9538d87, demo_style=overview, no notes). New demo — no earlier DEL-2 demo.
 *
 * The recording: Dashboard "Unified- Drag and Drop page" (Map Widget with the
 * Turbidity selector + Manual Tickets, Plant Efficiency gauges, Inlet and
 * Outlet Water cards for every Amazon site, Turbidity charts per site with an
 * expanded chart + tooltip, Choose chart → Bar Graph / Line Graph and Save
 * Current View, Aeration DO, Total Energy Consumption, Energy Per (KL), Total
 * Inlet & Outlet Water charts) → side menu → Inventory (store and asset tabs,
 * Amazon DEL-2 items) → Tickets (counters, list, one ticket opened with its
 * history) → ScadaView – Amazon Workspace → Amazon DEL-4 process diagram →
 * menu → Amazon DEL-2 → Amazon DEL-2 Analytics, Daily Report (Water Quantity
 * and Availability, expanded Total Inlet Flowmeter, expanded Tank Levels with
 * legend toggling, Custom Widget9, Inlet and Outlet Water Quality, Biological
 * Process Health, Energy Consumption, Equipment Performance and Maintenance,
 * Auto Manual status, Trip status) → Last 24 Hours dropdown → range picker
 * (presets, 12/24 Hour, Smart Hours, Hours/Days, Aug 1 – Nov 26 with
 * Weeks/Months) → page selector (Daily Report / Custom Widgets).
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (flat fills
 * on white ground, cross-frame patches from neighbouring frames on the map,
 * charts and titles, and in-frame clones on the menu row, the bar chart and
 * the turbidity card).
 *
 * Judgement calls:
 *  - The account spans eight Amazon sites; the dashboard compares them all,
 *    and DEL-2 is the site opened in depth (its analytics page).
 *  - ScadaView opens Amazon DEL-4's diagram in the recording (DEL-2 is not on
 *    the workspace canvas), so the process step names DEL-4.
 *  - Maintenance appears under DEL-2 in the menu but is never opened, so it is
 *    named, not demonstrated.
 *  - The expanded chart keeps the hover tooltip; a thin sliver of the pointer
 *    under the tooltip edge was painted over in the tooltip colour.
 *  - DEL-2 turbidity sits above its 5 NTU reference all day; the copy says so
 *    plainly rather than softening it.
 */
const lesson: Lesson = {
  id: 'demo-amazon-del-2-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 8,
  estimatedMinutes: 3,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    map: `${BASE}/map.jpg`,
    water: `${BASE}/water.jpg`,
    turbidity: `${BASE}/turbidity.jpg`,
    expand: `${BASE}/expand.jpg`,
    tools: `${BASE}/tools.jpg`,
    aeration: `${BASE}/aeration.jpg`,
    energy: `${BASE}/energy.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    tanks: `${BASE}/tanks.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
    plantenergy: `${BASE}/plantenergy.jpg`,
    equipment: `${BASE}/equipment.jpg`,
    trips: `${BASE}/trips.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every site, one menu',
      spotlight: { top: '10%', left: '0%', width: '15.6%', height: '90%' },
      cursor: [
        { at: 0, x: 5, y: 13.6 },
        { at: 0.12, x: 5, y: 20.3 },
        { at: 0.22, x: 5, y: 27.3 },
        { at: 0.32, x: 7, y: 35.8 },
        { at: 0.45, x: 7, y: 44.4 },
        { at: 0.6, x: 7, y: 64.9, click: true },
        { at: 0.75, x: 6, y: 72 },
        { at: 0.88, x: 8, y: 78.8 },
      ],
    },
    // S2 — page controls (dashboard bar)
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '10%', left: '1.5%', width: '97%', height: '22.5%' },
      cursor: [
        { at: 0, x: 10.9, y: 26.1 },
        { at: 0.2, x: 50, y: 26.1 },
        { at: 0.32, x: 58.4, y: 26.1 },
        { at: 0.45, x: 70.7, y: 26.1 },
        { at: 0.55, x: 85.9, y: 26.1 },
        { at: 0.7, x: 75.9, y: 14.6 },
        { at: 0.8, x: 80.9, y: 14.6 },
        { at: 0.9, x: 90.9, y: 14.6 },
        { at: 0.97, x: 95.9, y: 14.6 },
      ],
    },
    // S3 — Map Widget & Manual Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'Every site on a map',
      spotlight: { top: '11.5%', left: '1.5%', width: '97%', height: '69.3%' },
      cursor: [
        { at: 0, x: 27.5, y: 41.5 },
        { at: 0.2, x: 30.5, y: 44.5 },
        { at: 0.35, x: 42.6, y: 14.7 },
        { at: 0.6, x: 62.5, y: 35.6 },
        { at: 0.8, x: 62.5, y: 47.5 },
        { at: 0.92, x: 62.5, y: 58.5 },
      ],
    },
    // S4 — Plant Efficiency + Inlet and Outlet Water
    {
      mode: 'detail', screenshot: 'water', caption: 'Efficiency and water, site by site',
      spotlight: { top: '8.5%', left: '1.5%', width: '97%', height: '77.1%' },
      cursor: [
        { at: 0, x: 9.4, y: 25.4 },
        { at: 0.2, x: 41.8, y: 25.4 },
        { at: 0.35, x: 58, y: 25.4 },
        { at: 0.55, x: 8.8, y: 66.1 },
        { at: 0.75, x: 41.8, y: 66.1 },
        { at: 0.88, x: 58, y: 66.1 },
      ],
    },
    // S5 — Turbidity per site
    {
      mode: 'detail', screenshot: 'turbidity', caption: 'Turbidity against its band',
      spotlight: { top: '21%', left: '1.5%', width: '97%', height: '68.5%' },
      cursor: [
        { at: 0, x: 17.2, y: 54.2 },
        { at: 0.3, x: 30.1, y: 66.4 },
        { at: 0.6, x: 49.2, y: 54.2 },
        { at: 0.85, x: 81.6, y: 54.2 },
      ],
    },
    // S6 — expanded chart + tooltip
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read any point',
      spotlight: { top: '14.5%', left: '4.8%', width: '90.3%', height: '71.3%' },
      cursor: [
        { at: 0, x: 47.7, y: 41 },
        { at: 0.45, x: 89, y: 65.8 },
        { at: 0.7, x: 88.6, y: 17.1 },
        { at: 0.9, x: 94.2, y: 17.1 },
      ],
    },
    // S7 — widget tools, bar graph, Save Current View
    {
      mode: 'detail', screenshot: 'tools', caption: 'Download it, or re-draw it',
      spotlight: { top: '21%', left: '1.7%', width: '31.5%', height: '68.2%' },
      cursor: [
        { at: 0, x: 25.7, y: 23.6 },
        { at: 0.15, x: 27.2, y: 23.6 },
        { at: 0.3, x: 28.6, y: 23.6, click: true },
        { at: 0.5, x: 18, y: 54.2 },
        { at: 0.75, x: 77.3, y: 94.9 },
        { at: 0.9, x: 87.2, y: 94.9 },
      ],
    },
    // S8 — Aeration DO
    {
      mode: 'detail', screenshot: 'aeration', caption: 'Aeration DO, every site',
      spotlight: { top: '14.4%', left: '1.5%', width: '97%', height: '68.8%' },
      cursor: [
        { at: 0, x: 9.2, y: 28.8 },
        { at: 0.3, x: 58, y: 28.8 },
        { at: 0.55, x: 90.5, y: 28.8 },
        { at: 0.8, x: 9.2, y: 64.1 },
      ],
    },
    // S9 — Total Energy Consumption (+ per KL, inlet/outlet charts below)
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, site by site',
      spotlight: { top: '41.5%', left: '1.5%', width: '97%', height: '41.2%' },
      cursor: [
        { at: 0, x: 9.2, y: 63 },
        { at: 0.3, x: 29.7, y: 78.8 },
        { at: 0.55, x: 58, y: 63 },
        { at: 0.8, x: 90.5, y: 63 },
      ],
    },
    // S10 — Inventory, Amazon DEL-2 store
    {
      mode: 'detail', screenshot: 'inventory', caption: 'One store per site',
      spotlight: { top: '17%', left: '1.5%', width: '97%', height: '82%' },
      cursor: [
        { at: 0, x: 5.1, y: 21.7 },
        { at: 0.15, x: 77.8, y: 29.7, click: true },
        { at: 0.35, x: 23.4, y: 41 },
        { at: 0.5, x: 5.7, y: 62.9 },
        { at: 0.65, x: 40.6, y: 62.9 },
        { at: 0.8, x: 51.6, y: 62.9 },
        { at: 0.92, x: 71.9, y: 62.9 },
      ],
    },
    // S11 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '18.6%', left: '1.7%', width: '96.4%', height: '81%' },
      cursor: [
        { at: 0, x: 14.1, y: 23.7 },
        { at: 0.2, x: 42.7, y: 23.7 },
        { at: 0.4, x: 70.3, y: 26.3 },
        { at: 0.6, x: 19.3, y: 42.4 },
        { at: 0.8, x: 23.8, y: 92.9 },
        { at: 0.93, x: 93.2, y: 14.6 },
      ],
    },
    // S12 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '12.5%', left: '9.3%', width: '81.3%', height: '75.1%' },
      cursor: [
        { at: 0, x: 26.3, y: 18.1 },
        { at: 0.25, x: 21.6, y: 47.5 },
        { at: 0.5, x: 54.7, y: 31.4 },
        { at: 0.65, x: 69.5, y: 40 },
        { at: 0.8, x: 58.6, y: 56.3 },
        { at: 0.93, x: 87, y: 82.4, click: true },
      ],
    },
    // S13 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Your sites, live',
      spotlight: { top: '10%', left: '1.7%', width: '96.6%', height: '89%' },
      cursor: [
        { at: 0, x: 14.1, y: 14.1 },
        { at: 0.2, x: 75, y: 13.9 },
        { at: 0.3, x: 83, y: 13.9 },
        { at: 0.5, x: 40.6, y: 36.4 },
        { at: 0.7, x: 40.6, y: 57.6, click: true },
        { at: 0.9, x: 93.3, y: 83.4 },
      ],
    },
    // S14 — process diagram (Amazon DEL-4)
    {
      mode: 'detail', screenshot: 'process', caption: 'The process, end to end',
      spotlight: { top: '10.7%', left: '1.7%', width: '96.6%', height: '88%' },
      cursor: [
        { at: 0, x: 6.4, y: 12.7 },
        { at: 0.2, x: 37.1, y: 38.6 },
        { at: 0.4, x: 51.2, y: 39.5 },
        { at: 0.6, x: 17.5, y: 18.5 },
        { at: 0.75, x: 70.9, y: 18.5 },
        { at: 0.88, x: 79.8, y: 18.5 },
      ],
    },
    // S15 — Amazon DEL-2 Analytics, Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'analytics', caption: 'DEL-2, in depth',
      spotlight: { top: '9.5%', left: '1.5%', width: '97%', height: '82.9%' },
      cursor: [
        { at: 0, x: 12.7, y: 14.6 },
        { at: 0.15, x: 10.9, y: 26.1 },
        { at: 0.35, x: 13.3, y: 64.4 },
        { at: 0.55, x: 37.5, y: 64.4 },
        { at: 0.72, x: 61.7, y: 67.8 },
        { at: 0.88, x: 85.9, y: 67.8 },
      ],
    },
    // S16 — Tank Levels expanded
    {
      mode: 'detail', screenshot: 'tanks', caption: 'Five tanks on one chart',
      spotlight: { top: '14.5%', left: '4.8%', width: '90.3%', height: '71.3%' },
      cursor: [
        { at: 0, x: 21.7, y: 25.3 },
        { at: 0.25, x: 44.9, y: 25.3 },
        { at: 0.45, x: 73.9, y: 25.3, click: true },
        { at: 0.7, x: 91.9, y: 34.2 },
        { at: 0.88, x: 54.7, y: 64.1 },
      ],
    },
    // S17 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Turbidity, against the limit',
      spotlight: { top: '33%', left: '1.5%', width: '55%', height: '58.1%' },
      cursor: [
        { at: 0, x: 14.1, y: 41.7 },
        { at: 0.25, x: 23.4, y: 55.9 },
        { at: 0.45, x: 23.4, y: 65.8 },
        { at: 0.6, x: 23.4, y: 72 },
        { at: 0.85, x: 48.1, y: 55.6 },
      ],
    },
    // S18 — Biological Process Health
    {
      mode: 'detail', screenshot: 'bio', caption: 'How the biology is doing',
      spotlight: { top: '12.5%', left: '1.5%', width: '84.5%', height: '58.8%' },
      cursor: [
        { at: 0, x: 18.8, y: 46.1 },
        { at: 0.25, x: 34.1, y: 33.2 },
        { at: 0.5, x: 70.3, y: 32.5 },
        { at: 0.65, x: 44.4, y: 55.9 },
        { at: 0.85, x: 78, y: 35.9 },
      ],
    },
    // S19 — Energy Consumption (DEL-2)
    {
      mode: 'detail', screenshot: 'plantenergy', caption: 'Energy, and energy per KL',
      spotlight: { top: '24.6%', left: '1.5%', width: '84.5%', height: '57.8%' },
      cursor: [
        { at: 0, x: 23.4, y: 55.9 },
        { at: 0.3, x: 35.2, y: 43.9 },
        { at: 0.55, x: 68.2, y: 46.4 },
        { at: 0.8, x: 78.4, y: 47.1 },
      ],
    },
    // S20 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'equipment', caption: 'Every machine, accounted for',
      spotlight: { top: '23.7%', left: '1.5%', width: '97%', height: '58%' },
      cursor: [
        { at: 0, x: 23.4, y: 38 },
        { at: 0.2, x: 23.4, y: 70.7 },
        { at: 0.4, x: 37.5, y: 55.9 },
        { at: 0.6, x: 61.7, y: 54.2 },
        { at: 0.85, x: 94.8, y: 54.2 },
      ],
    },
    // S21 — Auto Manual + Trip status
    {
      mode: 'detail', screenshot: 'trips', caption: 'Auto, manual and trips',
      spotlight: { top: '46.4%', left: '1.7%', width: '43.4%', height: '52%' },
      cursor: [
        { at: 0, x: 85.9, y: 17 },
        { at: 0.35, x: 20, y: 62 },
        { at: 0.6, x: 25, y: 74.4 },
        { at: 0.85, x: 42.5, y: 74.4 },
      ],
    },
    // S22 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6.4%', left: '14.2%', width: '71.6%', height: '84.4%' },
      cursor: [
        { at: 0, x: 52.5, y: 16.1 },
        { at: 0.15, x: 56.9, y: 22.7 },
        { at: 0.28, x: 63.6, y: 22.7 },
        { at: 0.42, x: 26.1, y: 31.4 },
        { at: 0.55, x: 18.4, y: 43.6 },
        { at: 0.68, x: 19, y: 68.1 },
        { at: 0.8, x: 52.5, y: 57.1 },
        { at: 0.93, x: 77.7, y: 85.9, click: true },
      ],
    },
    // S23 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '10%', left: '0%', width: '15.6%', height: '90%' },
      cursor: [
        { at: 0, x: 5, y: 13.6 },
        { at: 0.25, x: 5, y: 27.3 },
        { at: 0.45, x: 5, y: 20.3 },
        { at: 0.6, x: 7, y: 35.8 },
        { at: 0.8, x: 8, y: 78.8 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amazon DEL-2,<br><em>your site and the whole network.</em>',
      subtitle:
        'A quick tour of your platform — the dashboard that compares every Amazon site, inventory, tickets, ScadaView and the DEL-2 analytics — and how to move between them.',
      chapter: 'Demo · Amazon DEL-2',
      steps: [
        {
          label: 'Navigate', title: 'Every site, one menu',
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens the side navigation: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Amazon Workspace</strong>, then one entry per site — Amazon Lucknow, DED, DEL-5, <strong>DEL-2</strong>, DEL-4, ISK 3, AMD-2 and MBOX. Open <strong>Amazon DEL-2</strong> for its <strong>Maintenance</strong> and <strong>Amazon DEL-2 Analytics</strong> pages.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. The menu opens the dashboard, inventory, tickets and ScadaView, then every Amazon site — open D E L 2 for its maintenance and analytics pages.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector (here <strong>Unified- Drag and Drop page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>edit layout</strong> and <strong>share</strong>.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets. Refresh, download, settings and share sit top right.",
        },
        {
          label: 'Map', title: 'Every site on a map',
          body: "From the sidebar, open <strong>Dashboard</strong>. The <strong>Dashboard</strong> opens on <strong>Map Widget and Tickets</strong>. Each site is pinned with its reading for the chosen parameter — here <strong>Turbidity</strong>, from <strong>0.6</strong> in green to <strong>15.3</strong> in red. Beside it, <strong>Manual Tickets</strong> lists each issue with its site and type, like <em>Blowers has been out of auto mode for the last hour</em> at Amazon DEL-5.",
          voice: "From the sidebar, open Dashboard. The dashboard opens on a map of every site, coloured by turbidity, next to the manual tickets each site has raised.",
        },
        {
          label: 'Efficiency', title: 'Efficiency and water, site by site',
          body: "<strong>Plant Efficiency</strong> gauges compare the sites — Amazon Lucknow <strong>83.74%</strong> (up <strong>48%</strong>), ISK 3 <strong>193.75</strong>, <strong>DEL-2 60</strong>, and <strong>NA</strong> where a site has no data. <strong>Inlet and Outlet Water</strong> follows: DEL-2 took in <strong>0.6 KL</strong> and sent out <strong>0.36 KL</strong>, beside Lucknow's <strong>64.76 KL</strong> and DEL-5's <strong>83 / 80.88 KL</strong>.",
          voice: "Plant efficiency gauges and inlet and outlet water cards put every site side by side — D E L 2 runs at sixty percent today.",
        },
        {
          label: 'Turbidity', title: 'Turbidity against its band',
          body: "<strong>Turbidity</strong> gives each site its <strong>Treated Water Turbidity (NTU)</strong> chart, shaded green inside the band and red outside it. <strong>Amazon DEL-2</strong> sat around <strong>16 NTU</strong> all day before dropping to <strong>9.24</strong> — still in the red — while Amazon Lucknow ends at <strong>4.13</strong>, in the green.",
          voice: "Each site's treated water turbidity is shaded against its band. D E L 2 sits in the red, ending at nine point two four, while Lucknow stays green.",
        },
        {
          label: 'Zoom', title: 'Open a chart, read any point',
          body: "<strong>Expand</strong> any widget to fill the screen. Hover a point for its time, value and <strong>Aggregation Type</strong> — here <strong>25 Nov 10:55 pm</strong>, <strong>TWT-TUR 15.05</strong>, <strong>Raw</strong>. Drag across the chart to zoom, and <strong>Reset Zoom</strong> brings it back.",
          voice: "Expanded, every point shows its time, value and aggregation. Drag to zoom in, and reset zoom brings it back.",
        },
        {
          label: 'Tools', title: 'Download it, or re-draw it',
          body: "Hover a widget for its tools: <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> — switch to a <strong>Table</strong>, <strong>Bar Graph</strong> or back to a <strong>Line Graph</strong> — <strong>edit</strong> and <strong>info</strong>. Any change raises <strong>Save Current View</strong>: <strong>Save</strong> keeps it, <strong>Save As</strong> makes a new view.",
          voice: "Every widget can download its data, or switch to a table or bar graph. Then save the view, or save it as a new one.",
        },
        {
          label: 'Aeration', title: 'Aeration DO, every site',
          body: "<strong>Aeration DO (PPM)</strong> gives each site's latest dissolved oxygen: Amazon Lucknow <strong>0.1</strong>, DEL-5 <strong>1.53</strong>, DEL-4 <strong>1.11</strong>, ISK 3 <strong>2.57</strong>, AMD-2 <strong>1.6</strong> and <strong>DEL-2 10.25</strong> — with <strong>NA</strong> for DED and MBOX, which sent no reading.",
          voice: "Aeration D O gives each site's dissolved oxygen at a glance — D E L 2 reads ten point two five.",
        },
        {
          label: 'Energy', title: 'Energy, site by site',
          body: "<strong>Total Energy Consumption (KWH)</strong> ranks the sites: Amazon Lucknow <strong>288.5</strong>, DEL-5 <strong>283.9</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, DEL-4 <strong>32.6</strong> and <strong>DEL-2 3.12</strong>, each with its change. Below, <strong>Energy Per (KL)</strong> — Lucknow <strong>4.45</strong>, DEL-4 <strong>1.46</strong> — and <strong>Total Inlet &amp; Outlet Water</strong> charts for every site.",
          voice: "Energy cards rank every site's consumption, followed by energy per kilolitre and inlet and outlet water charts.",
        },
        {
          label: 'Inventory', title: 'One store per site',
          body: "From the sidebar, open <strong>Inventory</strong>. <strong>Inventory</strong> has a tab for every store and site. On <strong>Amazon DEL-2</strong>, each item shows its <strong>Category</strong>, <strong>Stock Available</strong> (Urea <strong>0.6 Kg</strong>, Poly <strong>55 Kg</strong>), <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected Consumption</strong> — chemicals and consumables like the FRC and DO kits. A red mark flags what needs attention.",
          voice: "From the sidebar, open Inventory. Each site has its own store. Every item shows its stock and actual against expected use, and a red mark flags what needs attention.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>Tickets</strong> counts <strong>48 open</strong> (2 critical, 41 overdue, 41 escalated) and <strong>191 closed</strong>, split by category — Process, Electrical, Admin, Lab and more. Each ticket shows its tags (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), created time, category and site. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Tickets from every site in one list — counted, split by category, and tagged as they're escalated.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "A ticket opens with its plant, the <strong>Problem</strong> — here <em>Any of the Sludge recirculation pump in Manual mode</em> — the <strong>Description</strong>, <strong>Equipment</strong> and <strong>Category</strong>. The <strong>History</strong> lists every update, most recent first; add a comment, or <strong>Resolve</strong> it.",
          voice: "Each ticket keeps the problem, the equipment, and a history of every update. Comment on it, then resolve it.",
        },
        {
          label: 'ScadaView', title: 'Your sites, live',
          body: "From the sidebar, open <strong>ScadaView – Amazon Workspace</strong>. <strong>ScadaView – Amazon Workspace</strong> puts the sites on one <strong>LIVE</strong> canvas — Amazon Lucknow, DEL-5, DEL-4, AMD-2 and DED. Pick a time and press <strong>play</strong> to replay it, zoom bottom right, and click a site to open its process.",
          voice: "From the sidebar, open ScadaView, Amazon Workspace. ScadaView puts your sites on one live canvas. Replay any moment, or click a site to open its process.",
        },
        {
          label: 'Process', title: 'The process, end to end',
          body: "<strong>Amazon DEL-4</strong> opens as a live process diagram — two treatment streams through tube settlers and filter feed tanks to the sand and carbon filters, then the treated and irrigation water tanks, with the sludge holding tanks alongside. Use <strong>Set as Default</strong>, <strong>Group Control</strong> and <strong>Unit Processes</strong>.",
          voice: "Each site opens as a live process diagram. Open group control or unit processes, and set your favourite as the default.",
        },
        {
          label: 'Analytics', title: 'DEL-2, in depth',
          body: "From the sidebar, open <strong>Amazon DEL-2</strong> → <strong>Amazon DEL-2 Analytics</strong>. <strong>Amazon DEL-2 Analytics</strong> opens on the <strong>Daily Report</strong> page (a <strong>Custom Widgets</strong> page sits in the same selector). <strong>Water Quantity and Availability</strong> charts the <strong>Total Inlet Flowmeter</strong> against the <strong>40 KLD</strong> capacity, <strong>Total Outlet Flow</strong> (<strong>0.36 KL</strong>), <strong>Tank Levels</strong> and <strong>Inlet Flow (KL/hr)</strong>, with a custom widget below.",
          voice: "From the sidebar, open Amazon D E L 2, then its analytics page. D E L 2's analytics opens on its daily report — inlet against the forty K L D capacity, outlet flow, tank levels and inlet flow.",
        },
        {
          label: 'Tanks', title: 'Five tanks on one chart',
          body: "Expanded, <strong>Tank Levels (%)</strong> follows all five tanks — Treated Water <strong>82.51</strong>, Anoxic <strong>80.33</strong>, Equalization <strong>70.74</strong>, Chlorine Contact <strong>70.42</strong> and Sludge Holding near <strong>0</strong>. Click a name in the legend to hide or show that tank and read the rest on their own.",
          voice: "Five tank levels on one chart. Click any tank in the legend to hide it and read the others on their own.",
        },
        {
          label: 'Quality', title: 'Turbidity, against the limit',
          body: "<strong>Inlet and Outlet Water Quality</strong> charts <strong>Outlet Turbidity Throughout the day (ref: &lt; 5 NTU)</strong> over green, amber and red bands. DEL-2 spent the day in the red and ends at <strong>9.21</strong>, which the <strong>Latest Treated Water Turbidity</strong> card repeats.",
          voice: "Outlet turbidity is shaded against its five N T U limit. Today D E L 2 sat in the red, ending at nine point two one.",
        },
        {
          label: 'Biology', title: 'How the biology is doing',
          body: "<strong>Biological Process Health</strong> charts <strong>DO trend at MBBR Tank (ref: 2-4 ppm)</strong> — ending at <strong>6.76</strong>, above its band — beside <strong>VFD frequency at MBBR Tank</strong>, with Blower-1 holding <strong>40 Hz</strong> after one dip to zero. The <strong>Latest DO</strong> card reads <strong>10.23</strong>.",
          voice: "Biological health tracks the M B B R's dissolved oxygen against its band, and the blower's V F D frequency beside it.",
        },
        {
          label: 'Energy', title: 'Energy, and energy per KL',
          body: "<strong>Energy Consumption (KW)</strong> builds hour by hour to <strong>70.3</strong>, matched by the <strong>Total Energy Consumption</strong> line. The <strong>Energy Consumption per KL</strong> card reads <strong>195.28</strong> — high because so little water flowed today.",
          voice: "Energy builds hour by hour to seventy point three. Energy per K L reads high today, because so little water flowed.",
        },
        {
          label: 'Equipment', title: 'Every machine, accounted for',
          body: "<strong>Equipment Performance and Maintenance</strong> lists <strong>Equipment Running Hours</strong> — Reactor Feed Pump-1 <strong>12.8</strong>, Sludge Recirculation Pump-2 <strong>2.13</strong>, Filter Feed Pump-1 <strong>0.15</strong> — then on/off charts for the reactor feed pumps and <strong>Blowers</strong>, and <strong>Blower Header Pressure</strong> at <strong>0.52</strong> against its 0.75 reference. Filter pressure, backwash and centrifuge charts follow.",
          voice: "Equipment lists every machine's running hours, on-off status for pumps and blowers, and the blower header pressure.",
        },
        {
          label: 'Trips', title: 'Auto, manual and trips',
          body: "<strong>Auto Manual status (1=Auto)</strong> shows which pumps and blowers ran in auto, and <strong>Trip status (1=Trip)</strong> follows every pump and blower on one chart — all at <strong>0</strong>, so nothing tripped in this window.",
          voice: "Auto-manual status shows what ran in auto, and the trip chart confirms nothing tripped.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker offers <strong>Today</strong> through <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. Granularity follows the window — <strong>Hours</strong> or <strong>Days</strong> here, <strong>Weeks</strong> or <strong>Months</strong> over three months — and <strong>Apply Selection</strong> redraws every chart.",
          voice: "Pick a preset or custom dates. Granularity follows the window, from hours to weeks, and apply selection redraws every chart.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> to compare every Amazon site. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for each store. <strong>ScadaView</strong> for the live process. <strong>Amazon DEL-2 Analytics</strong> for DEL-2, unit by unit. Every page is one click away in the sidebar — open it from the <strong>menu icon</strong> at the top left.",
          voice: "Dashboard to compare sites, tickets for what needs attention, inventory for stores, ScadaView live, and analytics for D E L 2 in depth. All of them sit in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'अमेज़न DEL-2,<br><em>आपकी साइट और पूरा नेटवर्क।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — हर अमेज़न साइट की तुलना करने वाला डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और DEL-2 एनालिटिक्स — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अमेज़न DEL-2',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर साइट, एक मेन्यू',
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइड नेविगेशन खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong>, फिर हर साइट की एक एंट्री — अमेज़न लखनऊ, DED, DEL-5, <strong>DEL-2</strong>, DEL-4, ISK 3, AMD-2 और MBOX। <strong>अमेज़न DEL-2</strong> खोलें, उसके <strong>मेंटेनेंस</strong> और <strong>अमेज़न DEL-2 एनालिटिक्स</strong> पेज के लिए।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन से। मेन्यू डैशबोर्ड, इन्वेंटरी, टिकट और स्काडाव्यू खोलता है, फिर हर अमेज़न साइट — डी ई एल टू खोलें उसके मेंटेनेंस और एनालिटिक्स पेज के लिए।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर (यहाँ <strong>यूनिफ़ाइड- ड्रैग एंड ड्रॉप पेज</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट एडिट</strong> और <strong>शेयर</strong> हैं।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख सीमा सभी विजेट चलाते हैं। रिफ़्रेश, डाउनलोड, सेटिंग्स और शेयर ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'मैप पर हर साइट',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। <strong>डैशबोर्ड</strong> <strong>मैप विजेट और टिकट</strong> पर खुलता है। हर साइट चुने गए पैरामीटर की रीडिंग के साथ दिखती है — यहाँ <strong>टर्बिडिटी</strong>, हरे में <strong>0.6</strong> से लाल में <strong>15.3</strong> तक। साथ में <strong>मैनुअल टिकट</strong> हर समस्या को साइट और प्रकार के साथ दिखाते हैं, जैसे अमेज़न DEL-5 पर <em>ब्लोअर पिछले एक घंटे से ऑटो मोड से बाहर हैं</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। डैशबोर्ड हर साइट के मैप पर खुलता है, टर्बिडिटी के रंग में, साथ में हर साइट के मैनुअल टिकट।",
        },
        {
          label: 'एफ़िशिएंसी', title: 'साइट दर साइट एफ़िशिएंसी और पानी',
          body: "<strong>प्लांट एफ़िशिएंसी</strong> गेज साइटों की तुलना करते हैं — अमेज़न लखनऊ <strong>83.74%</strong> (<strong>48%</strong> ऊपर), ISK 3 <strong>193.75</strong>, <strong>DEL-2 60</strong>, और जहाँ डेटा नहीं वहाँ <strong>NA</strong>। फिर <strong>इनलेट और आउटलेट वॉटर</strong>: DEL-2 ने <strong>0.6 KL</strong> लिया और <strong>0.36 KL</strong> छोड़ा, साथ में लखनऊ का <strong>64.76 KL</strong> और DEL-5 का <strong>83 / 80.88 KL</strong>।",
          voice: "प्लांट एफ़िशिएंसी गेज और इनलेट-आउटलेट पानी के कार्ड हर साइट को साथ-साथ रखते हैं — डी ई एल टू आज साठ प्रतिशत पर है।",
        },
        {
          label: 'टर्बिडिटी', title: 'बैंड के सामने टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> हर साइट का <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> चार्ट देता है — बैंड के अंदर हरा, बाहर लाल। <strong>अमेज़न DEL-2</strong> पूरे दिन लगभग <strong>16 NTU</strong> पर रहा, फिर <strong>9.24</strong> पर आया — अब भी लाल में — जबकि अमेज़न लखनऊ <strong>4.13</strong> पर, हरे में खत्म होता है।",
          voice: "हर साइट की ट्रीटेड वॉटर टर्बिडिटी अपने बैंड के सामने रंगी है। डी ई एल टू लाल में है, नौ दशमलव दो चार पर, जबकि लखनऊ हरे में रहता है।",
        },
        {
          label: 'ज़ूम', title: 'चार्ट खोलें, हर बिंदु पढ़ें',
          body: "किसी भी विजेट को <strong>एक्सपैंड</strong> करें। किसी बिंदु पर होवर करें — समय, मान और <strong>एग्रीगेशन टाइप</strong> दिखेगा — यहाँ <strong>25 नवंबर रात 10:55</strong>, <strong>TWT-TUR 15.05</strong>, <strong>रॉ</strong>। ज़ूम के लिए चार्ट पर ड्रैग करें, और <strong>रीसेट ज़ूम</strong> वापस लाता है।",
          voice: "बड़ा करने पर हर बिंदु अपना समय, मान और एग्रीगेशन दिखाता है। ड्रैग करके ज़ूम करें, और रीसेट ज़ूम वापस लाता है।",
        },
        {
          label: 'टूल्स', title: 'डाउनलोड करें, या दोबारा बनाएँ',
          body: "विजेट पर होवर करें: <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong> — <strong>टेबल</strong>, <strong>बार ग्राफ़</strong> या वापस <strong>लाइन ग्राफ़</strong> — <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। कोई भी बदलाव <strong>सेव करंट व्यू</strong> लाता है: <strong>सेव</strong> उसे रखता है, <strong>सेव ऐज़</strong> नया व्यू बनाता है।",
          voice: "हर विजेट अपना डेटा डाउनलोड कर सकता है, या टेबल या बार ग्राफ़ बन सकता है। फिर व्यू सेव करें, या नए नाम से सेव करें।",
        },
        {
          label: 'एरेशन', title: 'हर साइट का एरेशन DO',
          body: "<strong>एरेशन DO (PPM)</strong> हर साइट की ताज़ा घुली ऑक्सीजन देता है: अमेज़न लखनऊ <strong>0.1</strong>, DEL-5 <strong>1.53</strong>, DEL-4 <strong>1.11</strong>, ISK 3 <strong>2.57</strong>, AMD-2 <strong>1.6</strong> और <strong>DEL-2 10.25</strong> — DED और MBOX के लिए <strong>NA</strong>, जिनकी कोई रीडिंग नहीं आई।",
          voice: "एरेशन डी ओ हर साइट की घुली ऑक्सीजन एक नज़र में देता है — डी ई एल टू दस दशमलव दो पाँच पढ़ता है।",
        },
        {
          label: 'ऊर्जा', title: 'साइट दर साइट ऊर्जा',
          body: "<strong>टोटल एनर्जी कंज़म्प्शन (KWH)</strong> साइटों को क्रम देता है: अमेज़न लखनऊ <strong>288.5</strong>, DEL-5 <strong>283.9</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, DEL-4 <strong>32.6</strong> और <strong>DEL-2 3.12</strong>, हर एक अपने बदलाव के साथ। नीचे <strong>एनर्जी पर (KL)</strong> — लखनऊ <strong>4.45</strong>, DEL-4 <strong>1.46</strong> — और हर साइट के <strong>टोटल इनलेट और आउटलेट वॉटर</strong> चार्ट।",
          voice: "ऊर्जा कार्ड हर साइट की खपत को क्रम देते हैं, फिर प्रति किलोलीटर ऊर्जा और इनलेट-आउटलेट पानी के चार्ट।",
        },
        {
          label: 'इन्वेंटरी', title: 'हर साइट का अपना स्टोर',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। <strong>इन्वेंटरी</strong> में हर स्टोर और साइट का टैब है। <strong>अमेज़न DEL-2</strong> पर हर आइटम अपनी <strong>कैटेगरी</strong>, <strong>उपलब्ध स्टॉक</strong> (यूरिया <strong>0.6 Kg</strong>, पॉली <strong>55 Kg</strong>), <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक खपत</strong> दिखाता है — केमिकल और FRC व DO किट जैसे कंज़्यूमेबल। लाल निशान ध्यान देने वाली चीज़ बताता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। हर साइट का अपना स्टोर है। हर आइटम स्टॉक और अपेक्षित के सामने वास्तविक खपत दिखाता है, और लाल निशान ध्यान देने वाली चीज़ बताता है।",
        },
        {
          label: 'टिकट', title: 'गिने और छाँटे गए टिकट',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>टिकट</strong> <strong>48 खुले</strong> (2 क्रिटिकल, 41 ओवरड्यू, 41 एस्केलेटेड) और <strong>191 बंद</strong> गिनता है, कैटेगरी के हिसाब से — प्रोसेस, इलेक्ट्रिकल, एडमिन, लैब और अन्य। हर टिकट अपने टैग (<em>नॉर्मल</em>, <em>ऑटोमैटिक</em>, <em>ओवरड्यू</em>, <em>एस्केलेशन लेवल 2</em>), समय, कैटेगरी और साइट दिखाता है। <strong>क्रिएट न्यू टिकट</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। हर साइट के टिकट एक सूची में — गिने हुए, कैटेगरी में बँटे, और एस्केलेशन के साथ टैग किए हुए।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "टिकट अपने प्लांट, <strong>समस्या</strong> — यहाँ <em>कोई स्लज रीसर्कुलेशन पंप मैनुअल मोड में है</em> — <strong>विवरण</strong>, <strong>उपकरण</strong> और <strong>कैटेगरी</strong> के साथ खुलता है। <strong>हिस्ट्री</strong> हर अपडेट दिखाती है, सबसे नया पहले; टिप्पणी जोड़ें, या <strong>रिज़ॉल्व</strong> करें।",
          voice: "हर टिकट समस्या, उपकरण और हर अपडेट की हिस्ट्री रखता है। उस पर टिप्पणी करें, फिर रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'आपकी साइटें, लाइव',
          body: "साइडबार से <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong> खोलें। <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong> साइटों को एक <strong>लाइव</strong> कैनवास पर रखता है — अमेज़न लखनऊ, DEL-5, DEL-4, AMD-2 और DED। समय चुनें और <strong>प्ले</strong> दबाकर दोबारा देखें, नीचे दाईं ओर ज़ूम करें, और प्रोसेस खोलने के लिए साइट पर क्लिक करें।",
          voice: "साइडबार से स्काडाव्यू, अमेज़न वर्कस्पेस खोलें। स्काडाव्यू आपकी साइटों को एक लाइव कैनवास पर रखता है। कोई भी पल दोबारा देखें, या प्रोसेस खोलने के लिए साइट पर क्लिक करें।",
        },
        {
          label: 'प्रोसेस', title: 'शुरू से अंत तक प्रोसेस',
          body: "<strong>अमेज़न DEL-4</strong> एक लाइव प्रोसेस डायग्राम के रूप में खुलता है — दो ट्रीटमेंट स्ट्रीम ट्यूब सेटलर और फ़िल्टर फ़ीड टैंक से सैंड और कार्बन फ़िल्टर तक, फिर ट्रीटेड और इरिगेशन वॉटर टैंक, साथ में स्लज होल्डिंग टैंक। <strong>सेट ऐज़ डिफ़ॉल्ट</strong>, <strong>ग्रुप कंट्रोल</strong> और <strong>यूनिट प्रोसेस</strong> इस्तेमाल करें।",
          voice: "हर साइट एक लाइव प्रोसेस डायग्राम के रूप में खुलती है। ग्रुप कंट्रोल या यूनिट प्रोसेस खोलें, और पसंदीदा को डिफ़ॉल्ट बनाएँ।",
        },
        {
          label: 'एनालिटिक्स', title: 'DEL-2, गहराई से',
          body: "साइडबार से <strong>अमेज़न DEL-2</strong> → <strong>अमेज़न DEL-2 एनालिटिक्स</strong> खोलें। <strong>अमेज़न DEL-2 एनालिटिक्स</strong> <strong>डेली रिपोर्ट</strong> पेज पर खुलता है (उसी सिलेक्टर में <strong>कस्टम विजेट्स</strong> पेज भी है)। <strong>वॉटर क्वांटिटी एंड अवेलेबिलिटी</strong> <strong>40 KLD</strong> क्षमता के सामने <strong>टोटल इनलेट फ़्लोमीटर</strong>, <strong>टोटल आउटलेट फ़्लो</strong> (<strong>0.36 KL</strong>), <strong>टैंक लेवल</strong> और <strong>इनलेट फ़्लो (KL/hr)</strong> दिखाता है, नीचे एक कस्टम विजेट के साथ।",
          voice: "साइडबार से अमेज़न डी ई एल टू, फिर उसका एनालिटिक्स पेज खोलें। डी ई एल टू का एनालिटिक्स डेली रिपोर्ट पर खुलता है — चालीस के एल डी क्षमता के सामने इनलेट, आउटलेट फ़्लो, टैंक लेवल और इनलेट फ़्लो।",
        },
        {
          label: 'टैंक', title: 'एक चार्ट पर पाँच टैंक',
          body: "बड़ा करने पर <strong>टैंक लेवल (%)</strong> पाँचों टैंक दिखाता है — ट्रीटेड वॉटर <strong>82.51</strong>, एनॉक्सिक <strong>80.33</strong>, इक्वलाइज़ेशन <strong>70.74</strong>, क्लोरीन कॉन्टैक्ट <strong>70.42</strong> और स्लज होल्डिंग लगभग <strong>0</strong>। लेजेंड में किसी नाम पर क्लिक करके वह टैंक छिपाएँ या दिखाएँ।",
          voice: "एक चार्ट पर पाँच टैंक लेवल। लेजेंड में किसी टैंक पर क्लिक करके उसे छिपाएँ और बाकी को अलग से पढ़ें।",
        },
        {
          label: 'गुणवत्ता', title: 'सीमा के सामने टर्बिडिटी',
          body: "<strong>इनलेट एंड आउटलेट वॉटर क्वालिटी</strong> <strong>आउटलेट टर्बिडिटी पूरे दिन (रेफ़: &lt; 5 NTU)</strong> को हरे, नारंगी और लाल बैंड पर दिखाता है। DEL-2 पूरे दिन लाल में रहा और <strong>9.21</strong> पर खत्म हुआ, जिसे <strong>लेटेस्ट ट्रीटेड वॉटर टर्बिडिटी</strong> कार्ड दोहराता है।",
          voice: "आउटलेट टर्बिडिटी पाँच एन टी यू की सीमा के सामने रंगी है। आज डी ई एल टू लाल में रहा, नौ दशमलव दो एक पर।",
        },
        {
          label: 'जीवविज्ञान', title: 'बायोलॉजी कैसी चल रही है',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>MBBR टैंक पर DO ट्रेंड (रेफ़: 2-4 ppm)</strong> दिखाता है — <strong>6.76</strong> पर खत्म, बैंड से ऊपर — साथ में <strong>MBBR टैंक पर VFD फ़्रीक्वेंसी</strong>, जहाँ ब्लोअर-1 एक बार शून्य पर गिरकर <strong>40 Hz</strong> पर रहा। <strong>लेटेस्ट DO</strong> कार्ड <strong>10.23</strong> पढ़ता है।",
          voice: "बायोलॉजिकल हेल्थ एम बी बी आर की घुली ऑक्सीजन को उसके बैंड के सामने दिखाता है, साथ में ब्लोअर की वी एफ डी फ़्रीक्वेंसी।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कंज़म्प्शन (KW)</strong> घंटे दर घंटे <strong>70.3</strong> तक बढ़ता है, और <strong>टोटल एनर्जी कंज़म्प्शन</strong> लाइन वही दिखाती है। <strong>एनर्जी कंज़म्प्शन पर KL</strong> कार्ड <strong>195.28</strong> पढ़ता है — ऊँचा, क्योंकि आज बहुत कम पानी बहा।",
          voice: "ऊर्जा घंटे दर घंटे सत्तर दशमलव तीन तक बढ़ती है। प्रति के एल ऊर्जा आज ऊँची है, क्योंकि बहुत कम पानी बहा।",
        },
        {
          label: 'उपकरण', title: 'हर मशीन का हिसाब',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस एंड मेंटेनेंस</strong> <strong>इक्विपमेंट रनिंग आवर्स</strong> दिखाता है — रिएक्टर फ़ीड पंप-1 <strong>12.8</strong>, स्लज रीसर्कुलेशन पंप-2 <strong>2.13</strong>, फ़िल्टर फ़ीड पंप-1 <strong>0.15</strong> — फिर रिएक्टर फ़ीड पंप और <strong>ब्लोअर</strong> के ऑन/ऑफ़ चार्ट, और 0.75 रेफ़रेंस के सामने <strong>ब्लोअर हेडर प्रेशर</strong> <strong>0.52</strong>। फ़िल्टर प्रेशर, बैकवॉश और सेंट्रीफ़्यूज चार्ट आगे हैं।",
          voice: "उपकरण हर मशीन के रनिंग घंटे, पंप और ब्लोअर का ऑन-ऑफ़ स्टेटस, और ब्लोअर हेडर प्रेशर दिखाता है।",
        },
        {
          label: 'ट्रिप', title: 'ऑटो, मैनुअल और ट्रिप',
          body: "<strong>ऑटो मैनुअल स्टेटस (1=ऑटो)</strong> दिखाता है कि कौन से पंप और ब्लोअर ऑटो में चले, और <strong>ट्रिप स्टेटस (1=ट्रिप)</strong> हर पंप और ब्लोअर को एक चार्ट पर दिखाता है — सब <strong>0</strong> पर, यानी इस अवधि में कुछ ट्रिप नहीं हुआ।",
          voice: "ऑटो-मैनुअल स्टेटस दिखाता है कि क्या ऑटो में चला, और ट्रिप चार्ट पुष्टि करता है कि कुछ ट्रिप नहीं हुआ।",
        },
        {
          label: 'सीमा', title: 'कोई भी अवधि, कोई भी रेज़ोल्यूशन',
          body: "रेंज पिकर में <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong> हैं। ग्रैन्युलैरिटी अवधि के साथ चलती है — यहाँ <strong>घंटे</strong> या <strong>दिन</strong>, तीन महीनों पर <strong>हफ़्ते</strong> या <strong>महीने</strong> — और <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है।",
          voice: "कोई प्रीसेट या कस्टम तारीखें चुनें। ग्रैन्युलैरिटी अवधि के साथ चलती है, घंटों से हफ़्तों तक, और अप्लाई सिलेक्शन हर चार्ट दोबारा बनाता है।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "हर अमेज़न साइट की तुलना के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली चीज़ों के लिए <strong>टिकट</strong>। हर स्टोर के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। DEL-2 की यूनिट दर यूनिट जानकारी के लिए <strong>अमेज़न DEL-2 एनालिटिक्स</strong>। हर पेज साइडबार में एक क्लिक दूर है — ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> से खोलें।",
          voice: "साइटों की तुलना के लिए डैशबोर्ड, ज़रूरी चीज़ों के लिए टिकट, स्टोर के लिए इन्वेंटरी, लाइव स्काडाव्यू, और डी ई एल टू के लिए एनालिटिक्स। ये सब साइडबार में हैं।",
        },
      ],
    },
    ta: {
      title: 'அமேசான் DEL-2,<br><em>உங்கள் தளமும் முழு நெட்வொர்க்கும்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சிறு சுற்றுலா — ஒவ்வொரு அமேசான் தளத்தையும் ஒப்பிடும் டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் DEL-2 அனலிட்டிக்ஸ் — அவற்றுக்கிடையே எப்படிச் செல்வது.',
      chapter: 'டெமோ · அமேசான் DEL-2',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு தளமும், ஒரே மெனுவில்',
          body: "எல்லாம் <strong>சைட்பார்</strong>-இல் தொடங்குகிறது. மேல் இடதுபுற <strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>, பின்னர் ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — அமேசான் லக்னோ, DED, DEL-5, <strong>DEL-2</strong>, DEL-4, ISK 3, AMD-2, MBOX. <strong>அமேசான் DEL-2</strong>-ஐத் திறந்தால் அதன் <strong>மெயின்டெனன்ஸ்</strong> மற்றும் <strong>அமேசான் DEL-2 அனலிட்டிக்ஸ்</strong> பக்கங்கள்.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேல் இடதுபுற மெனு ஐகானில். மெனு டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, பின்னர் ஒவ்வொரு அமேசான் தளத்தையும் திறக்கிறது — டி ஈ எல் டூ-வைத் திறந்தால் அதன் மெயின்டெனன்ஸ் மற்றும் அனலிட்டிக்ஸ் பக்கங்கள்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பேஜ்</strong> தேர்வி (இங்கே <strong>யூனிஃபைட்- ட்ராக் அண்ட் ட்ராப் பேஜ்</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong>, <strong>முதல்</strong> / <strong>வரை</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதில் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>லேஅவுட் எடிட்</strong>, <strong>ஷேர்</strong>.",
          voice: "ஒவ்வொரு பக்கத்திலும் பேஜ் தேர்வி, கிரானுலாரிட்டி, தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், செட்டிங்ஸ், ஷேர் மேல் வலதில் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'வரைபடத்தில் ஒவ்வொரு தளமும்',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong> பக்கத்தைத் திறக்கவும். <strong>டாஷ்போர்டு</strong> <strong>மேப் விட்ஜெட் அண்ட் டிக்கெட்ஸ்</strong>-இல் திறக்கிறது. ஒவ்வொரு தளமும் தேர்ந்த அளவுருவின் அளவீட்டுடன் குறிக்கப்படுகிறது — இங்கே <strong>டர்பிடிட்டி</strong>, பச்சையில் <strong>0.6</strong> முதல் சிவப்பில் <strong>15.3</strong> வரை. அருகில் <strong>மேனுவல் டிக்கெட்ஸ்</strong> ஒவ்வொரு பிரச்சினையையும் தளம், வகையுடன் காட்டுகிறது, அமேசான் DEL-5-இல் <em>ப்ளோயர்கள் கடந்த ஒரு மணிநேரமாக ஆட்டோ மோடில் இல்லை</em> போல.",
          voice: "சைட்பாரில் டாஷ்போர்டு பக்கத்தைத் திறக்கவும். டாஷ்போர்டு ஒவ்வொரு தளத்தின் வரைபடத்தில், டர்பிடிட்டி நிறத்தில் திறக்கிறது, அருகில் ஒவ்வொரு தளமும் எழுப்பிய மேனுவல் டிக்கெட்டுகள்.",
        },
        {
          label: 'திறன்', title: 'தளம் தளமாக திறனும் நீரும்',
          body: "<strong>பிளான்ட் எஃபிஷியன்சி</strong> அளவீடுகள் தளங்களை ஒப்பிடுகின்றன — அமேசான் லக்னோ <strong>83.74%</strong> (<strong>48%</strong> உயர்வு), ISK 3 <strong>193.75</strong>, <strong>DEL-2 60</strong>, தரவு இல்லாத இடத்தில் <strong>NA</strong>. பின்னர் <strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong>: DEL-2 <strong>0.6 KL</strong> பெற்று <strong>0.36 KL</strong> வெளியேற்றியது, அருகில் லக்னோவின் <strong>64.76 KL</strong>, DEL-5-இன் <strong>83 / 80.88 KL</strong>.",
          voice: "பிளான்ட் எஃபிஷியன்சி அளவீடுகளும் இன்லெட், அவுட்லெட் நீர் அட்டைகளும் ஒவ்வொரு தளத்தையும் அருகருகே வைக்கின்றன — டி ஈ எல் டூ இன்று அறுபது சதவீதத்தில்.",
        },
        {
          label: 'டர்பிடிட்டி', title: 'பட்டைக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>டர்பிடிட்டி</strong> ஒவ்வொரு தளத்துக்கும் <strong>ட்ரீட்டட் வாட்டர் டர்பிடிட்டி (NTU)</strong> விளக்கப்படம் தருகிறது — பட்டைக்குள் பச்சை, வெளியே சிவப்பு. <strong>அமேசான் DEL-2</strong> நாள் முழுவதும் சுமார் <strong>16 NTU</strong>-இல் இருந்து <strong>9.24</strong>-க்குக் குறைந்தது — இன்னும் சிவப்பில் — அமேசான் லக்னோ <strong>4.13</strong>-இல் பச்சையில் முடிகிறது.",
          voice: "ஒவ்வொரு தளத்தின் சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டியும் அதன் பட்டைக்கு எதிராக நிறமிடப்பட்டுள்ளது. டி ஈ எல் டூ சிவப்பில், ஒன்பது புள்ளி இரண்டு நான்கில்; லக்னோ பச்சையில்.",
        },
        {
          label: 'பெரிதாக்கு', title: 'விளக்கப்படத்தைத் திறந்து, எந்தப் புள்ளியையும் படியுங்கள்',
          body: "எந்த விட்ஜெட்டையும் <strong>எக்ஸ்பாண்ட்</strong> செய்யுங்கள். ஒரு புள்ளியின் மேல் வைத்தால் நேரம், மதிப்பு, <strong>அக்ரிகேஷன் டைப்</strong> தெரியும் — இங்கே <strong>25 நவம்பர் இரவு 10:55</strong>, <strong>TWT-TUR 15.05</strong>, <strong>ரா</strong>. பெரிதாக்க இழுக்கவும், <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும்.",
          voice: "பெரிதாக்கியதும் ஒவ்வொரு புள்ளியும் நேரம், மதிப்பு, அக்ரிகேஷனைக் காட்டுகிறது. இழுத்து பெரிதாக்கவும், ரீசெட் ஜூம் திரும்பக் கொண்டுவரும்.",
        },
        {
          label: 'கருவிகள்', title: 'டவுன்லோட் செய்யுங்கள், அல்லது மாற்றி வரையுங்கள்',
          body: "விட்ஜெட்டின் மேல் வைத்தால் கருவிகள்: <strong>டவுன்லோட்</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>சூஸ் சார்ட்</strong> — <strong>டேபிள்</strong>, <strong>பார் கிராஃப்</strong> அல்லது மீண்டும் <strong>லைன் கிராஃப்</strong> — <strong>எடிட்</strong>, <strong>இன்ஃபோ</strong>. எந்த மாற்றமும் <strong>சேவ் கரண்ட் வியூ</strong>-ஐக் கொண்டுவரும்: <strong>சேவ்</strong> அதை வைக்கும், <strong>சேவ் அஸ்</strong> புதிய வியூ உருவாக்கும்.",
          voice: "ஒவ்வொரு விட்ஜெட்டும் அதன் தரவை டவுன்லோட் செய்யலாம், அல்லது டேபிள் அல்லது பார் கிராஃபாக மாறலாம். பின் வியூவைச் சேமியுங்கள், அல்லது புதியதாகச் சேமியுங்கள்.",
        },
        {
          label: 'ஏரேஷன்', title: 'ஒவ்வொரு தளத்தின் ஏரேஷன் DO',
          body: "<strong>ஏரேஷன் DO (PPM)</strong> ஒவ்வொரு தளத்தின் சமீபத்திய கரைந்த ஆக்சிஜனைத் தருகிறது: அமேசான் லக்னோ <strong>0.1</strong>, DEL-5 <strong>1.53</strong>, DEL-4 <strong>1.11</strong>, ISK 3 <strong>2.57</strong>, AMD-2 <strong>1.6</strong>, <strong>DEL-2 10.25</strong> — அளவீடு அனுப்பாத DED, MBOX-க்கு <strong>NA</strong>.",
          voice: "ஏரேஷன் டி ஓ ஒவ்வொரு தளத்தின் கரைந்த ஆக்சிஜனை ஒரே பார்வையில் தருகிறது — டி ஈ எல் டூ பத்து புள்ளி இரண்டு ஐந்து.",
        },
        {
          label: 'ஆற்றல்', title: 'தளம் தளமாக ஆற்றல்',
          body: "<strong>டோட்டல் எனர்ஜி கன்சம்ப்ஷன் (KWH)</strong> தளங்களை வரிசைப்படுத்துகிறது: அமேசான் லக்னோ <strong>288.5</strong>, DEL-5 <strong>283.9</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, DEL-4 <strong>32.6</strong>, <strong>DEL-2 3.12</strong>, ஒவ்வொன்றும் அதன் மாற்றத்துடன். கீழே <strong>எனர்ஜி பெர் (KL)</strong> — லக்னோ <strong>4.45</strong>, DEL-4 <strong>1.46</strong> — மற்றும் ஒவ்வொரு தளத்தின் <strong>டோட்டல் இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> விளக்கப்படங்கள்.",
          voice: "ஆற்றல் அட்டைகள் ஒவ்வொரு தளத்தின் நுகர்வையும் வரிசைப்படுத்துகின்றன, பின்னர் கிலோலிட்டருக்கு ஆற்றல், இன்லெட் அவுட்லெட் நீர் விளக்கப்படங்கள்.",
        },
        {
          label: 'இன்வென்டரி', title: 'ஒவ்வொரு தளத்துக்கும் ஒரு ஸ்டோர்',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong> பக்கத்தைத் திறக்கவும். <strong>இன்வென்டரி</strong>-இல் ஒவ்வொரு ஸ்டோருக்கும் தளத்துக்கும் ஒரு டேப். <strong>அமேசான் DEL-2</strong>-இல் ஒவ்வொரு பொருளும் அதன் <strong>வகை</strong>, <strong>கையிருப்பு</strong> (யூரியா <strong>0.6 Kg</strong>, பாலி <strong>55 Kg</strong>), <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்த்த</strong> நுகர்வுக்கு எதிராக <strong>உண்மையான</strong> நுகர்வைக் காட்டுகிறது — ரசாயனங்களும் FRC, DO கிட் போன்ற நுகர்பொருட்களும். சிவப்புக் குறி கவனிக்க வேண்டியதைக் காட்டுகிறது.",
          voice: "சைட்பாரில் இன்வென்டரி பக்கத்தைத் திறக்கவும். ஒவ்வொரு தளத்துக்கும் தனி ஸ்டோர். ஒவ்வொரு பொருளும் கையிருப்பையும் எதிர்பார்த்ததற்கு எதிரான உண்மை நுகர்வையும் காட்டுகிறது; சிவப்புக் குறி கவனிக்க வேண்டியதைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'எண்ணப்பட்டு வகைப்படுத்தப்பட்ட டிக்கெட்டுகள்',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong> பக்கத்தைத் திறக்கவும். <strong>டிக்கெட்டுகள்</strong> <strong>48 திறந்தவை</strong> (2 கிரிட்டிகல், 41 ஓவர்டியூ, 41 எஸ்கலேட்டட்), <strong>191 மூடியவை</strong> என எண்ணுகிறது, வகைப்படி — ப்ராசஸ், எலக்ட்ரிக்கல், அட்மின், லேப் மற்றும் பல. ஒவ்வொரு டிக்கெட்டும் அதன் டேக்குகள் (<em>நார்மல்</em>, <em>ஆட்டோமேட்டிக்</em>, <em>ஓவர்டியூ</em>, <em>எஸ்கலேஷன் லெவல் 2</em>), நேரம், வகை, தளத்தைக் காட்டுகிறது. <strong>கிரியேட் நியூ டிக்கெட்</strong> மேல் வலதில்.",
          voice: "சைட்பாரில் டிக்கெட்டுகள் பக்கத்தைத் திறக்கவும். ஒவ்வொரு தளத்தின் டிக்கெட்டுகளும் ஒரே பட்டியலில் — எண்ணப்பட்டு, வகைப்படுத்தப்பட்டு, எஸ்கலேஷனுடன் டேக் செய்யப்பட்டு.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "டிக்கெட் அதன் பிளான்ட், <strong>பிரச்சினை</strong> — இங்கே <em>ஏதோ ஒரு ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப் மேனுவல் மோடில் உள்ளது</em> — <strong>விளக்கம்</strong>, <strong>உபகரணம்</strong>, <strong>வகை</strong> உடன் திறக்கிறது. <strong>வரலாறு</strong> ஒவ்வொரு புதுப்பிப்பையும் காட்டுகிறது, சமீபத்தியது முதலில்; கருத்து சேர்க்கவும், அல்லது <strong>ரிசால்வ்</strong> செய்யவும்.",
          voice: "ஒவ்வொரு டிக்கெட்டும் பிரச்சினை, உபகரணம், ஒவ்வொரு புதுப்பிப்பின் வரலாற்றையும் வைத்திருக்கிறது. கருத்துச் சொல்லுங்கள், பின் ரிசால்வ் செய்யுங்கள்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'உங்கள் தளங்கள், நேரலையில்',
          body: "சைட்பாரில் <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong> பக்கத்தைத் திறக்கவும். <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong> தளங்களை ஒரே <strong>லைவ்</strong> கேன்வாஸில் வைக்கிறது — அமேசான் லக்னோ, DEL-5, DEL-4, AMD-2, DED. நேரத்தைத் தேர்ந்து <strong>ப்ளே</strong> அழுத்தி மீண்டும் பாருங்கள், கீழ் வலதில் பெரிதாக்குங்கள், ஒரு தளத்தைக் கிளிக் செய்து அதன் செயல்முறையைத் திறங்கள்.",
          voice: "சைட்பாரில் ஸ்காடாவியூ, அமேசான் வொர்க்ஸ்பேஸ் பக்கத்தைத் திறக்கவும். ஸ்காடாவியூ உங்கள் தளங்களை ஒரே நேரலை கேன்வாஸில் வைக்கிறது. எந்தத் தருணத்தையும் மீண்டும் பாருங்கள், அல்லது ஒரு தளத்தைக் கிளிக் செய்து செயல்முறையைத் திறங்கள்.",
        },
        {
          label: 'செயல்முறை', title: 'தொடக்கம் முதல் முடிவு வரை செயல்முறை',
          body: "<strong>அமேசான் DEL-4</strong> நேரலை செயல்முறை வரைபடமாகத் திறக்கிறது — இரண்டு சுத்திகரிப்பு ஓட்டங்கள் ட்யூப் செட்லர், ஃபில்டர் ஃபீட் டேங்க் வழியாக மணல், கார்பன் வடிகட்டிகளுக்கு, பின்னர் சுத்திகரிக்கப்பட்ட நீர், பாசன நீர் தொட்டிகள், அருகில் ஸ்லட்ஜ் ஹோல்டிங் தொட்டிகள். <strong>செட் அஸ் டிஃபால்ட்</strong>, <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong> பயன்படுத்துங்கள்.",
          voice: "ஒவ்வொரு தளமும் நேரலை செயல்முறை வரைபடமாகத் திறக்கிறது. குரூப் கண்ட்ரோல் அல்லது யூனிட் ப்ராசஸஸ் திறங்கள், விருப்பமானதை டிஃபால்ட் ஆக்குங்கள்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'DEL-2, ஆழமாக',
          body: "சைட்பாரில் <strong>அமேசான் DEL-2</strong> → <strong>அமேசான் DEL-2 அனலிட்டிக்ஸ்</strong> பக்கத்தைத் திறக்கவும். <strong>அமேசான் DEL-2 அனலிட்டிக்ஸ்</strong> <strong>டெய்லி ரிப்போர்ட்</strong> பக்கத்தில் திறக்கிறது (அதே தேர்வியில் <strong>கஸ்டம் விட்ஜெட்ஸ்</strong> பக்கமும் உண்டு). <strong>வாட்டர் குவான்டிட்டி அண்ட் அவெய்லபிலிட்டி</strong> <strong>40 KLD</strong> திறனுக்கு எதிராக <strong>டோட்டல் இன்லெட் ஃப்ளோமீட்டர்</strong>, <strong>டோட்டல் அவுட்லெட் ஃப்ளோ</strong> (<strong>0.36 KL</strong>), <strong>டேங்க் லெவல்ஸ்</strong>, <strong>இன்லெட் ஃப்ளோ (KL/hr)</strong> காட்டுகிறது, கீழே ஒரு கஸ்டம் விட்ஜெட்.",
          voice: "சைட்பாரில் அமேசான் டி ஈ எல் டூ, பின்னர் அதன் அனலிட்டிக்ஸ் பக்கத்தைத் திறக்கவும். டி ஈ எல் டூ-வின் அனலிட்டிக்ஸ் டெய்லி ரிப்போர்ட்டில் திறக்கிறது — நாற்பது கே எல் டி திறனுக்கு எதிரான இன்லெட், அவுட்லெட் ஓட்டம், தொட்டி நிலைகள், இன்லெட் ஓட்டம்.",
        },
        {
          label: 'தொட்டிகள்', title: 'ஒரே விளக்கப்படத்தில் ஐந்து தொட்டிகள்',
          body: "பெரிதாக்கியதும் <strong>டேங்க் லெவல்ஸ் (%)</strong> ஐந்து தொட்டிகளையும் காட்டுகிறது — ட்ரீட்டட் வாட்டர் <strong>82.51</strong>, அனாக்ஸிக் <strong>80.33</strong>, ஈக்வலைசேஷன் <strong>70.74</strong>, குளோரின் காண்டாக்ட் <strong>70.42</strong>, ஸ்லட்ஜ் ஹோல்டிங் சுமார் <strong>0</strong>. லெஜெண்டில் ஒரு பெயரைக் கிளிக் செய்து அந்தத் தொட்டியை மறைக்கவும் அல்லது காட்டவும்.",
          voice: "ஒரே விளக்கப்படத்தில் ஐந்து தொட்டி நிலைகள். லெஜெண்டில் ஏதேனும் தொட்டியைக் கிளிக் செய்து மறைத்து, மற்றவற்றைத் தனியாகப் படியுங்கள்.",
        },
        {
          label: 'தரம்', title: 'வரம்புக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர் குவாலிட்டி</strong> <strong>அவுட்லெட் டர்பிடிட்டி நாள் முழுவதும் (ரெஃப்: &lt; 5 NTU)</strong>-ஐ பச்சை, ஆரஞ்சு, சிவப்புப் பட்டைகளில் காட்டுகிறது. DEL-2 நாள் முழுவதும் சிவப்பில் இருந்து <strong>9.21</strong>-இல் முடிந்தது; <strong>லேட்டஸ்ட் ட்ரீட்டட் வாட்டர் டர்பிடிட்டி</strong> அட்டை அதையே காட்டுகிறது.",
          voice: "அவுட்லெட் டர்பிடிட்டி ஐந்து என் டி யு வரம்புக்கு எதிராக நிறமிடப்பட்டுள்ளது. இன்று டி ஈ எல் டூ சிவப்பில், ஒன்பது புள்ளி இரண்டு ஒன்றில் முடிந்தது.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியல் எப்படி இருக்கிறது',
          body: "<strong>பயாலஜிக்கல் ப்ராசஸ் ஹெல்த்</strong> <strong>MBBR தொட்டியில் DO போக்கு (ரெஃப்: 2-4 ppm)</strong> காட்டுகிறது — <strong>6.76</strong>-இல் முடிகிறது, பட்டைக்கு மேலே — அருகில் <strong>MBBR தொட்டியில் VFD அதிர்வெண்</strong>, ப்ளோயர்-1 ஒருமுறை பூஜ்ஜியத்துக்கு இறங்கிய பின் <strong>40 Hz</strong>-இல். <strong>லேட்டஸ்ட் DO</strong> அட்டை <strong>10.23</strong>.",
          voice: "உயிரியல் ஆரோக்கியம் எம் பி பி ஆர்-இன் கரைந்த ஆக்சிஜனை அதன் பட்டைக்கு எதிராகவும், அருகில் ப்ளோயரின் வி எஃப் டி அதிர்வெண்ணையும் காட்டுகிறது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், கிலோலிட்டருக்கு ஆற்றல்',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன் (KW)</strong> மணிநேரம் மணிநேரமாக <strong>70.3</strong> வரை உயர்கிறது, <strong>டோட்டல் எனர்ஜி கன்சம்ப்ஷன்</strong> கோடும் அதையே காட்டுகிறது. <strong>எனர்ஜி கன்சம்ப்ஷன் பெர் KL</strong> அட்டை <strong>195.28</strong> — இன்று மிகக் குறைந்த நீர் ஓடியதால் உயர்வு.",
          voice: "ஆற்றல் மணிநேரம் மணிநேரமாக எழுபது புள்ளி மூன்று வரை உயர்கிறது. இன்று மிகக் குறைந்த நீர் ஓடியதால் கே எல்-க்கு ஆற்றல் உயர்வாக உள்ளது.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு இயந்திரத்தின் கணக்கு',
          body: "<strong>எக்யூப்மென்ட் பெர்ஃபார்மன்ஸ் அண்ட் மெயின்டெனன்ஸ்</strong> <strong>எக்யூப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong> பட்டியலிடுகிறது — ரியாக்டர் ஃபீட் பம்ப்-1 <strong>12.8</strong>, ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப்-2 <strong>2.13</strong>, ஃபில்டர் ஃபீட் பம்ப்-1 <strong>0.15</strong> — பின்னர் ரியாக்டர் ஃபீட் பம்புகள், <strong>ப்ளோயர்கள்</strong> ஆன்/ஆஃப் விளக்கப்படங்கள், 0.75 குறிப்புக்கு எதிராக <strong>ப்ளோயர் ஹெடர் பிரஷர்</strong> <strong>0.52</strong>. ஃபில்டர் பிரஷர், பேக்வாஷ், சென்ட்ரிஃப்யூஜ் விளக்கப்படங்கள் தொடர்கின்றன.",
          voice: "உபகரணப் பகுதி ஒவ்வொரு இயந்திரத்தின் இயக்க நேரம், பம்புகள், ப்ளோயர்களின் ஆன்-ஆஃப் நிலை, ப்ளோயர் ஹெடர் அழுத்தத்தைக் காட்டுகிறது.",
        },
        {
          label: 'ட்ரிப்', title: 'ஆட்டோ, மேனுவல், ட்ரிப்',
          body: "<strong>ஆட்டோ மேனுவல் ஸ்டேட்டஸ் (1=ஆட்டோ)</strong> எந்த பம்புகளும் ப்ளோயர்களும் ஆட்டோவில் ஓடின என்று காட்டுகிறது, <strong>ட்ரிப் ஸ்டேட்டஸ் (1=ட்ரிப்)</strong> ஒவ்வொரு பம்பையும் ப்ளோயரையும் ஒரே விளக்கப்படத்தில் காட்டுகிறது — எல்லாம் <strong>0</strong>, இந்தக் காலத்தில் எதுவும் ட்ரிப் ஆகவில்லை.",
          voice: "ஆட்டோ-மேனுவல் நிலை எது ஆட்டோவில் ஓடியது என்று காட்டுகிறது, ட்ரிப் விளக்கப்படம் எதுவும் ட்ரிப் ஆகவில்லை என்று உறுதிப்படுத்துகிறது.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "ரேஞ்ச் பிக்கரில் <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் செய்ய <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது — இங்கே <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, மூன்று மாதங்களில் <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong> — <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு விளக்கப்படத்தையும் மீண்டும் வரைகிறது.",
          voice: "ஒரு முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்தெடுங்கள். கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, மணிநேரம் முதல் வாரங்கள் வரை; அப்ளை செலக்ஷன் ஒவ்வொரு விளக்கப்படத்தையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஒவ்வொரு அமேசான் தளத்தையும் ஒப்பிட <strong>டாஷ்போர்டு</strong>. கவனிக்க வேண்டியவற்றுக்கு <strong>டிக்கெட்டுகள்</strong>. ஒவ்வொரு ஸ்டோருக்கும் <strong>இன்வென்டரி</strong>. நேரலை செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>. DEL-2-ஐ யூனிட் யூனிட்டாகப் பார்க்க <strong>அமேசான் DEL-2 அனலிட்டிக்ஸ்</strong>. ஒவ்வொரு பக்கமும் சைட்பாரில் ஒரு கிளிக் தூரத்தில் — மேல் இடதுபுற <strong>மெனு ஐகான்</strong> மூலம் திறக்கவும்.",
          voice: "தளங்களை ஒப்பிட டாஷ்போர்டு, கவனிக்க வேண்டியவற்றுக்கு டிக்கெட்டுகள், ஸ்டோர்களுக்கு இன்வென்டரி, நேரலை ஸ்காடாவியூ, டி ஈ எல் டூ-வை ஆழமாகப் பார்க்க அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரில் உள்ளன.",
        },
      ],
    },
    mr: {
      title: 'ॲमेझॉन DEL-2,<br><em>तुमची साइट आणि संपूर्ण नेटवर्क.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — प्रत्येक ॲमेझॉन साइटची तुलना करणारा डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि DEL-2 ॲनालिटिक्स — आणि त्यांच्यात कसे जायचे.',
      chapter: 'डेमो · ॲमेझॉन DEL-2',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक साइट, एका मेन्यूत',
          body: "सगळे काही <strong>साइडबार</strong>मधून सुरू होते. वर डावीकडील <strong>मेन्यू आयकॉन</strong> साइड नेव्हिगेशन उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong>, मग प्रत्येक साइटची एक नोंद — ॲमेझॉन लखनौ, DED, DEL-5, <strong>DEL-2</strong>, DEL-4, ISK 3, AMD-2 आणि MBOX. <strong>ॲमेझॉन DEL-2</strong> उघडा, त्याच्या <strong>मेंटेनन्स</strong> आणि <strong>ॲमेझॉन DEL-2 ॲनालिटिक्स</strong> पेजसाठी.",
          voice: "सगळे काही साइडबारमधून सुरू होते, वर डावीकडील मेन्यू आयकॉनमधून. मेन्यू डॅशबोर्ड, इन्व्हेंटरी, तिकिटे आणि स्काडाव्ह्यू उघडतो, मग प्रत्येक ॲमेझॉन साइट — डी ई एल टू उघडा त्याच्या मेंटेनन्स आणि ॲनालिटिक्स पेजसाठी.",
        },
        {
          label: 'नियंत्रणे', title: 'प्रत्येक पेज चालवणारी नियंत्रणे',
          body: "प्रत्येक पेजवर एकच बार: <strong>पेज</strong> सिलेक्टर (इथे <strong>युनिफाइड- ड्रॅग अँड ड्रॉप पेज</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — मिळून खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट एडिट</strong> आणि <strong>शेअर</strong>.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख मर्यादा सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'नकाशावर प्रत्येक साइट',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. <strong>डॅशबोर्ड</strong> <strong>मॅप विजेट अँड तिकिट्स</strong> वर उघडतो. प्रत्येक साइट निवडलेल्या पॅरामीटरच्या रीडिंगसह दिसते — इथे <strong>टर्बिडिटी</strong>, हिरव्यात <strong>0.6</strong> पासून लालमध्ये <strong>15.3</strong> पर्यंत. शेजारी <strong>मॅन्युअल तिकिटे</strong> प्रत्येक समस्या साइट आणि प्रकारासह दाखवतात, जसे ॲमेझॉन DEL-5 वर <em>ब्लोअर मागील तासापासून ऑटो मोडबाहेर आहेत</em>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. डॅशबोर्ड प्रत्येक साइटच्या नकाशावर, टर्बिडिटीच्या रंगात उघडतो, शेजारी प्रत्येक साइटची मॅन्युअल तिकिटे.",
        },
        {
          label: 'कार्यक्षमता', title: 'साइटनिहाय कार्यक्षमता आणि पाणी',
          body: "<strong>प्लांट एफिशियन्सी</strong> गेज साइट्सची तुलना करतात — ॲमेझॉन लखनौ <strong>83.74%</strong> (<strong>48%</strong> वाढ), ISK 3 <strong>193.75</strong>, <strong>DEL-2 60</strong>, आणि डेटा नसलेल्या ठिकाणी <strong>NA</strong>. मग <strong>इनलेट अँड आउटलेट वॉटर</strong>: DEL-2 ने <strong>0.6 KL</strong> घेतले आणि <strong>0.36 KL</strong> सोडले, शेजारी लखनौचे <strong>64.76 KL</strong> आणि DEL-5 चे <strong>83 / 80.88 KL</strong>.",
          voice: "प्लांट एफिशियन्सी गेज आणि इनलेट-आउटलेट पाण्याची कार्डे प्रत्येक साइट शेजारी ठेवतात — डी ई एल टू आज साठ टक्क्यांवर आहे.",
        },
        {
          label: 'टर्बिडिटी', title: 'बँडसमोर टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> प्रत्येक साइटचा <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> चार्ट देते — बँडमध्ये हिरवा, बाहेर लाल. <strong>ॲमेझॉन DEL-2</strong> दिवसभर सुमारे <strong>16 NTU</strong> वर होते, मग <strong>9.24</strong> वर आले — अजूनही लालमध्ये — तर ॲमेझॉन लखनौ <strong>4.13</strong> वर, हिरव्यात संपते.",
          voice: "प्रत्येक साइटची ट्रीटेड वॉटर टर्बिडिटी तिच्या बँडसमोर रंगवलेली आहे. डी ई एल टू लालमध्ये, नऊ पूर्णांक दोन चार वर, तर लखनौ हिरव्यात राहते.",
        },
        {
          label: 'झूम', title: 'चार्ट उघडा, कोणताही बिंदू वाचा',
          body: "कोणतेही विजेट <strong>एक्स्पांड</strong> करा. बिंदूवर होव्हर करा — वेळ, मूल्य आणि <strong>ॲग्रिगेशन टाइप</strong> दिसतो — इथे <strong>25 नोव्हेंबर रात्री 10:55</strong>, <strong>TWT-TUR 15.05</strong>, <strong>रॉ</strong>. झूमसाठी चार्टवर ड्रॅग करा, आणि <strong>रीसेट झूम</strong> परत आणतो.",
          voice: "मोठे केल्यावर प्रत्येक बिंदू वेळ, मूल्य आणि ॲग्रिगेशन दाखवतो. ड्रॅग करून झूम करा, आणि रीसेट झूम परत आणतो.",
        },
        {
          label: 'साधने', title: 'डाउनलोड करा, किंवा पुन्हा काढा',
          body: "विजेटवर होव्हर करा: <strong>डाउनलोड</strong>, <strong>एक्स्पांड</strong>, <strong>चार्ट निवडा</strong> — <strong>टेबल</strong>, <strong>बार ग्राफ</strong> किंवा परत <strong>लाइन ग्राफ</strong> — <strong>एडिट</strong> आणि <strong>इन्फो</strong>. कोणताही बदल <strong>सेव्ह करंट व्ह्यू</strong> आणतो: <strong>सेव्ह</strong> तो ठेवतो, <strong>सेव्ह ॲज</strong> नवीन व्ह्यू बनवतो.",
          voice: "प्रत्येक विजेट त्याचा डेटा डाउनलोड करू शकतो, किंवा टेबल किंवा बार ग्राफ बनू शकतो. मग व्ह्यू सेव्ह करा, किंवा नवीन म्हणून सेव्ह करा.",
        },
        {
          label: 'एरेशन', title: 'प्रत्येक साइटचा एरेशन DO',
          body: "<strong>एरेशन DO (PPM)</strong> प्रत्येक साइटचा ताजा विरघळलेला ऑक्सिजन देतो: ॲमेझॉन लखनौ <strong>0.1</strong>, DEL-5 <strong>1.53</strong>, DEL-4 <strong>1.11</strong>, ISK 3 <strong>2.57</strong>, AMD-2 <strong>1.6</strong> आणि <strong>DEL-2 10.25</strong> — रीडिंग न पाठवलेल्या DED आणि MBOX साठी <strong>NA</strong>.",
          voice: "एरेशन डी ओ प्रत्येक साइटचा विरघळलेला ऑक्सिजन एका नजरेत देतो — डी ई एल टू दहा पूर्णांक दोन पाच वाचतो.",
        },
        {
          label: 'ऊर्जा', title: 'साइटनिहाय ऊर्जा',
          body: "<strong>टोटल एनर्जी कंझम्प्शन (KWH)</strong> साइट्सना क्रम देते: ॲमेझॉन लखनौ <strong>288.5</strong>, DEL-5 <strong>283.9</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, DEL-4 <strong>32.6</strong> आणि <strong>DEL-2 3.12</strong>, प्रत्येक त्याच्या बदलासह. खाली <strong>एनर्जी पर (KL)</strong> — लखनौ <strong>4.45</strong>, DEL-4 <strong>1.46</strong> — आणि प्रत्येक साइटचे <strong>टोटल इनलेट अँड आउटलेट वॉटर</strong> चार्ट.",
          voice: "ऊर्जा कार्डे प्रत्येक साइटच्या वापराला क्रम देतात, मग प्रति किलोलिटर ऊर्जा आणि इनलेट-आउटलेट पाण्याचे चार्ट.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'प्रत्येक साइटचे स्वतःचे स्टोअर',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. <strong>इन्व्हेंटरी</strong> मध्ये प्रत्येक स्टोअर आणि साइटचा टॅब आहे. <strong>ॲमेझॉन DEL-2</strong> वर प्रत्येक वस्तू तिची <strong>कॅटेगरी</strong>, <strong>उपलब्ध साठा</strong> (युरिया <strong>0.6 Kg</strong>, पॉली <strong>55 Kg</strong>), <strong>मागील वापर</strong>, आणि <strong>अपेक्षित</strong> विरुद्ध <strong>प्रत्यक्ष वापर</strong> दाखवते — रसायने आणि FRC व DO किटसारख्या कन्झ्युमेबल्स. लाल खूण लक्ष देण्याची गोष्ट दाखवते.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. प्रत्येक साइटचे स्वतःचे स्टोअर आहे. प्रत्येक वस्तू साठा आणि अपेक्षित विरुद्ध प्रत्यक्ष वापर दाखवते, आणि लाल खूण लक्ष देण्याची गोष्ट दाखवते.",
        },
        {
          label: 'तिकिटे', title: 'मोजलेली आणि वर्गीकृत तिकिटे',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>तिकिटे</strong> <strong>48 उघडी</strong> (2 क्रिटिकल, 41 ओव्हरड्यू, 41 एस्केलेटेड) आणि <strong>191 बंद</strong> मोजते, कॅटेगरीनुसार — प्रोसेस, इलेक्ट्रिकल, ॲडमिन, लॅब आणि इतर. प्रत्येक तिकीट त्याचे टॅग (<em>नॉर्मल</em>, <em>ऑटोमॅटिक</em>, <em>ओव्हरड्यू</em>, <em>एस्केलेशन लेव्हल 2</em>), वेळ, कॅटेगरी आणि साइट दाखवते. <strong>क्रिएट न्यू तिकीट</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. प्रत्येक साइटची तिकिटे एका यादीत — मोजलेली, कॅटेगरीत विभागलेली, आणि एस्केलेशनसह टॅग केलेली.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची पूर्ण कहाणी',
          body: "तिकीट त्याचा प्लांट, <strong>समस्या</strong> — इथे <em>एखादा स्लज रीसर्क्युलेशन पंप मॅन्युअल मोडमध्ये आहे</em> — <strong>वर्णन</strong>, <strong>उपकरण</strong> आणि <strong>कॅटेगरी</strong> सह उघडते. <strong>इतिहास</strong> प्रत्येक अपडेट दाखवतो, सर्वात नवीन आधी; टिप्पणी जोडा, किंवा <strong>रिझॉल्व्ह</strong> करा.",
          voice: "प्रत्येक तिकीट समस्या, उपकरण आणि प्रत्येक अपडेटचा इतिहास ठेवते. त्यावर टिप्पणी करा, मग रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'तुमच्या साइट्स, लाइव्ह',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong> उघडा. <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong> साइट्स एका <strong>लाइव्ह</strong> कॅनव्हासवर ठेवतो — ॲमेझॉन लखनौ, DEL-5, DEL-4, AMD-2 आणि DED. वेळ निवडा आणि <strong>प्ले</strong> दाबून पुन्हा पाहा, खाली उजवीकडे झूम करा, आणि प्रोसेस उघडण्यासाठी साइटवर क्लिक करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू, ॲमेझॉन वर्कस्पेस उघडा. स्काडाव्ह्यू तुमच्या साइट्स एका लाइव्ह कॅनव्हासवर ठेवतो. कोणताही क्षण पुन्हा पाहा, किंवा प्रोसेस उघडण्यासाठी साइटवर क्लिक करा.",
        },
        {
          label: 'प्रोसेस', title: 'सुरुवातीपासून शेवटपर्यंत प्रोसेस',
          body: "<strong>ॲमेझॉन DEL-4</strong> लाइव्ह प्रोसेस डायग्राम म्हणून उघडते — दोन ट्रीटमेंट प्रवाह ट्यूब सेटलर आणि फिल्टर फीड टाकीमधून सँड आणि कार्बन फिल्टरपर्यंत, मग ट्रीटेड आणि इरिगेशन वॉटर टाक्या, शेजारी स्लज होल्डिंग टाक्या. <strong>सेट ॲज डिफॉल्ट</strong>, <strong>ग्रुप कंट्रोल</strong> आणि <strong>युनिट प्रोसेसेस</strong> वापरा.",
          voice: "प्रत्येक साइट लाइव्ह प्रोसेस डायग्राम म्हणून उघडते. ग्रुप कंट्रोल किंवा युनिट प्रोसेसेस उघडा, आणि आवडता डिफॉल्ट करा.",
        },
        {
          label: 'ॲनालिटिक्स', title: 'DEL-2, सखोल',
          body: "साइडबारमधून <strong>ॲमेझॉन DEL-2</strong> → <strong>ॲमेझॉन DEL-2 ॲनालिटिक्स</strong> उघडा. <strong>ॲमेझॉन DEL-2 ॲनालिटिक्स</strong> <strong>डेली रिपोर्ट</strong> पेजवर उघडते (त्याच सिलेक्टरमध्ये <strong>कस्टम विजेट्स</strong> पेजही आहे). <strong>वॉटर क्वांटिटी अँड अव्हेलेबिलिटी</strong> <strong>40 KLD</strong> क्षमतेसमोर <strong>टोटल इनलेट फ्लोमीटर</strong>, <strong>टोटल आउटलेट फ्लो</strong> (<strong>0.36 KL</strong>), <strong>टँक लेव्हल्स</strong> आणि <strong>इनलेट फ्लो (KL/hr)</strong> दाखवते, खाली एक कस्टम विजेट.",
          voice: "साइडबारमधून ॲमेझॉन डी ई एल टू, मग त्याचे ॲनालिटिक्स पेज उघडा. डी ई एल टू चे ॲनालिटिक्स डेली रिपोर्टवर उघडते — चाळीस के एल डी क्षमतेसमोर इनलेट, आउटलेट फ्लो, टाकी पातळी आणि इनलेट फ्लो.",
        },
        {
          label: 'टाक्या', title: 'एका चार्टवर पाच टाक्या',
          body: "मोठे केल्यावर <strong>टँक लेव्हल्स (%)</strong> पाचही टाक्या दाखवते — ट्रीटेड वॉटर <strong>82.51</strong>, ॲनॉक्सिक <strong>80.33</strong>, इक्वलायझेशन <strong>70.74</strong>, क्लोरीन कॉन्टॅक्ट <strong>70.42</strong> आणि स्लज होल्डिंग सुमारे <strong>0</strong>. लेजेंडमधील नावावर क्लिक करून ती टाकी लपवा किंवा दाखवा.",
          voice: "एका चार्टवर पाच टाकी पातळ्या. लेजेंडमध्ये कोणत्याही टाकीवर क्लिक करून ती लपवा आणि बाकी स्वतंत्र वाचा.",
        },
        {
          label: 'गुणवत्ता', title: 'मर्यादेसमोर टर्बिडिटी',
          body: "<strong>इनलेट अँड आउटलेट वॉटर क्वालिटी</strong> <strong>आउटलेट टर्बिडिटी दिवसभर (रेफ: &lt; 5 NTU)</strong> हिरव्या, नारिंगी आणि लाल बँडवर दाखवते. DEL-2 दिवसभर लालमध्ये होते आणि <strong>9.21</strong> वर संपले, जे <strong>लेटेस्ट ट्रीटेड वॉटर टर्बिडिटी</strong> कार्ड पुन्हा दाखवते.",
          voice: "आउटलेट टर्बिडिटी पाच एन टी यू मर्यादेसमोर रंगवलेली आहे. आज डी ई एल टू लालमध्ये होते, नऊ पूर्णांक दोन एक वर संपले.",
        },
        {
          label: 'जीवशास्त्र', title: 'बायोलॉजी कशी चालली आहे',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>MBBR टाकीवरील DO ट्रेंड (रेफ: 2-4 ppm)</strong> दाखवते — <strong>6.76</strong> वर संपतो, बँडच्या वर — शेजारी <strong>MBBR टाकीवरील VFD फ्रिक्वेन्सी</strong>, जिथे ब्लोअर-1 एकदा शून्यावर येऊन <strong>40 Hz</strong> वर राहिला. <strong>लेटेस्ट DO</strong> कार्ड <strong>10.23</strong> वाचते.",
          voice: "बायोलॉजिकल हेल्थ एम बी बी आर चा विरघळलेला ऑक्सिजन त्याच्या बँडसमोर, आणि शेजारी ब्लोअरची व्ही एफ डी फ्रिक्वेन्सी दाखवते.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कंझम्प्शन (KW)</strong> तासागणिक <strong>70.3</strong> पर्यंत वाढते, आणि <strong>टोटल एनर्जी कंझम्प्शन</strong> रेषा तेच दाखवते. <strong>एनर्जी कंझम्प्शन पर KL</strong> कार्ड <strong>195.28</strong> वाचते — जास्त, कारण आज फार कमी पाणी वाहिले.",
          voice: "ऊर्जा तासागणिक सत्तर पूर्णांक तीन पर्यंत वाढते. प्रति के एल ऊर्जा आज जास्त आहे, कारण फार कमी पाणी वाहिले.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक मशीनचा हिशोब',
          body: "<strong>इक्विपमेंट परफॉर्मन्स अँड मेंटेनन्स</strong> <strong>इक्विपमेंट रनिंग अवर्स</strong> दाखवते — रिॲक्टर फीड पंप-1 <strong>12.8</strong>, स्लज रीसर्क्युलेशन पंप-2 <strong>2.13</strong>, फिल्टर फीड पंप-1 <strong>0.15</strong> — मग रिॲक्टर फीड पंप आणि <strong>ब्लोअर</strong> चे ऑन/ऑफ चार्ट, आणि 0.75 संदर्भासमोर <strong>ब्लोअर हेडर प्रेशर</strong> <strong>0.52</strong>. फिल्टर प्रेशर, बॅकवॉश आणि सेंट्रीफ्यूज चार्ट पुढे आहेत.",
          voice: "उपकरणे प्रत्येक मशीनचे रनिंग तास, पंप आणि ब्लोअरची ऑन-ऑफ स्थिती, आणि ब्लोअर हेडर प्रेशर दाखवतात.",
        },
        {
          label: 'ट्रिप', title: 'ऑटो, मॅन्युअल आणि ट्रिप',
          body: "<strong>ऑटो मॅन्युअल स्टेटस (1=ऑटो)</strong> कोणते पंप आणि ब्लोअर ऑटोमध्ये चालले ते दाखवते, आणि <strong>ट्रिप स्टेटस (1=ट्रिप)</strong> प्रत्येक पंप आणि ब्लोअर एका चार्टवर दाखवते — सर्व <strong>0</strong> वर, म्हणजे या कालावधीत काहीही ट्रिप झाले नाही.",
          voice: "ऑटो-मॅन्युअल स्थिती काय ऑटोमध्ये चालले ते दाखवते, आणि ट्रिप चार्ट काहीही ट्रिप झाले नाही याची खात्री देतो.",
        },
        {
          label: 'मर्यादा', title: 'कोणताही कालावधी, कोणतेही रेझोल्यूशन',
          body: "रेंज पिकरमध्ये <strong>आज</strong> पासून <strong>मागील 6 महिने</strong> पर्यंत किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> आहेत. ग्रॅन्युलॅरिटी कालावधीसोबत चालते — इथे <strong>तास</strong> किंवा <strong>दिवस</strong>, तीन महिन्यांवर <strong>आठवडे</strong> किंवा <strong>महिने</strong> — आणि <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी कालावधीसोबत चालते, तासांपासून आठवड्यांपर्यंत, आणि अप्लाय सिलेक्शन प्रत्येक चार्ट पुन्हा काढते.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्रत्येक ॲमेझॉन साइटची तुलना करण्यासाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. प्रत्येक स्टोअरसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>. DEL-2 युनिटनिहाय पाहण्यासाठी <strong>ॲमेझॉन DEL-2 ॲनालिटिक्स</strong>. प्रत्येक पेज साइडबारमध्ये एका क्लिकवर आहे — वर डावीकडील <strong>मेन्यू आयकॉन</strong>ने उघडा.",
          voice: "साइट्सच्या तुलनेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी तिकिटे, स्टोअरसाठी इन्व्हेंटरी, लाइव्ह स्काडाव्ह्यू, आणि डी ई एल टू सखोल पाहण्यासाठी ॲनालिटिक्स. हे सर्व साइडबारमध्ये आहेत.",
        },
      ],
    },
  },
};

export default lesson;
