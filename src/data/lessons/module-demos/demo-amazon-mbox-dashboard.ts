import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amazon-mbox-dashboard`;

/**
 * Demo — Amazon MBOX, platform tour.  (hidden module-demos)
 *
 * Built from the 5:10 recording uploaded 2026-11-25 (Content Studio job
 * eec6634e, demo_style=overview, no notes). New demo — no earlier MBOX demo.
 *
 * The recording: the Amazon group Dashboard ("Unified- Drag and Drop page")
 * scrolled top to bottom — Map Widget and Manual Tickets, Plant Efficiency,
 * Inlet and Outlet Water, Turbidity (chart menu with Table / Bar Graph),
 * Aeration DO, Total Energy Consumption, Energy Per (KL), Total Inlet &
 * Outlet Water charts → side menu → Inventory (Amazon MBOX asset tab, eight
 * chemicals) → Tickets (counters, list, the MBOX "UF Feed Pump is tripping"
 * ticket and its history) → side menu with Amazon MBOX expanded → Amazon MBOX
 * Analytics at Last 24 Hours (Water Quantity and Availability, Inlet and
 * Outlet Water Quality, Energy Consumption, Equipment Performance and
 * Maintenance, Auto Manual status, Trip Status) → Tank Levels expanded with
 * series toggled → Choose chart (Table, Bar Graph) → granularity and range
 * dropdowns (Last 7 Days) → range picker (12/24 Hour, Smart Hours, Last 3
 * Months with Weeks / Months) → the page redrawn week by week (Water Volume in
 * Tanks, Total Inlet / Outlet Flow tiles, Turbidity as a bar graph,
 * Biological Process Health, equipment again).
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one — exact
 * cross-frame patches (same box from a frame 0.4–1 s away where the page is
 * unchanged); for the side menu a patch from 142.4 s onto 143.2 s (the hand
 * and the I-beam sit on different letters of "Amazon MBOX Analytics"); for
 * frames shot between scroll steps (turbidity, energy, biology) a patch from
 * another pause with the scroll offset matched; in-frame clones on blank
 * white (cumulative water, ticket modal, table view).
 *
 * Judgement calls:
 *  - The dashboard is the Amazon group view (eight sites); the copy leads with
 *    MBOX's own numbers and names the group otherwise. The turbidity and
 *    cumulative-water steps use the frames that show MBOX's own chart.
 *  - Plant Efficiency has no MBOX gauge (Lucknow appears twice) and DEL-4
 *    reads 711.09 — both stated as shown, without diagnosing.
 *  - Tank Levels' Ultra Filtration Treated Water Tank line sits near −35 %
 *    most of the day before jumping to 82.05 — stated plainly.
 *  - The 24-hour quality / biology sections were only scrolled past; the copy
 *    reads them from the clearer 3-month weekly view the recording returns to.
 *  - ScadaView – Amazon Workspace and MBOX's Maintenance page appear in the
 *    menu only (never opened), so they are named with their path, not shown.
 */
const lesson: Lesson = {
  id: 'demo-amazon-mbox-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 24,
  estimatedMinutes: 4,
  expiresAt: '2026-12-25', // 30 days after the job's upload (2026-11-25) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    map: `${BASE}/map.jpg`,
    efficiency: `${BASE}/efficiency.jpg`,
    inout: `${BASE}/inout.jpg`,
    turbidity: `${BASE}/turbidity.jpg`,
    do: `${BASE}/do.jpg`,
    energy: `${BASE}/energy.jpg`,
    perkl: `${BASE}/perkl.jpg`,
    totals: `${BASE}/totals.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    aenergy: `${BASE}/aenergy.jpg`,
    pumps: `${BASE}/pumps.jpg`,
    trips: `${BASE}/trips.jpg`,
    tanks: `${BASE}/tanks.jpg`,
    table: `${BASE}/table.jpg`,
    range: `${BASE}/range.jpg`,
    weekly: `${BASE}/weekly.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '0%', left: '0%', width: '18.6%', height: '100%' },
      cursor: [
        { at: 0, x: 17, y: 3.7 },
        { at: 0.1, x: 5, y: 2.6 },
        { at: 0.2, x: 5, y: 9.4 },
        { at: 0.3, x: 5, y: 16.2 },
        { at: 0.4, x: 8, y: 24.8 },
        { at: 0.52, x: 7, y: 47.3 },
        { at: 0.64, x: 7, y: 68 },
        { at: 0.76, x: 7, y: 81.8 },
        { at: 0.86, x: 6, y: 88.6 },
        { at: 0.95, x: 9, y: 95.6 },
      ],
    },
    // S2 — page controls (analytics page bar)
    {
      mode: 'detail', screenshot: 'analytics', caption: 'The controls that drive every page',
      spotlight: { top: '9.5%', left: '1.5%', width: '97%', height: '23%' },
      cursor: [
        { at: 0, x: 11, y: 25.7 },
        { at: 0.18, x: 50, y: 25.7 },
        { at: 0.3, x: 58.2, y: 25.7 },
        { at: 0.42, x: 70.7, y: 25.7 },
        { at: 0.52, x: 85.5, y: 25.7 },
        { at: 0.64, x: 75.8, y: 14.1 },
        { at: 0.74, x: 80.9, y: 14.1 },
        { at: 0.83, x: 85.8, y: 14.1 },
        { at: 0.91, x: 90.8, y: 14.1 },
        { at: 0.98, x: 95.9, y: 14.1 },
      ],
    },
    // S3 — Dashboard: Map Widget and Manual Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'Every site on one map',
      spotlight: { top: '18.2%', left: '1.4%', width: '97%', height: '69.5%' },
      cursor: [
        { at: 0, x: 5.3, y: 21.6 },
        { at: 0.15, x: 27.3, y: 48.8 },
        { at: 0.27, x: 24, y: 58.7 },
        { at: 0.38, x: 42.2, y: 21.6 },
        { at: 0.55, x: 58.2, y: 35.4 },
        { at: 0.7, x: 78.1, y: 34.9 },
        { at: 0.85, x: 87.5, y: 34.4 },
      ],
    },
    // S4 — Plant Efficiency
    {
      mode: 'detail', screenshot: 'efficiency', caption: 'Plant efficiency, site by site',
      spotlight: { top: '34%', left: '1.4%', width: '97%', height: '40.8%' },
      cursor: [
        { at: 0, x: 9.2, y: 59 },
        { at: 0.15, x: 13.7, y: 70.7 },
        { at: 0.3, x: 25.5, y: 59 },
        { at: 0.45, x: 41.7, y: 59 },
        { at: 0.6, x: 58, y: 59 },
        { at: 0.75, x: 74.6, y: 59 },
        { at: 0.9, x: 90.4, y: 59 },
      ],
    },
    // S5 — Inlet and Outlet Water
    {
      mode: 'detail', screenshot: 'inout', caption: 'Water in, water out',
      spotlight: { top: '8.5%', left: '1.4%', width: '97%', height: '63%' },
      cursor: [
        { at: 0, x: 73.8, y: 51.9 },
        { at: 0.15, x: 78.9, y: 68 },
        { at: 0.3, x: 90.4, y: 51.9 },
        { at: 0.45, x: 41.4, y: 51.9 },
        { at: 0.6, x: 58, y: 51.9 },
        { at: 0.75, x: 74.3, y: 17 },
        { at: 0.9, x: 9, y: 51.9 },
      ],
    },
    // S6 — Turbidity (MBOX and AMD-2 charts)
    {
      mode: 'detail', screenshot: 'turbidity', caption: 'Turbidity against its band',
      spotlight: { top: '20.4%', left: '1.4%', width: '64.6%', height: '68.6%' },
      cursor: [
        { at: 0, x: 9.4, y: 23.1 },
        { at: 0.15, x: 11.7, y: 69.7 },
        { at: 0.32, x: 25.2, y: 41.2 },
        { at: 0.46, x: 29.7, y: 57.1 },
        { at: 0.62, x: 46.9, y: 56.1 },
        { at: 0.76, x: 62.5, y: 37.2 },
        { at: 0.9, x: 61, y: 23.1 },
      ],
    },
    // S7 — Aeration DO
    {
      mode: 'detail', screenshot: 'do', caption: 'Aeration DO, every site',
      spotlight: { top: '37.2%', left: '1.4%', width: '97%', height: '41%' },
      cursor: [
        { at: 0, x: 74.2, y: 57.8 },
        { at: 0.2, x: 41.7, y: 57.8 },
        { at: 0.38, x: 25.5, y: 57.8 },
        { at: 0.55, x: 9.2, y: 57.8 },
        { at: 0.72, x: 90.4, y: 57.8 },
        { at: 0.88, x: 58, y: 57.8 },
      ],
    },
    // S8 — Total Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, site by site',
      spotlight: { top: '29%', left: '1.4%', width: '97%', height: '71%' },
      cursor: [
        { at: 0, x: 25.4, y: 84.5 },
        { at: 0.2, x: 9.2, y: 49.3 },
        { at: 0.38, x: 90.4, y: 49.3 },
        { at: 0.55, x: 9.2, y: 84.5 },
        { at: 0.72, x: 25.5, y: 49.3 },
        { at: 0.88, x: 74.2, y: 49.3 },
      ],
    },
    // S9 — Energy Per (KL)
    {
      mode: 'detail', screenshot: 'perkl', caption: 'Energy per kilolitre',
      spotlight: { top: '19.5%', left: '1.4%', width: '97%', height: '40.5%' },
      cursor: [
        { at: 0, x: 41.7, y: 40.1 },
        { at: 0.2, x: 9.2, y: 40.1 },
        { at: 0.4, x: 58, y: 40.1 },
        { at: 0.58, x: 74.2, y: 40.1 },
        { at: 0.72, x: 78.9, y: 56.1 },
        { at: 0.88, x: 90.4, y: 40.1 },
      ],
    },
    // S10 — Total Inlet & Outlet Water (MBOX chart)
    {
      mode: 'detail', screenshot: 'totals', caption: 'Cumulative water, through the day',
      spotlight: { top: '30%', left: '1.4%', width: '64.6%', height: '69%' },
      cursor: [
        { at: 0, x: 28.9, y: 37.2 },
        { at: 0.18, x: 15.6, y: 65.5 },
        { at: 0.36, x: 27.7, y: 48.1 },
        { at: 0.5, x: 29.5, y: 51.4 },
        { at: 0.7, x: 62.5, y: 49.8 },
        { at: 0.88, x: 61.3, y: 80.6 },
      ],
    },
    // S11 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock, store by store',
      spotlight: { top: '17.5%', left: '1.4%', width: '97%', height: '82.5%' },
      cursor: [
        { at: 0, x: 5, y: 21.1 },
        { at: 0.15, x: 71.7, y: 21.1 },
        { at: 0.3, x: 57.8, y: 29.1 },
        { at: 0.45, x: 3.7, y: 62.4 },
        { at: 0.6, x: 10.7, y: 73.3 },
        { at: 0.75, x: 40.6, y: 52.7 },
        { at: 0.9, x: 70.3, y: 60.9 },
      ],
    },
    // S12 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '10%', left: '1.4%', width: '97%', height: '90%' },
      cursor: [
        { at: 0, x: 14.1, y: 23 },
        { at: 0.18, x: 42.6, y: 23 },
        { at: 0.34, x: 65.6, y: 24.7 },
        { at: 0.5, x: 13.3, y: 41.8 },
        { at: 0.64, x: 14.1, y: 45.7 },
        { at: 0.78, x: 87.5, y: 48 },
        { at: 0.92, x: 93.1, y: 14.1 },
      ],
    },
    // S13 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '11.8%', left: '9.1%', width: '81.6%', height: '76%' },
      cursor: [
        { at: 0, x: 17.6, y: 25 },
        { at: 0.14, x: 15.2, y: 34 },
        { at: 0.26, x: 14.1, y: 46.1 },
        { at: 0.38, x: 16, y: 58 },
        { at: 0.52, x: 54.7, y: 31 },
        { at: 0.64, x: 64.5, y: 52.2 },
        { at: 0.75, x: 65.2, y: 62.2 },
        { at: 0.86, x: 59.4, y: 74.3 },
        { at: 0.95, x: 86.8, y: 82.1 },
      ],
    },
    // S14 — Amazon MBOX Analytics, Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'analytics', caption: "MBOX's analytics page",
      spotlight: { top: '34%', left: '1.4%', width: '97%', height: '58.5%' },
      cursor: [
        { at: 0, x: 6.3, y: 43 },
        { at: 0.2, x: 39.8, y: 43 },
        { at: 0.38, x: 46.1, y: 54.4 },
        { at: 0.58, x: 70.3, y: 67.7 },
        { at: 0.78, x: 94.5, y: 55.8 },
        { at: 0.92, x: 13, y: 70 },
      ],
    },
    // S15 — Energy Consumption (analytics)
    {
      mode: 'detail', screenshot: 'aenergy', caption: 'Energy, hour by hour',
      spotlight: { top: '8.5%', left: '1.5%', width: '67%', height: '58%' },
      cursor: [
        { at: 0, x: 7.4, y: 16.7 },
        { at: 0.25, x: 23.4, y: 42.5 },
        { at: 0.45, x: 42, y: 24.8 },
        { at: 0.65, x: 48, y: 27.2 },
        { at: 0.85, x: 60.5, y: 28.6 },
      ],
    },
    // S16 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'pumps', caption: 'Every pump, every hour',
      spotlight: { top: '20.8%', left: '1.5%', width: '97%', height: '59.6%' },
      cursor: [
        { at: 0, x: 8.6, y: 30.3 },
        { at: 0.14, x: 23, y: 36.1 },
        { at: 0.28, x: 23.3, y: 62.2 },
        { at: 0.4, x: 23.3, y: 68.9 },
        { at: 0.56, x: 37.5, y: 52.7 },
        { at: 0.72, x: 62.5, y: 46.4 },
        { at: 0.88, x: 85.9, y: 51 },
      ],
    },
    // S17 — Auto Manual status and Trip Status
    {
      mode: 'detail', screenshot: 'trips', caption: 'Trips at a glance',
      spotlight: { top: '45.8%', left: '1.6%', width: '87.4%', height: '52.8%' },
      cursor: [
        { at: 0, x: 9.4, y: 48.6 },
        { at: 0.2, x: 23.4, y: 57.8 },
        { at: 0.42, x: 51.2, y: 48.6 },
        { at: 0.6, x: 86.7, y: 54.9 },
        { at: 0.75, x: 86.7, y: 74.5 },
        { at: 0.9, x: 86.7, y: 87.6 },
      ],
    },
    // S18 — expanded Tank Levels, series toggled
    {
      mode: 'detail', screenshot: 'tanks', caption: 'Pick the lines you want',
      spotlight: { top: '13.8%', left: '4.7%', width: '90.4%', height: '71.8%' },
      cursor: [
        { at: 0, x: 15.2, y: 24.8 },
        { at: 0.14, x: 30.5, y: 24.8 },
        { at: 0.28, x: 44.9, y: 24.8 },
        { at: 0.4, x: 58.6, y: 24.8 },
        { at: 0.52, x: 76.2, y: 24.8 },
        { at: 0.66, x: 92.2, y: 29.9 },
        { at: 0.8, x: 91, y: 51.9 },
        { at: 0.93, x: 88.5, y: 16.7 },
      ],
    },
    // S19 — Choose chart: table view
    {
      mode: 'detail', screenshot: 'table', caption: 'Table, bar or line',
      spotlight: { top: '40.3%', left: '1.7%', width: '23.6%', height: '52%' },
      cursor: [
        { at: 0, x: 20.5, y: 43 },
        { at: 0.2, x: 5.9, y: 56 },
        { at: 0.36, x: 23, y: 56 },
        { at: 0.5, x: 23, y: 62.6 },
        { at: 0.64, x: 23, y: 69 },
        { at: 0.78, x: 23, y: 75.7 },
        { at: 0.92, x: 23, y: 82.1 },
      ],
    },
    // S20 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '5.8%', left: '14%', width: '71.8%', height: '94.2%' },
      cursor: [
        { at: 0, x: 39.8, y: 15.6 },
        { at: 0.12, x: 52.3, y: 15.6 },
        { at: 0.24, x: 48.8, y: 22.3 },
        { at: 0.34, x: 63.5, y: 22.3 },
        { at: 0.44, x: 26, y: 31 },
        { at: 0.52, x: 31.2, y: 31 },
        { at: 0.62, x: 23.2, y: 41.3 },
        { at: 0.74, x: 21.9, y: 61.7 },
        { at: 0.84, x: 22.1, y: 67.9 },
        { at: 0.95, x: 77.7, y: 85.5 },
      ],
    },
    // S21 — three months, week by week: Water Volume in Tanks + totals
    {
      mode: 'detail', screenshot: 'weekly', caption: 'Three months, week by week',
      spotlight: { top: '26.8%', left: '1.7%', width: '96.6%', height: '52.4%' },
      cursor: [
        { at: 0, x: 19.5, y: 54.4 },
        { at: 0.16, x: 45.7, y: 29.4 },
        { at: 0.3, x: 72.5, y: 42.5 },
        { at: 0.42, x: 72.5, y: 49.1 },
        { at: 0.52, x: 72.5, y: 55.6 },
        { at: 0.62, x: 72.5, y: 68.7 },
        { at: 0.76, x: 78.9, y: 41.3 },
        { at: 0.9, x: 90.4, y: 41.3 },
      ],
    },
    // S22 — Inlet and Outlet Water Quality (bar graph)
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality under its limit',
      spotlight: { top: '10.2%', left: '1.5%', width: '66.8%', height: '59.4%' },
      cursor: [
        { at: 0, x: 7.8, y: 19.9 },
        { at: 0.18, x: 40.3, y: 19.9 },
        { at: 0.36, x: 10, y: 44.2 },
        { at: 0.54, x: 42.2, y: 30.1 },
        { at: 0.72, x: 51.2, y: 30.6 },
        { at: 0.88, x: 62.5, y: 30.6 },
      ],
    },
    // S23 — Biological Process Health
    {
      mode: 'detail', screenshot: 'bio', caption: 'Biology against its band',
      spotlight: { top: '12.4%', left: '1.5%', width: '97%', height: '87.6%' },
      cursor: [
        { at: 0, x: 10.5, y: 42.5 },
        { at: 0.16, x: 22.2, y: 47.3 },
        { at: 0.32, x: 46.9, y: 56.8 },
        { at: 0.48, x: 70.3, y: 50 },
        { at: 0.62, x: 95.3, y: 46.6 },
        { at: 0.78, x: 6.7, y: 74.5 },
        { at: 0.9, x: 50.8, y: 80.3 },
      ],
    },
    // S24 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '0%', left: '0%', width: '18.6%', height: '100%' },
      cursor: [
        { at: 0, x: 5, y: 2.6 },
        { at: 0.15, x: 5, y: 16.2 },
        { at: 0.3, x: 5, y: 9.4 },
        { at: 0.45, x: 8, y: 24.8 },
        { at: 0.6, x: 6, y: 88.6 },
        { at: 0.75, x: 9, y: 95.6 },
        { at: 0.9, x: 17, y: 3.7 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amazon MBOX,<br><em>your plant in the whole picture.</em>',
      subtitle:
        'A quick tour of your platform — the Amazon dashboard, inventory, tickets and the Amazon MBOX analytics page — and how to move between them.',
      chapter: 'Demo · Amazon MBOX',
      steps: [
        {
          label: 'Navigate', title: 'Every page, one menu away',
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens it: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Amazon Workspace</strong>, then one entry per site — Amazon Lucknow, DED, DEL-5, DEL-2, DEL-4, ISK 3, AMD-2 and <strong>Amazon MBOX</strong>. Open <strong>Amazon MBOX</strong> for its <strong>Maintenance</strong> and <strong>Amazon MBOX Analytics</strong> pages.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. It opens the dashboard, inventory, tickets, ScadaView, and an entry for each Amazon site. Open Amazon MBOX for its maintenance and analytics pages.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit the <strong>AI insights</strong> button, <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets. Refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Every site on one map',
          body: "From the sidebar, open <strong>Dashboard</strong>. The <strong>Dashboard</strong> opens on the <strong>Unified – Drag and Drop page</strong>: a <strong>Map Widget</strong> that pins each Amazon site with its reading — switchable, here <strong>Turbidity</strong> — beside <strong>Manual Tickets</strong>, each with its description, plant and type, like <em>EQT tank level is high (reached 90%)</em> at Amazon DEL-5.",
          voice: "From the sidebar, open Dashboard. The dashboard opens on a map of every Amazon site with its reading, next to the manual tickets raised across the sites.",
        },
        {
          label: 'Efficiency', title: 'Plant efficiency, site by site',
          body: "<strong>Plant Efficiency</strong> gives one gauge per site for the last 24 hours: Amazon Lucknow <strong>84.2%</strong> (down <strong>18%</strong>), DEL-2 <strong>31.62</strong> and DEL-4 <strong>711.09</strong>; AMD-2 and ISK 3 read <strong>NA</strong>. Lucknow appears twice, and <strong>Amazon MBOX</strong> has no gauge on this row.",
          voice: "Plant efficiency gives each site a gauge. Lucknow reads eighty four point two percent; MBOX has no gauge on this row.",
        },
        {
          label: 'Water', title: 'Water in, water out',
          body: "<strong>Inlet and Outlet Water</strong> shows each site's KL for the window and its change: <strong>Amazon MBOX</strong> took in <strong>43.45 KL</strong> (up <strong>9%</strong>) and sent out <strong>40.87</strong> (up <strong>6%</strong>). DEL-5 shows <strong>72</strong> in and <strong>71.2</strong> out, DEL-4 <strong>5.05</strong> in and <strong>35.91</strong> out; ISK 3 and AMD-2 inlets read <strong>0</strong>.",
          voice: "Inlet and outlet cards show each site's water and its change. MBOX took in forty three point four five kilolitres and sent out forty point eight seven.",
        },
        {
          label: 'Turbidity', title: 'Turbidity against its band',
          body: "<strong>Turbidity</strong> charts treated-water turbidity (TWT-TUR) per site, shaded <strong>green</strong> inside the acceptable band and <strong>red</strong> outside it. <strong>Amazon MBOX</strong> sits near 0, climbs to about <strong>9 NTU</strong> in the red, and ends at <strong>4.27</strong>; AMD-2 stays in the red around <strong>9.3</strong>. Hover a chart for <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (Table or Bar Graph), <strong>edit</strong> and <strong>info</strong>.",
          voice: "Turbidity charts are shaded green inside the band and red outside it. MBOX climbed to about nine, then fell back to four point two seven.",
        },
        {
          label: 'DO', title: 'Aeration DO, every site',
          body: "<strong>Aeration DO</strong> puts every site's dissolved oxygen side by side: <strong>Amazon MBOX</strong> <strong>1.05 ppm</strong>, DEL-4 <strong>1.06</strong>, DEL-5 <strong>1.4</strong>, AMD-2 <strong>1.88</strong>, Lucknow <strong>0.1</strong> and DEL-2 <strong>9.7</strong>; DED and ISK 3 read <strong>NA</strong>.",
          voice: "Aeration D O sets every site side by side. MBOX holds at one point zero five p p m.",
        },
        {
          label: 'Energy', title: 'Energy, site by site',
          body: "<strong>Total Energy Consumption</strong> gives each site's kWh with its change: Lucknow <strong>277.7</strong>, DEL-5 <strong>278.4</strong>, <strong>Amazon MBOX</strong> <strong>137.5</strong> (up <strong>2%</strong>), AMD-2 <strong>70.6</strong>, DEL-4 <strong>32</strong> and DEL-2 <strong>2.54</strong>; DED reads <strong>0</strong> and ISK 3 <strong>NA</strong>.",
          voice: "Total energy shows each site's consumption. MBOX used one hundred thirty seven point five kilowatt hours, up two percent.",
        },
        {
          label: 'Per KL', title: 'Energy per kilolitre',
          body: "<strong>Energy Per (KL)</strong> divides energy by treated water: <strong>Amazon MBOX</strong> <strong>5.96</strong>, DEL-5 <strong>11.78</strong>, Lucknow <strong>4.8</strong> (down <strong>11%</strong>) and DEL-4 <strong>1.22</strong>; DED, ISK 3 and AMD-2 read <strong>NA</strong>.",
          voice: "Energy per kilolitre shows how hard each site works for its water. MBOX reads five point nine six.",
        },
        {
          label: 'Cumulative', title: 'Cumulative water, through the day',
          body: "<strong>Total Inlet &amp; Outlet Water (KL)</strong> charts each site's cumulative flow across the day. <strong>Amazon MBOX</strong>'s inlet and outlet climb together to <strong>43.45</strong> and <strong>40.87 KL</strong>; beside it, AMD-2's outlet reaches <strong>41.19</strong> while its inlet stays at <strong>0</strong>.",
          voice: "Cumulative charts follow each site through the day. MBOX's inlet and outlet climb together, ending near forty three and forty one kilolitres.",
        },
        {
          label: 'Inventory', title: 'Stock, store by store',
          body: "From the sidebar, open <strong>Inventory</strong>. <strong>Inventory</strong> has a tab for <strong>All Store</strong> and each site's store, plus an asset tab per site. On <strong>Amazon MBOX</strong>, eight chemicals — <strong>Urea</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>DAP</strong>, Poly-cationic, Hypo, HCL and Caustic — each show the <strong>Amazon MBOX Store</strong>, <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> consumption. The warning icon marks items with no stock entered yet.",
          voice: "From the sidebar, open Inventory. On the MBOX tab, eight chemicals each show their stock, last use, and actual against expected consumption. Warnings mark items still to be stocked.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>Tickets</strong> counts <strong>46 open</strong> (2 critical, 42 overdue, 41 escalated) and <strong>193 closed</strong>, split by category — Process, Electrical, Admin, Lab and more. The newest, <em>UF Feed Pump is tripping</em>, is at <strong>Amazon MBOX</strong>; each ticket shows its tags, created time, category and plant. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Tickets counts open and closed issues across all sites. The newest, a UF feed pump tripping, is at MBOX.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "The MBOX ticket opens with its tags (<strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>), when it was created — <strong>24/11/2026 03:38 pm</strong> — the plant and the <strong>Problem</strong>. The <strong>History</strong> logs every step: the problem arose at 3:38 pm and was marked overdue at 4:08 pm; earlier entries show it escalated to Level 3 and auto-resolved. Add a comment, or <strong>Resolve</strong> it.",
          voice: "Each ticket keeps the problem and a history of every step — raised, overdue, escalated, resolved. Comment on it, or resolve it.",
        },
        {
          label: 'Analytics', title: "MBOX's analytics page",
          body: "From the sidebar, open <strong>Amazon MBOX</strong> → <strong>Amazon MBOX Analytics</strong>. It opens on <strong>Water Quantity and Availability</strong>: <strong>Tank Levels (%)</strong>, <strong>Inlet Flow</strong> against the <strong>50 KLD</strong> plant capacity — <strong>43.45 KL</strong> over the day — hourly <strong>Inlet Flow (KL/ hr)</strong> ending at <strong>1.91</strong>, and <strong>Outlet Flow</strong> at <strong>40.54 KL</strong>.",
          voice: "From the sidebar, open Amazon MBOX, then its analytics page. It opens on tank levels, inlet flow against the fifty K L D capacity, and outlet flow.",
        },
        {
          label: 'Energy', title: 'Energy, hour by hour',
          body: "<strong>Energy Consumption</strong> climbs hour by hour to <strong>137.5</strong> over the day, matched by the <strong>Energy Consumption (KW)</strong> tile at <strong>137.50</strong>. The <strong>Energy per KL</strong> tile reads <strong>3.16</strong>.",
          voice: "Energy climbs through the day to one hundred thirty seven point five. Energy per kilolitre reads three point one six.",
        },
        {
          label: 'Equipment', title: 'Every pump, every hour',
          body: "<strong>Equipment Performance and Maintenance</strong> lists <strong>Equipment Running Hours</strong> — Reactor Feed Pump-1 <strong>16.42</strong>, Filter Feed Pump-2 <strong>4.87</strong>, Blower-1 <strong>6.85</strong>, Blower-2 <strong>9.55</strong> — then on/off charts for <strong>Bar screen Choking</strong>, <strong>Reactor Feed Pumps</strong> and <strong>Blowers</strong>, and on through sludge, filter feed, DMF &amp; ACF pressure, UF, UV and dosing pumps.",
          voice: "Equipment lists each pump's running hours, then an on-off chart for every pump, blower and valve.",
        },
        {
          label: 'Trips', title: 'Trips at a glance',
          body: "Further down, <strong>Auto Manual status [1= Auto]</strong> follows every pump, blower and dosing line, and <strong>Trip Status [1= Trip]</strong> lists each one — blowers, reactor feed, centrifuge feed, filter feed, sludge recirculation and transfer pumps — all at <strong>0.00</strong>, no trips in this window.",
          voice: "Auto manual status and trip status follow every pump and blower. Every trip reads zero in this window.",
        },
        {
          label: 'Tank levels', title: 'Pick the lines you want',
          body: "Expand <strong>Tank Levels</strong> and click legend entries to hide or show each tank. With every line on, Equalization Tank-1 sits near <strong>95%</strong> and the Ultra Filtration Treated Water Tank line reads about <strong>−35%</strong> most of the day before jumping to <strong>82.05</strong>. Here only <strong>Equalization Tank-1</strong> (<strong>94.64%</strong>) and <strong>Chlorine Contact Tank-1</strong> (<strong>44%</strong>) are left on.",
          voice: "Expand any chart and click the legend to hide or show a tank. Here just the equalization and chlorine contact tanks are left, so their swings are easy to compare.",
        },
        {
          label: 'Chart type', title: 'Table, bar or line',
          body: "<strong>Choose chart</strong> switches a widget's view. As a <strong>Table</strong>, Tank Levels lists Equalization Tank-1 <strong>94.64</strong>, Chlorine Contact Tank-1 <strong>44.00</strong>, Treated Water Tank-1 <strong>22.87</strong>, Sludge Holding Tank-1 <strong>51.49</strong> and Ultra Filtration Treated Water Tank <strong>82.05</strong>; <strong>Bar Graph</strong> and <strong>Line Graph</strong> switch the same way.",
          voice: "Choose chart turns any widget into a table, a bar graph or a line graph. As a table, every tank's latest level reads at a glance.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The <strong>Granularity</strong> and range dropdowns give quick picks — Today, Yesterday, Last 3, 7, 10 or 30 Days. The calendar button opens the full picker: presets up to <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. Granularity follows the window — <strong>Weeks</strong> or <strong>Months</strong> for <strong>Last 3 Months</strong>, picked here. <strong>Apply Selection</strong> redraws every chart.",
          voice: "Quick picks sit in the dropdowns; the calendar opens the full range picker. Choose a preset or custom dates, a granularity, and apply.",
        },
        {
          label: '3 months', title: 'Three months, week by week',
          body: "With <strong>Last 3 Months</strong> by <strong>Weeks</strong>, every chart redraws week by week. <strong>Water Volume in Tanks (KL)</strong> lists Equalization tank (24 KL) <strong>22.71</strong>, Equalization tank (7.5 KL) <strong>3.30</strong>, Sludge holding tank (3.65 KL) <strong>1.88</strong>, Treated water tank <strong>1.72</strong> and UF Treated water tank <strong>6.17</strong>, beside <strong>Total Inlet Flow</strong> <strong>3612.62 KL</strong> and <strong>Total Outlet Flow</strong> <strong>3309.03 KL</strong>.",
          voice: "Over three months, MBOX took in about three thousand six hundred kilolitres and sent out about three thousand three hundred. Water volume shows what each tank holds.",
        },
        {
          label: 'Quality', title: 'Quality under its limit',
          body: "<strong>Inlet and Outlet Water Quality</strong> charts <strong>Turbidity</strong> against its <strong>&lt; 5 NTU</strong> reference — here as a <strong>Bar Graph</strong>: every week stays under 5, peaking near <strong>2.8</strong> in August and ending at <strong>2.77</strong>. The <strong>Inlet &amp; Outlet pH</strong> (6.5–8.5) and <strong>Inlet &amp; Outlet TDS</strong> (&lt; 500 ppm) tiles show <strong>No Data Available</strong>.",
          voice: "Turbidity, shown here as bars, stays under its limit of five every week, ending at two point seven seven. The p H and T D S tiles have no data in this window.",
        },
        {
          label: 'Biology', title: 'Biology against its band',
          body: "<strong>Biological Process Health</strong> charts <strong>DO at aeration tank</strong> against its <strong>2–4 ppm</strong> reference, ending at <strong>1.58</strong>, beside <strong>VFD Frequency</strong> (<strong>35</strong>), <strong>Temperature</strong> (<strong>29.95</strong>) and <strong>Air demand</strong> (<strong>0</strong>). Below sit <strong>Sludge generation</strong> and the <strong>MBBR-1 SV-30</strong> sludge-settling tile, which shows <strong>No Data Available</strong>.",
          voice: "Biology charts aeration D O against its two to four p p m reference, ending at one point five eight, beside blower frequency, temperature and air demand.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> to compare every Amazon site. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemical stock. <strong>ScadaView – Amazon Workspace</strong> for the live process, and <strong>Amazon MBOX</strong> → <strong>Maintenance</strong> for upkeep. <strong>Amazon MBOX Analytics</strong> for flows, tanks, energy, every pump, quality and biology. Every page is one click away in the sidebar — open it from the <strong>menu icon</strong> at the top left.",
          voice: "Dashboard to compare your sites, tickets for what needs attention, inventory for stock, ScadaView live, and MBOX analytics for the detail. All of them sit in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'अमेज़न MBOX,<br><em>पूरी तस्वीर में आपका प्लांट।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — अमेज़न डैशबोर्ड, इन्वेंटरी, टिकट और अमेज़न MBOX का एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अमेज़न MBOX',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर पेज, एक मेन्यू दूर',
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> इसे खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong>, फिर हर साइट की एक एंट्री — अमेज़न लखनऊ, DED, DEL-5, DEL-2, DEL-4, ISK 3, AMD-2 और <strong>अमेज़न MBOX</strong>। <strong>अमेज़न MBOX</strong> खोलें, उसके <strong>मेंटेनेंस</strong> और <strong>अमेज़न MBOX एनालिटिक्स</strong> पेज के लिए।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन से। यह डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू, और हर अमेज़न साइट की एंट्री खोलता है। मेंटेनेंस और एनालिटिक्स के लिए अमेज़न MBOX खोलें।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>AI इनसाइट्स</strong> बटन, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की सीमा सभी विजेट चलाते हैं। रिफ्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'हर साइट एक मैप पर',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। <strong>डैशबोर्ड</strong> <strong>यूनिफ़ाइड – ड्रैग एंड ड्रॉप पेज</strong> पर खुलता है: एक <strong>मैप विजेट</strong> जो हर अमेज़न साइट को उसकी रीडिंग के साथ दिखाता है — बदली जा सकती है, यहाँ <strong>टर्बिडिटी</strong> — और साथ में <strong>मैनुअल टिकट</strong>, हर एक अपने विवरण, प्लांट और प्रकार के साथ, जैसे अमेज़न DEL-5 पर <em>EQT टैंक लेवल ऊँचा है (90% तक पहुँचा)</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। डैशबोर्ड हर अमेज़न साइट और उसकी रीडिंग के मैप पर खुलता है, साथ में साइटों पर उठाए गए मैनुअल टिकट।",
        },
        {
          label: 'एफ़िशिएंसी', title: 'प्लांट एफ़िशिएंसी, साइट दर साइट',
          body: "<strong>प्लांट एफ़िशिएंसी</strong> पिछले 24 घंटों के लिए हर साइट का एक गेज देती है: अमेज़न लखनऊ <strong>84.2%</strong> (<strong>18%</strong> नीचे), DEL-2 <strong>31.62</strong> और DEL-4 <strong>711.09</strong>; AMD-2 और ISK 3 <strong>NA</strong> दिखाते हैं। लखनऊ दो बार दिखता है, और <strong>अमेज़न MBOX</strong> का इस पंक्ति में कोई गेज नहीं है।",
          voice: "प्लांट एफ़िशिएंसी हर साइट को एक गेज देती है। लखनऊ चौरासी दशमलव दो प्रतिशत दिखाता है; इस पंक्ति में MBOX का कोई गेज नहीं है।",
        },
        {
          label: 'पानी', title: 'आने वाला पानी, जाने वाला पानी',
          body: "<strong>इनलेट और आउटलेट वॉटर</strong> हर साइट के KL और उसका बदलाव दिखाता है: <strong>अमेज़न MBOX</strong> में <strong>43.45 KL</strong> आया (<strong>9%</strong> ऊपर) और <strong>40.87</strong> बाहर गया (<strong>6%</strong> ऊपर)। DEL-5 <strong>72</strong> इन और <strong>71.2</strong> आउट, DEL-4 <strong>5.05</strong> इन और <strong>35.91</strong> आउट; ISK 3 और AMD-2 का इनलेट <strong>0</strong> है।",
          voice: "इनलेट और आउटलेट कार्ड हर साइट का पानी और उसका बदलाव दिखाते हैं। MBOX में तैंतालीस दशमलव चार पाँच किलोलीटर आया और चालीस दशमलव आठ सात बाहर गया।",
        },
        {
          label: 'टर्बिडिटी', title: 'बैंड के सामने टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> हर साइट की ट्रीटेड-वॉटर टर्बिडिटी (TWT-TUR) दिखाती है, स्वीकार्य बैंड के अंदर <strong>हरा</strong> और बाहर <strong>लाल</strong>। <strong>अमेज़न MBOX</strong> लगभग 0 पर रहता है, लाल में करीब <strong>9 NTU</strong> तक चढ़ता है, और <strong>4.27</strong> पर खत्म होता है; AMD-2 लगभग <strong>9.3</strong> पर लाल में ही रहता है। चार्ट पर होवर करें — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong> (टेबल या बार ग्राफ़), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>।",
          voice: "टर्बिडिटी चार्ट बैंड के अंदर हरे और बाहर लाल हैं। MBOX करीब नौ तक चढ़ा, फिर चार दशमलव दो सात पर लौट आया।",
        },
        {
          label: 'DO', title: 'एरेशन DO, हर साइट',
          body: "<strong>एरेशन DO</strong> हर साइट की घुली ऑक्सीजन साथ-साथ रखता है: <strong>अमेज़न MBOX</strong> <strong>1.05 ppm</strong>, DEL-4 <strong>1.06</strong>, DEL-5 <strong>1.4</strong>, AMD-2 <strong>1.88</strong>, लखनऊ <strong>0.1</strong> और DEL-2 <strong>9.7</strong>; DED और ISK 3 <strong>NA</strong> दिखाते हैं।",
          voice: "एरेशन D O हर साइट को साथ-साथ रखता है। MBOX एक दशमलव शून्य पाँच p p m पर है।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइट दर साइट',
          body: "<strong>टोटल एनर्जी कंज़म्प्शन</strong> हर साइट के kWh और बदलाव देता है: लखनऊ <strong>277.7</strong>, DEL-5 <strong>278.4</strong>, <strong>अमेज़न MBOX</strong> <strong>137.5</strong> (<strong>2%</strong> ऊपर), AMD-2 <strong>70.6</strong>, DEL-4 <strong>32</strong> और DEL-2 <strong>2.54</strong>; DED <strong>0</strong> और ISK 3 <strong>NA</strong> दिखाते हैं।",
          voice: "टोटल एनर्जी हर साइट की खपत दिखाती है। MBOX ने एक सौ सैंतीस दशमलव पाँच किलोवाट घंटे इस्तेमाल किए, दो प्रतिशत ज़्यादा।",
        },
        {
          label: 'प्रति KL', title: 'प्रति किलोलीटर ऊर्जा',
          body: "<strong>एनर्जी पर (KL)</strong> ऊर्जा को ट्रीटेड पानी से भाग देता है: <strong>अमेज़न MBOX</strong> <strong>5.96</strong>, DEL-5 <strong>11.78</strong>, लखनऊ <strong>4.8</strong> (<strong>11%</strong> नीचे) और DEL-4 <strong>1.22</strong>; DED, ISK 3 और AMD-2 <strong>NA</strong> दिखाते हैं।",
          voice: "प्रति किलोलीटर ऊर्जा बताती है कि हर साइट अपने पानी के लिए कितनी मेहनत करती है। MBOX पाँच दशमलव नौ छह दिखाता है।",
        },
        {
          label: 'संचयी', title: 'संचयी पानी, दिन भर',
          body: "<strong>टोटल इनलेट और आउटलेट वॉटर (KL)</strong> हर साइट का दिन भर का संचयी फ़्लो दिखाता है। <strong>अमेज़न MBOX</strong> का इनलेट और आउटलेट साथ-साथ <strong>43.45</strong> और <strong>40.87 KL</strong> तक चढ़ते हैं; बगल में AMD-2 का आउटलेट <strong>41.19</strong> तक पहुँचता है जबकि उसका इनलेट <strong>0</strong> पर रहता है।",
          voice: "संचयी चार्ट हर साइट को दिन भर दिखाते हैं। MBOX का इनलेट और आउटलेट साथ-साथ चढ़ते हैं, करीब तैंतालीस और इकतालीस किलोलीटर पर खत्म।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक, स्टोर दर स्टोर',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। <strong>इन्वेंटरी</strong> में <strong>ऑल स्टोर</strong> और हर साइट के स्टोर का टैब है, और हर साइट का एसेट टैब। <strong>अमेज़न MBOX</strong> पर आठ केमिकल — <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>पॉली</strong>, <strong>DAP</strong>, पॉली-कैटायनिक, हाइपो, HCL और कॉस्टिक — हर एक <strong>अमेज़न MBOX स्टोर</strong>, <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> खपत दिखाता है। चेतावनी आइकन उन आइटम पर है जिनका स्टॉक अभी दर्ज नहीं हुआ।",
          voice: "साइडबार से इन्वेंटरी खोलें। MBOX टैब पर आठ केमिकल अपना स्टॉक, पिछली खपत, और अपेक्षित के सामने वास्तविक खपत दिखाते हैं। चेतावनी उन आइटम पर है जिनका स्टॉक अभी भरना है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>टिकट</strong> <strong>46 खुले</strong> (2 क्रिटिकल, 42 ओवरड्यू, 41 एस्केलेटेड) और <strong>193 बंद</strong> गिनता है, कैटेगरी के हिसाब से — प्रोसेस, इलेक्ट्रिकल, एडमिन, लैब और अन्य। सबसे नया, <em>UF फ़ीड पंप ट्रिप हो रहा है</em>, <strong>अमेज़न MBOX</strong> पर है; हर टिकट अपने टैग, बनने का समय, कैटेगरी और प्लांट दिखाता है। <strong>नया टिकट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। टिकट सभी साइटों के खुले और बंद मुद्दे गिनता है। सबसे नया, UF फ़ीड पंप का ट्रिप, MBOX पर है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "MBOX का टिकट अपने टैग (<strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>), बनने का समय — <strong>24/11/2026 03:38 pm</strong> — प्लांट और <strong>समस्या</strong> के साथ खुलता है। <strong>हिस्ट्री</strong> हर कदम दर्ज करती है: समस्या 3:38 pm पर उठी और 4:08 pm पर ओवरड्यू हुई; पुरानी एंट्री दिखाती हैं कि यह लेवल 3 तक एस्केलेट हुआ और अपने आप रिज़ॉल्व हुआ। कमेंट जोड़ें, या <strong>रिज़ॉल्व</strong> करें।",
          voice: "हर टिकट समस्या और हर कदम का इतिहास रखता है — उठी, ओवरड्यू, एस्केलेट, रिज़ॉल्व। कमेंट करें, या रिज़ॉल्व करें।",
        },
        {
          label: 'एनालिटिक्स', title: 'MBOX का एनालिटिक्स पेज',
          body: "साइडबार से <strong>अमेज़न MBOX</strong> → <strong>अमेज़न MBOX एनालिटिक्स</strong> खोलें। यह <strong>वॉटर क्वांटिटी और उपलब्धता</strong> पर खुलता है: <strong>टैंक लेवल (%)</strong>, <strong>50 KLD</strong> प्लांट क्षमता के सामने <strong>इनलेट फ़्लो</strong> — दिन भर में <strong>43.45 KL</strong> — घंटेवार <strong>इनलेट फ़्लो (KL/ hr)</strong> जो <strong>1.91</strong> पर खत्म होता है, और <strong>आउटलेट फ़्लो</strong> <strong>40.54 KL</strong>।",
          voice: "साइडबार से अमेज़न MBOX, फिर उसका एनालिटिक्स पेज खोलें। यह टैंक लेवल, पचास K L D क्षमता के सामने इनलेट फ़्लो, और आउटलेट फ़्लो पर खुलता है।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, घंटा दर घंटा',
          body: "<strong>एनर्जी कंज़म्प्शन</strong> दिन भर में घंटा दर घंटा <strong>137.5</strong> तक चढ़ता है, और <strong>एनर्जी कंज़म्प्शन (KW)</strong> टाइल <strong>137.50</strong> दिखाती है। <strong>एनर्जी पर KL</strong> टाइल <strong>3.16</strong> दिखाती है।",
          voice: "ऊर्जा दिन भर चढ़कर एक सौ सैंतीस दशमलव पाँच तक पहुँचती है। प्रति किलोलीटर ऊर्जा तीन दशमलव एक छह है।",
        },
        {
          label: 'उपकरण', title: 'हर पंप, हर घंटा',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस और मेंटेनेंस</strong> <strong>इक्विपमेंट रनिंग आवर्स</strong> दिखाता है — रिएक्टर फ़ीड पंप-1 <strong>16.42</strong>, फ़िल्टर फ़ीड पंप-2 <strong>4.87</strong>, ब्लोअर-1 <strong>6.85</strong>, ब्लोअर-2 <strong>9.55</strong> — फिर <strong>बार स्क्रीन चोकिंग</strong>, <strong>रिएक्टर फ़ीड पंप</strong> और <strong>ब्लोअर</strong> के ऑन/ऑफ़ चार्ट, और आगे स्लज, फ़िल्टर फ़ीड, DMF और ACF प्रेशर, UF, UV और डोज़िंग पंप।",
          voice: "उपकरण सेक्शन हर पंप के रनिंग आवर्स दिखाता है, फिर हर पंप, ब्लोअर और वाल्व का ऑन-ऑफ़ चार्ट।",
        },
        {
          label: 'ट्रिप', title: 'ट्रिप एक नज़र में',
          body: "और नीचे, <strong>ऑटो मैनुअल स्टेटस [1= ऑटो]</strong> हर पंप, ब्लोअर और डोज़िंग लाइन को दिखाता है, और <strong>ट्रिप स्टेटस [1= ट्रिप]</strong> हर एक की सूची देता है — ब्लोअर, रिएक्टर फ़ीड, सेंट्रीफ़्यूज फ़ीड, फ़िल्टर फ़ीड, स्लज रीसर्कुलेशन और ट्रांसफ़र पंप — सब <strong>0.00</strong> पर, इस अवधि में कोई ट्रिप नहीं।",
          voice: "ऑटो मैनुअल स्टेटस और ट्रिप स्टेटस हर पंप और ब्लोअर को दिखाते हैं। इस अवधि में हर ट्रिप शून्य है।",
        },
        {
          label: 'टैंक लेवल', title: 'जो लाइनें चाहिए, वही चुनें',
          body: "<strong>टैंक लेवल</strong> बड़ा करें और लेजेंड पर क्लिक करके हर टैंक छिपाएँ या दिखाएँ। सब लाइनें चालू हों तो इक्वलाइज़ेशन टैंक-1 लगभग <strong>95%</strong> पर रहता है, और अल्ट्रा फ़िल्ट्रेशन ट्रीटेड वॉटर टैंक की लाइन दिन के ज़्यादातर समय लगभग <strong>−35%</strong> दिखाती है, फिर <strong>82.05</strong> पर उछलती है। यहाँ सिर्फ़ <strong>इक्वलाइज़ेशन टैंक-1</strong> (<strong>94.64%</strong>) और <strong>क्लोरीन कॉन्टैक्ट टैंक-1</strong> (<strong>44%</strong>) चालू हैं।",
          voice: "किसी भी चार्ट को बड़ा करें और लेजेंड पर क्लिक करके टैंक छिपाएँ या दिखाएँ। यहाँ सिर्फ़ इक्वलाइज़ेशन और क्लोरीन कॉन्टैक्ट टैंक बचे हैं, ताकि उनकी तुलना आसान हो।",
        },
        {
          label: 'चार्ट प्रकार', title: 'टेबल, बार या लाइन',
          body: "<strong>चार्ट चुनें</strong> विजेट का व्यू बदलता है। <strong>टेबल</strong> के रूप में टैंक लेवल दिखाता है: इक्वलाइज़ेशन टैंक-1 <strong>94.64</strong>, क्लोरीन कॉन्टैक्ट टैंक-1 <strong>44.00</strong>, ट्रीटेड वॉटर टैंक-1 <strong>22.87</strong>, स्लज होल्डिंग टैंक-1 <strong>51.49</strong> और अल्ट्रा फ़िल्ट्रेशन ट्रीटेड वॉटर टैंक <strong>82.05</strong>; <strong>बार ग्राफ़</strong> और <strong>लाइन ग्राफ़</strong> भी इसी तरह।",
          voice: "चार्ट चुनें किसी भी विजेट को टेबल, बार ग्राफ़ या लाइन ग्राफ़ बना देता है। टेबल में हर टैंक का ताज़ा लेवल एक नज़र में दिखता है।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "<strong>ग्रैन्युलैरिटी</strong> और रेंज ड्रॉपडाउन जल्दी चुनाव देते हैं — आज, कल, पिछले 3, 7, 10 या 30 दिन। कैलेंडर बटन पूरा पिकर खोलता है: <strong>पिछले 6 महीने</strong> तक के प्रीसेट या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong>। ग्रैन्युलैरिटी अवधि के अनुसार बदलती है — यहाँ चुने <strong>पिछले 3 महीने</strong> के लिए <strong>सप्ताह</strong> या <strong>महीने</strong>। <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है।",
          voice: "जल्दी चुनाव ड्रॉपडाउन में हैं; कैलेंडर पूरा रेंज पिकर खोलता है। प्रीसेट या कस्टम तारीखें, ग्रैन्युलैरिटी चुनें, और अप्लाई करें।",
        },
        {
          label: '3 महीने', title: 'तीन महीने, सप्ताह दर सप्ताह',
          body: "<strong>पिछले 3 महीने</strong> <strong>सप्ताह</strong> के हिसाब से चुनने पर हर चार्ट सप्ताह दर सप्ताह बनता है। <strong>टैंकों में पानी की मात्रा (KL)</strong> दिखाती है: इक्वलाइज़ेशन टैंक (24 KL) <strong>22.71</strong>, इक्वलाइज़ेशन टैंक (7.5 KL) <strong>3.30</strong>, स्लज होल्डिंग टैंक (3.65 KL) <strong>1.88</strong>, ट्रीटेड वॉटर टैंक <strong>1.72</strong> और UF ट्रीटेड वॉटर टैंक <strong>6.17</strong>, साथ में <strong>टोटल इनलेट फ़्लो</strong> <strong>3612.62 KL</strong> और <strong>टोटल आउटलेट फ़्लो</strong> <strong>3309.03 KL</strong>।",
          voice: "तीन महीनों में MBOX में लगभग छत्तीस सौ किलोलीटर आया और लगभग तैंतीस सौ बाहर गया। पानी की मात्रा बताती है कि हर टैंक में कितना है।",
        },
        {
          label: 'गुणवत्ता', title: 'सीमा के अंदर गुणवत्ता',
          body: "<strong>इनलेट और आउटलेट वॉटर क्वालिटी</strong> <strong>टर्बिडिटी</strong> को उसके <strong>&lt; 5 NTU</strong> रेफ़रेंस के सामने दिखाती है — यहाँ <strong>बार ग्राफ़</strong> में: हर सप्ताह 5 से नीचे, अगस्त में करीब <strong>2.8</strong> का शिखर और <strong>2.77</strong> पर अंत। <strong>इनलेट और आउटलेट pH</strong> (6.5–8.5) और <strong>इनलेट और आउटलेट TDS</strong> (&lt; 500 ppm) टाइल <strong>डेटा उपलब्ध नहीं</strong> दिखाती हैं।",
          voice: "टर्बिडिटी, यहाँ बार में, हर सप्ताह पाँच की सीमा से नीचे रहती है, और दो दशमलव सात सात पर खत्म होती है। p H और T D S टाइल में इस अवधि का डेटा नहीं है।",
        },
        {
          label: 'बायोलॉजी', title: 'बैंड के सामने बायोलॉजी',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टैंक पर DO</strong> को उसके <strong>2–4 ppm</strong> रेफ़रेंस के सामने दिखाता है, जो <strong>1.58</strong> पर खत्म होता है, साथ में <strong>VFD फ़्रीक्वेंसी</strong> (<strong>35</strong>), <strong>तापमान</strong> (<strong>29.95</strong>) और <strong>एयर डिमांड</strong> (<strong>0</strong>)। नीचे <strong>स्लज जनरेशन</strong> और <strong>MBBR-1 SV-30</strong> स्लज-सेटलिंग टाइल है, जो <strong>डेटा उपलब्ध नहीं</strong> दिखाती है।",
          voice: "बायोलॉजी एरेशन D O को उसके दो से चार p p m रेफ़रेंस के सामने दिखाती है, जो एक दशमलव पाँच आठ पर खत्म होता है, साथ में ब्लोअर फ़्रीक्वेंसी, तापमान और एयर डिमांड।",
        },
        {
          label: 'सारांश', title: 'किस काम के लिए कौन सा पेज',
          body: "हर अमेज़न साइट की तुलना के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। केमिकल स्टॉक के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong>, और रखरखाव के लिए <strong>अमेज़न MBOX</strong> → <strong>मेंटेनेंस</strong>। फ़्लो, टैंक, ऊर्जा, हर पंप, गुणवत्ता और बायोलॉजी के लिए <strong>अमेज़न MBOX एनालिटिक्स</strong>। हर पेज साइडबार में एक क्लिक दूर है — ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> से खोलें।",
          voice: "साइटों की तुलना के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए टिकट, स्टॉक के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और विस्तार के लिए MBOX एनालिटिक्स। ये सब साइडबार में हैं।",
        },
      ],
    },
    ta: {
      title: 'அமேசான் MBOX,<br><em>முழுப் படத்தில் உங்கள் ஆலை.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — அமேசான் டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள் மற்றும் அமேசான் MBOX அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · அமேசான் MBOX',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு பக்கமும், ஒரு மெனு தூரத்தில்',
          body: "எல்லாம் <strong>சைட்பார்</strong>-இல் தொடங்குகிறது. மேல் இடதுபுற <strong>மெனு ஐகான்</strong> அதைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>, பிறகு ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — அமேசான் லக்னோ, DED, DEL-5, DEL-2, DEL-4, ISK 3, AMD-2, <strong>அமேசான் MBOX</strong>. <strong>அமேசான் MBOX</strong>-ஐத் திறந்தால் அதன் <strong>மெயின்டனன்ஸ்</strong> மற்றும் <strong>அமேசான் MBOX அனலிட்டிக்ஸ்</strong> பக்கங்கள்.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேல் இடதுபுற மெனு ஐகானில். அது டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, ஒவ்வொரு அமேசான் தளத்துக்கும் ஒரு பதிவைத் திறக்கிறது. மெயின்டனன்ஸ், அனலிட்டிக்ஸுக்கு அமேசான் MBOX-ஐத் திறக்கவும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கத்</strong> தேர்வு, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong> மற்றும் <strong>தொடக்க</strong> / <strong>முடிவு</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>AI இன்சைட்ஸ்</strong> பொத்தான், <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "ஒவ்வொரு பக்கத்திலும், பக்கத் தேர்வு, கிரானுலாரிட்டி, தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'ஒரே வரைபடத்தில் எல்லா தளங்களும்',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong> பக்கத்தைத் திறக்கவும். <strong>டாஷ்போர்டு</strong> <strong>யூனிஃபைட் – டிராக் அண்ட் டிராப் பக்கத்தில்</strong> திறக்கிறது: ஒவ்வொரு அமேசான் தளத்தையும் அதன் அளவீட்டுடன் காட்டும் <strong>மேப் விட்ஜெட்</strong> — மாற்றலாம், இங்கே <strong>டர்பிடிட்டி</strong> — அருகில் <strong>மேனுவல் டிக்கெட்டுகள்</strong>, ஒவ்வொன்றும் விளக்கம், ஆலை, வகையுடன், உதா. அமேசான் DEL-5-இல் <em>EQT டேங்க் நிலை அதிகம் (90% எட்டியது)</em>.",
          voice: "சைட்பாரில் டாஷ்போர்டு பக்கத்தைத் திறக்கவும். டாஷ்போர்டு ஒவ்வொரு அமேசான் தளத்தின் அளவீட்டுடன் வரைபடத்தில் திறக்கிறது, அருகில் தளங்களில் எழுப்பப்பட்ட மேனுவல் டிக்கெட்டுகள்.",
        },
        {
          label: 'திறன்', title: 'ஆலைத் திறன், தளம் தளமாக',
          body: "<strong>பிளான்ட் எஃபிஷியன்சி</strong> கடந்த 24 மணிநேரத்துக்கு ஒவ்வொரு தளத்துக்கும் ஒரு கேஜ் தருகிறது: அமேசான் லக்னோ <strong>84.2%</strong> (<strong>18%</strong> குறைவு), DEL-2 <strong>31.62</strong>, DEL-4 <strong>711.09</strong>; AMD-2, ISK 3 <strong>NA</strong>. லக்னோ இருமுறை வருகிறது, இந்த வரிசையில் <strong>அமேசான் MBOX</strong>-க்கு கேஜ் இல்லை.",
          voice: "பிளான்ட் எஃபிஷியன்சி ஒவ்வொரு தளத்துக்கும் ஒரு கேஜ் தருகிறது. லக்னோ எண்பத்து நான்கு புள்ளி இரண்டு சதவீதம்; இந்த வரிசையில் MBOX-க்கு கேஜ் இல்லை.",
        },
        {
          label: 'நீர்', title: 'உள்ளே நீர், வெளியே நீர்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> ஒவ்வொரு தளத்தின் KL-ஐயும் அதன் மாற்றத்தையும் காட்டுகிறது: <strong>அமேசான் MBOX</strong> உள்ளே <strong>43.45 KL</strong> (<strong>9%</strong> உயர்வு), வெளியே <strong>40.87</strong> (<strong>6%</strong> உயர்வு). DEL-5 உள்ளே <strong>72</strong>, வெளியே <strong>71.2</strong>; DEL-4 உள்ளே <strong>5.05</strong>, வெளியே <strong>35.91</strong>; ISK 3, AMD-2 இன்லெட் <strong>0</strong>.",
          voice: "இன்லெட், அவுட்லெட் கார்டுகள் ஒவ்வொரு தளத்தின் நீரையும் மாற்றத்தையும் காட்டுகின்றன. MBOX உள்ளே நாற்பத்து மூன்று புள்ளி நான்கு ஐந்து கிலோலிட்டர், வெளியே நாற்பது புள்ளி எட்டு ஏழு.",
        },
        {
          label: 'கலங்கல்', title: 'பட்டைக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>டர்பிடிட்டி</strong> ஒவ்வொரு தளத்தின் சுத்திகரித்த நீர் கலங்கலை (TWT-TUR) காட்டுகிறது, ஏற்கத்தக்க பட்டைக்குள் <strong>பச்சை</strong>, வெளியே <strong>சிவப்பு</strong>. <strong>அமேசான் MBOX</strong> கிட்டத்தட்ட 0-இல் இருந்து, சிவப்பில் சுமார் <strong>9 NTU</strong> வரை ஏறி, <strong>4.27</strong>-இல் முடிகிறது; AMD-2 சுமார் <strong>9.3</strong>-இல் சிவப்பிலேயே உள்ளது. வரைபடத்தின் மேல் ஹோவர் செய்தால் <strong>டவுன்லோட்</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>சார்ட் தேர்வு</strong> (டேபிள் அல்லது பார் கிராஃப்), <strong>திருத்தம்</strong>, <strong>தகவல்</strong>.",
          voice: "டர்பிடிட்டி வரைபடங்கள் பட்டைக்குள் பச்சையாகவும் வெளியே சிவப்பாகவும் உள்ளன. MBOX சுமார் ஒன்பது வரை ஏறி, நான்கு புள்ளி இரண்டு ஏழுக்குத் திரும்பியது.",
        },
        {
          label: 'DO', title: 'ஏரேஷன் DO, ஒவ்வொரு தளமும்',
          body: "<strong>ஏரேஷன் DO</strong> ஒவ்வொரு தளத்தின் கரைந்த ஆக்சிஜனையும் அருகருகே வைக்கிறது: <strong>அமேசான் MBOX</strong> <strong>1.05 ppm</strong>, DEL-4 <strong>1.06</strong>, DEL-5 <strong>1.4</strong>, AMD-2 <strong>1.88</strong>, லக்னோ <strong>0.1</strong>, DEL-2 <strong>9.7</strong>; DED, ISK 3 <strong>NA</strong>.",
          voice: "ஏரேஷன் D O ஒவ்வொரு தளத்தையும் அருகருகே வைக்கிறது. MBOX ஒன்று புள்ளி பூஜ்யம் ஐந்து p p m-இல் உள்ளது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், தளம் தளமாக',
          body: "<strong>டோட்டல் எனர்ஜி கன்சம்ப்ஷன்</strong> ஒவ்வொரு தளத்தின் kWh-ஐயும் மாற்றத்தையும் தருகிறது: லக்னோ <strong>277.7</strong>, DEL-5 <strong>278.4</strong>, <strong>அமேசான் MBOX</strong> <strong>137.5</strong> (<strong>2%</strong> உயர்வு), AMD-2 <strong>70.6</strong>, DEL-4 <strong>32</strong>, DEL-2 <strong>2.54</strong>; DED <strong>0</strong>, ISK 3 <strong>NA</strong>.",
          voice: "டோட்டல் எனர்ஜி ஒவ்வொரு தளத்தின் நுகர்வையும் காட்டுகிறது. MBOX நூற்று முப்பத்தேழு புள்ளி ஐந்து கிலோவாட் மணிநேரம் பயன்படுத்தியது, இரண்டு சதவீதம் அதிகம்.",
        },
        {
          label: 'ஒரு KL-க்கு', title: 'ஒரு கிலோலிட்டருக்கு ஆற்றல்',
          body: "<strong>எனர்ஜி பெர் (KL)</strong> ஆற்றலைச் சுத்திகரித்த நீரால் வகுக்கிறது: <strong>அமேசான் MBOX</strong> <strong>5.96</strong>, DEL-5 <strong>11.78</strong>, லக்னோ <strong>4.8</strong> (<strong>11%</strong> குறைவு), DEL-4 <strong>1.22</strong>; DED, ISK 3, AMD-2 <strong>NA</strong>.",
          voice: "ஒரு கிலோலிட்டருக்கு ஆற்றல், ஒவ்வொரு தளமும் தன் நீருக்காக எவ்வளவு உழைக்கிறது என்று காட்டுகிறது. MBOX ஐந்து புள்ளி ஒன்பது ஆறு.",
        },
        {
          label: 'திரள்', title: 'நாள் முழுவதும் திரண்ட நீர்',
          body: "<strong>டோட்டல் இன்லெட் &amp; அவுட்லெட் வாட்டர் (KL)</strong> ஒவ்வொரு தளத்தின் நாள் முழுவதுமான திரண்ட ஓட்டத்தைக் காட்டுகிறது. <strong>அமேசான் MBOX</strong>-இன் இன்லெட்டும் அவுட்லெட்டும் சேர்ந்து <strong>43.45</strong>, <strong>40.87 KL</strong> வரை ஏறுகின்றன; அருகில் AMD-2-இன் அவுட்லெட் <strong>41.19</strong>-ஐ எட்டுகிறது, அதன் இன்லெட் <strong>0</strong>-இலேயே உள்ளது.",
          voice: "திரண்ட வரைபடங்கள் ஒவ்வொரு தளத்தையும் நாள் முழுவதும் பின்தொடர்கின்றன. MBOX-இன் இன்லெட்டும் அவுட்லெட்டும் சேர்ந்து ஏறி, சுமார் நாற்பத்து மூன்று, நாற்பத்து ஒன்று கிலோலிட்டரில் முடிகின்றன.",
        },
        {
          label: 'இன்வென்டரி', title: 'இருப்பு, ஸ்டோர் ஸ்டோராக',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong> பக்கத்தைத் திறக்கவும். <strong>இன்வென்டரி</strong>-இல் <strong>ஆல் ஸ்டோர்</strong>, ஒவ்வொரு தளத்தின் ஸ்டோருக்கும் ஒரு டேப், மேலும் ஒவ்வொரு தளத்துக்கும் ஒரு அசெட் டேப். <strong>அமேசான் MBOX</strong>-இல் எட்டு ரசாயனங்கள் — <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>பாலி</strong>, <strong>DAP</strong>, பாலி-கேட்டயானிக், ஹைப்போ, HCL, காஸ்டிக் — ஒவ்வொன்றும் <strong>அமேசான் MBOX ஸ்டோர்</strong>, <strong>கிடைக்கும் இருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்க்கப்பட்ட</strong> நுகர்வுக்கு எதிராக <strong>உண்மையான</strong> நுகர்வைக் காட்டுகிறது. இன்னும் இருப்பு பதியாத பொருட்களில் எச்சரிக்கை ஐகான்.",
          voice: "சைட்பாரில் இன்வென்டரி பக்கத்தைத் திறக்கவும். MBOX டேபில் எட்டு ரசாயனங்கள் இருப்பு, கடைசிப் பயன்பாடு, எதிர்பார்ப்புக்கு எதிரான உண்மையான நுகர்வைக் காட்டுகின்றன. இருப்பு நிரப்ப வேண்டியவற்றில் எச்சரிக்கை.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணப்பட்டு வரிசைப்படுத்தப்பட்டு',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong> பக்கத்தைத் திறக்கவும். <strong>டிக்கெட்டுகள்</strong> <strong>46 திறந்தவை</strong> (2 கிரிட்டிகல், 42 தாமதம், 41 எஸ்கலேட்டட்), <strong>193 மூடியவை</strong> என எண்ணுகிறது, வகைவாரியாக — புராசஸ், எலக்ட்ரிகல், அட்மின், லேப் மற்றும் பிற. புதியது, <em>UF ஃபீட் பம்ப் ட்ரிப் ஆகிறது</em>, <strong>அமேசான் MBOX</strong>-இல் உள்ளது; ஒவ்வொரு டிக்கெட்டும் டேக்குகள், உருவான நேரம், வகை, ஆலையைக் காட்டுகிறது. <strong>புதிய டிக்கெட் உருவாக்கு</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரில் டிக்கெட்டுகள் பக்கத்தைத் திறக்கவும். டிக்கெட்டுகள் எல்லா தளங்களின் திறந்த, மூடிய பிரச்சினைகளை எண்ணுகிறது. புதியது, UF ஃபீட் பம்ப் ட்ரிப், MBOX-இல் உள்ளது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "MBOX டிக்கெட் அதன் டேக்குகள் (<strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>), உருவான நேரம் — <strong>24/11/2026 03:38 pm</strong> — ஆலை, <strong>பிரச்சினை</strong> உடன் திறக்கிறது. <strong>ஹிஸ்டரி</strong> ஒவ்வொரு படியையும் பதிகிறது: பிரச்சினை 3:38 pm-இல் எழுந்தது, 4:08 pm-இல் தாமதம் எனக் குறிக்கப்பட்டது; பழைய பதிவுகள் அது லெவல் 3 வரை எஸ்கலேட் ஆகி தானாகத் தீர்ந்ததைக் காட்டுகின்றன. கருத்தைச் சேர்க்கவும், அல்லது <strong>ரிசால்வ்</strong> செய்யவும்.",
          voice: "ஒவ்வொரு டிக்கெட்டும் பிரச்சினையையும் ஒவ்வொரு படியின் வரலாற்றையும் வைத்திருக்கிறது — எழுந்தது, தாமதம், எஸ்கலேட், தீர்ந்தது. கருத்து சொல்லவும், அல்லது ரிசால்வ் செய்யவும்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'MBOX-இன் அனலிட்டிக்ஸ் பக்கம்',
          body: "சைட்பாரில் <strong>அமேசான் MBOX</strong> → <strong>அமேசான் MBOX அனலிட்டிக்ஸ்</strong> திறக்கவும். அது <strong>வாட்டர் குவான்டிட்டி அண்ட் அவைலபிலிட்டி</strong>-இல் திறக்கிறது: <strong>டேங்க் லெவல்ஸ் (%)</strong>, <strong>50 KLD</strong> ஆலைத் திறனுக்கு எதிராக <strong>இன்லெட் ஃப்ளோ</strong> — நாள் முழுவதும் <strong>43.45 KL</strong> — மணிநேர <strong>இன்லெட் ஃப்ளோ (KL/ hr)</strong> <strong>1.91</strong>-இல் முடிகிறது, <strong>அவுட்லெட் ஃப்ளோ</strong> <strong>40.54 KL</strong>.",
          voice: "சைட்பாரில் அமேசான் MBOX, பிறகு அதன் அனலிட்டிக்ஸ் பக்கத்தைத் திறக்கவும். அது டேங்க் லெவல்கள், ஐம்பது K L D திறனுக்கு எதிரான இன்லெட் ஃப்ளோ, அவுட்லெட் ஃப்ளோவில் திறக்கிறது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், மணிநேரம் மணிநேரமாக',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன்</strong> நாள் முழுவதும் மணிநேரம் மணிநேரமாக <strong>137.5</strong> வரை ஏறுகிறது, <strong>எனர்ஜி கன்சம்ப்ஷன் (KW)</strong> டைல் <strong>137.50</strong> காட்டுகிறது. <strong>எனர்ஜி பெர் KL</strong> டைல் <strong>3.16</strong>.",
          voice: "ஆற்றல் நாள் முழுவதும் ஏறி நூற்று முப்பத்தேழு புள்ளி ஐந்தை எட்டுகிறது. ஒரு கிலோலிட்டருக்கு ஆற்றல் மூன்று புள்ளி ஒன்று ஆறு.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு பம்பும், ஒவ்வொரு மணிநேரமும்',
          body: "<strong>எக்யூப்மென்ட் பர்ஃபார்மன்ஸ் அண்ட் மெயின்டனன்ஸ்</strong> <strong>எக்யூப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong> பட்டியலிடுகிறது — ரியாக்டர் ஃபீட் பம்ப்-1 <strong>16.42</strong>, ஃபில்டர் ஃபீட் பம்ப்-2 <strong>4.87</strong>, ப்ளோவர்-1 <strong>6.85</strong>, ப்ளோவர்-2 <strong>9.55</strong> — பிறகு <strong>பார் ஸ்கிரீன் சோக்கிங்</strong>, <strong>ரியாக்டர் ஃபீட் பம்ப்கள்</strong>, <strong>ப்ளோவர்கள்</strong> ஆன்/ஆஃப் வரைபடங்கள், தொடர்ந்து ஸ்லட்ஜ், ஃபில்டர் ஃபீட், DMF &amp; ACF அழுத்தம், UF, UV, டோசிங் பம்ப்கள்.",
          voice: "உபகரணப் பகுதி ஒவ்வொரு பம்பின் இயங்கும் மணிநேரங்களைக் காட்டுகிறது, பிறகு ஒவ்வொரு பம்ப், ப்ளோவர், வால்வுக்கும் ஆன்-ஆஃப் வரைபடம்.",
        },
        {
          label: 'ட்ரிப்', title: 'ஒரே பார்வையில் ட்ரிப்கள்',
          body: "மேலும் கீழே, <strong>ஆட்டோ மேனுவல் ஸ்டேட்டஸ் [1= ஆட்டோ]</strong> ஒவ்வொரு பம்ப், ப்ளோவர், டோசிங் வரியையும் பின்தொடர்கிறது, <strong>ட்ரிப் ஸ்டேட்டஸ் [1= ட்ரிப்]</strong> ஒவ்வொன்றையும் பட்டியலிடுகிறது — ப்ளோவர்கள், ரியாக்டர் ஃபீட், சென்ட்ரிஃப்யூஜ் ஃபீட், ஃபில்டர் ஃபீட், ஸ்லட்ஜ் ரீசர்குலேஷன், டிரான்ஸ்ஃபர் பம்ப்கள் — எல்லாம் <strong>0.00</strong>, இந்தக் காலத்தில் ட்ரிப் இல்லை.",
          voice: "ஆட்டோ மேனுவல் ஸ்டேட்டஸும் ட்ரிப் ஸ்டேட்டஸும் ஒவ்வொரு பம்பையும் ப்ளோவரையும் பின்தொடர்கின்றன. இந்தக் காலத்தில் எல்லா ட்ரிப்பும் பூஜ்யம்.",
        },
        {
          label: 'டேங்க் நிலை', title: 'வேண்டிய கோடுகளை மட்டும் தேர்வு செய்யவும்',
          body: "<strong>டேங்க் லெவல்ஸ்</strong>-ஐப் பெரிதாக்கி, லெஜெண்டைக் கிளிக் செய்து ஒவ்வொரு டேங்கையும் மறைக்கலாம் அல்லது காட்டலாம். எல்லாக் கோடுகளும் இருக்கும்போது ஈக்வலைசேஷன் டேங்க்-1 சுமார் <strong>95%</strong>-இல் உள்ளது, அல்ட்ரா ஃபில்ட்ரேஷன் ட்ரீட்டட் வாட்டர் டேங்க் கோடு நாளின் பெரும்பகுதி சுமார் <strong>−35%</strong> காட்டி, பிறகு <strong>82.05</strong>-க்குத் தாவுகிறது. இங்கே <strong>ஈக்வலைசேஷன் டேங்க்-1</strong> (<strong>94.64%</strong>), <strong>குளோரின் காண்டாக்ட் டேங்க்-1</strong> (<strong>44%</strong>) மட்டும் உள்ளன.",
          voice: "எந்த வரைபடத்தையும் பெரிதாக்கி, லெஜெண்டைக் கிளிக் செய்து டேங்கை மறைக்கலாம் அல்லது காட்டலாம். இங்கே ஈக்வலைசேஷன், குளோரின் காண்டாக்ட் டேங்க்குகள் மட்டும், ஒப்பிட எளிதாக.",
        },
        {
          label: 'சார்ட் வகை', title: 'டேபிள், பார் அல்லது லைன்',
          body: "<strong>சார்ட் தேர்வு</strong> விட்ஜெட்டின் காட்சியை மாற்றுகிறது. <strong>டேபிள்</strong>-ஆக, டேங்க் லெவல்ஸ் காட்டுகிறது: ஈக்வலைசேஷன் டேங்க்-1 <strong>94.64</strong>, குளோரின் காண்டாக்ட் டேங்க்-1 <strong>44.00</strong>, ட்ரீட்டட் வாட்டர் டேங்க்-1 <strong>22.87</strong>, ஸ்லட்ஜ் ஹோல்டிங் டேங்க்-1 <strong>51.49</strong>, அல்ட்ரா ஃபில்ட்ரேஷன் ட்ரீட்டட் வாட்டர் டேங்க் <strong>82.05</strong>; <strong>பார் கிராஃப்</strong>, <strong>லைன் கிராஃப்</strong> அதே வழியில்.",
          voice: "சார்ட் தேர்வு எந்த விட்ஜெட்டையும் டேபிள், பார் கிராஃப் அல்லது லைன் கிராஃபாக மாற்றுகிறது. டேபிளில் ஒவ்வொரு டேங்கின் சமீபத்திய நிலை ஒரே பார்வையில்.",
        },
        {
          label: 'காலம்', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "<strong>கிரானுலாரிட்டி</strong>, வரம்பு டிராப்டவுன்கள் விரைவுத் தேர்வுகள் தருகின்றன — இன்று, நேற்று, கடந்த 3, 7, 10 அல்லது 30 நாட்கள். காலண்டர் பொத்தான் முழுத் தேர்வியைத் திறக்கிறது: <strong>கடந்த 6 மாதங்கள்</strong> வரை முன்னமைவுகள் அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் பயன்படுத்த <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது — இங்கே தேர்ந்த <strong>கடந்த 3 மாதங்களுக்கு</strong> <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong>. <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
          voice: "விரைவுத் தேர்வுகள் டிராப்டவுன்களில் உள்ளன; காலண்டர் முழு வரம்புத் தேர்வியைத் திறக்கிறது. முன்னமைவு அல்லது கஸ்டம் தேதிகள், கிரானுலாரிட்டியைத் தேர்ந்து அப்ளை செய்யவும்.",
        },
        {
          label: '3 மாதங்கள்', title: 'மூன்று மாதங்கள், வாரம் வாரமாக',
          body: "<strong>கடந்த 3 மாதங்கள்</strong> <strong>வாரங்கள்</strong> அடிப்படையில், ஒவ்வொரு வரைபடமும் வாரம் வாரமாக மீண்டும் வரையப்படுகிறது. <strong>வாட்டர் வால்யூம் இன் டேங்க்ஸ் (KL)</strong> காட்டுகிறது: ஈக்வலைசேஷன் டேங்க் (24 KL) <strong>22.71</strong>, ஈக்வலைசேஷன் டேங்க் (7.5 KL) <strong>3.30</strong>, ஸ்லட்ஜ் ஹோல்டிங் டேங்க் (3.65 KL) <strong>1.88</strong>, ட்ரீட்டட் வாட்டர் டேங்க் <strong>1.72</strong>, UF ட்ரீட்டட் வாட்டர் டேங்க் <strong>6.17</strong>; அருகில் <strong>டோட்டல் இன்லெட் ஃப்ளோ</strong> <strong>3612.62 KL</strong>, <strong>டோட்டல் அவுட்லெட் ஃப்ளோ</strong> <strong>3309.03 KL</strong>.",
          voice: "மூன்று மாதங்களில் MBOX சுமார் மூவாயிரத்து அறுநூறு கிலோலிட்டர் உள்வாங்கி, சுமார் மூவாயிரத்து முந்நூறு வெளியேற்றியது. ஒவ்வொரு டேங்கிலும் எவ்வளவு நீர் என்று நீர் அளவு காட்டுகிறது.",
        },
        {
          label: 'தரம்', title: 'வரம்புக்குள் தரம்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர் குவாலிட்டி</strong> <strong>டர்பிடிட்டி</strong>-ஐ அதன் <strong>&lt; 5 NTU</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது — இங்கே <strong>பார் கிராஃப்</strong>-ஆக: ஒவ்வொரு வாரமும் 5-க்குக் கீழ், ஆகஸ்டில் சுமார் <strong>2.8</strong> உச்சம், <strong>2.77</strong>-இல் முடிவு. <strong>இன்லெட் &amp; அவுட்லெட் pH</strong> (6.5–8.5), <strong>இன்லெட் &amp; அவுட்லெட் TDS</strong> (&lt; 500 ppm) டைல்கள் <strong>தரவு இல்லை</strong> எனக் காட்டுகின்றன.",
          voice: "டர்பிடிட்டி, இங்கே பார்களாக, ஒவ்வொரு வாரமும் ஐந்து என்ற வரம்புக்குக் கீழ் இருந்து, இரண்டு புள்ளி ஏழு ஏழில் முடிகிறது. p H, T D S டைல்களில் இந்தக் காலத்துக்குத் தரவு இல்லை.",
        },
        {
          label: 'உயிரியல்', title: 'பட்டைக்கு எதிராக உயிரியல்',
          body: "<strong>பயாலஜிக்கல் புராசஸ் ஹெல்த்</strong> <strong>ஏரேஷன் டேங்க் DO</strong>-வை அதன் <strong>2–4 ppm</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது, <strong>1.58</strong>-இல் முடிகிறது; அருகில் <strong>VFD ஃப்ரீக்வென்சி</strong> (<strong>35</strong>), <strong>வெப்பநிலை</strong> (<strong>29.95</strong>), <strong>ஏர் டிமாண்ட்</strong> (<strong>0</strong>). கீழே <strong>ஸ்லட்ஜ் ஜெனரேஷன்</strong>, <strong>MBBR-1 SV-30</strong> ஸ்லட்ஜ்-செட்லிங் டைல், அது <strong>தரவு இல்லை</strong> எனக் காட்டுகிறது.",
          voice: "உயிரியல், ஏரேஷன் D O-வை அதன் இரண்டு முதல் நான்கு p p m குறிப்புக்கு எதிராகக் காட்டுகிறது, ஒன்று புள்ளி ஐந்து எட்டில் முடிகிறது; அருகில் ப்ளோவர் ஃப்ரீக்வென்சி, வெப்பநிலை, ஏர் டிமாண்ட்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஒவ்வொரு அமேசான் தளத்தையும் ஒப்பிட <strong>டாஷ்போர்டு</strong>. கவனம் தேவைப்படுவதற்கு <strong>டிக்கெட்டுகள்</strong>. ரசாயன இருப்புக்கு <strong>இன்வென்டரி</strong>. நேரடி செயல்முறைக்கு <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>, பராமரிப்புக்கு <strong>அமேசான் MBOX</strong> → <strong>மெயின்டனன்ஸ்</strong>. ஓட்டம், டேங்க், ஆற்றல், ஒவ்வொரு பம்ப், தரம், உயிரியலுக்கு <strong>அமேசான் MBOX அனலிட்டிக்ஸ்</strong>. ஒவ்வொரு பக்கமும் சைட்பாரில் ஒரு கிளிக் தூரம் — மேல் இடதுபுற <strong>மெனு ஐகான்</strong>-இலிருந்து திறக்கவும்.",
          voice: "தளங்களை ஒப்பிட டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு டிக்கெட்டுகள், இருப்புக்கு இன்வென்டரி, நேரடியாக ஸ்காடாவியூ, விவரத்துக்கு MBOX அனலிட்டிக்ஸ். இவை எல்லாம் சைட்பாரில் உள்ளன.",
        },
      ],
    },
    mr: {
      title: 'अमेझॉन MBOX,<br><em>संपूर्ण चित्रात तुमचा प्लांट.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — अमेझॉन डॅशबोर्ड, इन्व्हेंटरी, तिकिटे आणि अमेझॉन MBOX चे अ‍ॅनालिटिक्स पेज — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · अमेझॉन MBOX',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक पेज, एका मेन्यूवर',
          body: "सगळे काही <strong>साइडबार</strong>मधून सुरू होते. वर डावीकडील <strong>मेन्यू आयकॉन</strong> तो उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – अमेझॉन वर्कस्पेस</strong>, नंतर प्रत्येक साइटची एक एंट्री — अमेझॉन लखनौ, DED, DEL-5, DEL-2, DEL-4, ISK 3, AMD-2 आणि <strong>अमेझॉन MBOX</strong>. <strong>अमेझॉन MBOX</strong> उघडा, त्याच्या <strong>मेंटेनन्स</strong> आणि <strong>अमेझॉन MBOX अ‍ॅनालिटिक्स</strong> पेजसाठी.",
          voice: "सगळे काही साइडबारमधून सुरू होते, वर डावीकडील मेन्यू आयकॉनमधून. तो डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि प्रत्येक अमेझॉन साइटची एंट्री उघडतो. मेंटेनन्स आणि अ‍ॅनालिटिक्ससाठी अमेझॉन MBOX उघडा.",
        },
        {
          label: 'नियंत्रणे', title: 'प्रत्येक पेज चालवणारी नियंत्रणे',
          body: "प्रत्येक पेजवर एकच बार आहे: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — हे मिळून खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>AI इनसाइट्स</strong> बटण, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख कालावधी सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'एका नकाशावर प्रत्येक साइट',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. <strong>डॅशबोर्ड</strong> <strong>युनिफाइड – ड्रॅग अँड ड्रॉप पेज</strong>वर उघडतो: प्रत्येक अमेझॉन साइट तिच्या रीडिंगसह दाखवणारा <strong>मॅप विजेट</strong> — बदलता येतो, इथे <strong>टर्बिडिटी</strong> — आणि शेजारी <strong>मॅन्युअल तिकिटे</strong>, प्रत्येक वर्णन, प्लांट आणि प्रकारासह, उदा. अमेझॉन DEL-5 वर <em>EQT टँक लेव्हल जास्त आहे (90% गाठले)</em>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. डॅशबोर्ड प्रत्येक अमेझॉन साइट आणि तिच्या रीडिंगच्या नकाशावर उघडतो, शेजारी साइट्सवर उठवलेली मॅन्युअल तिकिटे.",
        },
        {
          label: 'कार्यक्षमता', title: 'प्लांट कार्यक्षमता, साइटनुसार',
          body: "<strong>प्लांट एफिशियन्सी</strong> मागील 24 तासांसाठी प्रत्येक साइटला एक गेज देते: अमेझॉन लखनौ <strong>84.2%</strong> (<strong>18%</strong> घट), DEL-2 <strong>31.62</strong> आणि DEL-4 <strong>711.09</strong>; AMD-2 आणि ISK 3 <strong>NA</strong> दाखवतात. लखनौ दोनदा दिसतो, आणि या ओळीत <strong>अमेझॉन MBOX</strong> चा गेज नाही.",
          voice: "प्लांट एफिशियन्सी प्रत्येक साइटला एक गेज देते. लखनौ चौऱ्याऐंशी पूर्णांक दोन टक्के दाखवतो; या ओळीत MBOX चा गेज नाही.",
        },
        {
          label: 'पाणी', title: 'येणारे पाणी, जाणारे पाणी',
          body: "<strong>इनलेट आणि आउटलेट वॉटर</strong> प्रत्येक साइटचे KL आणि त्याचा बदल दाखवते: <strong>अमेझॉन MBOX</strong> मध्ये <strong>43.45 KL</strong> आले (<strong>9%</strong> वाढ) आणि <strong>40.87</strong> बाहेर गेले (<strong>6%</strong> वाढ). DEL-5 <strong>72</strong> आत आणि <strong>71.2</strong> बाहेर, DEL-4 <strong>5.05</strong> आत आणि <strong>35.91</strong> बाहेर; ISK 3 आणि AMD-2 चे इनलेट <strong>0</strong>.",
          voice: "इनलेट आणि आउटलेट कार्डे प्रत्येक साइटचे पाणी आणि बदल दाखवतात. MBOX मध्ये त्रेचाळीस पूर्णांक चार पाच किलोलिटर आले आणि चाळीस पूर्णांक आठ सात बाहेर गेले.",
        },
        {
          label: 'टर्बिडिटी', title: 'बँडसमोर टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> प्रत्येक साइटची ट्रीटेड-वॉटर टर्बिडिटी (TWT-TUR) दाखवते, स्वीकार्य बँडच्या आत <strong>हिरवी</strong> आणि बाहेर <strong>लाल</strong>. <strong>अमेझॉन MBOX</strong> जवळपास 0 वर राहतो, लालमध्ये सुमारे <strong>9 NTU</strong> पर्यंत चढतो, आणि <strong>4.27</strong> वर संपतो; AMD-2 सुमारे <strong>9.3</strong> वर लालमध्येच राहतो. चार्टवर होव्हर करा — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong> (टेबल किंवा बार ग्राफ), <strong>एडिट</strong> आणि <strong>माहिती</strong>.",
          voice: "टर्बिडिटी चार्ट बँडच्या आत हिरवे आणि बाहेर लाल आहेत. MBOX सुमारे नऊपर्यंत चढला, मग चार पूर्णांक दोन सातवर परत आला.",
        },
        {
          label: 'DO', title: 'एरेशन DO, प्रत्येक साइट',
          body: "<strong>एरेशन DO</strong> प्रत्येक साइटचा विरघळलेला ऑक्सिजन शेजारी शेजारी ठेवतो: <strong>अमेझॉन MBOX</strong> <strong>1.05 ppm</strong>, DEL-4 <strong>1.06</strong>, DEL-5 <strong>1.4</strong>, AMD-2 <strong>1.88</strong>, लखनौ <strong>0.1</strong> आणि DEL-2 <strong>9.7</strong>; DED आणि ISK 3 <strong>NA</strong> दाखवतात.",
          voice: "एरेशन D O प्रत्येक साइट शेजारी शेजारी ठेवतो. MBOX एक पूर्णांक शून्य पाच p p m वर आहे.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइटनुसार',
          body: "<strong>टोटल एनर्जी कन्झम्प्शन</strong> प्रत्येक साइटचे kWh आणि बदल देते: लखनौ <strong>277.7</strong>, DEL-5 <strong>278.4</strong>, <strong>अमेझॉन MBOX</strong> <strong>137.5</strong> (<strong>2%</strong> वाढ), AMD-2 <strong>70.6</strong>, DEL-4 <strong>32</strong> आणि DEL-2 <strong>2.54</strong>; DED <strong>0</strong> आणि ISK 3 <strong>NA</strong>.",
          voice: "टोटल एनर्जी प्रत्येक साइटचा वापर दाखवते. MBOX ने एकशे सदतीस पूर्णांक पाच किलोवॉट तास वापरले, दोन टक्के जास्त.",
        },
        {
          label: 'प्रति KL', title: 'प्रति किलोलिटर ऊर्जा',
          body: "<strong>एनर्जी पर (KL)</strong> ऊर्जेला ट्रीटेड पाण्याने भागते: <strong>अमेझॉन MBOX</strong> <strong>5.96</strong>, DEL-5 <strong>11.78</strong>, लखनौ <strong>4.8</strong> (<strong>11%</strong> घट) आणि DEL-4 <strong>1.22</strong>; DED, ISK 3 आणि AMD-2 <strong>NA</strong>.",
          voice: "प्रति किलोलिटर ऊर्जा सांगते की प्रत्येक साइट आपल्या पाण्यासाठी किती मेहनत करते. MBOX पाच पूर्णांक नऊ सहा दाखवतो.",
        },
        {
          label: 'एकत्रित', title: 'दिवसभरातील एकत्रित पाणी',
          body: "<strong>टोटल इनलेट आणि आउटलेट वॉटर (KL)</strong> प्रत्येक साइटचा दिवसभराचा एकत्रित प्रवाह दाखवते. <strong>अमेझॉन MBOX</strong> चे इनलेट आणि आउटलेट एकत्र <strong>43.45</strong> आणि <strong>40.87 KL</strong> पर्यंत चढतात; शेजारी AMD-2 चे आउटलेट <strong>41.19</strong> पर्यंत पोहोचते तर त्याचे इनलेट <strong>0</strong> वरच राहते.",
          voice: "एकत्रित चार्ट प्रत्येक साइट दिवसभर दाखवतात. MBOX चे इनलेट आणि आउटलेट एकत्र चढतात, सुमारे त्रेचाळीस आणि एक्केचाळीस किलोलिटरवर संपतात.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'साठा, स्टोअरनुसार',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. <strong>इन्व्हेंटरी</strong>मध्ये <strong>ऑल स्टोअर</strong> आणि प्रत्येक साइटच्या स्टोअरचा टॅब आहे, आणि प्रत्येक साइटचा अ‍ॅसेट टॅब. <strong>अमेझॉन MBOX</strong> वर आठ रसायने — <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>पॉली</strong>, <strong>DAP</strong>, पॉली-कॅटायनिक, हायपो, HCL आणि कॉस्टिक — प्रत्येक <strong>अमेझॉन MBOX स्टोअर</strong>, <strong>उपलब्ध साठा</strong>, <strong>मागील वापर</strong>, आणि <strong>अपेक्षित</strong> विरुद्ध <strong>प्रत्यक्ष</strong> वापर दाखवते. चेतावणी आयकॉन ज्यांचा साठा अजून नोंदवला नाही त्या वस्तूंवर आहे.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. MBOX टॅबवर आठ रसायने त्यांचा साठा, मागील वापर, आणि अपेक्षित विरुद्ध प्रत्यक्ष वापर दाखवतात. चेतावण्या भरायच्या बाकी वस्तूंवर आहेत.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>तिकिटे</strong> <strong>46 उघडी</strong> (2 क्रिटिकल, 42 ओव्हरड्यू, 41 एस्केलेटेड) आणि <strong>193 बंद</strong> मोजते, श्रेणीनुसार — प्रोसेस, इलेक्ट्रिकल, अ‍ॅडमिन, लॅब आणि इतर. सर्वात नवे, <em>UF फीड पंप ट्रिप होत आहे</em>, <strong>अमेझॉन MBOX</strong> वर आहे; प्रत्येक तिकीट त्याचे टॅग, तयार झाल्याची वेळ, श्रेणी आणि प्लांट दाखवते. <strong>नवीन तिकीट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे सर्व साइट्सच्या उघड्या आणि बंद समस्या मोजते. सर्वात नवे, UF फीड पंपचे ट्रिप, MBOX वर आहे.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची पूर्ण कहाणी',
          body: "MBOX चे तिकीट त्याचे टॅग (<strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>), तयार झाल्याची वेळ — <strong>24/11/2026 03:38 pm</strong> — प्लांट आणि <strong>समस्या</strong> यांसह उघडते. <strong>हिस्ट्री</strong> प्रत्येक पायरी नोंदवते: समस्या 3:38 pm ला उद्भवली आणि 4:08 pm ला ओव्हरड्यू झाली; जुन्या नोंदी दाखवतात की ते लेव्हल 3 पर्यंत एस्केलेट झाले आणि आपोआप रिझॉल्व्ह झाले. कमेंट जोडा, किंवा <strong>रिझॉल्व्ह</strong> करा.",
          voice: "प्रत्येक तिकीट समस्या आणि प्रत्येक पायरीचा इतिहास ठेवते — उद्भवली, ओव्हरड्यू, एस्केलेट, रिझॉल्व्ह. कमेंट करा, किंवा रिझॉल्व्ह करा.",
        },
        {
          label: 'अ‍ॅनालिटिक्स', title: 'MBOX चे अ‍ॅनालिटिक्स पेज',
          body: "साइडबारमधून <strong>अमेझॉन MBOX</strong> → <strong>अमेझॉन MBOX अ‍ॅनालिटिक्स</strong> उघडा. ते <strong>वॉटर क्वांटिटी आणि उपलब्धता</strong>वर उघडते: <strong>टँक लेव्हल (%)</strong>, <strong>50 KLD</strong> प्लांट क्षमतेसमोर <strong>इनलेट फ्लो</strong> — दिवसभरात <strong>43.45 KL</strong> — तासागणिक <strong>इनलेट फ्लो (KL/ hr)</strong> जो <strong>1.91</strong> वर संपतो, आणि <strong>आउटलेट फ्लो</strong> <strong>40.54 KL</strong>.",
          voice: "साइडबारमधून अमेझॉन MBOX, मग त्याचे अ‍ॅनालिटिक्स पेज उघडा. ते टँक लेव्हल, पन्नास K L D क्षमतेसमोर इनलेट फ्लो, आणि आउटलेट फ्लोवर उघडते.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, तासागणिक',
          body: "<strong>एनर्जी कन्झम्प्शन</strong> दिवसभर तासागणिक <strong>137.5</strong> पर्यंत चढते, आणि <strong>एनर्जी कन्झम्प्शन (KW)</strong> टाइल <strong>137.50</strong> दाखवते. <strong>एनर्जी पर KL</strong> टाइल <strong>3.16</strong> दाखवते.",
          voice: "ऊर्जा दिवसभर चढून एकशे सदतीस पूर्णांक पाचपर्यंत पोहोचते. प्रति किलोलिटर ऊर्जा तीन पूर्णांक एक सहा आहे.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप, प्रत्येक तास',
          body: "<strong>इक्विपमेंट परफॉर्मन्स आणि मेंटेनन्स</strong> <strong>इक्विपमेंट रनिंग अवर्स</strong> दाखवते — रिअ‍ॅक्टर फीड पंप-1 <strong>16.42</strong>, फिल्टर फीड पंप-2 <strong>4.87</strong>, ब्लोअर-1 <strong>6.85</strong>, ब्लोअर-2 <strong>9.55</strong> — मग <strong>बार स्क्रीन चोकिंग</strong>, <strong>रिअ‍ॅक्टर फीड पंप</strong> आणि <strong>ब्लोअर</strong> यांचे ऑन/ऑफ चार्ट, आणि पुढे स्लज, फिल्टर फीड, DMF आणि ACF प्रेशर, UF, UV आणि डोसिंग पंप.",
          voice: "उपकरणे विभाग प्रत्येक पंपचे रनिंग अवर्स दाखवतो, मग प्रत्येक पंप, ब्लोअर आणि व्हॉल्व्हचा ऑन-ऑफ चार्ट.",
        },
        {
          label: 'ट्रिप', title: 'ट्रिप एका नजरेत',
          body: "आणखी खाली, <strong>ऑटो मॅन्युअल स्टेटस [1= ऑटो]</strong> प्रत्येक पंप, ब्लोअर आणि डोसिंग लाइनवर लक्ष ठेवते, आणि <strong>ट्रिप स्टेटस [1= ट्रिप]</strong> प्रत्येकाची यादी देते — ब्लोअर, रिअ‍ॅक्टर फीड, सेंट्रीफ्यूज फीड, फिल्टर फीड, स्लज रीसर्क्युलेशन आणि ट्रान्सफर पंप — सर्व <strong>0.00</strong> वर, या कालावधीत एकही ट्रिप नाही.",
          voice: "ऑटो मॅन्युअल स्टेटस आणि ट्रिप स्टेटस प्रत्येक पंप आणि ब्लोअरवर लक्ष ठेवतात. या कालावधीत प्रत्येक ट्रिप शून्य आहे.",
        },
        {
          label: 'टँक लेव्हल', title: 'हव्या त्याच रेषा निवडा',
          body: "<strong>टँक लेव्हल</strong> मोठे करा आणि लेजेंडवर क्लिक करून प्रत्येक टँक लपवा किंवा दाखवा. सर्व रेषा चालू असताना इक्वलायझेशन टँक-1 सुमारे <strong>95%</strong> वर राहतो, आणि अल्ट्रा फिल्ट्रेशन ट्रीटेड वॉटर टँकची रेषा दिवसाचा बहुतांश वेळ सुमारे <strong>−35%</strong> दाखवते, मग <strong>82.05</strong> वर उडी घेते. इथे फक्त <strong>इक्वलायझेशन टँक-1</strong> (<strong>94.64%</strong>) आणि <strong>क्लोरीन कॉन्टॅक्ट टँक-1</strong> (<strong>44%</strong>) चालू आहेत.",
          voice: "कोणताही चार्ट मोठा करा आणि लेजेंडवर क्लिक करून टँक लपवा किंवा दाखवा. इथे फक्त इक्वलायझेशन आणि क्लोरीन कॉन्टॅक्ट टँक उरले आहेत, म्हणजे तुलना सोपी होते.",
        },
        {
          label: 'चार्ट प्रकार', title: 'टेबल, बार किंवा लाइन',
          body: "<strong>चार्ट निवडा</strong> विजेटचे दृश्य बदलते. <strong>टेबल</strong> म्हणून टँक लेव्हल दाखवते: इक्वलायझेशन टँक-1 <strong>94.64</strong>, क्लोरीन कॉन्टॅक्ट टँक-1 <strong>44.00</strong>, ट्रीटेड वॉटर टँक-1 <strong>22.87</strong>, स्लज होल्डिंग टँक-1 <strong>51.49</strong> आणि अल्ट्रा फिल्ट्रेशन ट्रीटेड वॉटर टँक <strong>82.05</strong>; <strong>बार ग्राफ</strong> आणि <strong>लाइन ग्राफ</strong> याच प्रकारे.",
          voice: "चार्ट निवडा कोणतेही विजेट टेबल, बार ग्राफ किंवा लाइन ग्राफ बनवते. टेबलमध्ये प्रत्येक टँकची ताजी पातळी एका नजरेत दिसते.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<strong>ग्रॅन्युलॅरिटी</strong> आणि रेंज ड्रॉपडाउन झटपट पर्याय देतात — आज, काल, मागील 3, 7, 10 किंवा 30 दिवस. कॅलेंडर बटण पूर्ण पिकर उघडते: <strong>मागील 6 महिने</strong> पर्यंतचे प्रीसेट किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong>. ग्रॅन्युलॅरिटी कालावधीनुसार बदलते — इथे निवडलेल्या <strong>मागील 3 महिने</strong> साठी <strong>आठवडे</strong> किंवा <strong>महिने</strong>. <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते.",
          voice: "झटपट पर्याय ड्रॉपडाउनमध्ये आहेत; कॅलेंडर पूर्ण रेंज पिकर उघडते. प्रीसेट किंवा कस्टम तारखा, ग्रॅन्युलॅरिटी निवडा, आणि अप्लाय करा.",
        },
        {
          label: '3 महिने', title: 'तीन महिने, आठवड्यागणिक',
          body: "<strong>मागील 3 महिने</strong> <strong>आठवड्यांनुसार</strong> निवडल्यावर प्रत्येक चार्ट आठवड्यागणिक पुन्हा काढला जातो. <strong>टँकमधील पाण्याचे प्रमाण (KL)</strong> दाखवते: इक्वलायझेशन टँक (24 KL) <strong>22.71</strong>, इक्वलायझेशन टँक (7.5 KL) <strong>3.30</strong>, स्लज होल्डिंग टँक (3.65 KL) <strong>1.88</strong>, ट्रीटेड वॉटर टँक <strong>1.72</strong> आणि UF ट्रीटेड वॉटर टँक <strong>6.17</strong>, शेजारी <strong>टोटल इनलेट फ्लो</strong> <strong>3612.62 KL</strong> आणि <strong>टोटल आउटलेट फ्लो</strong> <strong>3309.03 KL</strong>.",
          voice: "तीन महिन्यांत MBOX मध्ये सुमारे छत्तीसशे किलोलिटर आले आणि सुमारे तेहतीसशे बाहेर गेले. पाण्याचे प्रमाण प्रत्येक टँकमध्ये किती आहे ते दाखवते.",
        },
        {
          label: 'गुणवत्ता', title: 'मर्यादेच्या आत गुणवत्ता',
          body: "<strong>इनलेट आणि आउटलेट वॉटर क्वालिटी</strong> <strong>टर्बिडिटी</strong> तिच्या <strong>&lt; 5 NTU</strong> संदर्भासमोर दाखवते — इथे <strong>बार ग्राफ</strong> म्हणून: प्रत्येक आठवडा 5 च्या खाली, ऑगस्टमध्ये सुमारे <strong>2.8</strong> चे शिखर आणि <strong>2.77</strong> वर शेवट. <strong>इनलेट आणि आउटलेट pH</strong> (6.5–8.5) आणि <strong>इनलेट आणि आउटलेट TDS</strong> (&lt; 500 ppm) टाइल <strong>डेटा उपलब्ध नाही</strong> दाखवतात.",
          voice: "टर्बिडिटी, इथे बारमध्ये, प्रत्येक आठवडा पाचच्या मर्यादेखाली राहते, आणि दोन पूर्णांक सात सातवर संपते. p H आणि T D S टाइलमध्ये या कालावधीचा डेटा नाही.",
        },
        {
          label: 'जीवशास्त्र', title: 'बँडसमोर जीवशास्त्र',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टँकमधील DO</strong> त्याच्या <strong>2–4 ppm</strong> संदर्भासमोर दाखवते, जो <strong>1.58</strong> वर संपतो, शेजारी <strong>VFD फ्रिक्वेन्सी</strong> (<strong>35</strong>), <strong>तापमान</strong> (<strong>29.95</strong>) आणि <strong>एअर डिमांड</strong> (<strong>0</strong>). खाली <strong>स्लज जनरेशन</strong> आणि <strong>MBBR-1 SV-30</strong> स्लज-सेटलिंग टाइल आहे, जी <strong>डेटा उपलब्ध नाही</strong> दाखवते.",
          voice: "जीवशास्त्र एरेशन D O त्याच्या दोन ते चार p p m संदर्भासमोर दाखवते, जो एक पूर्णांक पाच आठवर संपतो, शेजारी ब्लोअर फ्रिक्वेन्सी, तापमान आणि एअर डिमांड.",
        },
        {
          label: 'सारांश', title: 'कोणत्या कामासाठी कोणते पेज',
          body: "प्रत्येक अमेझॉन साइटची तुलना करण्यासाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. रसायनांच्या साठ्यासाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रक्रियेसाठी <strong>स्काडाव्ह्यू – अमेझॉन वर्कस्पेस</strong>, आणि देखभालीसाठी <strong>अमेझॉन MBOX</strong> → <strong>मेंटेनन्स</strong>. प्रवाह, टँक, ऊर्जा, प्रत्येक पंप, गुणवत्ता आणि जीवशास्त्रासाठी <strong>अमेझॉन MBOX अ‍ॅनालिटिक्स</strong>. प्रत्येक पेज साइडबारमध्ये एका क्लिकवर आहे — वर डावीकडील <strong>मेन्यू आयकॉन</strong>ने उघडा.",
          voice: "साइट्सची तुलना करण्यासाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी तिकिटे, साठ्यासाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि तपशिलासाठी MBOX अ‍ॅनालिटिक्स. हे सर्व साइडबारमध्ये आहेत.",
        },
      ],
    },
  },
};

export default lesson;
