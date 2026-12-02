import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amazon-amd-2-dashboard`;

/**
 * Demo — Amazon AMD-2, platform tour (hidden module-demos).
 *
 * Built from the 6:08 recording uploaded 2026-11-27 (Content Studio job
 * 0deee066, demo_style=overview, no notes). New demo — no earlier AMD-2 demo.
 *
 * The recording: the multi-site Amazon Dashboard scrolled top to bottom (Map
 * Widget and Tickets, Plant Efficiency gauges, Inlet and Outlet Water cards,
 * Turbidity charts with one expanded and the Table / Bar Graph chooser,
 * Aeration DO, Total Energy Consumption, Energy Per KL, Total Inlet & Outlet
 * Water charts) → side menu → Inventory (Amazon AMD-2 store + asset tabs) →
 * Chemical Logs → Tickets (counters, list, one AMD-2 ticket and its history)
 * → ScadaView – Amazon Workspace → the Amazon AMD-2 process → Amazon AMD-2
 * Analytics (Water Quantity and Availability, widget tools, Save Current
 * View, expanded Tank Levels with legend toggling, flows and Water Volume in
 * Tanks, ACF / UF outlet tiles, Inlet and Outlet Water Quality, Biological
 * Process Health, Energy Consumption, Equipment Performance and Maintenance
 * down to Trip Status, granularity + range picker incl. Last 6 Months / Weeks).
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo
 * on flat ground; cross-frame patches for the map marker, the expanded
 * turbidity chart, the range picker and the Chemical Logs menu icon; an
 * in-frame clone on the ScadaView canvas).
 *
 * Judgement calls:
 *  - The dashboard's page header is never on screen (the recording starts
 *    scrolled), so the controls step uses the identical bar on the AMD-2
 *    analytics page.
 *  - The dashboard is the all-Amazon view; the demo keeps every site's cards
 *    but calls out AMD-2's value on each (NA efficiency and energy per KL,
 *    0 KL inlet in the window — said plainly).
 *  - Table / Bar Graph chooser folded into the expanded-chart step.
 *  - The process diagram's labels are too small to read reliably, so the
 *    process step names the stages generally.
 *  - Lower equipment widgets (VFD, pressures, UF, UV, dosing, Trip Status) are
 *    named in the equipment step rather than given steps of their own.
 */
const lesson: Lesson = {
  id: 'demo-amazon-amd-2-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 11,
  estimatedMinutes: 4,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    map: `${BASE}/map.jpg`,
    efficiency: `${BASE}/efficiency.jpg`,
    inout: `${BASE}/inout.jpg`,
    turbidity: `${BASE}/turbidity.jpg`,
    expand: `${BASE}/expand.jpg`,
    aeration: `${BASE}/aeration.jpg`,
    energy: `${BASE}/energy.jpg`,
    perkl: `${BASE}/perkl.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    chemlogs: `${BASE}/chemlogs.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    summary: `${BASE}/summary.jpg`,
    tanks: `${BASE}/tanks.jpg`,
    volumes: `${BASE}/volumes.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
    amdenergy: `${BASE}/amdenergy.jpg`,
    equipment: `${BASE}/equipment.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every Amazon site, one menu',
      spotlight: { top: '8.5%', left: '0%', width: '15.8%', height: '88%' },
      cursor: [
        { at: 0, x: 5, y: 13.1 },
        { at: 0.15, x: 5, y: 19.9 },
        { at: 0.3, x: 5, y: 26.7 },
        { at: 0.45, x: 6, y: 35.4 },
        { at: 0.6, x: 6, y: 44 },
        { at: 0.8, x: 6, y: 85.2 },
        { at: 0.92, x: 13.6, y: 85.2 },
      ],
    },
    // S2 — page controls (AMD-2 analytics bar)
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '23%' },
      cursor: [
        { at: 0, x: 10.9, y: 25.5 },
        { at: 0.25, x: 47.7, y: 25.5 },
        { at: 0.38, x: 56.3, y: 25.5 },
        { at: 0.5, x: 69.1, y: 25.5 },
        { at: 0.6, x: 85.2, y: 25.5 },
        { at: 0.72, x: 80.9, y: 14.1 },
        { at: 0.82, x: 85.9, y: 14.1 },
        { at: 0.9, x: 90.9, y: 14.1 },
        { at: 0.97, x: 95.9, y: 14.1 },
      ],
    },
    // S3 — Map Widget and Manual Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'All your sites on a map',
      spotlight: { top: '14%', left: '1.5%', width: '97%', height: '70%' },
      cursor: [
        { at: 0, x: 27.3, y: 44.6 },
        { at: 0.12, x: 30.5, y: 47.3 },
        { at: 0.24, x: 24.1, y: 54.3 },
        { at: 0.36, x: 24.7, y: 60.5 },
        { at: 0.5, x: 42.6, y: 17.5 },
        { at: 0.68, x: 62.5, y: 51.8 },
        { at: 0.82, x: 78.1, y: 51.8 },
        { at: 0.94, x: 60.2, y: 80.1 },
      ],
    },
    // S4 — Plant Efficiency gauges
    {
      mode: 'detail', screenshot: 'efficiency', caption: 'Plant efficiency, side by side',
      spotlight: { top: '35%', left: '1.5%', width: '97%', height: '35%' },
      cursor: [
        { at: 0, x: 9.5, y: 51 },
        { at: 0.2, x: 25.7, y: 51 },
        { at: 0.38, x: 41.9, y: 51 },
        { at: 0.55, x: 58.1, y: 51 },
        { at: 0.72, x: 74.3, y: 51 },
        { at: 0.88, x: 25.7, y: 51 },
      ],
    },
    // S5 — Inlet and Outlet Water
    {
      mode: 'detail', screenshot: 'inout', caption: 'Water in, water out, every site',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 9.5, y: 22 },
        { at: 0.15, x: 41.9, y: 22 },
        { at: 0.28, x: 58.1, y: 22 },
        { at: 0.42, x: 9.5, y: 57 },
        { at: 0.55, x: 41.9, y: 57 },
        { at: 0.68, x: 58.1, y: 57 },
        { at: 0.8, x: 90.5, y: 57 },
        { at: 0.92, x: 25.7, y: 22 },
      ],
    },
    // S6 — Turbidity charts
    {
      mode: 'detail', screenshot: 'turbidity', caption: 'Turbidity against its band',
      spotlight: { top: '37%', left: '1.5%', width: '97%', height: '62%' },
      cursor: [
        { at: 0, x: 7.8, y: 40.8 },
        { at: 0.25, x: 26.6, y: 63 },
        { at: 0.55, x: 60.2, y: 59.2 },
        { at: 0.82, x: 82, y: 63 },
      ],
    },
    // S7 — expanded AMD-2 turbidity chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read any point',
      spotlight: { top: '14%', left: '5%', width: '90%', height: '71.5%' },
      cursor: [
        { at: 0, x: 35.2, y: 69.7 },
        { at: 0.3, x: 63.4, y: 36.2 },
        { at: 0.6, x: 89, y: 40.6 },
        { at: 0.8, x: 88.6, y: 16.7 },
        { at: 0.92, x: 94.2, y: 16.7 },
      ],
    },
    // S8 — Aeration DO
    {
      mode: 'detail', screenshot: 'aeration', caption: 'Oxygen in every aeration tank',
      spotlight: { top: '8%', left: '1.5%', width: '97%', height: '76%' },
      cursor: [
        { at: 0, x: 9.5, y: 28 },
        { at: 0.2, x: 41.9, y: 28 },
        { at: 0.4, x: 74.3, y: 28 },
        { at: 0.6, x: 9.5, y: 63.8 },
        { at: 0.8, x: 25.7, y: 63.8 },
      ],
    },
    // S9 — Total Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, site by site',
      spotlight: { top: '17.5%', left: '1.5%', width: '97%', height: '72%' },
      cursor: [
        { at: 0, x: 9.5, y: 33.3 },
        { at: 0.25, x: 41.9, y: 33.3 },
        { at: 0.5, x: 90.5, y: 33.3 },
        { at: 0.75, x: 9.5, y: 68.5 },
        { at: 0.9, x: 25.7, y: 68.5 },
      ],
    },
    // S10 — Energy Per KL + Total Inlet & Outlet Water charts
    {
      mode: 'detail', screenshot: 'perkl', caption: 'Energy per KL, and the flow behind it',
      spotlight: { top: '8%', left: '1.5%', width: '97%', height: '91%' },
      cursor: [
        { at: 0, x: 9.5, y: 19.2 },
        { at: 0.2, x: 58.1, y: 19.2 },
        { at: 0.4, x: 9.5, y: 54.4 },
        { at: 0.62, x: 33.6, y: 71.4 },
        { at: 0.85, x: 66, y: 71.4 },
      ],
    },
    // S11 — Inventory, Amazon AMD-2 tab
    {
      mode: 'detail', screenshot: 'inventory', caption: 'One store per site',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '90%' },
      cursor: [
        { at: 0, x: 58.2, y: 21.1 },
        { at: 0.2, x: 47.4, y: 29.1 },
        { at: 0.4, x: 4.7, y: 62.4 },
        { at: 0.6, x: 42, y: 52.6 },
        { at: 0.75, x: 70.3, y: 52.6 },
        { at: 0.88, x: 87.5, y: 52.6 },
      ],
    },
    // S12 — Chemical Logs
    {
      mode: 'detail', screenshot: 'chemlogs', caption: 'Every chemical movement',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '64%' },
      cursor: [
        { at: 0, x: 61.7, y: 18 },
        { at: 0.18, x: 38.3, y: 28.6 },
        { at: 0.32, x: 62.7, y: 28.6 },
        { at: 0.45, x: 87.1, y: 28.6 },
        { at: 0.6, x: 13.7, y: 39.3 },
        { at: 0.75, x: 13.7, y: 60.4 },
        { at: 0.88, x: 62.5, y: 49.8 },
      ],
    },
    // S13 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '89%' },
      cursor: [
        { at: 0, x: 14.1, y: 23.8 },
        { at: 0.18, x: 43.8, y: 23.8 },
        { at: 0.34, x: 66.4, y: 24.7 },
        { at: 0.5, x: 19.9, y: 41.8 },
        { at: 0.7, x: 23.9, y: 76.9 },
        { at: 0.9, x: 93.2, y: 14.1 },
      ],
    },
    // S14 — one AMD-2 ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '12%', left: '9.5%', width: '81%', height: '75.5%' },
      cursor: [
        { at: 0, x: 26.6, y: 17.7 },
        { at: 0.12, x: 30.5, y: 25 },
        { at: 0.25, x: 12.5, y: 35.9 },
        { at: 0.4, x: 17.2, y: 48 },
        { at: 0.55, x: 64.8, y: 51 },
        { at: 0.68, x: 64.8, y: 62 },
        { at: 0.8, x: 64.8, y: 71.4 },
        { at: 0.93, x: 87, y: 82 },
      ],
    },
    // S15 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Your sites, live',
      spotlight: { top: '8%', left: '1.5%', width: '97%', height: '91%' },
      cursor: [
        { at: 0, x: 14.5, y: 13.6 },
        { at: 0.15, x: 75, y: 13.6 },
        { at: 0.28, x: 83, y: 13.6 },
        { at: 0.45, x: 40.6, y: 37.4 },
        { at: 0.58, x: 57.7, y: 37.4 },
        { at: 0.7, x: 40.6, y: 57.8 },
        { at: 0.85, x: 57.7, y: 57.8 },
      ],
    },
    // S16 — Amazon AMD-2 process
    {
      mode: 'detail', screenshot: 'process', caption: 'The AMD-2 process, end to end',
      spotlight: { top: '9%', left: '1.5%', width: '97%', height: '90%' },
      cursor: [
        { at: 0, x: 19.9, y: 48.5 },
        { at: 0.15, x: 29.7, y: 49.3 },
        { at: 0.3, x: 43, y: 40.8 },
        { at: 0.45, x: 64.8, y: 42.5 },
        { at: 0.58, x: 78, y: 76.5 },
        { at: 0.72, x: 65.3, y: 18 },
        { at: 0.82, x: 71, y: 18 },
        { at: 0.92, x: 79.7, y: 18 },
      ],
    },
    // S17 — AMD-2 Analytics, Water Quantity and Availability + widget tools
    {
      mode: 'detail', screenshot: 'summary', caption: 'AMD-2 analytics, water first',
      spotlight: { top: '40%', left: '1.5%', width: '97%', height: '58%' },
      cursor: [
        { at: 0, x: 13.3, y: 64.6 },
        { at: 0.2, x: 46.1, y: 68 },
        { at: 0.38, x: 61.7, y: 66.3 },
        { at: 0.52, x: 93, y: 55.4 },
        { at: 0.68, x: 43.4, y: 43 },
        { at: 0.78, x: 44.9, y: 43 },
        { at: 0.9, x: 77.4, y: 94.6 },
      ],
    },
    // S18 — expanded Tank Levels
    {
      mode: 'detail', screenshot: 'tanks', caption: 'Five tanks on one chart',
      spotlight: { top: '14%', left: '5%', width: '90%', height: '71.5%' },
      cursor: [
        { at: 0, x: 19.9, y: 24.8 },
        { at: 0.15, x: 34, y: 24.8 },
        { at: 0.28, x: 47.7, y: 24.8 },
        { at: 0.4, x: 60.8, y: 24.8 },
        { at: 0.52, x: 74.2, y: 24.8 },
        { at: 0.68, x: 37.9, y: 61.2 },
        { at: 0.85, x: 91.8, y: 30.6 },
      ],
    },
    // S19 — flows, Water Volume in Tanks, ACF / UF outlet tiles
    {
      mode: 'detail', screenshot: 'volumes', caption: 'What each tank holds',
      spotlight: { top: '8%', left: '1.5%', width: '97%', height: '64%' },
      cursor: [
        { at: 0, x: 13.7, y: 20.4 },
        { at: 0.18, x: 37.5, y: 18.7 },
        { at: 0.35, x: 85.9, y: 10 },
        { at: 0.48, x: 85.9, y: 23 },
        { at: 0.6, x: 85.9, y: 36.2 },
        { at: 0.75, x: 7.4, y: 61.2 },
        { at: 0.88, x: 18.9, y: 61.2 },
      ],
    },
    // S20 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality, against the limit',
      spotlight: { top: '20%', left: '1.5%', width: '97%', height: '60%' },
      cursor: [
        { at: 0, x: 31.6, y: 55.8 },
        { at: 0.3, x: 59, y: 53.2 },
        { at: 0.55, x: 82, y: 39.5 },
        { at: 0.72, x: 82, y: 59.2 },
        { at: 0.88, x: 82, y: 72.1 },
      ],
    },
    // S21 — Biological Process Health
    {
      mode: 'detail', screenshot: 'bio', caption: 'How the biology is doing',
      spotlight: { top: '20%', left: '1.5%', width: '44%', height: '60%' },
      cursor: [
        { at: 0, x: 23.4, y: 46 },
        { at: 0.45, x: 38.3, y: 57.5 },
        { at: 0.8, x: 39, y: 29.6 },
      ],
    },
    // S22 — AMD-2 Energy Consumption
    {
      mode: 'detail', screenshot: 'amdenergy', caption: 'Energy, and energy per KL',
      spotlight: { top: '23%', left: '1.5%', width: '67%', height: '58%' },
      cursor: [
        { at: 0, x: 23.4, y: 51 },
        { at: 0.3, x: 40.6, y: 39 },
        { at: 0.6, x: 51.2, y: 41.7 },
        { at: 0.85, x: 62.7, y: 45 },
      ],
    },
    // S23 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'equipment', caption: 'Every machine, accounted for',
      spotlight: { top: '30%', left: '1.5%', width: '97%', height: '60%' },
      cursor: [
        { at: 0, x: 23.4, y: 46 },
        { at: 0.18, x: 23.4, y: 85 },
        { at: 0.38, x: 37.5, y: 64.6 },
        { at: 0.6, x: 67.2, y: 65.1 },
        { at: 0.82, x: 86, y: 64.6 },
      ],
    },
    // S24 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '5%', left: '14%', width: '72%', height: '86%' },
      cursor: [
        { at: 0, x: 52.5, y: 15.6 },
        { at: 0.15, x: 57, y: 22.3 },
        { at: 0.3, x: 20.7, y: 23.8 },
        { at: 0.42, x: 31.3, y: 30.8 },
        { at: 0.55, x: 23.4, y: 42.5 },
        { at: 0.68, x: 21.9, y: 64.6 },
        { at: 0.8, x: 50.8, y: 62.6 },
        { at: 0.93, x: 77.8, y: 85.5 },
      ],
    },
    // S25 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '8.5%', left: '0%', width: '15.8%', height: '88%' },
      cursor: [
        { at: 0, x: 5, y: 13.1 },
        { at: 0.2, x: 5, y: 26.7 },
        { at: 0.4, x: 5, y: 19.9 },
        { at: 0.6, x: 6, y: 35.4 },
        { at: 0.8, x: 6, y: 85.2 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amazon AMD-2,<br><em>your site, in depth.</em>',
      subtitle:
        'A quick tour of your platform — the all-sites dashboard, inventory, tickets, ScadaView and the Amazon AMD-2 analytics — and how to move between them.',
      chapter: 'Demo · Amazon AMD-2',
      steps: [
        {
          label: 'Navigate', title: 'Every Amazon site, one menu',
          body: "Tap the <strong>menu icon</strong> at the top left to open the <strong>sidebar</strong>: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Amazon Workspace</strong>, and one entry per site — <strong>Amazon Lucknow</strong>, <strong>DED</strong>, <strong>DEL-5</strong>, <strong>DEL-2</strong>, <strong>DEL-4</strong>, <strong>ISK 3</strong>, <strong>AMD-2</strong> and <strong>MBOX</strong> — each opening to its <strong>Analytics</strong> and <strong>Maintenance</strong> pages. A search box sits on top.",
          voice: "Tap the menu icon at the top left to open the sidebar: dashboard, inventory, tickets, ScadaView, and an entry for each Amazon site. Expand AMD-2 for its analytics and maintenance.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar — here on <strong>Amazon AMD-2 Analytics</strong>: the <strong>Page</strong> selector, <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>, and <strong>Save Current View</strong> keeps your choices.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets. Refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'All your sites on a map',
          body: "From the sidebar, open <strong>Dashboard</strong> — it opens on <strong>Map Widget and Tickets</strong>. The map pins every Amazon site with its reading — set here to <strong>Turbidity</strong>: <strong>12.8</strong>, <strong>4.0</strong>, <strong>9.3</strong>, <strong>0.4</strong>. Beside it, <strong>Manual Tickets</strong> lists each issue with its plant and type, like <em>Chlorine contact tank levels are high</em> at Amazon DEL-5.",
          voice: "From the sidebar, open the dashboard. It opens on a map of every Amazon site, coloured by turbidity, next to the manual tickets raised across them.",
        },
        {
          label: 'Efficiency', title: 'Plant efficiency, side by side',
          body: "<strong>Plant Efficiency</strong> gauges put the sites side by side for the last day: Amazon Lucknow <strong>177.22</strong> (up 82%), Amazon ISK 3 <strong>48.75</strong> (down 54%), Amazon DEL-2 <strong>74</strong> (up 27%). <strong>Amazon AMD-2</strong> and DEL-4 show <strong>NA</strong> — no reading in this window.",
          voice: "Plant efficiency gauges put every site side by side. AMD-2 shows N A here, as it had no reading in this window.",
        },
        {
          label: 'Water', title: 'Water in, water out, every site',
          body: "<strong>Inlet and Outlet Water</strong> cards give each site's kilolitres and the change from the last period: Lucknow inlet <strong>32.53 KL</strong>, DEL-2 <strong>7</strong> in and <strong>5.18</strong> out, ISK 3 <strong>26.85</strong> / <strong>13.09</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong>, MBOX <strong>12.18</strong> / <strong>41.04</strong>. <strong>Amazon AMD-2</strong>'s inlet reads <strong>0 KL</strong> in this window.",
          voice: "Inlet and outlet water cards cover each site with its change from the last period. AMD-2's inlet reads zero in this window.",
        },
        {
          label: 'Turbidity', title: 'Turbidity against its band',
          body: "<strong>Turbidity</strong> charts each site's <strong>Treated Water Turbidity (NTU)</strong>, shaded with its acceptable band — green inside, red outside. Amazon DEL-2 ends at <strong>23.93</strong> in the red, Amazon Lucknow sits at <strong>4.3</strong> in the green, and Amazon DED has no readings in the window.",
          voice: "Turbidity charts are shaded with their acceptable band — green inside it, red outside — so a site out of range stands out at once.",
        },
        {
          label: 'Zoom', title: 'Open a chart, read any point',
          body: "<strong>Expand</strong> any chart — here <strong>Amazon AMD-2</strong>'s treated water turbidity. Hover a point for its time, value and <strong>Aggregation Type</strong> (<em>27 Nov 01:47 pm · 9.34 · Raw</em>); the line holds between <strong>9.26</strong> and <strong>9.36 NTU</strong>, above its band, ending at <strong>9.33</strong>. Drag to zoom, <strong>Reset Zoom</strong> to return, and the widget menu switches it to a <strong>Table</strong> or <strong>Bar Graph</strong>.",
          voice: "Expand any chart to read each point. AMD-2's treated water turbidity sits around nine point three — above its band. The widget menu turns it into a table or bar graph.",
        },
        {
          label: 'Aeration', title: 'Oxygen in every aeration tank',
          body: "<strong>Aeration DO (PPM)</strong> shows dissolved oxygen per site: Lucknow <strong>0.1</strong>, DEL-5 <strong>1.85</strong>, DEL-4 <strong>1.22</strong>, DED <strong>NA</strong>, MBOX <strong>1.17</strong>, DEL-2 <strong>3.67</strong>, ISK 3 <strong>2.72</strong> and <strong>Amazon AMD-2</strong> <strong>1.14</strong>.",
          voice: "Aeration D O shows dissolved oxygen for every site — AMD-2 at one point one four p p m.",
        },
        {
          label: 'Energy', title: 'Energy, site by site',
          body: "<strong>Total Energy Consumption (KWH)</strong> for each site over the last day: Lucknow <strong>268.1</strong>, DEL-4 <strong>33.4</strong>, ISK 3 <strong>5.43</strong>, DEL-2 <strong>5.5</strong>, DED <strong>0</strong>, DEL-5 <strong>305.28</strong>, <strong>Amazon AMD-2</strong> <strong>69.2</strong> (up 1%) and MBOX <strong>133.4</strong>.",
          voice: "Total energy consumption lists every site's kilowatt hours — AMD-2 used sixty-nine point two in the last day.",
        },
        {
          label: 'Per KL', title: 'Energy per KL, and the flow behind it',
          body: "<strong>Energy Per (KL)</strong> compares efficiency: DEL-5 <strong>13.52</strong>, MBOX <strong>7.18</strong>, DEL-4 <strong>1.35</strong>, Lucknow <strong>8.24</strong>, ISK 3 <strong>5.43</strong>; AMD-2 shows <strong>NA</strong> with no inlet reading. <strong>Total Inlet &amp; Outlet Water (KL)</strong> charts follow — Lucknow <strong>34.47</strong> / <strong>32.53</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong> — and AMD-2's shows its outlet climbing to <strong>36.39</strong>.",
          voice: "Energy per kilolitre compares efficiency across sites, and the inlet and outlet charts show the flow behind it, site by site.",
        },
        {
          label: 'Inventory', title: 'One store per site',
          body: "From the sidebar, open <strong>Inventory</strong>. <strong>Inventory</strong> has a tab for each store and each site. Under <strong>Amazon AMD-2</strong> it lists the chemicals — <strong>Urea</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>PAC</strong>, <strong>Hypo</strong>, <strong>HCL</strong>, <strong>Caustic</strong> — and consumables like the pH and TDS kits and V-belt, each with <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> consumption. A warning icon flags items to check.",
          voice: "From the sidebar, open inventory. Inventory has a tab for each store and site. AMD-2 lists its chemicals and consumables, with stock and actual against expected use.",
        },
        {
          label: 'Chemical logs', title: 'Every chemical movement',
          body: "Opening an item leads to <strong>Chemical Logs</strong>: <strong>Current Balance</strong>, <strong>Current Month Usage</strong> and <strong>Last Month Usage</strong>, tabs for <strong>All Asset</strong> and <strong>Amazon AMD-2</strong>, a <strong>Date</strong> range (27 Oct – 27 Nov 2026), and filters for <strong>Remarks</strong> and <strong>Amount</strong>. No entries were recorded in this window.",
          voice: "Chemical logs show the balance and monthly usage, with every entry filterable by date, remark and amount.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>Tickets</strong> counts <strong>47 open</strong> (2 critical, 41 overdue, 40 escalated) and <strong>192 closed</strong>, split by category — Process, Electrical, Lab and more. Each ticket shows its tags (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), created time, category and plant — like <em>UF membrane is choked</em> at Amazon Lucknow. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open tickets. Tickets counts open and closed issues across every site by category. Each one shows its tags, its plant and its escalation level.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "An <strong>Amazon AMD-2</strong> ticket — tagged <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em> — opens with the <strong>Plant</strong>, the <strong>Problem</strong> (<em>ACF outlet water is turbid (&gt;5)</em>), description, equipment and category. The <strong>History</strong> records each event: the problem arising on Nov 22 at 2:37 pm, going overdue, and escalating. <strong>Resolve</strong> closes it.",
          voice: "This AMD-2 ticket flags turbid A C F outlet water. Its history records when it arose, went overdue and escalated. Resolve it here.",
        },
        {
          label: 'ScadaView', title: 'Your sites, live',
          body: "From the sidebar, open <strong>ScadaView – Amazon Workspace</strong>. <strong>ScadaView – Amazon Workspace</strong> shows <strong>Amazon Lucknow</strong>, <strong>DEL-5</strong>, <strong>DEL-4</strong>, <strong>AMD-2</strong> and <strong>DED</strong> on one <strong>LIVE</strong> canvas. Pick a time and press <strong>play</strong> to replay it; click a site to open its process.",
          voice: "From the sidebar, open ScadaView. ScadaView puts your Amazon sites on one live canvas. Click AMD-2 to open its process.",
        },
        {
          label: 'Process', title: 'The AMD-2 process, end to end',
          body: "<strong>Amazon AMD-2</strong> opens as a <strong>LIVE</strong> process diagram — from the screen chamber and equalization tank through the biological and filtration stages to the treated water tank and the UF system, with sludge handling below. Use <strong>Group Control</strong> and <strong>Unit Processes</strong>, <strong>Set as Default</strong>, and zoom bottom right.",
          voice: "AMD-2 opens as a live diagram of its whole process. Replay any moment, open group control or unit processes, and zoom in.",
        },
        {
          label: 'Analytics', title: 'AMD-2 analytics, water first',
          body: "In the sidebar, expand <strong>AMD-2</strong> and open <strong>Amazon AMD-2 Analytics</strong>. <strong>Amazon AMD-2 Analytics</strong> opens on <strong>Water Quantity and Availability</strong>: <strong>Collection tank WLC</strong> (low 0, high 1), <strong>Tank Levels (%)</strong>, the <strong>Inlet Flowmeter</strong> against the <strong>100 KLD</strong> capacity, and the <strong>Outlet Flow Meter</strong> at <strong>36.39 KL</strong>. Hover a widget for <strong>download</strong>, <strong>expand</strong>, <strong>choose chart</strong>, <strong>edit</strong> and <strong>info</strong>; <strong>Save</strong> or <strong>Save As</strong> keeps the view.",
          voice: "In the sidebar, expand AMD-2 and open its analytics. AMD-2's analytics page opens on water quantity — collection tank, tank levels, inlet and outlet meters. Hover any widget for its tools.",
        },
        {
          label: 'Tanks', title: 'Five tanks on one chart',
          body: "Expanded, <strong>Tank Levels (%)</strong> shows all five tanks: <strong>Chlorine Contact</strong> <strong>75.44</strong>, <strong>Equalization</strong> <strong>72.09</strong>, <strong>Sludge Holding</strong> <strong>32.95</strong>, <strong>UF Treated Water</strong> <strong>25.61</strong> and <strong>Treated Water</strong> <strong>15.89</strong>. Equalization swings the most — from about 75 down to 25 and back. Click a name in the legend to hide or show it.",
          voice: "Expanded, tank levels show all five tanks together. Click a name in the legend to show or hide it — equalization swings the most.",
        },
        {
          label: 'Volumes', title: 'What each tank holds',
          body: "Below, <strong>Outlet Flow</strong> (<strong>4.78 KL/hr</strong>), the <strong>UF Outlet Flowmeter</strong> (<strong>56.64</strong>) and <strong>Inlet Water</strong> charts sit beside <strong>Water Volume in Tanks</strong>: Equalization (40 KL) <strong>28.45</strong>, Sludge holding (3.3 KL) <strong>1.09</strong>, Chlorine Contact (5 KL) <strong>3.77</strong>, Treated Water (15.8 KL) <strong>2.64</strong>, UF Treated Water (70 KL) <strong>18.52</strong>. Tiles give <strong>ACF Outlet Water</strong> <strong>36.39 KL</strong> and <strong>UF Outlet</strong> <strong>56.64 KL</strong>.",
          voice: "Below, flow charts and a volume table show what each tank holds, with tiles for A C F and U F outlet water.",
        },
        {
          label: 'Quality', title: 'Quality, against the limit',
          body: "<strong>Inlet and Outlet Water Quality</strong> gives <strong>Treated Water Turbidity</strong> against its <strong>&lt; 5 NTU</strong> reference — <strong>9.33</strong> here — a <strong>Temperature</strong> chart ending at <strong>25.15 °C</strong>, and <strong>pH parameters</strong> (ref 6.5–7.5) for six points, which show <em>No Data Available</em> in this window.",
          voice: "Water quality shows turbidity against its five N T U reference — nine point three three here — with temperature and pH.",
        },
        {
          label: 'Biology', title: 'How the biology is doing',
          body: "<strong>Biological Process Health</strong> charts <strong>DO at PVA Tank</strong> against its <strong>2–4 ppm</strong> reference, shaded green inside and red outside. Through the day it hovers near the lower edge, ending at <strong>1.72 ppm</strong> — just below the band.",
          voice: "Biological health tracks D O in the P V A tank against its two to four p p m band — ending at one point seven two, just below it.",
        },
        {
          label: 'Energy', title: 'Energy, and energy per KL',
          body: "<strong>Energy Consumption (KW)</strong> builds through the day to <strong>69.3</strong>, with tiles for <strong>Energy per KL</strong> (<strong>2.57</strong>) and <strong>Total Energy Consumption</strong> (<strong>69.30</strong>).",
          voice: "Energy consumption builds through the day to sixty-nine point three, with energy per kilolitre at two point five seven.",
        },
        {
          label: 'Equipment', title: 'Every machine, accounted for',
          body: "<strong>Equipment Performance and Maintenance</strong> lists <strong>Equipment Running Hour</strong> (Reactor Feed Pump-1 <strong>2.95</strong>, Blower-1 <strong>12.02</strong>), on/off charts for the reactor feed pumps and <strong>Blowers</strong>, and <strong>Blower Header Pressure</strong> at <strong>0.42</strong> against its &lt; 0.75 kg/cm² reference. Further down: blower VFD frequency, filter feed and sludge recirculation pumps, MGF and ACF pressure, the UF feed pump, UF and MCF inlet pressure, UF CIP and backwash, UV system, NaOH dosing and <strong>Trip Status</strong>.",
          voice: "Equipment performance shows running hours, on-off status and pressures for every pump and blower, down to the trip status.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker offers <strong>Today</strong> through <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. <strong>Granularity</strong> follows the window — <strong>Hours</strong> or <strong>Days</strong> for short ranges, <strong>Weeks</strong> or <strong>Months</strong> for Last 6 Months — and <strong>Apply Selection</strong> redraws every chart.",
          voice: "Pick a preset or custom dates. Granularity follows the window, and apply selection redraws every chart.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> for every Amazon site at a glance. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> and <strong>Chemical Logs</strong> for stock. <strong>ScadaView</strong> for the live process. <strong>Amazon AMD-2</strong> <strong>Analytics</strong> for tank-by-tank, machine-by-machine detail. Every one opens from the sidebar: <strong>Dashboard</strong>, <strong>Tickets</strong>, <strong>Inventory</strong> (open an item for its <strong>Chemical Logs</strong>), <strong>ScadaView – Amazon Workspace</strong>, and <strong>AMD-2</strong> → <strong>Analytics</strong> or <strong>Maintenance</strong>.",
          voice: "Dashboard for every site at a glance, tickets for what needs attention, inventory for stock, ScadaView live, and analytics for AMD-2 in depth. Every one opens from the sidebar.",
        },
      ],
    },
    hi: {
      title: 'अमेज़न AMD-2,<br><em>आपकी साइट, गहराई से।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — सभी साइटों का डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और अमेज़न AMD-2 एनालिटिक्स — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अमेज़न AMD-2',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर अमेज़न साइट, एक मेन्यू',
          body: "ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> दबाकर <strong>साइडबार</strong> खोलें: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong>, और हर साइट की एक एंट्री — <strong>अमेज़न लखनऊ</strong>, <strong>DED</strong>, <strong>DEL-5</strong>, <strong>DEL-2</strong>, <strong>DEL-4</strong>, <strong>ISK 3</strong>, <strong>AMD-2</strong> और <strong>MBOX</strong> — जिसमें उसके <strong>एनालिटिक्स</strong> और <strong>मेंटेनेंस</strong> पेज हैं। ऊपर एक सर्च बॉक्स है।",
          voice: "ऊपर बाईं ओर मेन्यू आइकन दबाकर साइडबार खोलें — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू, और हर अमेज़न साइट की एंट्री। AMD-2 खोलें तो उसका एनालिटिक्स और मेंटेनेंस मिलता है।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है — यहाँ <strong>अमेज़न AMD-2 एनालिटिक्स</strong> पर: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं, और <strong>सेव करंट व्यू</strong> आपकी पसंद सहेजता है।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख सीमा सभी विजेट चलाते हैं। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'आपकी सभी साइटें, एक मैप पर',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। <strong>डैशबोर्ड</strong> <strong>मैप विजेट और टिकट</strong> से खुलता है। मैप हर अमेज़न साइट को उसकी रीडिंग के साथ दिखाता है — यहाँ <strong>टर्बिडिटी</strong>: <strong>12.8</strong>, <strong>4.0</strong>, <strong>9.3</strong>, <strong>0.4</strong>। बगल में <strong>मैनुअल टिकट</strong> हर समस्या उसके प्लांट और प्रकार के साथ दिखाता है, जैसे अमेज़न DEL-5 पर <em>क्लोरीन कॉन्टैक्ट टैंक का लेवल ऊँचा है</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। डैशबोर्ड हर अमेज़न साइट के मैप से खुलता है, टर्बिडिटी के रंग में, और साथ में सभी साइटों के मैनुअल टिकट।",
        },
        {
          label: 'दक्षता', title: 'प्लांट दक्षता, साथ-साथ',
          body: "<strong>प्लांट एफ़िशिएंसी</strong> गेज पिछले एक दिन के लिए साइटों को साथ रखते हैं: अमेज़न लखनऊ <strong>177.22</strong> (82% ऊपर), ISK 3 <strong>48.75</strong> (54% नीचे), DEL-2 <strong>74</strong> (27% ऊपर)। <strong>अमेज़न AMD-2</strong> और DEL-4 पर <strong>NA</strong> है — इस अवधि में कोई रीडिंग नहीं।",
          voice: "प्लांट दक्षता के गेज हर साइट को साथ दिखाते हैं। AMD-2 पर यहाँ एन ए है, क्योंकि इस अवधि में कोई रीडिंग नहीं थी।",
        },
        {
          label: 'पानी', title: 'आया पानी, गया पानी, हर साइट',
          body: "<strong>इनलेट और आउटलेट वॉटर</strong> कार्ड हर साइट के किलोलीटर और पिछली अवधि से बदलाव दिखाते हैं: लखनऊ इनलेट <strong>32.53 KL</strong>, DEL-2 <strong>7</strong> इन और <strong>5.18</strong> आउट, ISK 3 <strong>26.85</strong> / <strong>13.09</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong>, MBOX <strong>12.18</strong> / <strong>41.04</strong>। इस अवधि में <strong>अमेज़न AMD-2</strong> का इनलेट <strong>0 KL</strong> है।",
          voice: "इनलेट और आउटलेट वॉटर कार्ड हर साइट को पिछली अवधि से बदलाव के साथ दिखाते हैं। इस अवधि में AMD-2 का इनलेट शून्य है।",
        },
        {
          label: 'टर्बिडिटी', title: 'टर्बिडिटी, अपनी सीमा के सामने',
          body: "<strong>टर्बिडिटी</strong> हर साइट की <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> को स्वीकार्य बैंड के साथ दिखाती है — अंदर हरा, बाहर लाल। अमेज़न DEL-2 लाल में <strong>23.93</strong> पर खत्म होता है, लखनऊ हरे में <strong>4.3</strong> पर है, और DED में इस अवधि की कोई रीडिंग नहीं है।",
          voice: "टर्बिडिटी चार्ट स्वीकार्य बैंड से रंगे हैं — अंदर हरा, बाहर लाल — ताकि सीमा से बाहर की साइट तुरंत दिखे।",
        },
        {
          label: 'ज़ूम', title: 'चार्ट खोलें, हर बिंदु पढ़ें',
          body: "कोई भी चार्ट <strong>एक्सपैंड</strong> करें — यहाँ <strong>अमेज़न AMD-2</strong> की ट्रीटेड वॉटर टर्बिडिटी। किसी बिंदु पर होवर करें तो समय, मान और <strong>एग्रीगेशन टाइप</strong> दिखता है (<em>27 नवं 01:47 pm · 9.34 · Raw</em>); लाइन <strong>9.26</strong> से <strong>9.36 NTU</strong> के बीच, बैंड से ऊपर रहती है और <strong>9.33</strong> पर खत्म होती है। ज़ूम के लिए खींचें, <strong>रीसेट ज़ूम</strong> से लौटें; विजेट मेन्यू इसे <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> बना देता है।",
          voice: "कोई भी चार्ट खोलकर हर बिंदु पढ़ें। AMD-2 की ट्रीटेड वॉटर टर्बिडिटी लगभग नौ दशमलव तीन है — बैंड से ऊपर। विजेट मेन्यू इसे टेबल या बार ग्राफ़ बना देता है।",
        },
        {
          label: 'एरेशन', title: 'हर एरेशन टैंक में ऑक्सीजन',
          body: "<strong>एरेशन DO (PPM)</strong> हर साइट की घुली ऑक्सीजन दिखाता है: लखनऊ <strong>0.1</strong>, DEL-5 <strong>1.85</strong>, DEL-4 <strong>1.22</strong>, DED <strong>NA</strong>, MBOX <strong>1.17</strong>, DEL-2 <strong>3.67</strong>, ISK 3 <strong>2.72</strong> और <strong>अमेज़न AMD-2</strong> <strong>1.14</strong>।",
          voice: "एरेशन डी ओ हर साइट की घुली ऑक्सीजन दिखाता है — AMD-2 एक दशमलव एक चार पी पी एम पर।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइट दर साइट',
          body: "पिछले एक दिन में हर साइट की <strong>कुल ऊर्जा खपत (KWH)</strong>: लखनऊ <strong>268.1</strong>, DEL-4 <strong>33.4</strong>, ISK 3 <strong>5.43</strong>, DEL-2 <strong>5.5</strong>, DED <strong>0</strong>, DEL-5 <strong>305.28</strong>, <strong>अमेज़न AMD-2</strong> <strong>69.2</strong> (1% ऊपर) और MBOX <strong>133.4</strong>।",
          voice: "कुल ऊर्जा खपत हर साइट के किलोवाट घंटे दिखाती है — AMD-2 ने पिछले दिन उनहत्तर दशमलव दो इस्तेमाल किए।",
        },
        {
          label: 'प्रति KL', title: 'प्रति KL ऊर्जा, और उसके पीछे का प्रवाह',
          body: "<strong>एनर्जी पर (KL)</strong> दक्षता की तुलना करता है: DEL-5 <strong>13.52</strong>, MBOX <strong>7.18</strong>, DEL-4 <strong>1.35</strong>, लखनऊ <strong>8.24</strong>, ISK 3 <strong>5.43</strong>; इनलेट रीडिंग न होने से AMD-2 पर <strong>NA</strong>। फिर <strong>कुल इनलेट और आउटलेट वॉटर (KL)</strong> चार्ट — लखनऊ <strong>34.47</strong> / <strong>32.53</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong> — और AMD-2 का आउटलेट <strong>36.39</strong> तक बढ़ता है।",
          voice: "प्रति किलोलीटर ऊर्जा साइटों की दक्षता की तुलना करती है, और इनलेट-आउटलेट चार्ट हर साइट का प्रवाह दिखाते हैं।",
        },
        {
          label: 'इन्वेंटरी', title: 'हर साइट का अपना स्टोर',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। <strong>इन्वेंटरी</strong> में हर स्टोर और हर साइट का टैब है। <strong>अमेज़न AMD-2</strong> के अंदर केमिकल — <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>पॉली</strong>, <strong>PAC</strong>, <strong>हाइपो</strong>, <strong>HCL</strong>, <strong>कॉस्टिक</strong> — और pH व TDS किट तथा V-बेल्ट जैसे कंज़्यूमेबल हैं, हर एक के साथ <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> खपत। चेतावनी आइकन जाँचने लायक आइटम दिखाता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी में हर स्टोर और साइट का टैब है। AMD-2 अपने केमिकल और कंज़्यूमेबल, स्टॉक और अपेक्षित के सामने वास्तविक खपत के साथ दिखाता है।",
        },
        {
          label: 'केमिकल लॉग', title: 'हर केमिकल की आवाजाही',
          body: "किसी आइटम को खोलने पर <strong>केमिकल लॉग</strong> आता है: <strong>करंट बैलेंस</strong>, <strong>इस महीने की खपत</strong> और <strong>पिछले महीने की खपत</strong>, <strong>ऑल एसेट</strong> और <strong>अमेज़न AMD-2</strong> टैब, <strong>तारीख</strong> सीमा (27 अक्टू – 27 नवं 2026), और <strong>रिमार्क्स</strong> व <strong>अमाउंट</strong> फ़िल्टर। इस अवधि में कोई एंट्री नहीं थी।",
          voice: "केमिकल लॉग बैलेंस और महीने की खपत दिखाते हैं, और हर एंट्री तारीख, रिमार्क और मात्रा से फ़िल्टर होती है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>टिकट</strong> <strong>47 खुले</strong> (2 क्रिटिकल, 41 ओवरड्यू, 40 एस्केलेटेड) और <strong>192 बंद</strong> गिनता है, श्रेणी के अनुसार — प्रोसेस, इलेक्ट्रिकल, लैब और अन्य। हर टिकट में उसके टैग (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), बनने का समय, श्रेणी और प्लांट है — जैसे अमेज़न लखनऊ पर <em>UF मेम्ब्रेन चोक है</em>। <strong>क्रिएट न्यू टिकट</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। टिकट हर साइट की खुली और बंद समस्याएँ श्रेणी के अनुसार गिनता है। हर टिकट में उसके टैग, प्लांट और एस्केलेशन लेवल हैं।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "<strong>अमेज़न AMD-2</strong> का एक टिकट — <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em> — <strong>प्लांट</strong>, <strong>समस्या</strong> (<em>ACF आउटलेट पानी गंदला है (&gt;5)</em>), विवरण, उपकरण और श्रेणी के साथ खुलता है। <strong>हिस्ट्री</strong> हर घटना दर्ज करती है: 22 नवं 2:37 pm पर समस्या, फिर ओवरड्यू, फिर एस्केलेशन। <strong>रिज़ॉल्व</strong> इसे बंद करता है।",
          voice: "यह AMD-2 टिकट गंदले ए सी एफ आउटलेट पानी को दिखाता है। हिस्ट्री बताती है कब समस्या आई, ओवरड्यू हुई और एस्केलेट हुई। यहीं रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'आपकी साइटें, लाइव',
          body: "साइडबार से <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong> खोलें। <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong> <strong>अमेज़न लखनऊ</strong>, <strong>DEL-5</strong>, <strong>DEL-4</strong>, <strong>AMD-2</strong> और <strong>DED</strong> को एक <strong>LIVE</strong> कैनवस पर दिखाता है। समय चुनें और दोबारा देखने के लिए <strong>प्ले</strong> दबाएँ; किसी साइट पर क्लिक करके उसका प्रोसेस खोलें।",
          voice: "साइडबार से स्काडाव्यू खोलें। स्काडाव्यू आपकी अमेज़न साइटों को एक लाइव कैनवस पर रखता है। AMD-2 पर क्लिक करके उसका प्रोसेस खोलें।",
        },
        {
          label: 'प्रोसेस', title: 'AMD-2 का प्रोसेस, शुरू से अंत तक',
          body: "<strong>अमेज़न AMD-2</strong> एक <strong>LIVE</strong> प्रोसेस डायग्राम के रूप में खुलता है — स्क्रीन चैंबर और इक्वलाइज़ेशन टैंक से, बायोलॉजिकल और फ़िल्ट्रेशन चरणों से होकर, ट्रीटेड वॉटर टैंक और UF सिस्टम तक, नीचे स्लज हैंडलिंग के साथ। <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong>, <strong>सेट ऐज़ डिफ़ॉल्ट</strong> और नीचे दाईं ओर ज़ूम इस्तेमाल करें।",
          voice: "AMD-2 अपने पूरे प्रोसेस के लाइव डायग्राम के रूप में खुलता है। कोई भी पल दोबारा देखें, ग्रुप कंट्रोल या यूनिट प्रोसेस खोलें, और ज़ूम करें।",
        },
        {
          label: 'एनालिटिक्स', title: 'AMD-2 एनालिटिक्स, पहले पानी',
          body: "साइडबार में <strong>AMD-2</strong> खोलकर <strong>अमेज़न AMD-2 एनालिटिक्स</strong> चुनें। <strong>अमेज़न AMD-2 एनालिटिक्स</strong> <strong>वॉटर क्वांटिटी एंड अवेलेबिलिटी</strong> से खुलता है: <strong>कलेक्शन टैंक WLC</strong> (लो 0, हाई 1), <strong>टैंक लेवल (%)</strong>, <strong>100 KLD</strong> क्षमता के सामने <strong>इनलेट फ़्लोमीटर</strong>, और <strong>36.39 KL</strong> पर <strong>आउटलेट फ़्लो मीटर</strong>। किसी विजेट पर होवर करें — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong>; <strong>सेव</strong> या <strong>सेव ऐज़</strong> व्यू सहेजता है।",
          voice: "साइडबार में AMD-2 खोलकर उसका एनालिटिक्स चुनें। AMD-2 का एनालिटिक्स पेज पानी की मात्रा से खुलता है — कलेक्शन टैंक, टैंक लेवल, इनलेट और आउटलेट मीटर। किसी भी विजेट पर होवर करें तो उसके टूल दिखते हैं।",
        },
        {
          label: 'टैंक', title: 'पाँच टैंक, एक चार्ट',
          body: "एक्सपैंड करने पर <strong>टैंक लेवल (%)</strong> पाँचों टैंक दिखाता है: <strong>क्लोरीन कॉन्टैक्ट</strong> <strong>75.44</strong>, <strong>इक्वलाइज़ेशन</strong> <strong>72.09</strong>, <strong>स्लज होल्डिंग</strong> <strong>32.95</strong>, <strong>UF ट्रीटेड वॉटर</strong> <strong>25.61</strong> और <strong>ट्रीटेड वॉटर</strong> <strong>15.89</strong>। इक्वलाइज़ेशन सबसे ज़्यादा घटता-बढ़ता है — लगभग 75 से 25 तक और वापस। लेजेंड में नाम पर क्लिक करके उसे छिपाएँ या दिखाएँ।",
          voice: "एक्सपैंड करने पर टैंक लेवल पाँचों टैंक साथ दिखाता है। लेजेंड में नाम पर क्लिक करके छिपाएँ या दिखाएँ — इक्वलाइज़ेशन सबसे ज़्यादा बदलता है।",
        },
        {
          label: 'वॉल्यूम', title: 'हर टैंक में कितना',
          body: "नीचे <strong>आउटलेट फ़्लो</strong> (<strong>4.78 KL/hr</strong>), <strong>UF आउटलेट फ़्लोमीटर</strong> (<strong>56.64</strong>) और <strong>इनलेट वॉटर</strong> चार्ट के साथ <strong>टैंकों में पानी की मात्रा</strong>: इक्वलाइज़ेशन (40 KL) <strong>28.45</strong>, स्लज होल्डिंग (3.3 KL) <strong>1.09</strong>, क्लोरीन कॉन्टैक्ट (5 KL) <strong>3.77</strong>, ट्रीटेड वॉटर (15.8 KL) <strong>2.64</strong>, UF ट्रीटेड वॉटर (70 KL) <strong>18.52</strong>। टाइल <strong>ACF आउटलेट वॉटर</strong> <strong>36.39 KL</strong> और <strong>UF आउटलेट</strong> <strong>56.64 KL</strong> दिखाती हैं।",
          voice: "नीचे फ़्लो चार्ट और वॉल्यूम टेबल बताती है कि हर टैंक में कितना पानी है, और ए सी एफ व यू एफ आउटलेट की टाइल भी।",
        },
        {
          label: 'गुणवत्ता', title: 'गुणवत्ता, सीमा के सामने',
          body: "<strong>इनलेट और आउटलेट वॉटर क्वालिटी</strong> में <strong>ट्रीटेड वॉटर टर्बिडिटी</strong> उसके <strong>&lt; 5 NTU</strong> संदर्भ के सामने है — यहाँ <strong>9.33</strong> — एक <strong>तापमान</strong> चार्ट जो <strong>25.15 °C</strong> पर खत्म होता है, और छह बिंदुओं के <strong>pH पैरामीटर</strong> (संदर्भ 6.5–7.5), जिनमें इस अवधि में <em>No Data Available</em> है।",
          voice: "पानी की गुणवत्ता टर्बिडिटी को पाँच एन टी यू के संदर्भ के सामने दिखाती है — यहाँ नौ दशमलव तीन तीन — साथ में तापमान और पीएच।",
        },
        {
          label: 'बायोलॉजी', title: 'बायोलॉजी कैसी चल रही है',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>PVA टैंक के DO</strong> को उसके <strong>2–4 ppm</strong> संदर्भ के सामने दिखाता है, अंदर हरा और बाहर लाल। दिन भर यह निचले किनारे के पास रहता है और <strong>1.72 ppm</strong> पर खत्म होता है — बैंड से थोड़ा नीचे।",
          voice: "बायोलॉजिकल हेल्थ पी वी ए टैंक के डी ओ को दो से चार पी पी एम के बैंड के सामने दिखाता है — एक दशमलव सात दो पर खत्म, बैंड से थोड़ा नीचे।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कंज़म्प्शन (KW)</strong> दिन भर में बढ़कर <strong>69.3</strong> तक पहुँचता है, साथ में <strong>प्रति KL ऊर्जा</strong> (<strong>2.57</strong>) और <strong>कुल ऊर्जा खपत</strong> (<strong>69.30</strong>) की टाइल।",
          voice: "ऊर्जा खपत दिन भर में बढ़कर उनहत्तर दशमलव तीन तक जाती है, और प्रति किलोलीटर ऊर्जा दो दशमलव पाँच सात है।",
        },
        {
          label: 'उपकरण', title: 'हर मशीन का हिसाब',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस एंड मेंटेनेंस</strong> में <strong>उपकरण चलने के घंटे</strong> (रिएक्टर फ़ीड पंप-1 <strong>2.95</strong>, ब्लोअर-1 <strong>12.02</strong>), रिएक्टर फ़ीड पंप और <strong>ब्लोअर</strong> के ऑन/ऑफ़ चार्ट, और &lt; 0.75 kg/cm² संदर्भ के सामने <strong>ब्लोअर हेडर प्रेशर</strong> <strong>0.42</strong> है। आगे: ब्लोअर VFD फ़्रीक्वेंसी, फ़िल्टर फ़ीड और स्लज रीसर्कुलेशन पंप, MGF और ACF प्रेशर, UF फ़ीड पंप, UF और MCF इनलेट प्रेशर, UF CIP और बैकवॉश, UV सिस्टम, NaOH डोज़िंग और <strong>ट्रिप स्टेटस</strong>।",
          voice: "उपकरण प्रदर्शन हर पंप और ब्लोअर के चलने के घंटे, ऑन-ऑफ़ स्टेटस और प्रेशर दिखाता है, ट्रिप स्टेटस तक।",
        },
        {
          label: 'सीमा', title: 'कोई भी अवधि, कोई भी स्तर',
          body: "रेंज पिकर <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ के एक समय-स्लॉट को दोहराने के लिए <strong>स्मार्ट आवर्स</strong> देता है। <strong>ग्रैन्युलैरिटी</strong> अवधि के साथ बदलती है — छोटी अवधि में <strong>घंटे</strong> या <strong>दिन</strong>, पिछले 6 महीने में <strong>सप्ताह</strong> या <strong>महीने</strong> — और <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है।",
          voice: "कोई प्रीसेट या कस्टम तारीखें चुनें। ग्रैन्युलैरिटी अवधि के साथ बदलती है, और अप्लाई सिलेक्शन हर चार्ट दोबारा बनाता है।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "हर अमेज़न साइट की झलक के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। स्टॉक के लिए <strong>इन्वेंटरी</strong> और <strong>केमिकल लॉग</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। टैंक-दर-टैंक, मशीन-दर-मशीन जानकारी के लिए <strong>अमेज़न AMD-2</strong> <strong>एनालिटिक्स</strong>। ये सभी साइडबार से खुलते हैं: <strong>डैशबोर्ड</strong>, <strong>टिकट</strong>, <strong>इन्वेंटरी</strong> (किसी आइटम को खोलें तो <strong>केमिकल लॉग</strong>), <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong>, और <strong>AMD-2</strong> → <strong>एनालिटिक्स</strong> या <strong>मेंटेनेंस</strong>।",
          voice: "हर साइट की झलक के लिए डैशबोर्ड, ज़रूरी बातों के लिए टिकट, स्टॉक के लिए इन्वेंटरी, लाइव स्काडाव्यू, और गहराई के लिए AMD-2 एनालिटिक्स। ये सभी साइडबार से खुलते हैं।",
        },
      ],
    },
    ta: {
      title: 'அமேசான் AMD-2,<br><em>உங்கள் தளம், ஆழமாக.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — அனைத்து தளங்களின் டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் அமேசான் AMD-2 அனலிட்டிக்ஸ் — அவற்றுக்கிடையே எப்படிச் செல்வது.',
      chapter: 'டெமோ · அமேசான் AMD-2',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு அமேசான் தளமும், ஒரே மெனுவில்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகானை</strong> அழுத்தி <strong>சைட்பாரைத்</strong> திறக்கவும்: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>, மற்றும் ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — <strong>அமேசான் லக்னோ</strong>, <strong>DED</strong>, <strong>DEL-5</strong>, <strong>DEL-2</strong>, <strong>DEL-4</strong>, <strong>ISK 3</strong>, <strong>AMD-2</strong>, <strong>MBOX</strong> — ஒவ்வொன்றும் அதன் <strong>அனலிட்டிக்ஸ்</strong> மற்றும் <strong>மெயின்டெனன்ஸ்</strong> பக்கங்களுக்கு. மேலே ஒரு தேடல் பெட்டி உள்ளது.",
          voice: "மேல் இடதுபுறம் உள்ள மெனு ஐகானை அழுத்தி சைட்பாரைத் திறக்கவும் — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, மற்றும் ஒவ்வொரு அமேசான் தளமும். AMD-2-ஐ விரித்தால் அதன் அனலிட்டிக்ஸ் மற்றும் மெயின்டெனன்ஸ் கிடைக்கும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை — இங்கே <strong>அமேசான் AMD-2 அனலிட்டிக்ஸ்</strong> பக்கத்தில்: <strong>பேஜ்</strong> தேர்வி, <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong>, <strong>From</strong> / <strong>To</strong> தேதிகள் — இவை கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலப்புறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோடு</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>லேஅவுட் திருத்தம்</strong>; <strong>சேவ் கரண்ட் வியூ</strong> உங்கள் தேர்வுகளைச் சேமிக்கிறது.",
          voice: "ஒவ்வொரு பக்கத்திலும், பேஜ் தேர்வி, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோடு, செட்டிங்ஸ் மேல் வலப்புறம் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'உங்கள் எல்லா தளங்களும் வரைபடத்தில்',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong>-ஐத் திறக்கவும். <strong>டாஷ்போர்டு</strong> <strong>மேப் விட்ஜெட் மற்றும் டிக்கெட்டுகள்</strong> உடன் திறக்கிறது. வரைபடம் ஒவ்வொரு அமேசான் தளத்தையும் அதன் அளவீட்டுடன் காட்டுகிறது — இங்கே <strong>டர்பிடிட்டி</strong>: <strong>12.8</strong>, <strong>4.0</strong>, <strong>9.3</strong>, <strong>0.4</strong>. அருகில் <strong>மேனுவல் டிக்கெட்டுகள்</strong> ஒவ்வொரு பிரச்சினையையும் அதன் பிளான்ட் மற்றும் வகையுடன் காட்டுகிறது — உதாரணமாக அமேசான் DEL-5-இல் <em>குளோரின் காண்டாக்ட் டேங்க் அளவு அதிகம்</em>.",
          voice: "சைட்பாரில் டாஷ்போர்டைத் திறக்கவும். டாஷ்போர்டு ஒவ்வொரு அமேசான் தளத்தின் வரைபடத்துடன், டர்பிடிட்டி நிறத்தில், அவை முழுவதும் எழுப்பப்பட்ட மேனுவல் டிக்கெட்டுகளுடன் திறக்கிறது.",
        },
        {
          label: 'திறன்', title: 'பிளான்ட் திறன், அருகருகே',
          body: "<strong>பிளான்ட் எஃபிஷியன்சி</strong> அளவீடுகள் கடந்த ஒரு நாளுக்கு தளங்களை அருகருகே வைக்கின்றன: அமேசான் லக்னோ <strong>177.22</strong> (82% உயர்வு), ISK 3 <strong>48.75</strong> (54% சரிவு), DEL-2 <strong>74</strong> (27% உயர்வு). <strong>அமேசான் AMD-2</strong> மற்றும் DEL-4-இல் <strong>NA</strong> — இந்தக் காலத்தில் அளவீடு இல்லை.",
          voice: "பிளான்ட் திறன் அளவீடுகள் ஒவ்வொரு தளத்தையும் அருகருகே காட்டுகின்றன. இந்தக் காலத்தில் அளவீடு இல்லாததால் AMD-2-இல் என் ஏ உள்ளது.",
        },
        {
          label: 'நீர்', title: 'உள்ளே வந்த நீர், வெளியே சென்ற நீர்',
          body: "<strong>இன்லெட் மற்றும் அவுட்லெட் நீர்</strong> அட்டைகள் ஒவ்வொரு தளத்தின் கிலோலிட்டர் மற்றும் முந்தைய காலத்திலிருந்து மாற்றத்தைக் காட்டுகின்றன: லக்னோ இன்லெட் <strong>32.53 KL</strong>, DEL-2 <strong>7</strong> உள்ளே <strong>5.18</strong> வெளியே, ISK 3 <strong>26.85</strong> / <strong>13.09</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong>, MBOX <strong>12.18</strong> / <strong>41.04</strong>. இந்தக் காலத்தில் <strong>அமேசான் AMD-2</strong> இன்லெட் <strong>0 KL</strong>.",
          voice: "இன்லெட் மற்றும் அவுட்லெட் நீர் அட்டைகள் ஒவ்வொரு தளத்தையும் முந்தைய காலத்திலிருந்து மாற்றத்துடன் காட்டுகின்றன. இந்தக் காலத்தில் AMD-2 இன்லெட் பூஜ்யம்.",
        },
        {
          label: 'டர்பிடிட்டி', title: 'டர்பிடிட்டி, அதன் வரம்புக்கு எதிராக',
          body: "<strong>டர்பிடிட்டி</strong> ஒவ்வொரு தளத்தின் <strong>சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி (NTU)</strong>-யை ஏற்கத்தக்க வரம்புடன் காட்டுகிறது — உள்ளே பச்சை, வெளியே சிவப்பு. அமேசான் DEL-2 சிவப்பில் <strong>23.93</strong>-இல் முடிகிறது, லக்னோ பச்சையில் <strong>4.3</strong>, DED-இல் இந்தக் காலத்தில் அளவீடு இல்லை.",
          voice: "டர்பிடிட்டி வரைபடங்கள் ஏற்கத்தக்க வரம்புடன் நிழலிடப்பட்டுள்ளன — உள்ளே பச்சை, வெளியே சிவப்பு — எனவே வரம்பை மீறிய தளம் உடனே தெரியும்.",
        },
        {
          label: 'பெரிதாக்கு', title: 'வரைபடத்தைத் திறந்து, எந்தப் புள்ளியையும் படியுங்கள்',
          body: "எந்த வரைபடத்தையும் <strong>விரிவாக்குங்கள்</strong> — இங்கே <strong>அமேசான் AMD-2</strong>-இன் சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி. ஒரு புள்ளியின் மீது வைத்தால் நேரம், மதிப்பு, <strong>அக்ரிகேஷன் டைப்</strong> தெரியும் (<em>27 நவ 01:47 pm · 9.34 · Raw</em>); கோடு <strong>9.26</strong> முதல் <strong>9.36 NTU</strong> வரை, வரம்புக்கு மேலே இருந்து <strong>9.33</strong>-இல் முடிகிறது. பெரிதாக்க இழுக்கவும், <strong>ரீசெட் ஜூம்</strong> மூலம் திரும்பவும்; விட்ஜெட் மெனு அதை <strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆக்குகிறது.",
          voice: "எந்த வரைபடத்தையும் திறந்து ஒவ்வொரு புள்ளியையும் படியுங்கள். AMD-2-இன் சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி சுமார் ஒன்பது புள்ளி மூன்று — வரம்புக்கு மேலே. விட்ஜெட் மெனு அதை டேபிள் அல்லது பார் கிராஃப் ஆக்குகிறது.",
        },
        {
          label: 'ஏரேஷன்', title: 'ஒவ்வொரு ஏரேஷன் தொட்டியிலும் ஆக்ஸிஜன்',
          body: "<strong>ஏரேஷன் DO (PPM)</strong> ஒவ்வொரு தளத்தின் கரைந்த ஆக்ஸிஜனைக் காட்டுகிறது: லக்னோ <strong>0.1</strong>, DEL-5 <strong>1.85</strong>, DEL-4 <strong>1.22</strong>, DED <strong>NA</strong>, MBOX <strong>1.17</strong>, DEL-2 <strong>3.67</strong>, ISK 3 <strong>2.72</strong>, <strong>அமேசான் AMD-2</strong> <strong>1.14</strong>.",
          voice: "ஏரேஷன் டி ஓ ஒவ்வொரு தளத்தின் கரைந்த ஆக்ஸிஜனைக் காட்டுகிறது — AMD-2 ஒன்று புள்ளி ஒன்று நான்கு பி பி எம்.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், தளம் தளமாக',
          body: "கடந்த ஒரு நாளில் ஒவ்வொரு தளத்தின் <strong>மொத்த ஆற்றல் நுகர்வு (KWH)</strong>: லக்னோ <strong>268.1</strong>, DEL-4 <strong>33.4</strong>, ISK 3 <strong>5.43</strong>, DEL-2 <strong>5.5</strong>, DED <strong>0</strong>, DEL-5 <strong>305.28</strong>, <strong>அமேசான் AMD-2</strong> <strong>69.2</strong> (1% உயர்வு), MBOX <strong>133.4</strong>.",
          voice: "மொத்த ஆற்றல் நுகர்வு ஒவ்வொரு தளத்தின் கிலோவாட் மணிநேரங்களைக் காட்டுகிறது — AMD-2 கடந்த நாளில் அறுபத்தொன்பது புள்ளி இரண்டு பயன்படுத்தியது.",
        },
        {
          label: 'KL-க்கு', title: 'KL-க்கு ஆற்றல், அதன் பின்னால் உள்ள ஓட்டம்',
          body: "<strong>எனர்ஜி பெர் (KL)</strong> திறனை ஒப்பிடுகிறது: DEL-5 <strong>13.52</strong>, MBOX <strong>7.18</strong>, DEL-4 <strong>1.35</strong>, லக்னோ <strong>8.24</strong>, ISK 3 <strong>5.43</strong>; இன்லெட் அளவீடு இல்லாததால் AMD-2-இல் <strong>NA</strong>. பிறகு <strong>மொத்த இன்லெட் &amp; அவுட்லெட் நீர் (KL)</strong> வரைபடங்கள் — லக்னோ <strong>34.47</strong> / <strong>32.53</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong> — AMD-2-இன் அவுட்லெட் <strong>36.39</strong> வரை உயர்கிறது.",
          voice: "கிலோலிட்டருக்கு ஆற்றல் தளங்களின் திறனை ஒப்பிடுகிறது, இன்லெட் அவுட்லெட் வரைபடங்கள் ஒவ்வொரு தளத்தின் ஓட்டத்தையும் காட்டுகின்றன.",
        },
        {
          label: 'இன்வென்டரி', title: 'ஒவ்வொரு தளத்துக்கும் ஒரு ஸ்டோர்',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong>-ஐத் திறக்கவும். <strong>இன்வென்டரி</strong>-யில் ஒவ்வொரு ஸ்டோருக்கும் தளத்துக்கும் ஒரு டேப் உள்ளது. <strong>அமேசான் AMD-2</strong>-இன் கீழ் ரசாயனங்கள் — <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>பாலி</strong>, <strong>PAC</strong>, <strong>ஹைப்போ</strong>, <strong>HCL</strong>, <strong>காஸ்டிக்</strong> — மற்றும் pH, TDS கிட்கள், V-பெல்ட் போன்ற நுகர்பொருட்கள், ஒவ்வொன்றும் <strong>கையிருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்த்த</strong>-க்கு எதிராக <strong>உண்மையான</strong> நுகர்வுடன். எச்சரிக்கை ஐகான் சரிபார்க்க வேண்டியவற்றைக் குறிக்கிறது.",
          voice: "சைட்பாரில் இன்வென்டரியைத் திறக்கவும். இன்வென்டரியில் ஒவ்வொரு ஸ்டோருக்கும் தளத்துக்கும் டேப் உள்ளது. AMD-2 அதன் ரசாயனங்களையும் நுகர்பொருட்களையும், கையிருப்பு மற்றும் எதிர்பார்த்ததற்கு எதிரான உண்மை நுகர்வுடன் காட்டுகிறது.",
        },
        {
          label: 'ரசாயனப் பதிவுகள்', title: 'ஒவ்வொரு ரசாயன நகர்வும்',
          body: "ஒரு பொருளைத் திறந்தால் <strong>கெமிக்கல் லாக்ஸ்</strong>: <strong>தற்போதைய இருப்பு</strong>, <strong>இந்த மாத பயன்பாடு</strong>, <strong>கடந்த மாத பயன்பாடு</strong>, <strong>ஆல் அசெட்</strong> மற்றும் <strong>அமேசான் AMD-2</strong> டேப்கள், <strong>தேதி</strong> வரம்பு (27 அக் – 27 நவ 2026), <strong>ரிமார்க்ஸ்</strong> மற்றும் <strong>அமவுண்ட்</strong> வடிகட்டிகள். இந்தக் காலத்தில் பதிவுகள் இல்லை.",
          voice: "ரசாயனப் பதிவுகள் இருப்பையும் மாதப் பயன்பாட்டையும் காட்டுகின்றன, ஒவ்வொரு பதிவும் தேதி, குறிப்பு, அளவு மூலம் வடிகட்டலாம்.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணி வகைப்படுத்தப்பட்டவை',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong>-ஐத் திறக்கவும். <strong>டிக்கெட்டுகள்</strong> <strong>47 திறந்தவை</strong> (2 கிரிட்டிக்கல், 41 ஓவர்டியூ, 40 எஸ்கலேட்டட்) மற்றும் <strong>192 மூடியவை</strong>-ஐ வகை வாரியாக எண்ணுகிறது — ப்ராசஸ், எலக்ட்ரிக்கல், லேப் மற்றும் பிற. ஒவ்வொரு டிக்கெட்டும் அதன் குறிச்சொற்கள் (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), உருவான நேரம், வகை, பிளான்ட் காட்டுகிறது — உதாரணமாக அமேசான் லக்னோவில் <em>UF மெம்ப்ரேன் அடைப்பு</em>. <strong>கிரியேட் நியூ டிக்கெட்</strong> மேல் வலப்புறம்.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறக்கவும். டிக்கெட்டுகள் எல்லா தளங்களின் திறந்த, மூடிய பிரச்சினைகளை வகை வாரியாக எண்ணுகிறது. ஒவ்வொன்றும் அதன் குறிச்சொற்கள், பிளான்ட், எஸ்கலேஷன் நிலையைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "ஒரு <strong>அமேசான் AMD-2</strong> டிக்கெட் — <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em> — <strong>பிளான்ட்</strong>, <strong>பிரச்சினை</strong> (<em>ACF அவுட்லெட் நீர் கலங்கலாக உள்ளது (&gt;5)</em>), விளக்கம், உபகரணம், வகையுடன் திறக்கிறது. <strong>ஹிஸ்டரி</strong> ஒவ்வொரு நிகழ்வையும் பதிவு செய்கிறது: நவ 22 2:37 pm-இல் பிரச்சினை, பிறகு ஓவர்டியூ, பிறகு எஸ்கலேஷன். <strong>ரிசால்வ்</strong> அதை மூடுகிறது.",
          voice: "இந்த AMD-2 டிக்கெட் கலங்கிய ஏ சி எஃப் அவுட்லெட் நீரைக் குறிக்கிறது. அது எப்போது எழுந்தது, தாமதமானது, எஸ்கலேட் ஆனது என்பதை ஹிஸ்டரி பதிவு செய்கிறது. இங்கேயே ரிசால்வ் செய்யுங்கள்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'உங்கள் தளங்கள், நேரலையில்',
          body: "சைட்பாரில் <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>-ஐத் திறக்கவும். <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong> <strong>அமேசான் லக்னோ</strong>, <strong>DEL-5</strong>, <strong>DEL-4</strong>, <strong>AMD-2</strong>, <strong>DED</strong> ஆகியவற்றை ஒரே <strong>LIVE</strong> கேன்வாஸில் காட்டுகிறது. ஒரு நேரத்தைத் தேர்ந்து மீண்டும் பார்க்க <strong>ப்ளே</strong> அழுத்துங்கள்; ஒரு தளத்தைக் கிளிக் செய்து அதன் செயல்முறையைத் திறக்கவும்.",
          voice: "சைட்பாரில் ஸ்காடாவியூவைத் திறக்கவும். ஸ்காடாவியூ உங்கள் அமேசான் தளங்களை ஒரே நேரலை கேன்வாஸில் வைக்கிறது. AMD-2-ஐக் கிளிக் செய்து அதன் செயல்முறையைத் திறக்கவும்.",
        },
        {
          label: 'செயல்முறை', title: 'AMD-2 செயல்முறை, தொடக்கம் முதல் முடிவு வரை',
          body: "<strong>அமேசான் AMD-2</strong> ஒரு <strong>LIVE</strong> செயல்முறை வரைபடமாகத் திறக்கிறது — ஸ்கிரீன் சேம்பர், ஈக்வலைசேஷன் டேங்க் முதல், உயிரியல் மற்றும் வடிகட்டல் நிலைகள் வழியாக, சுத்திகரிக்கப்பட்ட நீர் டேங்க் மற்றும் UF அமைப்பு வரை, கீழே கசடு கையாளுதலுடன். <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong>, <strong>செட் அஸ் டிஃபால்ட்</strong>, கீழ் வலப்புற ஜூம் பயன்படுத்தவும்.",
          voice: "AMD-2 அதன் முழு செயல்முறையின் நேரலை வரைபடமாகத் திறக்கிறது. எந்தத் தருணத்தையும் மீண்டும் பாருங்கள், குரூப் கண்ட்ரோல் அல்லது யூனிட் ப்ராசஸஸ் திறந்து, பெரிதாக்குங்கள்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'AMD-2 அனலிட்டிக்ஸ், முதலில் நீர்',
          body: "சைட்பாரில் <strong>AMD-2</strong>-ஐ விரித்து <strong>அமேசான் AMD-2 அனலிட்டிக்ஸ்</strong>-ஐத் திறக்கவும். <strong>அமேசான் AMD-2 அனலிட்டிக்ஸ்</strong> <strong>வாட்டர் குவான்டிட்டி அண்ட் அவைலபிலிட்டி</strong>-உடன் திறக்கிறது: <strong>கலெக்ஷன் டேங்க் WLC</strong> (லோ 0, ஹை 1), <strong>டேங்க் லெவல்ஸ் (%)</strong>, <strong>100 KLD</strong> திறனுக்கு எதிரான <strong>இன்லெட் ஃப்ளோமீட்டர்</strong>, <strong>36.39 KL</strong>-இல் <strong>அவுட்லெட் ஃப்ளோ மீட்டர்</strong>. ஒரு விட்ஜெட்டின் மீது வைத்தால் <strong>டவுன்லோடு</strong>, <strong>விரிவாக்கு</strong>, <strong>வரைபடம் தேர்வு</strong>, <strong>திருத்து</strong>, <strong>தகவல்</strong>; <strong>சேவ்</strong> அல்லது <strong>சேவ் அஸ்</strong> பார்வையைச் சேமிக்கிறது.",
          voice: "சைட்பாரில் AMD-2-ஐ விரித்து அதன் அனலிட்டிக்ஸைத் திறக்கவும். AMD-2 அனலிட்டிக்ஸ் பக்கம் நீர் அளவுடன் திறக்கிறது — கலெக்ஷன் டேங்க், டேங்க் அளவுகள், இன்லெட் மற்றும் அவுட்லெட் மீட்டர்கள். எந்த விட்ஜெட்டின் மீதும் வைத்தால் அதன் கருவிகள் தெரியும்.",
        },
        {
          label: 'தொட்டிகள்', title: 'ஐந்து தொட்டிகள், ஒரே வரைபடம்',
          body: "விரிவாக்கியதும் <strong>டேங்க் லெவல்ஸ் (%)</strong> ஐந்து தொட்டிகளையும் காட்டுகிறது: <strong>குளோரின் காண்டாக்ட்</strong> <strong>75.44</strong>, <strong>ஈக்வலைசேஷன்</strong> <strong>72.09</strong>, <strong>ஸ்லட்ஜ் ஹோல்டிங்</strong> <strong>32.95</strong>, <strong>UF சுத்திகரிக்கப்பட்ட நீர்</strong> <strong>25.61</strong>, <strong>சுத்திகரிக்கப்பட்ட நீர்</strong> <strong>15.89</strong>. ஈக்வலைசேஷன் அதிகம் மாறுகிறது — சுமார் 75-இலிருந்து 25 வரை, மீண்டும் மேலே. லெஜெண்டில் பெயரைக் கிளிக் செய்து மறைக்கவோ காட்டவோ செய்யுங்கள்.",
          voice: "விரிவாக்கியதும் டேங்க் அளவுகள் ஐந்து தொட்டிகளையும் ஒன்றாகக் காட்டுகின்றன. லெஜெண்டில் பெயரைக் கிளிக் செய்து மறைக்கவோ காட்டவோ — ஈக்வலைசேஷன் அதிகம் மாறுகிறது.",
        },
        {
          label: 'அளவுகள்', title: 'ஒவ்வொரு தொட்டியிலும் எவ்வளவு',
          body: "கீழே <strong>அவுட்லெட் ஃப்ளோ</strong> (<strong>4.78 KL/hr</strong>), <strong>UF அவுட்லெட் ஃப்ளோமீட்டர்</strong> (<strong>56.64</strong>), <strong>இன்லெட் நீர்</strong> வரைபடங்களுடன் <strong>தொட்டிகளில் நீர் அளவு</strong>: ஈக்வலைசேஷன் (40 KL) <strong>28.45</strong>, ஸ்லட்ஜ் ஹோல்டிங் (3.3 KL) <strong>1.09</strong>, குளோரின் காண்டாக்ட் (5 KL) <strong>3.77</strong>, சுத்திகரிக்கப்பட்ட நீர் (15.8 KL) <strong>2.64</strong>, UF சுத்திகரிக்கப்பட்ட நீர் (70 KL) <strong>18.52</strong>. டைல்கள் <strong>ACF அவுட்லெட் நீர்</strong> <strong>36.39 KL</strong>, <strong>UF அவுட்லெட்</strong> <strong>56.64 KL</strong> காட்டுகின்றன.",
          voice: "கீழே ஓட்ட வரைபடங்களும் அளவு அட்டவணையும் ஒவ்வொரு தொட்டியிலும் எவ்வளவு உள்ளது என்று காட்டுகின்றன, ஏ சி எஃப், யு எஃப் அவுட்லெட் டைல்களுடன்.",
        },
        {
          label: 'தரம்', title: 'தரம், வரம்புக்கு எதிராக',
          body: "<strong>இன்லெட் மற்றும் அவுட்லெட் நீர் தரம்</strong> <strong>சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி</strong>-யை அதன் <strong>&lt; 5 NTU</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது — இங்கே <strong>9.33</strong> — <strong>25.15 °C</strong>-இல் முடியும் <strong>வெப்பநிலை</strong> வரைபடம், மற்றும் ஆறு புள்ளிகளின் <strong>pH அளவுருக்கள்</strong> (குறிப்பு 6.5–7.5), இந்தக் காலத்தில் <em>No Data Available</em>.",
          voice: "நீர் தரம் டர்பிடிட்டியை ஐந்து என் டி யு குறிப்புக்கு எதிராகக் காட்டுகிறது — இங்கே ஒன்பது புள்ளி மூன்று மூன்று — வெப்பநிலை மற்றும் பி எச் உடன்.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியல் நிலை எப்படி உள்ளது',
          body: "<strong>பயாலஜிக்கல் ப்ராசஸ் ஹெல்த்</strong> <strong>PVA டேங்க் DO</strong>-வை அதன் <strong>2–4 ppm</strong> குறிப்புக்கு எதிராக, உள்ளே பச்சை, வெளியே சிவப்பு நிழலுடன் காட்டுகிறது. நாள் முழுவதும் கீழ் விளிம்புக்கு அருகில் இருந்து <strong>1.72 ppm</strong>-இல் முடிகிறது — வரம்புக்குச் சற்றுக் கீழே.",
          voice: "உயிரியல் நிலை பி வி ஏ டேங்க் டி ஓ-வை இரண்டு முதல் நான்கு பி பி எம் வரம்புக்கு எதிராகக் காட்டுகிறது — ஒன்று புள்ளி ஏழு இரண்டில் முடிகிறது, சற்றுக் கீழே.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், மற்றும் KL-க்கு ஆற்றல்',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன் (KW)</strong> நாள் முழுவதும் உயர்ந்து <strong>69.3</strong>-ஐ அடைகிறது, <strong>KL-க்கு ஆற்றல்</strong> (<strong>2.57</strong>) மற்றும் <strong>மொத்த ஆற்றல் நுகர்வு</strong> (<strong>69.30</strong>) டைல்களுடன்.",
          voice: "ஆற்றல் நுகர்வு நாள் முழுவதும் உயர்ந்து அறுபத்தொன்பது புள்ளி மூன்றை அடைகிறது, கிலோலிட்டருக்கு ஆற்றல் இரண்டு புள்ளி ஐந்து ஏழு.",
        },
        {
          label: 'உபகரணங்கள்', title: 'ஒவ்வொரு இயந்திரமும் கணக்கில்',
          body: "<strong>இக்விப்மென்ட் பெர்ஃபார்மன்ஸ் அண்ட் மெயின்டெனன்ஸ்</strong>-இல் <strong>உபகரண இயக்க மணிநேரம்</strong> (ரியாக்டர் ஃபீட் பம்ப்-1 <strong>2.95</strong>, ப்ளோயர்-1 <strong>12.02</strong>), ரியாக்டர் ஃபீட் பம்ப்கள் மற்றும் <strong>ப்ளோயர்</strong>களின் ஆன்/ஆஃப் வரைபடங்கள், &lt; 0.75 kg/cm² குறிப்புக்கு எதிராக <strong>ப்ளோயர் ஹெடர் பிரஷர்</strong> <strong>0.42</strong>. மேலும் கீழே: ப்ளோயர் VFD அதிர்வெண், ஃபில்டர் ஃபீட் மற்றும் ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப்கள், MGF, ACF அழுத்தம், UF ஃபீட் பம்ப், UF, MCF இன்லெட் அழுத்தம், UF CIP, பேக்வாஷ், UV அமைப்பு, NaOH டோசிங், <strong>ட்ரிப் ஸ்டேட்டஸ்</strong>.",
          voice: "உபகரண செயல்திறன் ஒவ்வொரு பம்ப் மற்றும் ப்ளோயரின் இயக்க மணிநேரம், ஆன்-ஆஃப் நிலை, அழுத்தத்தை ட்ரிப் ஸ்டேட்டஸ் வரை காட்டுகிறது.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்த நுணுக்கமும்',
          body: "ரேஞ்ச் பிக்கர் <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் பயன்படுத்த <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> வழங்குகிறது. <strong>கிரானுலாரிட்டி</strong> காலத்தைப் பின்பற்றுகிறது — குறுகிய காலத்துக்கு <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, கடந்த 6 மாதங்களுக்கு <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong> — <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
          voice: "ஒரு முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்தெடுங்கள். கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, அப்ளை செலக்ஷன் ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஒவ்வொரு அமேசான் தளத்தையும் ஒரே பார்வையில் காண <strong>டாஷ்போர்டு</strong>. கவனம் தேவையானவற்றுக்கு <strong>டிக்கெட்டுகள்</strong>. கையிருப்புக்கு <strong>இன்வென்டரி</strong> மற்றும் <strong>கெமிக்கல் லாக்ஸ்</strong>. நேரலை செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>. தொட்டி வாரியாக, இயந்திர வாரியாக விவரத்துக்கு <strong>அமேசான் AMD-2</strong> <strong>அனலிட்டிக்ஸ்</strong>. இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும்: <strong>டாஷ்போர்டு</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>இன்வென்டரி</strong> (ஒரு பொருளைத் திறந்தால் <strong>கெமிக்கல் லாக்ஸ்</strong>), <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>, மற்றும் <strong>AMD-2</strong> → <strong>அனலிட்டிக்ஸ்</strong> அல்லது <strong>மெயின்டெனன்ஸ்</strong>.",
          voice: "ஒவ்வொரு தளத்தின் பார்வைக்கு டாஷ்போர்டு, கவனம் தேவையானவற்றுக்கு டிக்கெட்டுகள், கையிருப்புக்கு இன்வென்டரி, நேரலை ஸ்காடாவியூ, ஆழமான விவரத்துக்கு AMD-2 அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும்.",
        },
      ],
    },
    mr: {
      title: 'ॲमेझॉन AMD-2,<br><em>तुमची साइट, सखोल.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — सर्व साइट्सचा डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि ॲमेझॉन AMD-2 ॲनालिटिक्स — आणि त्यांच्यात कसे फिरायचे.',
      chapter: 'डेमो · ॲमेझॉन AMD-2',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक ॲमेझॉन साइट, एका मेन्यूत',
          body: "वर डावीकडील <strong>मेन्यू आयकॉन</strong> दाबून <strong>साइडबार</strong> उघडा: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong>, आणि प्रत्येक साइटची एक नोंद — <strong>ॲमेझॉन लखनऊ</strong>, <strong>DED</strong>, <strong>DEL-5</strong>, <strong>DEL-2</strong>, <strong>DEL-4</strong>, <strong>ISK 3</strong>, <strong>AMD-2</strong> आणि <strong>MBOX</strong> — प्रत्येकात तिचे <strong>ॲनालिटिक्स</strong> आणि <strong>मेंटेनन्स</strong> पेज. वर एक सर्च बॉक्स आहे.",
          voice: "वर डावीकडील मेन्यू आयकॉन दाबून साइडबार उघडा — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू, आणि प्रत्येक ॲमेझॉन साइट. AMD-2 उघडल्यावर त्याचे ॲनालिटिक्स आणि मेंटेनन्स मिळते.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "प्रत्येक पेजवर एकच बार आहे — इथे <strong>ॲमेझॉन AMD-2 ॲनालिटिक्स</strong> वर: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — हे मिळून खालचा प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत, आणि <strong>सेव्ह करंट व्ह्यू</strong> तुमच्या निवडी जपतो.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख मर्यादा सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'तुमच्या सर्व साइट्स, एका नकाशावर',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. <strong>डॅशबोर्ड</strong> <strong>मॅप विजेट आणि तिकिटे</strong> ने उघडतो. नकाशा प्रत्येक ॲमेझॉन साइट तिच्या रीडिंगसह दाखवतो — इथे <strong>टर्बिडिटी</strong>: <strong>12.8</strong>, <strong>4.0</strong>, <strong>9.3</strong>, <strong>0.4</strong>. शेजारी <strong>मॅन्युअल तिकिटे</strong> प्रत्येक समस्या तिच्या प्लांट आणि प्रकारासह दाखवतात, जसे ॲमेझॉन DEL-5 वर <em>क्लोरीन कॉन्टॅक्ट टँकची पातळी जास्त आहे</em>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. डॅशबोर्ड प्रत्येक ॲमेझॉन साइटच्या नकाशाने उघडतो, टर्बिडिटीच्या रंगात, आणि सोबत सर्व साइट्सवरील मॅन्युअल तिकिटे.",
        },
        {
          label: 'कार्यक्षमता', title: 'प्लांट कार्यक्षमता, शेजारी शेजारी',
          body: "<strong>प्लांट एफिशियन्सी</strong> गेज मागील एका दिवसासाठी साइट्स शेजारी ठेवतात: ॲमेझॉन लखनऊ <strong>177.22</strong> (82% वाढ), ISK 3 <strong>48.75</strong> (54% घट), DEL-2 <strong>74</strong> (27% वाढ). <strong>ॲमेझॉन AMD-2</strong> आणि DEL-4 वर <strong>NA</strong> — या कालावधीत रीडिंग नाही.",
          voice: "प्लांट कार्यक्षमतेचे गेज प्रत्येक साइट शेजारी दाखवतात. या कालावधीत रीडिंग नसल्याने AMD-2 वर एन ए आहे.",
        },
        {
          label: 'पाणी', title: 'आलेले पाणी, गेलेले पाणी',
          body: "<strong>इनलेट आणि आउटलेट वॉटर</strong> कार्डे प्रत्येक साइटचे किलोलीटर आणि मागील कालावधीपासूनचा बदल दाखवतात: लखनऊ इनलेट <strong>32.53 KL</strong>, DEL-2 <strong>7</strong> आत आणि <strong>5.18</strong> बाहेर, ISK 3 <strong>26.85</strong> / <strong>13.09</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong>, MBOX <strong>12.18</strong> / <strong>41.04</strong>. या कालावधीत <strong>ॲमेझॉन AMD-2</strong> चा इनलेट <strong>0 KL</strong> आहे.",
          voice: "इनलेट आणि आउटलेट वॉटर कार्डे प्रत्येक साइट मागील कालावधीतील बदलासह दाखवतात. या कालावधीत AMD-2 चा इनलेट शून्य आहे.",
        },
        {
          label: 'टर्बिडिटी', title: 'टर्बिडिटी, तिच्या मर्यादेसमोर',
          body: "<strong>टर्बिडिटी</strong> प्रत्येक साइटची <strong>ट्रीटेड वॉटर टर्बिडिटी (NTU)</strong> स्वीकारार्ह पट्ट्यासह दाखवते — आत हिरवा, बाहेर लाल. ॲमेझॉन DEL-2 लालमध्ये <strong>23.93</strong> वर संपतो, लखनऊ हिरव्यात <strong>4.3</strong> वर आहे, आणि DED मध्ये या कालावधीत रीडिंग नाही.",
          voice: "टर्बिडिटी चार्ट स्वीकारार्ह पट्ट्याने रंगवलेले आहेत — आत हिरवा, बाहेर लाल — त्यामुळे मर्यादेबाहेरची साइट लगेच दिसते.",
        },
        {
          label: 'झूम', title: 'चार्ट उघडा, प्रत्येक बिंदू वाचा',
          body: "कोणताही चार्ट <strong>एक्सपँड</strong> करा — इथे <strong>ॲमेझॉन AMD-2</strong> ची ट्रीटेड वॉटर टर्बिडिटी. एखाद्या बिंदूवर होव्हर केल्यास वेळ, मूल्य आणि <strong>ॲग्रिगेशन टाइप</strong> दिसतो (<em>27 नोव्हें 01:47 pm · 9.34 · Raw</em>); रेषा <strong>9.26</strong> ते <strong>9.36 NTU</strong> दरम्यान, पट्ट्याच्या वर राहते आणि <strong>9.33</strong> वर संपते. झूमसाठी ओढा, <strong>रीसेट झूम</strong> ने परत या; विजेट मेन्यू त्याला <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong> बनवतो.",
          voice: "कोणताही चार्ट उघडून प्रत्येक बिंदू वाचा. AMD-2 ची ट्रीटेड वॉटर टर्बिडिटी सुमारे नऊ पूर्णांक तीन आहे — पट्ट्याच्या वर. विजेट मेन्यू त्याला टेबल किंवा बार ग्राफ बनवतो.",
        },
        {
          label: 'एरेशन', title: 'प्रत्येक एरेशन टँकमधील ऑक्सिजन',
          body: "<strong>एरेशन DO (PPM)</strong> प्रत्येक साइटचा विरघळलेला ऑक्सिजन दाखवतो: लखनऊ <strong>0.1</strong>, DEL-5 <strong>1.85</strong>, DEL-4 <strong>1.22</strong>, DED <strong>NA</strong>, MBOX <strong>1.17</strong>, DEL-2 <strong>3.67</strong>, ISK 3 <strong>2.72</strong> आणि <strong>ॲमेझॉन AMD-2</strong> <strong>1.14</strong>.",
          voice: "एरेशन डी ओ प्रत्येक साइटचा विरघळलेला ऑक्सिजन दाखवतो — AMD-2 एक पूर्णांक एक चार पी पी एम.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइटनिहाय',
          body: "मागील एका दिवसातील प्रत्येक साइटचा <strong>एकूण ऊर्जा वापर (KWH)</strong>: लखनऊ <strong>268.1</strong>, DEL-4 <strong>33.4</strong>, ISK 3 <strong>5.43</strong>, DEL-2 <strong>5.5</strong>, DED <strong>0</strong>, DEL-5 <strong>305.28</strong>, <strong>ॲमेझॉन AMD-2</strong> <strong>69.2</strong> (1% वाढ) आणि MBOX <strong>133.4</strong>.",
          voice: "एकूण ऊर्जा वापर प्रत्येक साइटचे किलोवॅट तास दाखवतो — AMD-2 ने मागील दिवसात एकोणसत्तर पूर्णांक दोन वापरले.",
        },
        {
          label: 'प्रति KL', title: 'प्रति KL ऊर्जा, आणि त्यामागचा प्रवाह',
          body: "<strong>एनर्जी पर (KL)</strong> कार्यक्षमतेची तुलना करतो: DEL-5 <strong>13.52</strong>, MBOX <strong>7.18</strong>, DEL-4 <strong>1.35</strong>, लखनऊ <strong>8.24</strong>, ISK 3 <strong>5.43</strong>; इनलेट रीडिंग नसल्याने AMD-2 वर <strong>NA</strong>. मग <strong>एकूण इनलेट आणि आउटलेट वॉटर (KL)</strong> चार्ट — लखनऊ <strong>34.47</strong> / <strong>32.53</strong>, DEL-5 <strong>80</strong> / <strong>75.81</strong> — आणि AMD-2 चा आउटलेट <strong>36.39</strong> पर्यंत वाढतो.",
          voice: "प्रति किलोलीटर ऊर्जा साइट्सच्या कार्यक्षमतेची तुलना करते, आणि इनलेट-आउटलेट चार्ट प्रत्येक साइटचा प्रवाह दाखवतात.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'प्रत्येक साइटचे स्वतःचे स्टोअर',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. <strong>इन्व्हेंटरी</strong> मध्ये प्रत्येक स्टोअर आणि साइटचा टॅब आहे. <strong>ॲमेझॉन AMD-2</strong> खाली रसायने — <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>पॉली</strong>, <strong>PAC</strong>, <strong>हायपो</strong>, <strong>HCL</strong>, <strong>कॉस्टिक</strong> — आणि pH व TDS किट, V-बेल्ट सारखे कन्झ्युमेबल आहेत, प्रत्येकासोबत <strong>उपलब्ध स्टॉक</strong>, <strong>शेवटचा वापर</strong>, आणि <strong>अपेक्षित</strong> विरुद्ध <strong>प्रत्यक्ष</strong> वापर. इशारा आयकॉन तपासण्याजोग्या वस्तू दाखवतो.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरीमध्ये प्रत्येक स्टोअर आणि साइटचा टॅब आहे. AMD-2 त्याची रसायने आणि कन्झ्युमेबल, स्टॉक आणि अपेक्षित विरुद्ध प्रत्यक्ष वापरासह दाखवतो.",
        },
        {
          label: 'केमिकल लॉग', title: 'प्रत्येक रसायनाची हालचाल',
          body: "एखादी वस्तू उघडल्यावर <strong>केमिकल लॉग</strong> येतो: <strong>करंट बॅलन्स</strong>, <strong>या महिन्याचा वापर</strong> आणि <strong>मागील महिन्याचा वापर</strong>, <strong>ऑल असेट</strong> आणि <strong>ॲमेझॉन AMD-2</strong> टॅब, <strong>तारीख</strong> मर्यादा (27 ऑक्टो – 27 नोव्हें 2026), आणि <strong>रिमार्क्स</strong> व <strong>अमाउंट</strong> फिल्टर. या कालावधीत नोंदी नव्हत्या.",
          voice: "केमिकल लॉग बॅलन्स आणि मासिक वापर दाखवतात, आणि प्रत्येक नोंद तारीख, रिमार्क आणि रकमेने फिल्टर करता येते.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>तिकिटे</strong> <strong>47 उघडी</strong> (2 क्रिटिकल, 41 ओव्हरड्यू, 40 एस्कलेटेड) आणि <strong>192 बंद</strong> मोजतात, श्रेणीनुसार — प्रोसेस, इलेक्ट्रिकल, लॅब आणि इतर. प्रत्येक तिकिटात त्याचे टॅग (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), तयार झाल्याची वेळ, श्रेणी आणि प्लांट आहे — जसे ॲमेझॉन लखनऊ वर <em>UF मेम्ब्रेन चोक झाले आहे</em>. <strong>क्रिएट न्यू तिकिट</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे प्रत्येक साइटच्या उघड्या आणि बंद समस्या श्रेणीनुसार मोजतात. प्रत्येक तिकिटात त्याचे टॅग, प्लांट आणि एस्कलेशन लेव्हल आहे.",
        },
        {
          label: 'तिकिट', title: 'एका तिकिटाची पूर्ण कहाणी',
          body: "<strong>ॲमेझॉन AMD-2</strong> चे एक तिकिट — <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em> — <strong>प्लांट</strong>, <strong>समस्या</strong> (<em>ACF आउटलेट पाणी गढूळ आहे (&gt;5)</em>), वर्णन, उपकरण आणि श्रेणीसह उघडते. <strong>हिस्ट्री</strong> प्रत्येक घटना नोंदवते: 22 नोव्हें 2:37 pm ला समस्या, मग ओव्हरड्यू, मग एस्कलेशन. <strong>रिझॉल्व्ह</strong> ते बंद करते.",
          voice: "हे AMD-2 तिकिट गढूळ ए सी एफ आउटलेट पाण्याबद्दल आहे. समस्या कधी आली, ओव्हरड्यू झाली आणि एस्कलेट झाली हे हिस्ट्री नोंदवते. इथेच रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'तुमच्या साइट्स, लाइव्ह',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong> उघडा. <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong> <strong>ॲमेझॉन लखनऊ</strong>, <strong>DEL-5</strong>, <strong>DEL-4</strong>, <strong>AMD-2</strong> आणि <strong>DED</strong> एका <strong>LIVE</strong> कॅनव्हासवर दाखवतो. वेळ निवडा आणि पुन्हा पाहण्यासाठी <strong>प्ले</strong> दाबा; एखाद्या साइटवर क्लिक करून तिचा प्रोसेस उघडा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. स्काडाव्ह्यू तुमच्या ॲमेझॉन साइट्स एका लाइव्ह कॅनव्हासवर ठेवतो. AMD-2 वर क्लिक करून त्याचा प्रोसेस उघडा.",
        },
        {
          label: 'प्रोसेस', title: 'AMD-2 चा प्रोसेस, सुरुवातीपासून शेवटपर्यंत',
          body: "<strong>ॲमेझॉन AMD-2</strong> एका <strong>LIVE</strong> प्रोसेस डायग्रामच्या रूपात उघडतो — स्क्रीन चेंबर आणि इक्वलायझेशन टँकपासून, जैविक आणि फिल्ट्रेशन टप्प्यांमधून, ट्रीटेड वॉटर टँक आणि UF सिस्टमपर्यंत, खाली स्लज हाताळणीसह. <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong>, <strong>सेट ॲज डिफॉल्ट</strong> आणि खाली उजवीकडे झूम वापरा.",
          voice: "AMD-2 त्याच्या संपूर्ण प्रोसेसच्या लाइव्ह डायग्रामच्या रूपात उघडतो. कोणताही क्षण पुन्हा पाहा, ग्रुप कंट्रोल किंवा युनिट प्रोसेसेस उघडा, आणि झूम करा.",
        },
        {
          label: 'ॲनालिटिक्स', title: 'AMD-2 ॲनालिटिक्स, आधी पाणी',
          body: "साइडबारमध्ये <strong>AMD-2</strong> उघडून <strong>ॲमेझॉन AMD-2 ॲनालिटिक्स</strong> निवडा. <strong>ॲमेझॉन AMD-2 ॲनालिटिक्स</strong> <strong>वॉटर क्वांटिटी अँड अव्हेलेबिलिटी</strong> ने उघडते: <strong>कलेक्शन टँक WLC</strong> (लो 0, हाय 1), <strong>टँक लेव्हल्स (%)</strong>, <strong>100 KLD</strong> क्षमतेसमोर <strong>इनलेट फ्लोमीटर</strong>, आणि <strong>36.39 KL</strong> वर <strong>आउटलेट फ्लो मीटर</strong>. विजेटवर होव्हर करा — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong>, <strong>एडिट</strong> आणि <strong>इन्फो</strong>; <strong>सेव्ह</strong> किंवा <strong>सेव्ह ॲज</strong> व्ह्यू जपतो.",
          voice: "साइडबारमध्ये AMD-2 उघडून त्याचे ॲनालिटिक्स निवडा. AMD-2 चे ॲनालिटिक्स पेज पाण्याच्या प्रमाणाने उघडते — कलेक्शन टँक, टँक पातळी, इनलेट आणि आउटलेट मीटर. कोणत्याही विजेटवर होव्हर केल्यास त्याची साधने दिसतात.",
        },
        {
          label: 'टँक', title: 'पाच टँक, एक चार्ट',
          body: "एक्सपँड केल्यावर <strong>टँक लेव्हल्स (%)</strong> पाचही टँक दाखवतो: <strong>क्लोरीन कॉन्टॅक्ट</strong> <strong>75.44</strong>, <strong>इक्वलायझेशन</strong> <strong>72.09</strong>, <strong>स्लज होल्डिंग</strong> <strong>32.95</strong>, <strong>UF ट्रीटेड वॉटर</strong> <strong>25.61</strong> आणि <strong>ट्रीटेड वॉटर</strong> <strong>15.89</strong>. इक्वलायझेशन सर्वाधिक बदलतो — सुमारे 75 वरून 25 पर्यंत आणि परत. लेजेंडमधील नावावर क्लिक करून ते लपवा किंवा दाखवा.",
          voice: "एक्सपँड केल्यावर टँक पातळी पाचही टँक एकत्र दाखवते. लेजेंडमधील नावावर क्लिक करून लपवा किंवा दाखवा — इक्वलायझेशन सर्वाधिक बदलतो.",
        },
        {
          label: 'आकारमान', title: 'प्रत्येक टँकमध्ये किती',
          body: "खाली <strong>आउटलेट फ्लो</strong> (<strong>4.78 KL/hr</strong>), <strong>UF आउटलेट फ्लोमीटर</strong> (<strong>56.64</strong>) आणि <strong>इनलेट वॉटर</strong> चार्टसोबत <strong>टँकमधील पाण्याचे प्रमाण</strong>: इक्वलायझेशन (40 KL) <strong>28.45</strong>, स्लज होल्डिंग (3.3 KL) <strong>1.09</strong>, क्लोरीन कॉन्टॅक्ट (5 KL) <strong>3.77</strong>, ट्रीटेड वॉटर (15.8 KL) <strong>2.64</strong>, UF ट्रीटेड वॉटर (70 KL) <strong>18.52</strong>. टाइल <strong>ACF आउटलेट वॉटर</strong> <strong>36.39 KL</strong> आणि <strong>UF आउटलेट</strong> <strong>56.64 KL</strong> दाखवतात.",
          voice: "खाली फ्लो चार्ट आणि आकारमान तक्ता प्रत्येक टँकमध्ये किती पाणी आहे ते दाखवतो, ए सी एफ आणि यू एफ आउटलेट टाइलसह.",
        },
        {
          label: 'गुणवत्ता', title: 'गुणवत्ता, मर्यादेसमोर',
          body: "<strong>इनलेट आणि आउटलेट वॉटर क्वालिटी</strong> मध्ये <strong>ट्रीटेड वॉटर टर्बिडिटी</strong> तिच्या <strong>&lt; 5 NTU</strong> संदर्भासमोर आहे — इथे <strong>9.33</strong> — <strong>25.15 °C</strong> वर संपणारा <strong>तापमान</strong> चार्ट, आणि सहा बिंदूंचे <strong>pH पॅरामीटर</strong> (संदर्भ 6.5–7.5), ज्यात या कालावधीत <em>No Data Available</em> आहे.",
          voice: "पाण्याची गुणवत्ता टर्बिडिटी पाच एन टी यू संदर्भासमोर दाखवते — इथे नऊ पूर्णांक तीन तीन — तापमान आणि पीएचसह.",
        },
        {
          label: 'जैविक', title: 'जैविक स्थिती कशी आहे',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>PVA टँकचा DO</strong> त्याच्या <strong>2–4 ppm</strong> संदर्भासमोर, आत हिरवा आणि बाहेर लाल अशा छटेसह दाखवतो. दिवसभर तो खालच्या कडेजवळ राहतो आणि <strong>1.72 ppm</strong> वर संपतो — पट्ट्याच्या थोडा खाली.",
          voice: "जैविक स्थिती पी व्ही ए टँकचा डी ओ दोन ते चार पी पी एम पट्ट्यासमोर दाखवते — एक पूर्णांक सात दोन वर संपतो, थोडा खाली.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कन्झम्प्शन (KW)</strong> दिवसभर वाढत <strong>69.3</strong> पर्यंत पोहोचतो, सोबत <strong>प्रति KL ऊर्जा</strong> (<strong>2.57</strong>) आणि <strong>एकूण ऊर्जा वापर</strong> (<strong>69.30</strong>) च्या टाइल.",
          voice: "ऊर्जा वापर दिवसभर वाढत एकोणसत्तर पूर्णांक तीन पर्यंत जातो, आणि प्रति किलोलीटर ऊर्जा दोन पूर्णांक पाच सात आहे.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक मशीनचा हिशोब',
          body: "<strong>इक्विपमेंट परफॉर्मन्स अँड मेंटेनन्स</strong> मध्ये <strong>उपकरण चालण्याचे तास</strong> (रिॲक्टर फीड पंप-1 <strong>2.95</strong>, ब्लोअर-1 <strong>12.02</strong>), रिॲक्टर फीड पंप आणि <strong>ब्लोअर</strong> चे ऑन/ऑफ चार्ट, आणि &lt; 0.75 kg/cm² संदर्भासमोर <strong>ब्लोअर हेडर प्रेशर</strong> <strong>0.42</strong>. पुढे: ब्लोअर VFD फ्रिक्वेन्सी, फिल्टर फीड आणि स्लज रीसर्क्युलेशन पंप, MGF आणि ACF प्रेशर, UF फीड पंप, UF आणि MCF इनलेट प्रेशर, UF CIP आणि बॅकवॉश, UV सिस्टम, NaOH डोसिंग आणि <strong>ट्रिप स्टेटस</strong>.",
          voice: "उपकरण कामगिरी प्रत्येक पंप आणि ब्लोअरचे चालण्याचे तास, ऑन-ऑफ स्थिती आणि प्रेशर ट्रिप स्टेटसपर्यंत दाखवते.",
        },
        {
          label: 'मर्यादा', title: 'कोणताही कालावधी, कोणतीही पातळी',
          body: "रेंज पिकर <strong>आज</strong> पासून <strong>मागील 6 महिने</strong> पर्यंत किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तास</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> देतो. <strong>ग्रॅन्युलॅरिटी</strong> कालावधीनुसार बदलते — छोट्या कालावधीसाठी <strong>तास</strong> किंवा <strong>दिवस</strong>, मागील 6 महिन्यांसाठी <strong>आठवडे</strong> किंवा <strong>महिने</strong> — आणि <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढतो.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी कालावधीनुसार बदलते, आणि अप्लाय सिलेक्शन प्रत्येक चार्ट पुन्हा काढतो.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्रत्येक ॲमेझॉन साइटच्या झलकेसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. स्टॉकसाठी <strong>इन्व्हेंटरी</strong> आणि <strong>केमिकल लॉग</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>. टँकनिहाय, मशीननिहाय तपशिलासाठी <strong>ॲमेझॉन AMD-2</strong> <strong>ॲनालिटिक्स</strong>. ही सगळी पेजेस साइडबारमधून उघडतात: <strong>डॅशबोर्ड</strong>, <strong>तिकिटे</strong>, <strong>इन्व्हेंटरी</strong> (वस्तू उघडल्यावर <strong>केमिकल लॉग</strong>), <strong>स्काडाव्ह्यू – ॲमेझॉन वर्कस्पेस</strong>, आणि <strong>AMD-2</strong> → <strong>ॲनालिटिक्स</strong> किंवा <strong>मेंटेनन्स</strong>.",
          voice: "प्रत्येक साइटच्या झलकेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी तिकिटे, स्टॉकसाठी इन्व्हेंटरी, लाइव्ह स्काडाव्ह्यू, आणि सखोल तपशिलासाठी AMD-2 ॲनालिटिक्स. ही सगळी पेजेस साइडबारमधून उघडतात.",
        },
      ],
    },
  },
};

export default lesson;
