import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amazon-del-4-dashboard`;

/**
 * Demo — Amazon DEL-4, platform tour.  (hidden module-demos)
 *
 * Built from the 5:29 recording uploaded 2026-11-27 (Content Studio job
 * dfb82d18, demo_style=overview, no notes). New demo — no earlier DEL-4 demo.
 *
 * The recording: the Amazon group Dashboard ("Unified- Drag and Drop page")
 * scrolled top to bottom — Map Widget and Manual Tickets, Plant Efficiency,
 * Inlet and Outlet Water for eight sites, Turbidity charts (one expanded, the
 * chart menu with Table / Bar Graph), Aeration DO, Total Energy Consumption,
 * Energy Per KL, Total Inlet & Outlet Water charts → side menu → Inventory
 * (store tabs, Amazon DEL-4 items) → Tickets (counters, list, one DEL-4
 * ticket with its history) → ScadaView – Amazon Workspace → the Amazon DEL-4
 * live process → Amazon DEL-4 → Analytics (Water Quantity and Availability,
 * expanded Tank Levels with series toggled, Inlet and Outlet Water Quality,
 * Biological Process Health, temperature, Energy Consumption, Equipment
 * Performance and Maintenance, Auto Manual and Trip Status) → granularity and
 * range dropdowns → range picker (12/24 hour, Smart Hours, Hours / Days,
 * Weekly / Monthly, Last 3 Months, Last 7 Days) and Save Current View.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one — mostly
 * by exact cross-frame patches (same box from a frame ±0.4–0.8 s later where
 * the page is unchanged), plus in-frame clones on the menu row and the
 * tickets panel and a delogo on blank canvas in the process diagram.
 *
 * Judgement calls:
 *  - The dashboard is the Amazon group view (eight sites); the copy names
 *    DEL-4's own numbers where a card shows them and the group otherwise.
 *  - DEL-4's inlet / outlet cards, efficiency and its Inlet & Outlet Water
 *    chart read 0 / NA in the window, and the Energy per KL tile reads
 *    "Infinity" (energy over zero outflow); the copy says so plainly.
 *  - Outlet Turbidity 15 KLD reads 119.55 against its < 5 NTU reference;
 *    stated as shown, without diagnosing it.
 *  - DEL-4's Maintenance page appears in the menu only (never opened), so it
 *    is named, not demonstrated. Auto Manual Status is named with Trip Status.
 */
const lesson: Lesson = {
  id: 'demo-amazon-del-4-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 9,
  estimatedMinutes: 4,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    map: `${BASE}/map.jpg`,
    efficiency: `${BASE}/efficiency.jpg`,
    inout: `${BASE}/inout.jpg`,
    turbidity: `${BASE}/turbidity.jpg`,
    expand: `${BASE}/expand.jpg`,
    do: `${BASE}/do.jpg`,
    energy: `${BASE}/energy.jpg`,
    perkl: `${BASE}/perkl.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    tanks: `${BASE}/tanks.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
    aenergy: `${BASE}/aenergy.jpg`,
    pumps: `${BASE}/pumps.jpg`,
    trips: `${BASE}/trips.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.8%', height: '91%' },
      cursor: [
        { at: 0, x: 5, y: 13.3 },
        { at: 0.12, x: 5, y: 20.2 },
        { at: 0.24, x: 5, y: 27 },
        { at: 0.36, x: 8, y: 35.7 },
        { at: 0.5, x: 8, y: 44.4 },
        { at: 0.65, x: 7, y: 71.9 },
        { at: 0.78, x: 6, y: 78.9 },
        { at: 0.9, x: 8, y: 85.7 },
      ],
    },
    // S2 — page controls (analytics page bar)
    {
      mode: 'detail', screenshot: 'analytics', caption: 'The controls that drive every page',
      spotlight: { top: '10%', left: '1.5%', width: '97%', height: '22.5%' },
      cursor: [
        { at: 0, x: 11, y: 26 },
        { at: 0.2, x: 46.5, y: 26 },
        { at: 0.32, x: 55, y: 26 },
        { at: 0.45, x: 68, y: 26 },
        { at: 0.55, x: 85, y: 26 },
        { at: 0.68, x: 76, y: 14.5 },
        { at: 0.78, x: 81, y: 14.5 },
        { at: 0.86, x: 86, y: 14.5 },
        { at: 0.93, x: 91, y: 14.5 },
        { at: 0.98, x: 96, y: 14.5 },
      ],
    },
    // S3 — Map Widget and Manual Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'Every site on one map',
      spotlight: { top: '30.5%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 11, y: 14.5 },
        { at: 0.2, x: 27.8, y: 60.5 },
        { at: 0.35, x: 30.4, y: 64.5 },
        { at: 0.5, x: 42, y: 33.5 },
        { at: 0.65, x: 62, y: 47 },
        { at: 0.78, x: 62, y: 58 },
        { at: 0.92, x: 60, y: 96 },
      ],
    },
    // S4 — Plant Efficiency
    {
      mode: 'detail', screenshot: 'efficiency', caption: 'Plant efficiency, site by site',
      spotlight: { top: '50.5%', left: '1.5%', width: '97%', height: '34.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 69 },
        { at: 0.18, x: 25.6, y: 69 },
        { at: 0.34, x: 41.8, y: 69 },
        { at: 0.5, x: 58, y: 69 },
        { at: 0.66, x: 74.3, y: 69 },
        { at: 0.8, x: 79, y: 53.8 },
        { at: 0.92, x: 90.4, y: 66 },
      ],
    },
    // S5 — Inlet and Outlet Water
    {
      mode: 'detail', screenshot: 'inout', caption: 'Water in, water out',
      spotlight: { top: '18.5%', left: '1.5%', width: '97%', height: '69.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 32 },
        { at: 0.15, x: 41.8, y: 32 },
        { at: 0.3, x: 58, y: 32 },
        { at: 0.45, x: 74.3, y: 32 },
        { at: 0.58, x: 90.4, y: 32 },
        { at: 0.72, x: 41.8, y: 68 },
        { at: 0.84, x: 58, y: 68 },
        { at: 0.94, x: 90.4, y: 68 },
      ],
    },
    // S6 — Turbidity
    {
      mode: 'detail', screenshot: 'turbidity', caption: 'Turbidity against its band',
      spotlight: { top: '20.5%', left: '1.5%', width: '97%', height: '68.5%' },
      cursor: [
        { at: 0, x: 14, y: 50 },
        { at: 0.2, x: 27.3, y: 66.7 },
        { at: 0.4, x: 45, y: 45 },
        { at: 0.55, x: 59.6, y: 50.3 },
        { at: 0.7, x: 61, y: 23 },
        { at: 0.85, x: 80, y: 45 },
      ],
    },
    // S7 — expanded chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open any chart full size',
      spotlight: { top: '14.5%', left: '5%', width: '90.2%', height: '71.5%' },
      cursor: [
        { at: 0, x: 18, y: 17 },
        { at: 0.3, x: 50, y: 50 },
        { at: 0.5, x: 88.8, y: 28 },
        { at: 0.75, x: 88.6, y: 17 },
        { at: 0.9, x: 50, y: 78 },
      ],
    },
    // S8 — Aeration DO
    {
      mode: 'detail', screenshot: 'do', caption: 'Aeration DO, every site',
      spotlight: { top: '20.5%', left: '1.5%', width: '97%', height: '69.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 34.5 },
        { at: 0.2, x: 41.8, y: 34.5 },
        { at: 0.4, x: 58, y: 34.5 },
        { at: 0.6, x: 90.4, y: 34.5 },
        { at: 0.78, x: 9.4, y: 70 },
        { at: 0.9, x: 25.6, y: 70 },
      ],
    },
    // S9 — Total Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, site by site',
      spotlight: { top: '40.5%', left: '1.5%', width: '97%', height: '59.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 55 },
        { at: 0.2, x: 25.6, y: 55 },
        { at: 0.35, x: 30.4, y: 43.5 },
        { at: 0.55, x: 90.4, y: 55 },
        { at: 0.75, x: 9.4, y: 90 },
        { at: 0.9, x: 25.6, y: 90 },
      ],
    },
    // S10 — Energy per KL + Total Inlet & Outlet Water charts
    {
      mode: 'detail', screenshot: 'perkl', caption: 'Energy per kilolitre',
      spotlight: { top: '41.5%', left: '1.5%', width: '97%', height: '58.5%' },
      cursor: [
        { at: 0, x: 9.4, y: 56 },
        { at: 0.2, x: 58, y: 56 },
        { at: 0.38, x: 74.3, y: 56 },
        { at: 0.52, x: 90.4, y: 56 },
        { at: 0.7, x: 34, y: 90 },
        { at: 0.88, x: 66, y: 90 },
      ],
    },
    // S11 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock, store by store',
      spotlight: { top: '18%', left: '1.5%', width: '97%', height: '82%' },
      cursor: [
        { at: 0, x: 5.2, y: 21.5 },
        { at: 0.15, x: 44.7, y: 21.5 },
        { at: 0.3, x: 37, y: 29.5 },
        { at: 0.45, x: 4.5, y: 62.8 },
        { at: 0.6, x: 41.7, y: 53 },
        { at: 0.75, x: 70, y: 53 },
        { at: 0.9, x: 89, y: 53 },
      ],
    },
    // S12 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '10.5%', left: '1.5%', width: '97%', height: '89%' },
      cursor: [
        { at: 0, x: 14, y: 23 },
        { at: 0.18, x: 43, y: 23 },
        { at: 0.35, x: 68, y: 25 },
        { at: 0.52, x: 25, y: 42 },
        { at: 0.7, x: 24, y: 93 },
        { at: 0.88, x: 93.3, y: 14.5 },
      ],
    },
    // S13 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '12.5%', left: '9.5%', width: '81%', height: '75.5%' },
      cursor: [
        { at: 0, x: 22, y: 25.3 },
        { at: 0.18, x: 15, y: 47.5 },
        { at: 0.35, x: 30, y: 59.5 },
        { at: 0.52, x: 55, y: 31.3 },
        { at: 0.66, x: 62, y: 52.6 },
        { at: 0.78, x: 62, y: 62.6 },
        { at: 0.92, x: 87, y: 82.5 },
      ],
    },
    // S14 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Five plants, one live canvas',
      spotlight: { top: '10.5%', left: '1.5%', width: '97%', height: '88.5%' },
      cursor: [
        { at: 0, x: 14, y: 14 },
        { at: 0.18, x: 40.6, y: 38 },
        { at: 0.32, x: 57.6, y: 38 },
        { at: 0.46, x: 40.6, y: 59 },
        { at: 0.6, x: 57.6, y: 59 },
        { at: 0.72, x: 40.6, y: 80 },
        { at: 0.85, x: 75.5, y: 13.6 },
        { at: 0.95, x: 83, y: 13.6 },
      ],
    },
    // S15 — Amazon DEL-4 process
    {
      mode: 'detail', screenshot: 'process', caption: 'DEL-4, end to end',
      spotlight: { top: '10.5%', left: '1.5%', width: '97%', height: '88.5%' },
      cursor: [
        { at: 0, x: 12, y: 18.4 },
        { at: 0.15, x: 21, y: 38.5 },
        { at: 0.28, x: 38.3, y: 34 },
        { at: 0.4, x: 50.8, y: 35 },
        { at: 0.5, x: 57.3, y: 53.6 },
        { at: 0.6, x: 66.5, y: 71.5 },
        { at: 0.72, x: 65, y: 18.4 },
        { at: 0.8, x: 71.5, y: 18.4 },
        { at: 0.88, x: 80.5, y: 18.4 },
        { at: 0.96, x: 93, y: 83.3 },
      ],
    },
    // S16 — DEL-4 Analytics, Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'analytics', caption: "DEL-4's analytics page",
      spotlight: { top: '34%', left: '1.5%', width: '96.5%', height: '59.5%' },
      cursor: [
        { at: 0, x: 13, y: 70 },
        { at: 0.22, x: 38.5, y: 65.5 },
        { at: 0.42, x: 63, y: 50 },
        { at: 0.6, x: 63, y: 69.4 },
        { at: 0.78, x: 81.5, y: 54.7 },
        { at: 0.92, x: 92.7, y: 53.5 },
      ],
    },
    // S17 — expanded Tank Levels, series toggled
    {
      mode: 'detail', screenshot: 'tanks', caption: 'Pick the lines you want',
      spotlight: { top: '14.5%', left: '5%', width: '90.2%', height: '71.5%' },
      cursor: [
        { at: 0, x: 19.5, y: 25.2 },
        { at: 0.2, x: 34.5, y: 25.2 },
        { at: 0.38, x: 60, y: 25.2 },
        { at: 0.55, x: 88.3, y: 35.4 },
        { at: 0.72, x: 88.3, y: 51 },
        { at: 0.9, x: 88.6, y: 17 },
      ],
    },
    // S18 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality against its reference',
      spotlight: { top: '34%', left: '1.5%', width: '96.5%', height: '52.5%' },
      cursor: [
        { at: 0, x: 18, y: 37 },
        { at: 0.2, x: 30.5, y: 65.4 },
        { at: 0.4, x: 69.5, y: 70.6 },
        { at: 0.58, x: 81.5, y: 46 },
        { at: 0.74, x: 92, y: 44 },
        { at: 0.9, x: 81.5, y: 71 },
      ],
    },
    // S19 — Biological Process Health
    {
      mode: 'detail', screenshot: 'bio', caption: 'Biology inside the band',
      spotlight: { top: '33%', left: '1.5%', width: '97%', height: '67%' },
      cursor: [
        { at: 0, x: 14, y: 61 },
        { at: 0.18, x: 19.5, y: 68 },
        { at: 0.34, x: 46.3, y: 61.7 },
        { at: 0.5, x: 61.5, y: 61 },
        { at: 0.64, x: 85.6, y: 61 },
        { at: 0.78, x: 20, y: 90 },
        { at: 0.9, x: 51, y: 92 },
      ],
    },
    // S20 — Energy Consumption (analytics)
    {
      mode: 'detail', screenshot: 'aenergy', caption: 'Energy, and what it costs per KL',
      spotlight: { top: '34.5%', left: '1.5%', width: '67%', height: '52.5%' },
      cursor: [
        { at: 0, x: 22, y: 57 },
        { at: 0.3, x: 39.2, y: 49.6 },
        { at: 0.6, x: 51, y: 47.6 },
        { at: 0.85, x: 63, y: 47.6 },
      ],
    },
    // S21 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'pumps', caption: 'Every pump, every hour',
      spotlight: { top: '44%', left: '1.5%', width: '97%', height: '52.5%' },
      cursor: [
        { at: 0, x: 10, y: 54 },
        { at: 0.15, x: 10, y: 67 },
        { at: 0.3, x: 10, y: 93.2 },
        { at: 0.48, x: 37.5, y: 69 },
        { at: 0.68, x: 61.5, y: 61 },
        { at: 0.86, x: 86, y: 62 },
      ],
    },
    // S22 — Trip Status (and Auto Manual above)
    {
      mode: 'detail', screenshot: 'trips', caption: 'Trips at a glance',
      spotlight: { top: '46.5%', left: '2%', width: '43.3%', height: '52.3%' },
      cursor: [
        { at: 0, x: 9, y: 49 },
        { at: 0.2, x: 18, y: 60 },
        { at: 0.4, x: 30, y: 66 },
        { at: 0.6, x: 25, y: 79 },
        { at: 0.82, x: 42.5, y: 70 },
      ],
    },
    // S23 — range picker + Save Current View
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6%', left: '7.4%', width: '85.6%', height: '93.5%' },
      cursor: [
        { at: 0, x: 40, y: 16 },
        { at: 0.12, x: 52.6, y: 16 },
        { at: 0.24, x: 49, y: 22.6 },
        { at: 0.34, x: 63.7, y: 22.6 },
        { at: 0.46, x: 26.2, y: 31.3 },
        { at: 0.54, x: 31.4, y: 31.3 },
        { at: 0.64, x: 18.5, y: 41.7 },
        { at: 0.74, x: 19, y: 68.2 },
        { at: 0.86, x: 77.8, y: 86 },
        { at: 0.95, x: 77.4, y: 95.2 },
      ],
    },
    // S24 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.8%', height: '91%' },
      cursor: [
        { at: 0, x: 5, y: 13.3 },
        { at: 0.2, x: 5, y: 27 },
        { at: 0.35, x: 5, y: 20.2 },
        { at: 0.5, x: 8, y: 35.7 },
        { at: 0.68, x: 6, y: 78.9 },
        { at: 0.85, x: 8, y: 85.7 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amazon DEL-4,<br><em>your plant in the whole picture.</em>',
      subtitle:
        'A quick tour of your platform — the Amazon dashboard, inventory, tickets, ScadaView and the Amazon DEL-4 analytics page — and how to move between them.',
      chapter: 'Demo · Amazon DEL-4',
      steps: [
        {
          label: 'Navigate', title: 'Every page, one menu away',
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens the side navigation: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Amazon Workspace</strong>, and one entry per site — Amazon Lucknow, DED, DEL-5, DEL-2, <strong>DEL-4</strong>, ISK 3, AMD-2 and MBOX. Open <strong>Amazon DEL-4</strong> for its <strong>Maintenance</strong> and <strong>Amazon DEL-4 Analytics</strong> pages.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. The menu opens every page — the dashboard, inventory, tickets, ScadaView, and an entry for each Amazon site. Open Amazon DEL-4 for its analytics and maintenance.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit the <strong>AI insights</strong> button, <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets. Refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Every site on one map',
          body: "From the sidebar, open <strong>Dashboard</strong>. The <strong>Dashboard</strong> opens on the <strong>Unified – Drag and Drop page</strong>: a <strong>Map Widget</strong> that pins each Amazon site with its reading — switchable, here <strong>Turbidity</strong> — beside <strong>Manual Tickets</strong>, each with its description, plant and type, like <em>EQT tank level is high (reached 90%)</em> at Amazon DEL-5.",
          voice: "From the sidebar, open Dashboard. The dashboard opens on a map of every Amazon site with its reading, next to the manual tickets each site has raised.",
        },
        {
          label: 'Efficiency', title: 'Plant efficiency, site by site',
          body: "<strong>Plant Efficiency</strong> gives one gauge per site for the last 24 hours: Amazon Lucknow <strong>82.92%</strong> (up <strong>47%</strong>), ISK 3 <strong>189.19</strong>, DEL-2 <strong>60</strong>. <strong>Amazon DEL-4</strong> reads <strong>NA</strong> in this window, because no flow was recorded. Hover any card for download, edit and info.",
          voice: "Plant efficiency gives each site a gauge. DEL-4 reads N A in this window, because no flow was recorded.",
        },
        {
          label: 'Water', title: 'Water in, water out',
          body: "<strong>Inlet and Outlet Water</strong> shows each site's KL for the window and the change from the last one: Lucknow inlet <strong>64.57 KL</strong>, DEL-5 <strong>83</strong> in and <strong>80.85</strong> out, MBOX <strong>9.05</strong> in and <strong>24.91</strong> out. <strong>Amazon DEL-4</strong> shows <strong>0</strong> in and out, down <strong>100%</strong> — worth a look at its flowmeters.",
          voice: "Inlet and outlet water cards show each site's volume and its change. DEL-4 shows zero in and out, down a hundred percent.",
        },
        {
          label: 'Turbidity', title: 'Turbidity against its band',
          body: "<strong>Turbidity</strong> charts treated-water turbidity (TWT-TUR) per site, shaded <strong>green</strong> inside the acceptable band and <strong>red</strong> outside it: DEL-2 drops to <strong>9.27 NTU</strong> but stays in the red; Lucknow ends at <strong>4.13</strong> in the green. ISK 3, DEL-4 and DEL-5 follow below.",
          voice: "Turbidity charts are shaded green inside the band and red outside it, so a site out of range stands out at once.",
        },
        {
          label: 'Expand', title: 'Open any chart full size',
          body: "Hover a chart for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (switch to <strong>Table</strong> or <strong>Bar Graph</strong>), <strong>edit</strong> and <strong>info</strong>. Expanded, Amazon ISK 3's turbidity ends at <strong>3.66 NTU</strong>; drag to zoom, and <strong>Reset Zoom</strong> returns.",
          voice: "Hover any chart to download it, expand it, or switch it to a table or bar graph. Expanded, you can zoom in and reset.",
        },
        {
          label: 'DO', title: 'Aeration DO, every site',
          body: "<strong>Aeration DO</strong> puts every site's dissolved oxygen side by side: <strong>Amazon DEL-4</strong> <strong>1.75 ppm</strong>, DEL-5 <strong>1.01</strong>, ISK 3 <strong>2.44</strong>, AMD-2 <strong>1.16</strong>, Lucknow <strong>0.1</strong> and DEL-2 <strong>10.25</strong>; DED and MBOX read <strong>NA</strong>.",
          voice: "Aeration D O sets every site side by side. DEL-4 holds at one point seven five p p m.",
        },
        {
          label: 'Energy', title: 'Energy, site by site',
          body: "<strong>Total Energy Consumption</strong> gives each site's kWh with its change: Lucknow <strong>288.6</strong>, DEL-5 <strong>284</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, and <strong>Amazon DEL-4</strong> <strong>32.5 kWh</strong>, up <strong>2%</strong>.",
          voice: "Total energy shows each site's consumption. DEL-4 used thirty two point five kilowatt hours, up two percent.",
        },
        {
          label: 'Per KL', title: 'Energy per kilolitre',
          body: "<strong>Energy Per (KL)</strong> divides energy by treated water: <strong>Amazon DEL-4</strong> <strong>1.51</strong>, Lucknow <strong>4.47</strong>, ISK 3 <strong>3.72</strong>, DEL-5 <strong>12.75</strong>. Below, <strong>Total Inlet &amp; Outlet Water</strong> charts the cumulative inlet and outlet for each site across the day.",
          voice: "Energy per kilolitre shows how hard each site works for its water. Below, cumulative inlet and outlet charts for each site.",
        },
        {
          label: 'Inventory', title: 'Stock, store by store',
          body: "From the sidebar, open <strong>Inventory</strong>. <strong>Inventory</strong> has a tab for <strong>All Store</strong> and each site's store, and an asset tab per site. On <strong>Amazon DEL-4</strong>, every item — <strong>Urea</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>DAP</strong>, Hypo, HCL, Caustic and the test kits — shows its store, <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> consumption. The warning icon marks items with no stock entered yet.",
          voice: "From the sidebar, open Inventory. Inventory lists every chemical and kit for DEL-4, with stock, last use, and actual against expected consumption. Warnings mark items still to be stocked.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>Tickets</strong> counts <strong>48 open</strong> (2 critical, 41 overdue, 41 escalated) and <strong>191 closed</strong>, split by category — Process, Electrical, Admin, Lab and more. Each ticket shows its tags (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), created time, category and plant. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Tickets counts open and closed issues across all sites by category. Each one shows its tags, its plant and its escalation level.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "A DEL-4 ticket opens with its tags (here <strong>Escalation Level 3</strong>), when it was created, the plant and the <strong>Problem</strong> — <em>Sludge Recirculation pump has been out of auto mode for the last hour</em>. The <strong>History</strong> records each step: problem raised, marked overdue, escalated. Add a comment, or <strong>Resolve</strong> it.",
          voice: "Each ticket keeps the problem and a history of every step — raised, overdue, escalated. Comment on it, then resolve it.",
        },
        {
          label: 'ScadaView', title: 'Five plants, one live canvas',
          body: "From the sidebar, open <strong>ScadaView – Amazon Workspace</strong>. <strong>ScadaView – Amazon Workspace</strong> shows Amazon Lucknow, DEL-5, <strong>DEL-4</strong>, AMD-2 and DED on one <strong>LIVE</strong> canvas. Pick a time and press <strong>play</strong> to replay it; click a plant to open its process.",
          voice: "From the sidebar, open ScadaView, Amazon Workspace. ScadaView puts your Amazon plants on one live canvas. Click DEL-4 to open its process.",
        },
        {
          label: 'Process', title: 'DEL-4, end to end',
          body: "<strong>Amazon DEL-4</strong> opens as a live process diagram — the inlet and equalization, two treatment streams with their tube settlers and pressure filters, then UF and the treated water and sludge tanks. Use <strong>Group Control</strong> and <strong>Unit Processes</strong>, <strong>Set as Default</strong>, and zoom bottom right.",
          voice: "DEL-4 opens as a live process diagram, from the inlet through both treatment streams to the treated water tanks. Replay any moment, and zoom in.",
        },
        {
          label: 'Analytics', title: "DEL-4's analytics page",
          body: "From the sidebar, open <strong>Amazon DEL-4</strong> → <strong>Amazon DEL-4 Analytics</strong>. <strong>Amazon DEL-4 Analytics</strong> opens on <strong>Water Quantity and Availability</strong>: <strong>Tank Levels (%)</strong>, <strong>Inlet &amp; Outlet Water</strong> against the <strong>60 KLD</strong> capacity (flat at 0 in this window), and <strong>Water Volume in Tank</strong> — Equalization Tank-1 <strong>23.89 KL</strong> of 31.2, UF Treated Water <strong>5.97</strong>, Treated Water Tank-1 <strong>5.68</strong>. Tiles add <strong>Total Inlet Flow</strong> and <strong>Outlet Flowmeter-1</strong>.",
          voice: "From the sidebar, open Amazon DEL-4, then its analytics page. DEL-4's analytics page opens on tank levels, inlet and outlet against its sixty K L D capacity, and the water held in every tank.",
        },
        {
          label: 'Tank levels', title: 'Pick the lines you want',
          body: "Expand <strong>Tank Levels</strong> and click legend entries to hide or show each tank. Here only <strong>Chlorine Contact Tank-1</strong> (ending <strong>60.47%</strong>) and <strong>Equalization Tank-1</strong> (<strong>76.34%</strong>) are left on, so their swings over the day are easy to compare.",
          voice: "Click the legend to hide or show any tank. Here just the chlorine contact and equalization tanks are left, so their swings are easy to compare.",
        },
        {
          label: 'Quality', title: 'Quality against its reference',
          body: "<strong>Inlet and Outlet Water Quality</strong> shades each chart with its reference: <strong>Outlet Turbidity 15 KLD</strong> reads <strong>119.55</strong> against <strong>&lt; 5 NTU</strong>, deep in the red, and <strong>Outlet Turbidity 45KLD</strong> ends at <strong>12.2</strong>. Tiles for equalization pH, equalization TDS and treated-water pH show <strong>No Data Available</strong> in this window.",
          voice: "Quality charts are shaded against their reference. Outlet turbidity on the fifteen K L D stream is well above its limit of five.",
        },
        {
          label: 'Biology', title: 'Biology inside the band',
          body: "<strong>Biological Process Health</strong> charts <strong>Aeration tanks DO</strong> against the <strong>1.5–2.5 ppm</strong> band — <strong>1.13</strong> on the 45 KLD stream, <strong>1.76</strong> on the 15 KLD — next to the <strong>45 KLD</strong> and <strong>15 KLD Blower</strong> frequencies (<strong>40</strong> and <strong>30</strong>). Below sit the <strong>Temperature of Treated water Tank</strong> and SV-30 tiles.",
          voice: "Biology charts aeration D O against its band for both streams, beside each blower's frequency, then temperature and S V thirty.",
        },
        {
          label: 'Energy', title: 'Energy, and what it costs per KL',
          body: "<strong>Energy Consumption (KW)</strong> climbs to <strong>32.6</strong> over the day, matched by the <strong>Custom Widget3</strong> tile at <strong>32.60</strong>. The <strong>Energy per KL</strong> tile reads <strong>Infinity</strong> here — energy divided by zero recorded outflow — so it will read normally once the outlet flowmeter reports again.",
          voice: "Energy climbs through the day. Energy per kilolitre reads infinity here, because the outlet flow recorded zero.",
        },
        {
          label: 'Equipment', title: 'Every pump, every hour',
          body: "<strong>Equipment Performance and Maintenance</strong> lists <strong>Equipment Running Hours</strong> — Anoxic Mixer <strong>14.55</strong>, Sludge recirculation Pump-1 <strong>18.25</strong>, Pump-4 <strong>19.37</strong>, UF Feed Pump-1 <strong>2.37</strong> — then on/off charts for the <strong>Bar screen level</strong>, <strong>Reactor Feed Pump</strong> and <strong>Anoxic Mixer [45 KLD]</strong>, and on through blowers, filters and UF.",
          voice: "Equipment lists each pump's running hours, then an on-off chart for every pump, mixer and blower.",
        },
        {
          label: 'Trips', title: 'Trips at a glance',
          body: "Further down, <strong>Auto Manual Status</strong> shows which equipment ran in auto, and <strong>Trip Status (1 = Trip)</strong> follows every reactor feed, filter feed, sludge, dosing and UF pump, the four blowers and the anoxic mixer — all at <strong>0</strong>, no trips in this window.",
          voice: "Auto manual status and trip status follow every pump and blower. No trips in this window.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker offers <strong>Today</strong> through <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. <strong>Granularity</strong> follows the window — Hours or Days here, Weekly or Monthly for longer ranges. <strong>Apply Selection</strong> redraws every chart, and <strong>Save Current View</strong> keeps it.",
          voice: "Pick a preset or custom dates, choose the granularity, and apply. Save current view keeps it for next time.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> to compare every Amazon site. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for stock. <strong>ScadaView</strong> for the live process. <strong>Amazon DEL-4 Analytics</strong> for tanks, quality, biology, energy and every pump. Every page is one click away in the sidebar — open it from the <strong>menu icon</strong> at the top left.",
          voice: "Dashboard to compare your sites, tickets for what needs attention, inventory for stock, ScadaView live, and DEL-4 analytics for the detail. All of them sit in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'अमेज़न DEL-4,<br><em>पूरी तस्वीर में आपका प्लांट।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — अमेज़न डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और अमेज़न DEL-4 का एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अमेज़न DEL-4',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर पेज, एक मेन्यू दूर',
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइड नेविगेशन खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong>, और हर साइट की एक एंट्री — अमेज़न लखनऊ, DED, DEL-5, DEL-2, <strong>DEL-4</strong>, ISK 3, AMD-2 और MBOX। <strong>अमेज़न DEL-4</strong> खोलें, उसके <strong>मेंटेनेंस</strong> और <strong>अमेज़न DEL-4 एनालिटिक्स</strong> पेज के लिए।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन से। मेन्यू हर पेज खोलता है — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू, और हर अमेज़न साइट की एंट्री। एनालिटिक्स और मेंटेनेंस के लिए अमेज़न DEL-4 खोलें।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>AI इनसाइट्स</strong> बटन, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की सीमा सभी विजेट चलाते हैं। रिफ्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'हर साइट एक मैप पर',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। <strong>डैशबोर्ड</strong> <strong>यूनिफ़ाइड – ड्रैग एंड ड्रॉप पेज</strong> पर खुलता है: एक <strong>मैप विजेट</strong> जो हर अमेज़न साइट को उसकी रीडिंग के साथ दिखाता है — बदली जा सकती है, यहाँ <strong>टर्बिडिटी</strong> — और साथ में <strong>मैनुअल टिकट</strong>, हर एक अपने विवरण, प्लांट और प्रकार के साथ, जैसे अमेज़न DEL-5 पर <em>EQT टैंक लेवल ऊँचा है (90% तक पहुँचा)</em>।",
          voice: "साइडबार से डैशबोर्ड खोलें। डैशबोर्ड हर अमेज़न साइट और उसकी रीडिंग के मैप पर खुलता है, साथ में हर साइट के मैनुअल टिकट।",
        },
        {
          label: 'एफ़िशिएंसी', title: 'प्लांट एफ़िशिएंसी, साइट दर साइट',
          body: "<strong>प्लांट एफ़िशिएंसी</strong> पिछले 24 घंटों के लिए हर साइट का एक गेज देती है: अमेज़न लखनऊ <strong>82.92%</strong> (<strong>47%</strong> ऊपर), ISK 3 <strong>189.19</strong>, DEL-2 <strong>60</strong>। <strong>अमेज़न DEL-4</strong> इस अवधि में <strong>NA</strong> दिखाता है, क्योंकि कोई फ़्लो दर्ज नहीं हुआ। किसी भी कार्ड पर होवर करें — डाउनलोड, एडिट और इन्फ़ो।",
          voice: "प्लांट एफ़िशिएंसी हर साइट को एक गेज देती है। DEL-4 इस अवधि में N A दिखाता है, क्योंकि कोई फ़्लो दर्ज नहीं हुआ।",
        },
        {
          label: 'पानी', title: 'आने वाला पानी, जाने वाला पानी',
          body: "<strong>इनलेट और आउटलेट वॉटर</strong> हर साइट के KL और पिछली अवधि से बदलाव दिखाता है: लखनऊ इनलेट <strong>64.57 KL</strong>, DEL-5 <strong>83</strong> इन और <strong>80.85</strong> आउट, MBOX <strong>9.05</strong> इन और <strong>24.91</strong> आउट। <strong>अमेज़न DEL-4</strong> इन और आउट दोनों <strong>0</strong> दिखाता है, <strong>100%</strong> नीचे — उसके फ़्लोमीटर देखने लायक हैं।",
          voice: "इनलेट और आउटलेट कार्ड हर साइट की मात्रा और उसका बदलाव दिखाते हैं। DEL-4 इन और आउट दोनों शून्य दिखाता है, सौ प्रतिशत नीचे।",
        },
        {
          label: 'टर्बिडिटी', title: 'बैंड के सामने टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> हर साइट की ट्रीटेड-वॉटर टर्बिडिटी (TWT-TUR) दिखाती है, स्वीकार्य बैंड के अंदर <strong>हरा</strong> और बाहर <strong>लाल</strong>: DEL-2 गिरकर <strong>9.27 NTU</strong> पर आता है पर लाल में ही रहता है; लखनऊ <strong>4.13</strong> पर हरे में खत्म होता है। ISK 3, DEL-4 और DEL-5 नीचे हैं।",
          voice: "टर्बिडिटी चार्ट बैंड के अंदर हरे और बाहर लाल रंग में हैं, इसलिए सीमा से बाहर की साइट तुरंत दिखती है।",
        },
        {
          label: 'बड़ा करें', title: 'कोई भी चार्ट पूरा खोलें',
          body: "चार्ट पर होवर करें — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong> (<strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में बदलें), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। बड़ा करने पर अमेज़न ISK 3 की टर्बिडिटी <strong>3.66 NTU</strong> पर खत्म होती है; ड्रैग करके ज़ूम करें, और <strong>रीसेट ज़ूम</strong> से वापस आएँ।",
          voice: "किसी भी चार्ट पर होवर करके उसे डाउनलोड करें, बड़ा करें, या टेबल या बार ग्राफ़ में बदलें। बड़ा करके ज़ूम करें और रीसेट करें।",
        },
        {
          label: 'DO', title: 'एरेशन DO, हर साइट',
          body: "<strong>एरेशन DO</strong> हर साइट की घुली ऑक्सीजन साथ-साथ रखता है: <strong>अमेज़न DEL-4</strong> <strong>1.75 ppm</strong>, DEL-5 <strong>1.01</strong>, ISK 3 <strong>2.44</strong>, AMD-2 <strong>1.16</strong>, लखनऊ <strong>0.1</strong> और DEL-2 <strong>10.25</strong>; DED और MBOX <strong>NA</strong> दिखाते हैं।",
          voice: "एरेशन D O हर साइट को साथ-साथ रखता है। DEL-4 एक दशमलव सात पाँच p p m पर है।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइट दर साइट',
          body: "<strong>टोटल एनर्जी कंज़म्प्शन</strong> हर साइट के kWh और बदलाव देता है: लखनऊ <strong>288.6</strong>, DEL-5 <strong>284</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, और <strong>अमेज़न DEL-4</strong> <strong>32.5 kWh</strong>, <strong>2%</strong> ऊपर।",
          voice: "टोटल एनर्जी हर साइट की खपत दिखाती है। DEL-4 ने साढ़े बत्तीस किलोवाट घंटे इस्तेमाल किए, दो प्रतिशत ज़्यादा।",
        },
        {
          label: 'प्रति KL', title: 'प्रति किलोलीटर ऊर्जा',
          body: "<strong>एनर्जी पर (KL)</strong> ऊर्जा को ट्रीटेड पानी से भाग देता है: <strong>अमेज़न DEL-4</strong> <strong>1.51</strong>, लखनऊ <strong>4.47</strong>, ISK 3 <strong>3.72</strong>, DEL-5 <strong>12.75</strong>। नीचे <strong>टोटल इनलेट और आउटलेट वॉटर</strong> हर साइट का दिन भर का संचयी इनलेट और आउटलेट दिखाता है।",
          voice: "प्रति किलोलीटर ऊर्जा बताती है कि हर साइट अपने पानी के लिए कितनी मेहनत करती है। नीचे हर साइट के संचयी इनलेट और आउटलेट चार्ट हैं।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक, स्टोर दर स्टोर',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। <strong>इन्वेंटरी</strong> में <strong>ऑल स्टोर</strong> और हर साइट के स्टोर का टैब है, और हर साइट का एसेट टैब। <strong>अमेज़न DEL-4</strong> पर हर आइटम — <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>पॉली</strong>, <strong>DAP</strong>, हाइपो, HCL, कॉस्टिक और टेस्ट किट — अपना स्टोर, <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> खपत दिखाता है। चेतावनी आइकन उन आइटम पर है जिनका स्टॉक अभी दर्ज नहीं हुआ।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी DEL-4 का हर केमिकल और किट दिखाती है — स्टॉक, पिछली खपत, और अपेक्षित के सामने वास्तविक खपत। चेतावनी उन आइटम पर है जिनका स्टॉक अभी भरना है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>टिकट</strong> <strong>48 खुले</strong> (2 क्रिटिकल, 41 ओवरड्यू, 41 एस्केलेटेड) और <strong>191 बंद</strong> गिनता है, कैटेगरी के हिसाब से — प्रोसेस, इलेक्ट्रिकल, एडमिन, लैब और अन्य। हर टिकट अपने टैग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), बनने का समय, कैटेगरी और प्लांट दिखाता है। <strong>नया टिकट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। टिकट सभी साइटों के खुले और बंद मुद्दे कैटेगरी के हिसाब से गिनता है। हर टिकट अपने टैग, प्लांट और एस्केलेशन लेवल दिखाता है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "DEL-4 का एक टिकट अपने टैग (यहाँ <strong>एस्केलेशन लेवल 3</strong>), बनने का समय, प्लांट और <strong>समस्या</strong> के साथ खुलता है — <em>स्लज रीसर्कुलेशन पंप पिछले एक घंटे से ऑटो मोड से बाहर है</em>। <strong>हिस्ट्री</strong> हर कदम दर्ज करती है: समस्या उठी, ओवरड्यू हुआ, एस्केलेट हुआ। कमेंट जोड़ें, या <strong>रिज़ॉल्व</strong> करें।",
          voice: "हर टिकट समस्या और हर कदम का इतिहास रखता है — उठी, ओवरड्यू, एस्केलेट। कमेंट करें, फिर रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'पाँच प्लांट, एक लाइव कैनवस',
          body: "साइडबार से <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong> खोलें। <strong>स्काडाव्यू – अमेज़न वर्कस्पेस</strong> अमेज़न लखनऊ, DEL-5, <strong>DEL-4</strong>, AMD-2 और DED को एक <strong>लाइव</strong> कैनवस पर दिखाता है। समय चुनें और <strong>प्ले</strong> दबाकर उसे दोबारा देखें; किसी प्लांट पर क्लिक करके उसका प्रोसेस खोलें।",
          voice: "साइडबार से स्काडाव्यू, अमेज़न वर्कस्पेस खोलें। स्काडाव्यू आपके अमेज़न प्लांट एक लाइव कैनवस पर रखता है। उसका प्रोसेस खोलने के लिए DEL-4 पर क्लिक करें।",
        },
        {
          label: 'प्रोसेस', title: 'DEL-4, शुरू से अंत तक',
          body: "<strong>अमेज़न DEL-4</strong> एक लाइव प्रोसेस डायग्राम के रूप में खुलता है — इनलेट और इक्वलाइज़ेशन, दो ट्रीटमेंट स्ट्रीम अपने ट्यूब सेटलर और प्रेशर फ़िल्टर के साथ, फिर UF और ट्रीटेड वॉटर व स्लज टैंक। <strong>ग्रुप कंट्रोल</strong> और <strong>यूनिट प्रोसेस</strong>, <strong>डिफ़ॉल्ट सेट करें</strong>, और नीचे दाईं ओर ज़ूम।",
          voice: "DEL-4 एक लाइव प्रोसेस डायग्राम के रूप में खुलता है, इनलेट से दोनों ट्रीटमेंट स्ट्रीम होते हुए ट्रीटेड वॉटर टैंक तक। कोई भी पल दोबारा देखें, और ज़ूम करें।",
        },
        {
          label: 'एनालिटिक्स', title: 'DEL-4 का एनालिटिक्स पेज',
          body: "साइडबार से <strong>अमेज़न DEL-4</strong> → <strong>अमेज़न DEL-4 एनालिटिक्स</strong> खोलें। <strong>अमेज़न DEL-4 एनालिटिक्स</strong> <strong>वॉटर क्वांटिटी और उपलब्धता</strong> पर खुलता है: <strong>टैंक लेवल (%)</strong>, <strong>60 KLD</strong> क्षमता के सामने <strong>इनलेट और आउटलेट वॉटर</strong> (इस अवधि में 0 पर सपाट), और <strong>टैंक में पानी की मात्रा</strong> — इक्वलाइज़ेशन टैंक-1 <strong>23.89 KL</strong> (31.2 में से), UF ट्रीटेड वॉटर <strong>5.97</strong>, ट्रीटेड वॉटर टैंक-1 <strong>5.68</strong>। टाइल <strong>टोटल इनलेट फ़्लो</strong> और <strong>आउटलेट फ़्लोमीटर-1</strong> जोड़ती हैं।",
          voice: "साइडबार से अमेज़न DEL-4, फिर उसका एनालिटिक्स पेज खोलें। DEL-4 का एनालिटिक्स पेज टैंक लेवल, साठ K L D क्षमता के सामने इनलेट और आउटलेट, और हर टैंक के पानी पर खुलता है।",
        },
        {
          label: 'टैंक लेवल', title: 'जो लाइनें चाहिए, वही चुनें',
          body: "<strong>टैंक लेवल</strong> बड़ा करें और लेजेंड पर क्लिक करके हर टैंक छिपाएँ या दिखाएँ। यहाँ सिर्फ़ <strong>क्लोरीन कॉन्टैक्ट टैंक-1</strong> (<strong>60.47%</strong> पर खत्म) और <strong>इक्वलाइज़ेशन टैंक-1</strong> (<strong>76.34%</strong>) चालू हैं, इसलिए दिन भर के उनके उतार-चढ़ाव आसानी से तुलना होते हैं।",
          voice: "लेजेंड पर क्लिक करके कोई भी टैंक छिपाएँ या दिखाएँ। यहाँ सिर्फ़ क्लोरीन कॉन्टैक्ट और इक्वलाइज़ेशन टैंक बचे हैं, ताकि उनकी तुलना आसान हो।",
        },
        {
          label: 'गुणवत्ता', title: 'रेफ़रेंस के सामने गुणवत्ता',
          body: "<strong>इनलेट और आउटलेट वॉटर क्वालिटी</strong> हर चार्ट को उसके रेफ़रेंस के साथ रंगता है: <strong>आउटलेट टर्बिडिटी 15 KLD</strong> <strong>&lt; 5 NTU</strong> के सामने <strong>119.55</strong> पढ़ती है, गहरे लाल में, और <strong>आउटलेट टर्बिडिटी 45KLD</strong> <strong>12.2</strong> पर खत्म होती है। इक्वलाइज़ेशन pH, इक्वलाइज़ेशन TDS और ट्रीटेड-वॉटर pH की टाइल इस अवधि में <strong>डेटा उपलब्ध नहीं</strong> दिखाती हैं।",
          voice: "गुणवत्ता चार्ट उनके रेफ़रेंस के सामने रंगे हैं। पंद्रह K L D स्ट्रीम की आउटलेट टर्बिडिटी पाँच की सीमा से काफ़ी ऊपर है।",
        },
        {
          label: 'बायोलॉजी', title: 'बैंड के अंदर बायोलॉजी',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टैंक DO</strong> को <strong>1.5–2.5 ppm</strong> बैंड के सामने दिखाता है — 45 KLD स्ट्रीम पर <strong>1.13</strong>, 15 KLD पर <strong>1.76</strong> — साथ में <strong>45 KLD</strong> और <strong>15 KLD ब्लोअर</strong> की फ़्रीक्वेंसी (<strong>40</strong> और <strong>30</strong>)। नीचे <strong>ट्रीटेड वॉटर टैंक का तापमान</strong> और SV-30 टाइल हैं।",
          voice: "बायोलॉजी दोनों स्ट्रीम का एरेशन D O उसके बैंड के सामने दिखाती है, हर ब्लोअर की फ़्रीक्वेंसी के साथ, फिर तापमान और S V तीस।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL उसकी कीमत',
          body: "<strong>एनर्जी कंज़म्प्शन (KW)</strong> दिन भर में <strong>32.6</strong> तक चढ़ता है, और <strong>कस्टम विजेट3</strong> टाइल <strong>32.60</strong> दिखाती है। <strong>एनर्जी पर KL</strong> टाइल यहाँ <strong>Infinity</strong> दिखाती है — ऊर्जा को शून्य दर्ज आउटफ़्लो से भाग — इसलिए आउटलेट फ़्लोमीटर दोबारा रिपोर्ट करते ही यह सामान्य दिखेगी।",
          voice: "ऊर्जा दिन भर चढ़ती है। प्रति किलोलीटर ऊर्जा यहाँ इन्फ़िनिटी दिखाती है, क्योंकि आउटलेट फ़्लो शून्य दर्ज हुआ।",
        },
        {
          label: 'उपकरण', title: 'हर पंप, हर घंटा',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस और मेंटेनेंस</strong> <strong>इक्विपमेंट रनिंग आवर्स</strong> दिखाता है — एनॉक्सिक मिक्सर <strong>14.55</strong>, स्लज रीसर्कुलेशन पंप-1 <strong>18.25</strong>, पंप-4 <strong>19.37</strong>, UF फ़ीड पंप-1 <strong>2.37</strong> — फिर <strong>बार स्क्रीन लेवल</strong>, <strong>रिएक्टर फ़ीड पंप</strong> और <strong>एनॉक्सिक मिक्सर [45 KLD]</strong> के ऑन/ऑफ़ चार्ट, और आगे ब्लोअर, फ़िल्टर और UF।",
          voice: "उपकरण सेक्शन हर पंप के रनिंग आवर्स दिखाता है, फिर हर पंप, मिक्सर और ब्लोअर का ऑन-ऑफ़ चार्ट।",
        },
        {
          label: 'ट्रिप', title: 'ट्रिप एक नज़र में',
          body: "और नीचे, <strong>ऑटो मैनुअल स्टेटस</strong> दिखाता है कि कौन सा उपकरण ऑटो में चला, और <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> हर रिएक्टर फ़ीड, फ़िल्टर फ़ीड, स्लज, डोज़िंग और UF पंप, चारों ब्लोअर और एनॉक्सिक मिक्सर को दिखाता है — सब <strong>0</strong> पर, इस अवधि में कोई ट्रिप नहीं।",
          voice: "ऑटो मैनुअल स्टेटस और ट्रिप स्टेटस हर पंप और ब्लोअर को दिखाते हैं। इस अवधि में कोई ट्रिप नहीं।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "रेंज पिकर में <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong> हैं। <strong>ग्रैन्युलैरिटी</strong> अवधि के अनुसार बदलती है — यहाँ घंटे या दिन, लंबी अवधि के लिए साप्ताहिक या मासिक। <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है, और <strong>सेव करंट व्यू</strong> उसे सहेजता है।",
          voice: "कोई प्रीसेट या कस्टम तारीखें चुनें, ग्रैन्युलैरिटी चुनें, और अप्लाई करें। सेव करंट व्यू इसे अगली बार के लिए रखता है।",
        },
        {
          label: 'सारांश', title: 'किस काम के लिए कौन सा पेज',
          body: "हर अमेज़न साइट की तुलना के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। स्टॉक के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। टैंक, गुणवत्ता, बायोलॉजी, ऊर्जा और हर पंप के लिए <strong>अमेज़न DEL-4 एनालिटिक्स</strong>। हर पेज साइडबार में एक क्लिक दूर है — ऊपर बाईं ओर <strong>मेन्यू आइकन</strong> से खोलें।",
          voice: "साइटों की तुलना के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए टिकट, स्टॉक के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और विस्तार के लिए DEL-4 एनालिटिक्स। ये सब साइडबार में हैं।",
        },
      ],
    },
    ta: {
      title: 'அமேசான் DEL-4,<br><em>முழுப் படத்தில் உங்கள் ஆலை.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — அமேசான் டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் அமேசான் DEL-4 அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · அமேசான் DEL-4',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு பக்கமும், ஒரு மெனு தூரத்தில்',
          body: "எல்லாம் <strong>சைட்பார்</strong>-இல் தொடங்குகிறது. மேல் இடதுபுற <strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong>, மற்றும் ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — அமேசான் லக்னோ, DED, DEL-5, DEL-2, <strong>DEL-4</strong>, ISK 3, AMD-2, MBOX. <strong>அமேசான் DEL-4</strong>-ஐத் திறந்தால் அதன் <strong>மெயின்டனன்ஸ்</strong> மற்றும் <strong>அமேசான் DEL-4 அனலிட்டிக்ஸ்</strong> பக்கங்கள்.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேல் இடதுபுற மெனு ஐகானில். மெனு ஒவ்வொரு பக்கத்தையும் திறக்கிறது — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, ஒவ்வொரு அமேசான் தளத்துக்கும் ஒரு பதிவு. அனலிட்டிக்ஸ், மெயின்டனன்ஸுக்கு அமேசான் DEL-4-ஐத் திறக்கவும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கத்</strong> தேர்வு, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong> மற்றும் <strong>தொடக்க</strong> / <strong>முடிவு</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>AI இன்சைட்ஸ்</strong> பொத்தான், <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "ஒவ்வொரு பக்கத்திலும், பக்கத் தேர்வு, கிரானுலாரிட்டி, தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'ஒரே வரைபடத்தில் எல்லா தளங்களும்',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong> பக்கத்தைத் திறக்கவும். <strong>டாஷ்போர்டு</strong> <strong>யூனிஃபைட் – டிராக் அண்ட் டிராப் பக்கத்தில்</strong> திறக்கிறது: ஒவ்வொரு அமேசான் தளத்தையும் அதன் அளவீட்டுடன் காட்டும் <strong>மேப் விட்ஜெட்</strong> — மாற்றலாம், இங்கே <strong>டர்பிடிட்டி</strong> — அருகில் <strong>மேனுவல் டிக்கெட்டுகள்</strong>, ஒவ்வொன்றும் விளக்கம், ஆலை, வகையுடன், உதா. அமேசான் DEL-5-இல் <em>EQT டேங்க் நிலை அதிகம் (90% எட்டியது)</em>.",
          voice: "சைட்பாரில் டாஷ்போர்டு பக்கத்தைத் திறக்கவும். டாஷ்போர்டு ஒவ்வொரு அமேசான் தளத்தின் அளவீட்டுடன் வரைபடத்தில் திறக்கிறது, அருகில் ஒவ்வொரு தளத்தின் மேனுவல் டிக்கெட்டுகள்.",
        },
        {
          label: 'திறன்', title: 'ஆலைத் திறன், தளம் தளமாக',
          body: "<strong>பிளான்ட் எஃபிஷியன்சி</strong> கடந்த 24 மணிநேரத்துக்கு ஒவ்வொரு தளத்துக்கும் ஒரு கேஜ் தருகிறது: அமேசான் லக்னோ <strong>82.92%</strong> (<strong>47%</strong> உயர்வு), ISK 3 <strong>189.19</strong>, DEL-2 <strong>60</strong>. <strong>அமேசான் DEL-4</strong> இந்தக் காலத்தில் <strong>NA</strong> காட்டுகிறது, ஏனெனில் எந்த ஓட்டமும் பதிவாகவில்லை. எந்த கார்டின் மேலும் ஹோவர் செய்தால் டவுன்லோட், திருத்தம், தகவல்.",
          voice: "பிளான்ட் எஃபிஷியன்சி ஒவ்வொரு தளத்துக்கும் ஒரு கேஜ் தருகிறது. எந்த ஓட்டமும் பதிவாகாததால், DEL-4 இந்தக் காலத்தில் N A காட்டுகிறது.",
        },
        {
          label: 'நீர்', title: 'உள்ளே நீர், வெளியே நீர்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> ஒவ்வொரு தளத்தின் KL-ஐயும் முந்தைய காலத்திலிருந்து மாற்றத்தையும் காட்டுகிறது: லக்னோ இன்லெட் <strong>64.57 KL</strong>, DEL-5 உள்ளே <strong>83</strong>, வெளியே <strong>80.85</strong>, MBOX உள்ளே <strong>9.05</strong>, வெளியே <strong>24.91</strong>. <strong>அமேசான் DEL-4</strong> உள்ளேயும் வெளியேயும் <strong>0</strong>, <strong>100%</strong> குறைவு — அதன் ஃப்ளோமீட்டர்களைப் பார்க்க வேண்டியது.",
          voice: "இன்லெட், அவுட்லெட் கார்டுகள் ஒவ்வொரு தளத்தின் அளவையும் மாற்றத்தையும் காட்டுகின்றன. DEL-4 உள்ளேயும் வெளியேயும் பூஜ்யம், நூறு சதவீதம் குறைவு.",
        },
        {
          label: 'கலங்கல்', title: 'பட்டைக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>டர்பிடிட்டி</strong> ஒவ்வொரு தளத்தின் சுத்திகரித்த நீர் கலங்கலை (TWT-TUR) காட்டுகிறது, ஏற்கத்தக்க பட்டைக்குள் <strong>பச்சை</strong>, வெளியே <strong>சிவப்பு</strong>: DEL-2 <strong>9.27 NTU</strong>-க்கு இறங்கினாலும் சிவப்பிலேயே உள்ளது; லக்னோ <strong>4.13</strong>-இல் பச்சையில் முடிகிறது. ISK 3, DEL-4, DEL-5 கீழே.",
          voice: "டர்பிடிட்டி வரைபடங்கள் பட்டைக்குள் பச்சையாகவும் வெளியே சிவப்பாகவும் உள்ளன, அதனால் வரம்பை மீறிய தளம் உடனே தெரிகிறது.",
        },
        {
          label: 'பெரிதாக்கு', title: 'எந்த வரைபடத்தையும் முழு அளவில் திறக்கவும்',
          body: "வரைபடத்தின் மேல் ஹோவர் செய்தால் கருவிகள் — <strong>டவுன்லோட்</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>சார்ட் தேர்வு</strong> (<strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong>), <strong>திருத்தம்</strong>, <strong>தகவல்</strong>. பெரிதாக்கியதும், அமேசான் ISK 3-இன் டர்பிடிட்டி <strong>3.66 NTU</strong>-இல் முடிகிறது; இழுத்து ஜூம் செய்யவும், <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும்.",
          voice: "எந்த வரைபடத்தின் மேலும் ஹோவர் செய்து டவுன்லோட், பெரிதாக்கல், அல்லது டேபிள், பார் கிராஃபாக மாற்றலாம். பெரிதாக்கி ஜூம் செய்து ரீசெட் செய்யலாம்.",
        },
        {
          label: 'DO', title: 'ஏரேஷன் DO, ஒவ்வொரு தளமும்',
          body: "<strong>ஏரேஷன் DO</strong> ஒவ்வொரு தளத்தின் கரைந்த ஆக்சிஜனையும் அருகருகே வைக்கிறது: <strong>அமேசான் DEL-4</strong> <strong>1.75 ppm</strong>, DEL-5 <strong>1.01</strong>, ISK 3 <strong>2.44</strong>, AMD-2 <strong>1.16</strong>, லக்னோ <strong>0.1</strong>, DEL-2 <strong>10.25</strong>; DED, MBOX <strong>NA</strong>.",
          voice: "ஏரேஷன் D O ஒவ்வொரு தளத்தையும் அருகருகே வைக்கிறது. DEL-4 ஒன்று புள்ளி ஏழு ஐந்து p p m-இல் உள்ளது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், தளம் தளமாக',
          body: "<strong>டோட்டல் எனர்ஜி கன்சம்ப்ஷன்</strong> ஒவ்வொரு தளத்தின் kWh-ஐயும் மாற்றத்தையும் தருகிறது: லக்னோ <strong>288.6</strong>, DEL-5 <strong>284</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, <strong>அமேசான் DEL-4</strong> <strong>32.5 kWh</strong>, <strong>2%</strong> உயர்வு.",
          voice: "மொத்த ஆற்றல் ஒவ்வொரு தளத்தின் நுகர்வையும் காட்டுகிறது. DEL-4 முப்பத்திரண்டரை கிலோவாட் மணிநேரம் பயன்படுத்தியது, இரண்டு சதவீதம் உயர்வு.",
        },
        {
          label: 'KL-க்கு', title: 'ஒரு கிலோலிட்டருக்கு ஆற்றல்',
          body: "<strong>எனர்ஜி பர் (KL)</strong> ஆற்றலைச் சுத்திகரித்த நீரால் வகுக்கிறது: <strong>அமேசான் DEL-4</strong> <strong>1.51</strong>, லக்னோ <strong>4.47</strong>, ISK 3 <strong>3.72</strong>, DEL-5 <strong>12.75</strong>. கீழே, <strong>டோட்டல் இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> ஒவ்வொரு தளத்தின் நாள் முழுவதற்கான மொத்த இன்லெட், அவுட்லெட்டைக் காட்டுகிறது.",
          voice: "ஒரு கிலோலிட்டருக்கான ஆற்றல், ஒவ்வொரு தளமும் தன் நீருக்கு எவ்வளவு உழைக்கிறது என்று காட்டுகிறது. கீழே ஒவ்வொரு தளத்தின் மொத்த இன்லெட், அவுட்லெட் வரைபடங்கள்.",
        },
        {
          label: 'இன்வென்டரி', title: 'கையிருப்பு, ஸ்டோர் வாரியாக',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong> பக்கத்தைத் திறக்கவும். <strong>இன்வென்டரி</strong>யில் <strong>ஆல் ஸ்டோர்</strong> மற்றும் ஒவ்வொரு தளத்தின் ஸ்டோருக்கும் டேப், ஒவ்வொரு தளத்துக்கும் அசெட் டேப். <strong>அமேசான் DEL-4</strong>-இல் ஒவ்வொரு பொருளும் — <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>பாலி</strong>, <strong>DAP</strong>, ஹைப்போ, HCL, காஸ்டிக், சோதனைக் கிட்கள் — அதன் ஸ்டோர், <strong>கையிருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்த்த</strong>துக்கு எதிராக <strong>உண்மை</strong> நுகர்வைக் காட்டுகிறது. எச்சரிக்கை ஐகான் இன்னும் கையிருப்பு பதியாத பொருட்களைக் குறிக்கிறது.",
          voice: "சைட்பாரில் இன்வென்டரி பக்கத்தைத் திறக்கவும். இன்வென்டரி DEL-4-இன் ஒவ்வொரு ரசாயனத்தையும் கிட்டையும் காட்டுகிறது — கையிருப்பு, கடைசி பயன்பாடு, எதிர்பார்த்ததற்கு எதிராக உண்மை நுகர்வு. எச்சரிக்கைகள் இன்னும் நிரப்ப வேண்டியவற்றைக் குறிக்கின்றன.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணி வகைப்படுத்தி',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong> பக்கத்தைத் திறக்கவும். <strong>டிக்கெட்டுகள்</strong> <strong>48 திறந்தவை</strong> (2 கிரிட்டிக்கல், 41 காலாவதி, 41 எஸ்கலேட்டட்) மற்றும் <strong>191 மூடியவை</strong> எண்ணுகிறது, வகை வாரியாக — பிராசஸ், எலக்ட்ரிக்கல், அட்மின், லேப் மற்றும் பிற. ஒவ்வொரு டிக்கெட்டும் அதன் டேக்குகள் (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), உருவான நேரம், வகை, ஆலையைக் காட்டுகிறது. <strong>புதிய டிக்கெட் உருவாக்கு</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரில் டிக்கெட்டுகள் பக்கத்தைத் திறக்கவும். டிக்கெட்டுகள் எல்லா தளங்களின் திறந்த, மூடிய சிக்கல்களை வகை வாரியாக எண்ணுகிறது. ஒவ்வொன்றும் அதன் டேக்குகள், ஆலை, எஸ்கலேஷன் நிலையைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "ஒரு DEL-4 டிக்கெட் அதன் டேக்குகள் (இங்கே <strong>எஸ்கலேஷன் லெவல் 3</strong>), உருவான நேரம், ஆலை, <strong>சிக்கல்</strong> உடன் திறக்கிறது — <em>ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப் கடந்த ஒரு மணிநேரமாக ஆட்டோ மோடில் இல்லை</em>. <strong>ஹிஸ்டரி</strong> ஒவ்வொரு படியையும் பதிவு செய்கிறது: சிக்கல் எழுந்தது, காலாவதியானது, எஸ்கலேட் ஆனது. கருத்து சேர்க்கவும், அல்லது <strong>தீர்க்கவும்</strong>.",
          voice: "ஒவ்வொரு டிக்கெட்டும் சிக்கலையும் ஒவ்வொரு படியின் வரலாற்றையும் வைத்திருக்கிறது — எழுந்தது, காலாவதி, எஸ்கலேட். கருத்திட்டு, பிறகு தீர்க்கவும்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'ஐந்து ஆலைகள், ஒரு நேரலை கேன்வாஸ்',
          body: "சைட்பாரில் <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong> பக்கத்தைத் திறக்கவும். <strong>ஸ்காடாவியூ – அமேசான் வொர்க்ஸ்பேஸ்</strong> அமேசான் லக்னோ, DEL-5, <strong>DEL-4</strong>, AMD-2, DED ஆகியவற்றை ஒரே <strong>லைவ்</strong> கேன்வாஸில் காட்டுகிறது. ஒரு நேரத்தைத் தேர்ந்து <strong>ப்ளே</strong> அழுத்தி மீண்டும் பார்க்கவும்; ஒரு ஆலையைக் கிளிக் செய்தால் அதன் செயல்முறை திறக்கும்.",
          voice: "சைட்பாரில் ஸ்காடாவியூ, அமேசான் வொர்க்ஸ்பேஸ் பக்கத்தைத் திறக்கவும். ஸ்காடாவியூ உங்கள் அமேசான் ஆலைகளை ஒரே நேரலை கேன்வாஸில் வைக்கிறது. DEL-4-ஐக் கிளிக் செய்து அதன் செயல்முறையைத் திறக்கவும்.",
        },
        {
          label: 'செயல்முறை', title: 'DEL-4, தொடக்கம் முதல் முடிவு வரை',
          body: "<strong>அமேசான் DEL-4</strong> நேரலை செயல்முறை வரைபடமாகத் திறக்கிறது — இன்லெட், ஈக்வலைசேஷன், டியூப் செட்லர்கள், பிரஷர் ஃபில்டர்களுடன் இரண்டு சுத்திகரிப்பு ஓட்டங்கள், பிறகு UF, சுத்திகரித்த நீர், ஸ்லட்ஜ் டேங்குகள். <strong>குரூப் கன்ட்ரோல்</strong>, <strong>யூனிட் பிராசஸஸ்</strong>, <strong>இயல்பாக அமை</strong>, கீழ் வலதுபுறம் ஜூம்.",
          voice: "DEL-4 நேரலை செயல்முறை வரைபடமாகத் திறக்கிறது, இன்லெட்டிலிருந்து இரண்டு ஓட்டங்கள் வழியாக சுத்திகரித்த நீர் டேங்குகள் வரை. எந்த நொடியையும் மீண்டும் பார்க்கவும், ஜூம் செய்யவும்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'DEL-4-இன் அனலிட்டிக்ஸ் பக்கம்',
          body: "சைட்பாரில் <strong>அமேசான் DEL-4</strong> → <strong>அமேசான் DEL-4 அனலிட்டிக்ஸ்</strong> பக்கத்தைத் திறக்கவும். <strong>அமேசான் DEL-4 அனலிட்டிக்ஸ்</strong> <strong>வாட்டர் குவான்டிட்டி அண்ட் அவைலபிலிட்டி</strong>யில் திறக்கிறது: <strong>டேங்க் லெவல்ஸ் (%)</strong>, <strong>60 KLD</strong> திறனுக்கு எதிராக <strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> (இந்தக் காலத்தில் 0-இல் தட்டை), <strong>டேங்கில் நீர் அளவு</strong> — ஈக்வலைசேஷன் டேங்க்-1 <strong>23.89 KL</strong> (31.2-இல்), UF சுத்திகரித்த நீர் <strong>5.97</strong>, சுத்திகரித்த நீர் டேங்க்-1 <strong>5.68</strong>. டைல்கள் <strong>டோட்டல் இன்லெட் ஃப்ளோ</strong>, <strong>அவுட்லெட் ஃப்ளோமீட்டர்-1</strong> சேர்க்கின்றன.",
          voice: "சைட்பாரில் அமேசான் DEL-4, பின்னர் அதன் அனலிட்டிக்ஸ் பக்கத்தைத் திறக்கவும். DEL-4-இன் அனலிட்டிக்ஸ் பக்கம் டேங்க் நிலைகள், அறுபது K L D திறனுக்கு எதிராக இன்லெட், அவுட்லெட், ஒவ்வொரு டேங்கிலும் உள்ள நீருடன் திறக்கிறது.",
        },
        {
          label: 'டேங்க் நிலை', title: 'தேவையான கோடுகளைத் தேர்ந்தெடுக்கவும்',
          body: "<strong>டேங்க் லெவல்ஸ்</strong>-ஐப் பெரிதாக்கி, லெஜெண்டைக் கிளிக் செய்து ஒவ்வொரு டேங்கையும் மறைக்கவோ காட்டவோ செய்யலாம். இங்கே <strong>குளோரின் கான்டாக்ட் டேங்க்-1</strong> (<strong>60.47%</strong>-இல் முடிகிறது), <strong>ஈக்வலைசேஷன் டேங்க்-1</strong> (<strong>76.34%</strong>) மட்டும் உள்ளன, அதனால் நாள் முழுவதும் அவற்றின் ஏற்ற இறக்கங்களை எளிதில் ஒப்பிடலாம்.",
          voice: "லெஜெண்டைக் கிளிக் செய்து எந்த டேங்கையும் மறைக்கலாம் அல்லது காட்டலாம். இங்கே குளோரின் கான்டாக்ட், ஈக்வலைசேஷன் டேங்குகள் மட்டும், ஒப்பிட எளிதாக.",
        },
        {
          label: 'தரம்', title: 'குறிப்புக்கு எதிராக தரம்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர் குவாலிட்டி</strong> ஒவ்வொரு வரைபடத்தையும் அதன் குறிப்புடன் நிழலிடுகிறது: <strong>அவுட்லெட் டர்பிடிட்டி 15 KLD</strong> <strong>&lt; 5 NTU</strong>-க்கு எதிராக <strong>119.55</strong>, ஆழ்ந்த சிவப்பில்; <strong>அவுட்லெட் டர்பிடிட்டி 45KLD</strong> <strong>12.2</strong>-இல் முடிகிறது. ஈக்வலைசேஷன் pH, ஈக்வலைசேஷன் TDS, சுத்திகரித்த நீர் pH டைல்கள் இந்தக் காலத்தில் <strong>தரவு இல்லை</strong>.",
          voice: "தர வரைபடங்கள் அவற்றின் குறிப்புக்கு எதிராக நிழலிடப்பட்டுள்ளன. பதினைந்து K L D ஓட்டத்தின் அவுட்லெட் டர்பிடிட்டி ஐந்து என்ற வரம்பை விட மிக அதிகம்.",
        },
        {
          label: 'உயிரியல்', title: 'பட்டைக்குள் உயிரியல்',
          body: "<strong>பயலாஜிக்கல் பிராசஸ் ஹெல்த்</strong> <strong>ஏரேஷன் டேங்க் DO</strong>-ஐ <strong>1.5–2.5 ppm</strong> பட்டைக்கு எதிராகக் காட்டுகிறது — 45 KLD ஓட்டத்தில் <strong>1.13</strong>, 15 KLD-இல் <strong>1.76</strong> — அருகில் <strong>45 KLD</strong>, <strong>15 KLD ப்ளோயர்</strong> அதிர்வெண்கள் (<strong>40</strong>, <strong>30</strong>). கீழே <strong>சுத்திகரித்த நீர் டேங்கின் வெப்பநிலை</strong>, SV-30 டைல்கள்.",
          voice: "உயிரியல் பகுதி இரண்டு ஓட்டங்களின் ஏரேஷன் D O-வை அதன் பட்டைக்கு எதிராக, ஒவ்வொரு ப்ளோயரின் அதிர்வெண்ணுடன் காட்டுகிறது, பிறகு வெப்பநிலை, S V முப்பது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், KL-க்கு அதன் செலவு',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன் (KW)</strong> நாள் முழுவதும் <strong>32.6</strong> வரை ஏறுகிறது, <strong>கஸ்டம் விட்ஜெட்3</strong> டைல் <strong>32.60</strong>. <strong>எனர்ஜி பர் KL</strong> டைல் இங்கே <strong>Infinity</strong> காட்டுகிறது — ஆற்றலைப் பூஜ்ய வெளியேற்றத்தால் வகுத்தது — அவுட்லெட் ஃப்ளோமீட்டர் மீண்டும் அறிவித்ததும் இயல்பாகக் காட்டும்.",
          voice: "ஆற்றல் நாள் முழுவதும் ஏறுகிறது. அவுட்லெட் ஓட்டம் பூஜ்யமாகப் பதிவானதால், ஒரு கிலோலிட்டருக்கான ஆற்றல் இங்கே இன்ஃபினிட்டி காட்டுகிறது.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு பம்ப், ஒவ்வொரு மணிநேரம்',
          body: "<strong>எக்யூப்மென்ட் பர்ஃபார்மன்ஸ் அண்ட் மெயின்டனன்ஸ்</strong> <strong>எக்யூப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong> பட்டியலிடுகிறது — அனாக்ஸிக் மிக்சர் <strong>14.55</strong>, ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப்-1 <strong>18.25</strong>, பம்ப்-4 <strong>19.37</strong>, UF ஃபீட் பம்ப்-1 <strong>2.37</strong> — பிறகு <strong>பார் ஸ்கிரீன் லெவல்</strong>, <strong>ரியாக்டர் ஃபீட் பம்ப்</strong>, <strong>அனாக்ஸிக் மிக்சர் [45 KLD]</strong> ஆன்/ஆஃப் வரைபடங்கள், தொடர்ந்து ப்ளோயர்கள், ஃபில்டர்கள், UF.",
          voice: "உபகரணப் பகுதி ஒவ்வொரு பம்பின் இயங்கும் மணிநேரங்களைப் பட்டியலிடுகிறது, பிறகு ஒவ்வொரு பம்ப், மிக்சர், ப்ளோயருக்கும் ஆன்-ஆஃப் வரைபடம்.",
        },
        {
          label: 'டிரிப்', title: 'டிரிப்கள் ஒரே பார்வையில்',
          body: "மேலும் கீழே, <strong>ஆட்டோ மேனுவல் ஸ்டேட்டஸ்</strong> எந்த உபகரணம் ஆட்டோவில் இயங்கியது என்று காட்டுகிறது, <strong>டிரிப் ஸ்டேட்டஸ் (1 = டிரிப்)</strong> ஒவ்வொரு ரியாக்டர் ஃபீட், ஃபில்டர் ஃபீட், ஸ்லட்ஜ், டோசிங், UF பம்ப், நான்கு ப்ளோயர்கள், அனாக்ஸிக் மிக்சரைக் கண்காணிக்கிறது — எல்லாம் <strong>0</strong>, இந்தக் காலத்தில் டிரிப் இல்லை.",
          voice: "ஆட்டோ மேனுவல் ஸ்டேட்டஸ், டிரிப் ஸ்டேட்டஸ் ஒவ்வொரு பம்பையும் ப்ளோயரையும் கண்காணிக்கின்றன. இந்தக் காலத்தில் டிரிப் இல்லை.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "ரேஞ்ச் பிக்கரில் <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் செய்ய <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. <strong>கிரானுலாரிட்டி</strong> காலத்தைப் பொறுத்தது — இங்கே மணிநேரம் அல்லது நாள், நீண்ட காலத்துக்கு வாராந்திரம் அல்லது மாதாந்திரம். <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு வரைபடத்தையும் மீண்டும் வரைகிறது, <strong>சேவ் கரண்ட் வியூ</strong> அதைச் சேமிக்கிறது.",
          voice: "ஒரு முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்து, கிரானுலாரிட்டியைத் தேர்ந்து, அப்ளை செய்யவும். சேவ் கரண்ட் வியூ அதை அடுத்த முறைக்குச் சேமிக்கிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஒவ்வொரு அமேசான் தளத்தையும் ஒப்பிட <strong>டாஷ்போர்டு</strong>. கவனிக்க வேண்டியதற்கு <strong>டிக்கெட்டுகள்</strong>. கையிருப்புக்கு <strong>இன்வென்டரி</strong>. நேரலை செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>. டேங்குகள், தரம், உயிரியல், ஆற்றல், ஒவ்வொரு பம்புக்கும் <strong>அமேசான் DEL-4 அனலிட்டிக்ஸ்</strong>. ஒவ்வொரு பக்கமும் சைட்பாரில் ஒரு கிளிக் தூரத்தில் — மேல் இடதுபுற <strong>மெனு ஐகான்</strong> மூலம் திறக்கவும்.",
          voice: "தளங்களை ஒப்பிட டாஷ்போர்டு, கவனிக்க வேண்டியதற்கு டிக்கெட்டுகள், கையிருப்புக்கு இன்வென்டரி, நேரலைக்கு ஸ்காடாவியூ, விவரங்களுக்கு DEL-4 அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரில் உள்ளன.",
        },
      ],
    },
    mr: {
      title: 'अमेझॉन DEL-4,<br><em>संपूर्ण चित्रात तुमचा प्लांट.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — अमेझॉन डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि अमेझॉन DEL-4 चे अ‍ॅनालिटिक्स पेज — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · अमेझॉन DEL-4',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक पेज, एका मेन्यूवर',
          body: "सगळे काही <strong>साइडबार</strong>मधून सुरू होते. वर डावीकडील <strong>मेन्यू आयकॉन</strong> साइड नेव्हिगेशन उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – अमेझॉन वर्कस्पेस</strong>, आणि प्रत्येक साइटची एक एंट्री — अमेझॉन लखनौ, DED, DEL-5, DEL-2, <strong>DEL-4</strong>, ISK 3, AMD-2 आणि MBOX. <strong>अमेझॉन DEL-4</strong> उघडा, त्याच्या <strong>मेंटेनन्स</strong> आणि <strong>अमेझॉन DEL-4 अ‍ॅनालिटिक्स</strong> पेजसाठी.",
          voice: "सगळे काही साइडबारमधून सुरू होते, वर डावीकडील मेन्यू आयकॉनमधून. मेन्यू प्रत्येक पेज उघडतो — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू, आणि प्रत्येक अमेझॉन साइटची एंट्री. अ‍ॅनालिटिक्स आणि मेंटेनन्ससाठी अमेझॉन DEL-4 उघडा.",
        },
        {
          label: 'नियंत्रणे', title: 'प्रत्येक पेज चालवणारी नियंत्रणे',
          body: "प्रत्येक पेजवर एकच बार आहे: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — हे मिळून खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>AI इनसाइट्स</strong> बटण, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख कालावधी सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'एका नकाशावर प्रत्येक साइट',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. <strong>डॅशबोर्ड</strong> <strong>युनिफाइड – ड्रॅग अँड ड्रॉप पेज</strong>वर उघडतो: प्रत्येक अमेझॉन साइट तिच्या रीडिंगसह दाखवणारा <strong>मॅप विजेट</strong> — बदलता येतो, इथे <strong>टर्बिडिटी</strong> — आणि शेजारी <strong>मॅन्युअल तिकिटे</strong>, प्रत्येक वर्णन, प्लांट आणि प्रकारासह, उदा. अमेझॉन DEL-5 वर <em>EQT टँक लेव्हल जास्त आहे (90% गाठले)</em>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. डॅशबोर्ड प्रत्येक अमेझॉन साइट आणि तिच्या रीडिंगच्या नकाशावर उघडतो, शेजारी प्रत्येक साइटची मॅन्युअल तिकिटे.",
        },
        {
          label: 'कार्यक्षमता', title: 'प्लांट कार्यक्षमता, साइटनुसार',
          body: "<strong>प्लांट एफिशियन्सी</strong> मागील 24 तासांसाठी प्रत्येक साइटला एक गेज देते: अमेझॉन लखनौ <strong>82.92%</strong> (<strong>47%</strong> वाढ), ISK 3 <strong>189.19</strong>, DEL-2 <strong>60</strong>. <strong>अमेझॉन DEL-4</strong> या कालावधीत <strong>NA</strong> दाखवतो, कारण कोणताही प्रवाह नोंदला गेला नाही. कोणत्याही कार्डवर होव्हर करा — डाउनलोड, एडिट आणि माहिती.",
          voice: "प्लांट एफिशियन्सी प्रत्येक साइटला एक गेज देते. कोणताही प्रवाह नोंदला न गेल्याने DEL-4 या कालावधीत N A दाखवतो.",
        },
        {
          label: 'पाणी', title: 'येणारे पाणी, जाणारे पाणी',
          body: "<strong>इनलेट आणि आउटलेट वॉटर</strong> प्रत्येक साइटचे KL आणि मागील कालावधीपासूनचा बदल दाखवते: लखनौ इनलेट <strong>64.57 KL</strong>, DEL-5 <strong>83</strong> आत आणि <strong>80.85</strong> बाहेर, MBOX <strong>9.05</strong> आत आणि <strong>24.91</strong> बाहेर. <strong>अमेझॉन DEL-4</strong> आत आणि बाहेर दोन्ही <strong>0</strong>, <strong>100%</strong> घट — त्याचे फ्लोमीटर तपासण्यासारखे आहेत.",
          voice: "इनलेट आणि आउटलेट कार्डे प्रत्येक साइटचे प्रमाण आणि बदल दाखवतात. DEL-4 आत आणि बाहेर दोन्ही शून्य, शंभर टक्के घट.",
        },
        {
          label: 'टर्बिडिटी', title: 'बँडच्या तुलनेत टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> प्रत्येक साइटची ट्रीटेड-वॉटर टर्बिडिटी (TWT-TUR) दाखवते, स्वीकार्य बँडच्या आत <strong>हिरवी</strong> आणि बाहेर <strong>लाल</strong>: DEL-2 घसरून <strong>9.27 NTU</strong> वर येतो पण लालमध्येच राहतो; लखनौ <strong>4.13</strong> वर हिरव्यात संपतो. ISK 3, DEL-4 आणि DEL-5 खाली आहेत.",
          voice: "टर्बिडिटी चार्ट बँडच्या आत हिरवे आणि बाहेर लाल आहेत, त्यामुळे मर्यादेबाहेरची साइट लगेच दिसते.",
        },
        {
          label: 'मोठा करा', title: 'कोणताही चार्ट पूर्ण आकारात उघडा',
          body: "चार्टवर होव्हर करा — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong> (<strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>), <strong>एडिट</strong> आणि <strong>माहिती</strong>. मोठा केल्यावर अमेझॉन ISK 3 ची टर्बिडिटी <strong>3.66 NTU</strong> वर संपते; ड्रॅग करून झूम करा, आणि <strong>रीसेट झूम</strong> परत आणते.",
          voice: "कोणत्याही चार्टवर होव्हर करून तो डाउनलोड करा, मोठा करा, किंवा टेबल किंवा बार ग्राफमध्ये बदला. मोठा करून झूम करा आणि रीसेट करा.",
        },
        {
          label: 'DO', title: 'एरेशन DO, प्रत्येक साइट',
          body: "<strong>एरेशन DO</strong> प्रत्येक साइटचा विरघळलेला ऑक्सिजन शेजारी-शेजारी ठेवतो: <strong>अमेझॉन DEL-4</strong> <strong>1.75 ppm</strong>, DEL-5 <strong>1.01</strong>, ISK 3 <strong>2.44</strong>, AMD-2 <strong>1.16</strong>, लखनौ <strong>0.1</strong> आणि DEL-2 <strong>10.25</strong>; DED आणि MBOX <strong>NA</strong>.",
          voice: "एरेशन D O प्रत्येक साइट शेजारी-शेजारी ठेवतो. DEL-4 एक पूर्णांक सात पाच p p m वर आहे.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइटनुसार',
          body: "<strong>टोटल एनर्जी कन्झम्प्शन</strong> प्रत्येक साइटचे kWh आणि बदल देते: लखनौ <strong>288.6</strong>, DEL-5 <strong>284</strong>, MBOX <strong>77.7</strong>, AMD-2 <strong>70.4</strong>, आणि <strong>अमेझॉन DEL-4</strong> <strong>32.5 kWh</strong>, <strong>2%</strong> वाढ.",
          voice: "एकूण ऊर्जा प्रत्येक साइटचा वापर दाखवते. DEL-4 ने साडे बत्तीस किलोवॅट तास वापरले, दोन टक्के वाढ.",
        },
        {
          label: 'प्रति KL', title: 'प्रति किलोलीटर ऊर्जा',
          body: "<strong>एनर्जी पर (KL)</strong> ऊर्जेला ट्रीटेड पाण्याने भागते: <strong>अमेझॉन DEL-4</strong> <strong>1.51</strong>, लखनौ <strong>4.47</strong>, ISK 3 <strong>3.72</strong>, DEL-5 <strong>12.75</strong>. खाली, <strong>टोटल इनलेट आणि आउटलेट वॉटर</strong> प्रत्येक साइटचे दिवसभराचे एकत्रित इनलेट आणि आउटलेट दाखवते.",
          voice: "प्रति किलोलीटर ऊर्जा दाखवते की प्रत्येक साइट आपल्या पाण्यासाठी किती मेहनत घेते. खाली प्रत्येक साइटचे एकत्रित इनलेट आणि आउटलेट चार्ट आहेत.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'साठा, स्टोअरनुसार',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. <strong>इन्व्हेंटरी</strong>मध्ये <strong>ऑल स्टोअर</strong> आणि प्रत्येक साइटच्या स्टोअरचा टॅब आहे, आणि प्रत्येक साइटचा अ‍ॅसेट टॅब. <strong>अमेझॉन DEL-4</strong> वर प्रत्येक वस्तू — <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>पॉली</strong>, <strong>DAP</strong>, हायपो, HCL, कॉस्टिक आणि टेस्ट किट — तिचे स्टोअर, <strong>उपलब्ध साठा</strong>, <strong>शेवटचा वापर</strong>, आणि <strong>अपेक्षित</strong>च्या तुलनेत <strong>प्रत्यक्ष</strong> वापर दाखवते. चेतावणी आयकॉन अजून साठा न नोंदलेल्या वस्तू दर्शवतो.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरी DEL-4 चे प्रत्येक रसायन आणि किट दाखवते — साठा, शेवटचा वापर, आणि अपेक्षितच्या तुलनेत प्रत्यक्ष वापर. चेतावण्या अजून भरायच्या वस्तू दर्शवतात.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>तिकिटे</strong> <strong>48 उघडी</strong> (2 क्रिटिकल, 41 ओव्हरड्यू, 41 एस्कलेटेड) आणि <strong>191 बंद</strong> मोजते, श्रेणीनुसार — प्रोसेस, इलेक्ट्रिकल, अ‍ॅडमिन, लॅब आणि इतर. प्रत्येक तिकीट त्याचे टॅग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), तयार झाल्याची वेळ, श्रेणी आणि प्लांट दाखवते. <strong>नवीन तिकीट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे सर्व साइट्सच्या उघड्या आणि बंद समस्या श्रेणीनुसार मोजतात. प्रत्येक तिकीट त्याचे टॅग, प्लांट आणि एस्कलेशन लेव्हल दाखवते.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची संपूर्ण कहाणी',
          body: "DEL-4 चे एक तिकीट त्याचे टॅग (इथे <strong>एस्कलेशन लेव्हल 3</strong>), तयार झाल्याची वेळ, प्लांट आणि <strong>समस्या</strong> यांसह उघडते — <em>स्लज रीसर्क्युलेशन पंप मागील एक तास ऑटो मोडमध्ये नाही</em>. <strong>हिस्ट्री</strong> प्रत्येक टप्पा नोंदवते: समस्या आली, ओव्हरड्यू झाली, एस्कलेट झाली. कमेंट जोडा, किंवा <strong>रिझॉल्व्ह</strong> करा.",
          voice: "प्रत्येक तिकीट समस्या आणि प्रत्येक टप्प्याचा इतिहास ठेवते — आली, ओव्हरड्यू, एस्कलेट. कमेंट करा, मग रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'पाच प्लांट, एक लाइव्ह कॅनव्हास',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू – अमेझॉन वर्कस्पेस</strong> उघडा. <strong>स्काडाव्ह्यू – अमेझॉन वर्कस्पेस</strong> अमेझॉन लखनौ, DEL-5, <strong>DEL-4</strong>, AMD-2 आणि DED एका <strong>लाइव्ह</strong> कॅनव्हासवर दाखवतो. वेळ निवडा आणि <strong>प्ले</strong> दाबून ती पुन्हा पाहा; प्लांटवर क्लिक करून त्याची प्रक्रिया उघडा.",
          voice: "साइडबारमधून स्काडाव्ह्यू, अमेझॉन वर्कस्पेस उघडा. स्काडाव्ह्यू तुमचे अमेझॉन प्लांट एका लाइव्ह कॅनव्हासवर ठेवतो. त्याची प्रक्रिया उघडण्यासाठी DEL-4 वर क्लिक करा.",
        },
        {
          label: 'प्रक्रिया', title: 'DEL-4, सुरुवातीपासून शेवटपर्यंत',
          body: "<strong>अमेझॉन DEL-4</strong> लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो — इनलेट आणि इक्वलायझेशन, ट्यूब सेटलर आणि प्रेशर फिल्टरसह दोन ट्रीटमेंट प्रवाह, मग UF आणि ट्रीटेड वॉटर व स्लज टँक. <strong>ग्रुप कंट्रोल</strong> आणि <strong>युनिट प्रोसेसेस</strong>, <strong>डिफॉल्ट सेट करा</strong>, आणि खाली उजवीकडे झूम.",
          voice: "DEL-4 लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो, इनलेटपासून दोन्ही प्रवाहांमधून ट्रीटेड वॉटर टँकपर्यंत. कोणताही क्षण पुन्हा पाहा, आणि झूम करा.",
        },
        {
          label: 'अ‍ॅनालिटिक्स', title: 'DEL-4 चे अ‍ॅनालिटिक्स पेज',
          body: "साइडबारमधून <strong>अमेझॉन DEL-4</strong> → <strong>अमेझॉन DEL-4 अ‍ॅनालिटिक्स</strong> उघडा. <strong>अमेझॉन DEL-4 अ‍ॅनालिटिक्स</strong> <strong>वॉटर क्वांटिटी आणि उपलब्धता</strong>वर उघडते: <strong>टँक लेव्हल (%)</strong>, <strong>60 KLD</strong> क्षमतेच्या तुलनेत <strong>इनलेट आणि आउटलेट वॉटर</strong> (या कालावधीत 0 वर सपाट), आणि <strong>टँकमधील पाण्याचे प्रमाण</strong> — इक्वलायझेशन टँक-1 <strong>23.89 KL</strong> (31.2 पैकी), UF ट्रीटेड वॉटर <strong>5.97</strong>, ट्रीटेड वॉटर टँक-1 <strong>5.68</strong>. टाइल्स <strong>टोटल इनलेट फ्लो</strong> आणि <strong>आउटलेट फ्लोमीटर-1</strong> जोडतात.",
          voice: "साइडबारमधून अमेझॉन DEL-4, मग त्याचे अ‍ॅनालिटिक्स पेज उघडा. DEL-4 चे अ‍ॅनालिटिक्स पेज टँक लेव्हल, साठ K L D क्षमतेच्या तुलनेत इनलेट आणि आउटलेट, आणि प्रत्येक टँकमधील पाण्यावर उघडते.",
        },
        {
          label: 'टँक लेव्हल', title: 'हव्या त्या रेषा निवडा',
          body: "<strong>टँक लेव्हल</strong> मोठा करा आणि लेजेंडवर क्लिक करून प्रत्येक टँक लपवा किंवा दाखवा. इथे फक्त <strong>क्लोरीन कॉन्टॅक्ट टँक-1</strong> (<strong>60.47%</strong> वर संपतो) आणि <strong>इक्वलायझेशन टँक-1</strong> (<strong>76.34%</strong>) चालू आहेत, त्यामुळे दिवसभरातील त्यांचे चढ-उतार सहज तुलना करता येतात.",
          voice: "लेजेंडवर क्लिक करून कोणताही टँक लपवा किंवा दाखवा. इथे फक्त क्लोरीन कॉन्टॅक्ट आणि इक्वलायझेशन टँक ठेवले आहेत, तुलना सोपी व्हावी म्हणून.",
        },
        {
          label: 'गुणवत्ता', title: 'संदर्भाच्या तुलनेत गुणवत्ता',
          body: "<strong>इनलेट आणि आउटलेट वॉटर क्वालिटी</strong> प्रत्येक चार्ट त्याच्या संदर्भासह रंगवते: <strong>आउटलेट टर्बिडिटी 15 KLD</strong> <strong>&lt; 5 NTU</strong> च्या तुलनेत <strong>119.55</strong>, गडद लालमध्ये, आणि <strong>आउटलेट टर्बिडिटी 45KLD</strong> <strong>12.2</strong> वर संपते. इक्वलायझेशन pH, इक्वलायझेशन TDS आणि ट्रीटेड-वॉटर pH च्या टाइल्स या कालावधीत <strong>डेटा उपलब्ध नाही</strong> दाखवतात.",
          voice: "गुणवत्ता चार्ट त्यांच्या संदर्भाच्या तुलनेत रंगवलेले आहेत. पंधरा K L D प्रवाहाची आउटलेट टर्बिडिटी पाचच्या मर्यादेपेक्षा खूप जास्त आहे.",
        },
        {
          label: 'जीवशास्त्र', title: 'बँडच्या आत जीवशास्त्र',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टँक DO</strong> <strong>1.5–2.5 ppm</strong> बँडच्या तुलनेत दाखवते — 45 KLD प्रवाहावर <strong>1.13</strong>, 15 KLD वर <strong>1.76</strong> — शेजारी <strong>45 KLD</strong> आणि <strong>15 KLD ब्लोअर</strong>ची फ्रिक्वेन्सी (<strong>40</strong> आणि <strong>30</strong>). खाली <strong>ट्रीटेड वॉटर टँकचे तापमान</strong> आणि SV-30 टाइल्स.",
          voice: "जीवशास्त्र विभाग दोन्ही प्रवाहांचा एरेशन D O त्याच्या बँडच्या तुलनेत, प्रत्येक ब्लोअरच्या फ्रिक्वेन्सीसह दाखवतो, मग तापमान आणि S V तीस.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL तिची किंमत',
          body: "<strong>एनर्जी कन्झम्प्शन (KW)</strong> दिवसभरात <strong>32.6</strong> पर्यंत चढते, आणि <strong>कस्टम विजेट3</strong> टाइल <strong>32.60</strong> दाखवते. <strong>एनर्जी पर KL</strong> टाइल इथे <strong>Infinity</strong> दाखवते — ऊर्जेला शून्य नोंदलेल्या आउटफ्लोने भागले — त्यामुळे आउटलेट फ्लोमीटर पुन्हा रिपोर्ट करताच ती सामान्य दिसेल.",
          voice: "ऊर्जा दिवसभर चढते. आउटलेट प्रवाह शून्य नोंदल्यामुळे प्रति किलोलीटर ऊर्जा इथे इन्फिनिटी दाखवते.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप, प्रत्येक तास',
          body: "<strong>इक्विपमेंट परफॉर्मन्स आणि मेंटेनन्स</strong> <strong>इक्विपमेंट रनिंग अवर्स</strong> दाखवते — अ‍ॅनॉक्सिक मिक्सर <strong>14.55</strong>, स्लज रीसर्क्युलेशन पंप-1 <strong>18.25</strong>, पंप-4 <strong>19.37</strong>, UF फीड पंप-1 <strong>2.37</strong> — मग <strong>बार स्क्रीन लेव्हल</strong>, <strong>रिअ‍ॅक्टर फीड पंप</strong> आणि <strong>अ‍ॅनॉक्सिक मिक्सर [45 KLD]</strong> चे ऑन/ऑफ चार्ट, आणि पुढे ब्लोअर, फिल्टर आणि UF.",
          voice: "उपकरण विभाग प्रत्येक पंपचे चालू तास दाखवतो, मग प्रत्येक पंप, मिक्सर आणि ब्लोअरचा ऑन-ऑफ चार्ट.",
        },
        {
          label: 'ट्रिप', title: 'ट्रिप एका नजरेत',
          body: "आणखी खाली, <strong>ऑटो मॅन्युअल स्टेटस</strong> कोणते उपकरण ऑटोमध्ये चालले ते दाखवते, आणि <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> प्रत्येक रिअ‍ॅक्टर फीड, फिल्टर फीड, स्लज, डोसिंग आणि UF पंप, चारही ब्लोअर आणि अ‍ॅनॉक्सिक मिक्सरवर लक्ष ठेवते — सर्व <strong>0</strong> वर, या कालावधीत एकही ट्रिप नाही.",
          voice: "ऑटो मॅन्युअल स्टेटस आणि ट्रिप स्टेटस प्रत्येक पंप आणि ब्लोअरवर लक्ष ठेवतात. या कालावधीत एकही ट्रिप नाही.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "रेंज पिकरमध्ये <strong>आज</strong> ते <strong>मागील 6 महिने</strong> किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> आहेत. <strong>ग्रॅन्युलॅरिटी</strong> कालावधीनुसार बदलते — इथे तास किंवा दिवस, मोठ्या कालावधीसाठी साप्ताहिक किंवा मासिक. <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते, आणि <strong>सेव्ह करंट व्ह्यू</strong> तो जपतो.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा, ग्रॅन्युलॅरिटी निवडा, आणि अप्लाय करा. सेव्ह करंट व्ह्यू तो पुढच्या वेळेसाठी जपतो.",
        },
        {
          label: 'सारांश', title: 'कोणत्या कामासाठी कोणते पेज',
          body: "प्रत्येक अमेझॉन साइटची तुलना करण्यासाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. साठ्यासाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रक्रियेसाठी <strong>स्काडाव्ह्यू</strong>. टँक, गुणवत्ता, जीवशास्त्र, ऊर्जा आणि प्रत्येक पंपसाठी <strong>अमेझॉन DEL-4 अ‍ॅनालिटिक्स</strong>. प्रत्येक पेज साइडबारमध्ये एका क्लिकवर आहे — वर डावीकडील <strong>मेन्यू आयकॉन</strong>ने उघडा.",
          voice: "साइट्सची तुलना करण्यासाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी तिकिटे, साठ्यासाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि तपशिलासाठी DEL-4 अ‍ॅनालिटिक्स. हे सर्व साइडबारमध्ये आहेत.",
        },
      ],
    },
  },
};

export default lesson;
