import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-vatika-tower-dashboard`;

/**
 * Demo — Vatika Tower (75 KLD), platform tour.  (hidden module-demos)
 *
 * Built from the 5:23 recording uploaded 2026-11-25 (Content Studio job
 * ede8a3ce, demo_style=overview, no notes). New demo — no earlier Vatika
 * Tower demo.
 *
 * The recording: the Enviro Dashboard (Vatika Atrium and Vatika Tower side by
 * side) scrolled top to bottom — page bar with Smart Hours, Map & Tickets
 * History, Water Quantity, Water Quality, Lab Parameters Results, Energy
 * Consumption, Current Status (Inlet and Outlet Flow expanded, legend toggled,
 * chart menu Table / Bar Graph, Save Current View bar), Atrium's status and
 * the two Floc Detector panels → side menu → Inventory (Vatika Tower Store)
 * → Urea's Chemical Logs → Insight List (Insights) → Tickets → one ticket
 * → ScadaView – Enviro → the Vatika Tower live process → side menu
 * (Maintenance, Vatika Tower (75 KLD) Analytics) → the Analytics page: Plant
 * Summary, expanded STP Inlet Flow, Bar Graph, Edit Widget with its own range
 * (Last 3 Months), Primary / Secondary / Tertiary Unit, Sludge Dewatering,
 * Energy and Equipment Status → granularity and preset dropdowns (Days, Last
 * 10 Days) → range picker (12 / 24 Hour, Last 3 Months, Weeks / Months) →
 * the page redrawn weekly.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one — by
 * cross-frame patches (same box from a nearby frame where the page is
 * unchanged) and, where the page was scrolling under a still pointer, by
 * in-frame clones of the identical neighbouring background.
 *
 * Judgement calls:
 *  - The Dashboard is the shared Enviro view (Atrium + Tower); the copy names
 *    Vatika Tower's numbers and mentions Atrium only where a widget pairs them.
 *  - The opened ticket and most dashboard tickets belong to Vatika Atrium;
 *    the ticket step says so rather than pretending it is Tower's.
 *  - Odd values are stated as shown, without diagnosing: Tower's Outlet Flow
 *    card reads 0 KL while its Inlet and Outlet Flow chart ends at 4.79 KL/hr;
 *    STP Outlet Flow reads 0 over 24 h and Energy Per KL "Infinity"
 *    (dashboard: NA); efficiency 0 %; SV-30 / DO tiles NA; manual quality
 *    tables "No Data Available".
 *  - The Floc Detector panels ("No data available") are folded into the
 *    Current Status step; Maintenance appears in the menu only, so it is
 *    named, not demonstrated.
 *  - The page-level dropdowns (Days / Last 10 Days) and the range picker are
 *    one step; the weekly redraw it produces is its own step.
 */
const lesson: Lesson = {
  id: 'demo-vatika-tower-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 27,
  estimatedMinutes: 4,
  expiresAt: '2026-12-25', // 30 days after the job's upload (2026-11-25) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    dashboard: `${BASE}/dashboard.jpg`,
    quantity: `${BASE}/quantity.jpg`,
    quality: `${BASE}/quality.jpg`,
    lab: `${BASE}/lab.jpg`,
    energy: `${BASE}/energy.jpg`,
    status: `${BASE}/status.jpg`,
    expand: `${BASE}/expand.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    chemlogs: `${BASE}/chemlogs.jpg`,
    insights: `${BASE}/insights.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    chartmenu: `${BASE}/chartmenu.jpg`,
    primary: `${BASE}/primary.jpg`,
    secondary: `${BASE}/secondary.jpg`,
    tertiary: `${BASE}/tertiary.jpg`,
    treated: `${BASE}/treated.jpg`,
    equipment: `${BASE}/equipment.jpg`,
    totalizer: `${BASE}/totalizer.jpg`,
    range: `${BASE}/range.jpg`,
    weekly: `${BASE}/weekly.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.4%', height: '67.5%' },
      cursor: [
        { at: 0, x: 5, y: 13.1 },
        { at: 0.12, x: 5, y: 20.1 },
        { at: 0.24, x: 5, y: 27 },
        { at: 0.34, x: 5, y: 33.8 },
        { at: 0.46, x: 7, y: 40.8 },
        { at: 0.58, x: 8, y: 47.8 },
        { at: 0.7, x: 8, y: 54.8 },
        { at: 0.8, x: 6, y: 61.7 },
        { at: 0.92, x: 8, y: 70.4 },
      ],
    },
    // S2 — page controls (dashboard bar)
    {
      mode: 'detail', screenshot: 'dashboard', caption: 'The controls that drive every page',
      spotlight: { top: '9.4%', left: '0.8%', width: '98.4%', height: '23%' },
      cursor: [
        { at: 0, x: 10.9, y: 25.9 },
        { at: 0.16, x: 39, y: 25.9 },
        { at: 0.28, x: 47.7, y: 25.9 },
        { at: 0.4, x: 60, y: 25.9 },
        { at: 0.5, x: 75, y: 25.9 },
        { at: 0.6, x: 87.9, y: 25.9 },
        { at: 0.7, x: 75.7, y: 14.1 },
        { at: 0.78, x: 80.8, y: 14.1 },
        { at: 0.86, x: 85.8, y: 14.1 },
        { at: 0.94, x: 90.9, y: 14.1 },
      ],
    },
    // S3 — Map & Tickets History
    {
      mode: 'detail', screenshot: 'dashboard', caption: 'Tickets and the map, side by side',
      spotlight: { top: '34.9%', left: '0.8%', width: '98.4%', height: '65%' },
      cursor: [
        { at: 0, x: 5, y: 44.6 },
        { at: 0.2, x: 11, y: 58.8 },
        { at: 0.35, x: 29.3, y: 59.5 },
        { at: 0.5, x: 36.7, y: 58.7 },
        { at: 0.7, x: 75.8, y: 80 },
        { at: 0.88, x: 90.6, y: 45 },
      ],
    },
    // S4 — Water Quantity
    {
      mode: 'detail', screenshot: 'quantity', caption: 'Water in, water out',
      spotlight: { top: '31.5%', left: '0.8%', width: '98.4%', height: '40%' },
      cursor: [
        { at: 0, x: 8.8, y: 56 },
        { at: 0.18, x: 25, y: 51.9 },
        { at: 0.32, x: 41.4, y: 51.9 },
        { at: 0.48, x: 57.8, y: 56 },
        { at: 0.62, x: 73.8, y: 51.9 },
        { at: 0.76, x: 78.9, y: 68 },
        { at: 0.9, x: 90.4, y: 51.9 },
      ],
    },
    // S5 — Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Turbidity against its band',
      spotlight: { top: '13.6%', left: '0.8%', width: '98.4%', height: '76%' },
      cursor: [
        { at: 0, x: 45.3, y: 22.6 },
        { at: 0.18, x: 62.3, y: 57.3 },
        { at: 0.36, x: 18, y: 59.5 },
        { at: 0.5, x: 29.7, y: 77.6 },
        { at: 0.66, x: 78, y: 46 },
        { at: 0.8, x: 93.8, y: 65.5 },
        { at: 0.92, x: 41.4, y: 93.9 },
      ],
    },
    // S6 — Lab Parameters Results
    {
      mode: 'detail', screenshot: 'lab', caption: 'Monthly lab results',
      spotlight: { top: '12.8%', left: '1.1%', width: '64.4%', height: '69%' },
      cursor: [
        { at: 0, x: 28.6, y: 35.2 },
        { at: 0.18, x: 40.6, y: 20 },
        { at: 0.32, x: 63.7, y: 35.2 },
        { at: 0.46, x: 63.7, y: 41.8 },
        { at: 0.6, x: 63.7, y: 48.3 },
        { at: 0.72, x: 63.7, y: 54.9 },
        { at: 0.84, x: 63.7, y: 61.6 },
        { at: 0.94, x: 63.7, y: 68 },
      ],
    },
    // S7 — Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, site by site',
      spotlight: { top: '31.5%', left: '1.1%', width: '64.4%', height: '40%' },
      cursor: [
        { at: 0, x: 41.4, y: 51.9 },
        { at: 0.22, x: 46.5, y: 68 },
        { at: 0.42, x: 57.8, y: 51.9 },
        { at: 0.64, x: 8.8, y: 51.9 },
        { at: 0.84, x: 25, y: 51.9 },
      ],
    },
    // S8 — Current Status
    {
      mode: 'detail', screenshot: 'status', caption: 'Flow, tanks and run hours now',
      spotlight: { top: '19.6%', left: '0.8%', width: '98.4%', height: '75%' },
      cursor: [
        { at: 0, x: 29.7, y: 78 },
        { at: 0.14, x: 29.7, y: 54.8 },
        { at: 0.3, x: 62.7, y: 56.5 },
        { at: 0.42, x: 62.7, y: 69.9 },
        { at: 0.52, x: 62.7, y: 75.5 },
        { at: 0.66, x: 96.1, y: 37.4 },
        { at: 0.8, x: 96.1, y: 53.9 },
        { at: 0.92, x: 96.1, y: 76.9 },
      ],
    },
    // S9 — expanded chart, legend
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open any chart full size',
      spotlight: { top: '14.1%', left: '4.3%', width: '90.8%', height: '72.1%' },
      cursor: [
        { at: 0, x: 50, y: 81.6 },
        { at: 0.2, x: 91.4, y: 42.9 },
        { at: 0.38, x: 91.4, y: 73 },
        { at: 0.56, x: 52.3, y: 25 },
        { at: 0.72, x: 43.8, y: 25 },
        { at: 0.88, x: 88.5, y: 16.7 },
      ],
    },
    // S10 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock in the Tower store',
      spotlight: { top: '16%', left: '1.1%', width: '97.6%', height: '84%' },
      cursor: [
        { at: 0, x: 29.1, y: 21.3 },
        { at: 0.16, x: 3.2, y: 60.7 },
        { at: 0.3, x: 30.2, y: 60.7 },
        { at: 0.44, x: 46.5, y: 60.7 },
        { at: 0.58, x: 74.2, y: 60.7 },
        { at: 0.72, x: 87.5, y: 60.7 },
        { at: 0.88, x: 8.6, y: 93.4 },
      ],
    },
    // S11 — Chemical Logs
    {
      mode: 'detail', screenshot: 'chemlogs', caption: 'Every dose, logged',
      spotlight: { top: '9.5%', left: '1.1%', width: '97.6%', height: '90.5%' },
      cursor: [
        { at: 0, x: 11.7, y: 11.6 },
        { at: 0.16, x: 37.9, y: 28.7 },
        { at: 0.28, x: 63, y: 28.7 },
        { at: 0.4, x: 87.5, y: 28.7 },
        { at: 0.54, x: 12.1, y: 39.5 },
        { at: 0.66, x: 5.5, y: 60.9 },
        { at: 0.8, x: 55.2, y: 49 },
        { at: 0.92, x: 83.4, y: 49 },
      ],
    },
    // S12 — Insights
    {
      mode: 'detail', screenshot: 'insights', caption: 'Every alarm, counted',
      spotlight: { top: '9.4%', left: '1.1%', width: '97.6%', height: '90.6%' },
      cursor: [
        { at: 0, x: 7.8, y: 22.3 },
        { at: 0.12, x: 12.5, y: 33.2 },
        { at: 0.26, x: 6.3, y: 44.7 },
        { at: 0.38, x: 30.5, y: 44.7 },
        { at: 0.5, x: 55, y: 44.7 },
        { at: 0.6, x: 78.4, y: 44.7 },
        { at: 0.74, x: 12.5, y: 73.5 },
        { at: 0.84, x: 90.8, y: 76.7 },
        { at: 0.94, x: 93.4, y: 13.1 },
      ],
    },
    // S13 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '9.4%', left: '1.1%', width: '97.6%', height: '90.6%' },
      cursor: [
        { at: 0, x: 13.5, y: 23.3 },
        { at: 0.16, x: 41.8, y: 23.3 },
        { at: 0.3, x: 62.5, y: 25.5 },
        { at: 0.42, x: 86.3, y: 25.5 },
        { at: 0.56, x: 17.2, y: 45.9 },
        { at: 0.7, x: 21.9, y: 91.5 },
        { at: 0.82, x: 88.9, y: 97.6 },
        { at: 0.94, x: 93.1, y: 14.1 },
      ],
    },
    // S14 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '12.2%', left: '8.75%', width: '81.9%', height: '75.7%' },
      cursor: [
        { at: 0, x: 27, y: 17.9 },
        { at: 0.12, x: 29.5, y: 25.2 },
        { at: 0.24, x: 14.8, y: 35.4 },
        { at: 0.36, x: 15.2, y: 47.6 },
        { at: 0.48, x: 18.4, y: 59.5 },
        { at: 0.6, x: 23, y: 71.6 },
        { at: 0.72, x: 70.3, y: 42.3 },
        { at: 0.84, x: 69.5, y: 64.8 },
        { at: 0.94, x: 86.8, y: 82.7 },
      ],
    },
    // S15 — ScadaView – Enviro
    {
      mode: 'detail', screenshot: 'scada', caption: 'Both plants, one live canvas',
      spotlight: { top: '10.2%', left: '1.1%', width: '97.6%', height: '89.8%' },
      cursor: [
        { at: 0, x: 4.7, y: 13.6 },
        { at: 0.2, x: 27, y: 59.5 },
        { at: 0.36, x: 27, y: 77.7 },
        { at: 0.52, x: 69.5, y: 59.5 },
        { at: 0.68, x: 74.8, y: 13.6 },
        { at: 0.8, x: 82.9, y: 13.6 },
        { at: 0.92, x: 91, y: 13.6 },
      ],
    },
    // S16 — Vatika Tower process
    {
      mode: 'detail', screenshot: 'process', caption: 'Vatika Tower, end to end',
      spotlight: { top: '10.2%', left: '1.1%', width: '97.6%', height: '89.8%' },
      cursor: [
        { at: 0, x: 6.9, y: 18.2 },
        { at: 0.1, x: 11.3, y: 55.3 },
        { at: 0.2, x: 26.6, y: 57 },
        { at: 0.28, x: 33.8, y: 55.3 },
        { at: 0.36, x: 41.4, y: 54.4 },
        { at: 0.44, x: 49.2, y: 56.1 },
        { at: 0.54, x: 69, y: 57.8 },
        { at: 0.62, x: 77, y: 59.5 },
        { at: 0.72, x: 41.4, y: 77.4 },
        { at: 0.8, x: 57.7, y: 79.1 },
        { at: 0.88, x: 70.7, y: 18.2 },
        { at: 0.96, x: 93.1, y: 83.7 },
      ],
    },
    // S17 — Vatika Tower Analytics, Plant Summary
    {
      mode: 'detail', screenshot: 'analytics', caption: "Vatika Tower's analytics page",
      spotlight: { top: '34%', left: '1.1%', width: '97.6%', height: '59%' },
      cursor: [
        { at: 0, x: 15.5, y: 14.1 },
        { at: 0.16, x: 75.6, y: 14.1 },
        { at: 0.32, x: 21.9, y: 57.3 },
        { at: 0.48, x: 47.3, y: 65.8 },
        { at: 0.64, x: 71.1, y: 54.6 },
        { at: 0.78, x: 79.3, y: 53.6 },
        { at: 0.92, x: 89, y: 57.3 },
      ],
    },
    // S18 — chart menu and Edit Widget
    {
      mode: 'detail', screenshot: 'chartmenu', caption: 'A chart your way',
      spotlight: { top: '40.8%', left: '1.4%', width: '26.4%', height: '52%' },
      cursor: [
        { at: 0, x: 11.7, y: 68 },
        { at: 0.2, x: 18.8, y: 57.3 },
        { at: 0.4, x: 23.8, y: 44.6 },
        { at: 0.6, x: 22.3, y: 49.3 },
        { at: 0.8, x: 23.4, y: 54.6 },
      ],
    },
    // S19 — Primary Unit
    {
      mode: 'detail', screenshot: 'primary', caption: 'Primary unit: equalization',
      spotlight: { top: '31.5%', left: '1.1%', width: '97.6%', height: '59%' },
      cursor: [
        { at: 0, x: 6.3, y: 33.3 },
        { at: 0.16, x: 22.1, y: 56.3 },
        { at: 0.32, x: 46.1, y: 53.7 },
        { at: 0.46, x: 37.5, y: 74.8 },
        { at: 0.62, x: 71.7, y: 66.8 },
        { at: 0.78, x: 96.3, y: 63.6 },
        { at: 0.9, x: 95.7, y: 70.1 },
      ],
    },
    // S20 — Secondary Unit
    {
      mode: 'detail', screenshot: 'secondary', caption: 'Secondary unit: aeration',
      spotlight: { top: '30.6%', left: '1.1%', width: '67%', height: '59%' },
      cursor: [
        { at: 0, x: 7, y: 32.5 },
        { at: 0.18, x: 7.8, y: 59.4 },
        { at: 0.34, x: 40.4, y: 66 },
        { at: 0.52, x: 50.8, y: 51 },
        { at: 0.7, x: 59.5, y: 51.5 },
        { at: 0.88, x: 47.8, y: 77.4 },
      ],
    },
    // S21 — Tertiary Unit
    {
      mode: 'detail', screenshot: 'tertiary', caption: 'Tertiary unit: CCT, DMF, ACF',
      spotlight: { top: '26.9%', left: '1.1%', width: '97.6%', height: '58.5%' },
      cursor: [
        { at: 0, x: 6.3, y: 28.6 },
        { at: 0.16, x: 22.2, y: 61 },
        { at: 0.3, x: 22.2, y: 64.5 },
        { at: 0.46, x: 47.4, y: 62.1 },
        { at: 0.64, x: 70.7, y: 59.2 },
        { at: 0.82, x: 94.8, y: 50.9 },
      ],
    },
    // S22 — treated water + sludge
    {
      mode: 'detail', screenshot: 'treated', caption: 'Treated water, then sludge',
      spotlight: { top: '16.7%', left: '1.1%', width: '87.8%', height: '83.3%' },
      cursor: [
        { at: 0, x: 21.9, y: 42.5 },
        { at: 0.18, x: 41.4, y: 53.1 },
        { at: 0.38, x: 87.5, y: 42 },
        { at: 0.54, x: 86.7, y: 48.6 },
        { at: 0.72, x: 10.2, y: 73.5 },
        { at: 0.88, x: 10.2, y: 80.8 },
      ],
    },
    // S23 — Energy and Equipment Status
    {
      mode: 'detail', screenshot: 'equipment', caption: 'Which equipment ran, and when',
      spotlight: { top: '9.4%', left: '1.1%', width: '97.6%', height: '59%' },
      cursor: [
        { at: 0, x: 10.9, y: 10.9 },
        { at: 0.2, x: 14, y: 32.3 },
        { at: 0.42, x: 37.5, y: 40.8 },
        { at: 0.64, x: 62.5, y: 34 },
        { at: 0.84, x: 86, y: 40.8 },
      ],
    },
    // S24 — running hours, trips, totalizer
    {
      mode: 'detail', screenshot: 'totalizer', caption: 'Run hours, trips and the meter',
      spotlight: { top: '6.8%', left: '1.1%', width: '97.6%', height: '93.2%' },
      cursor: [
        { at: 0, x: 46.9, y: 12.1 },
        { at: 0.16, x: 46.9, y: 31.8 },
        { at: 0.32, x: 62.5, y: 23.8 },
        { at: 0.5, x: 95.9, y: 23.8 },
        { at: 0.7, x: 40.6, y: 69.7 },
        { at: 0.88, x: 48.8, y: 69.4 },
      ],
    },
    // S25 — dropdowns + range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6%', left: '13.7%', width: '72.1%', height: '94%' },
      cursor: [
        { at: 0, x: 52.2, y: 15.8 },
        { at: 0.12, x: 48.6, y: 22.4 },
        { at: 0.22, x: 63.4, y: 22.4 },
        { at: 0.34, x: 20.7, y: 24.1 },
        { at: 0.44, x: 25.6, y: 31.1 },
        { at: 0.52, x: 30.9, y: 31.1 },
        { at: 0.64, x: 22.8, y: 41.7 },
        { at: 0.74, x: 21, y: 62.2 },
        { at: 0.82, x: 21.5, y: 68.4 },
        { at: 0.94, x: 77.7, y: 86.2 },
      ],
    },
    // S26 — weekly redraw
    {
      mode: 'detail', screenshot: 'weekly', caption: 'Three months, week by week',
      spotlight: { top: '19.6%', left: '1.1%', width: '97.6%', height: '73%' },
      cursor: [
        { at: 0, x: 49.2, y: 25.9 },
        { at: 0.12, x: 58, y: 25.9 },
        { at: 0.24, x: 68.8, y: 25.9 },
        { at: 0.38, x: 21.5, y: 81.8 },
        { at: 0.52, x: 46.7, y: 55.6 },
        { at: 0.66, x: 70.7, y: 76.7 },
        { at: 0.8, x: 79.3, y: 53.6 },
        { at: 0.94, x: 77.3, y: 95.4 },
      ],
    },
    // S27 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.4%', height: '67.5%' },
      cursor: [
        { at: 0, x: 5, y: 13.1 },
        { at: 0.16, x: 5, y: 33.8 },
        { at: 0.3, x: 5, y: 27 },
        { at: 0.44, x: 5, y: 20.1 },
        { at: 0.58, x: 7, y: 40.8 },
        { at: 0.74, x: 8, y: 54.8 },
        { at: 0.88, x: 8, y: 70.4 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Vatika Tower,<br><em>your plant, page by page.</em>',
      subtitle:
        'A quick tour of your platform — the Enviro dashboard, inventory, insights, tickets, ScadaView and the Vatika Tower analytics page — and how to move between them.',
      chapter: 'Demo · Vatika Tower',
      steps: [
        {
          label: 'Navigate', title: 'Every page, one menu away',
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens the side navigation: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Tickets</strong>, <strong>ScadaView – Enviro</strong>, and one entry per site — <strong>Vatika Atrium (75 KLD)</strong> and <strong>Vatika Tower (75 KLD)</strong>. Open <strong>Vatika Tower (75 KLD)</strong> for its <strong>Maintenance</strong> and <strong>Vatika Tower (75 KLD) Analytics</strong> pages.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. It opens the dashboard, inventory, insights, tickets, ScadaView, and an entry for each Vatika site. Open Vatika Tower for its analytics and maintenance.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector (here <strong>Enviro Dashboard</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> times — together they drive every widget below. <strong>Smart Hours Active</strong> shows a daily time slot is applied. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "On every page, the page selector, granularity and time range drive all the widgets. Refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Tickets and the map, side by side',
          body: "From the sidebar, open <strong>Dashboard</strong>. It opens on <strong>Map &amp; Tickets History</strong>: <strong>Tickets History</strong> lists each ticket with its plant and type — like <em>SHT level is showing high as shown by the WLC</em> at Vatika Atrium — beside a <strong>Map View</strong> that pins each site with a chosen reading, here <strong>Outlet Water Quality</strong> at <strong>0.2</strong>.",
          voice: "From the sidebar, open Dashboard. It opens on the tickets history, next to a map that pins each site with its reading.",
        },
        {
          label: 'Quantity', title: 'Water in, water out',
          body: "<strong>Water Quantity</strong> gives each site <strong>Plant Efficiency</strong>, <strong>Inlet Flow</strong> and <strong>Outlet Flow</strong> for the window, with the change from the last one. <strong>Vatika Tower</strong> took in <strong>14.46 KL</strong>, up <strong>253%</strong>; its outlet card reads <strong>0 KL</strong> and its efficiency <strong>0%</strong> in this window. Vatika Atrium shows <strong>1 KL</strong> in.",
          voice: "Water quantity shows each site's efficiency, inlet and outlet. Vatika Tower took in fourteen point four six K L, while its outlet card reads zero.",
        },
        {
          label: 'Quality', title: 'Turbidity against its band',
          body: "<strong>Water Quality</strong> charts <strong>Treated Water Tank Turbidity</strong> against its <strong>&lt; 5 NTU</strong> reference: Vatika Tower holds flat at <strong>0.17 NTU</strong>, Atrium at <strong>0.05</strong>, deep in the green. <strong>Manual Water Quality Parameters</strong> show <strong>No Data Available</strong>, and the <strong>SV-30</strong> and <strong>Aeration tank DO</strong> tiles below read <strong>NA</strong> for both sites.",
          voice: "Treated water turbidity is charted against its limit of five. Vatika Tower holds at zero point one seven, well inside the band.",
        },
        {
          label: 'Lab', title: 'Monthly lab results',
          body: "<strong>Lab Parameters Results</strong> lists the monthly lab tests. For <strong>Vatika Tower</strong>, the outlet sample (May 27–28) reads <strong>pH 6.80</strong>, <strong>BOD 6.40</strong> (ref 10), <strong>COD 19.80</strong> (ref 50), <strong>TSS 6.10</strong> (ref 20), <strong>Ammonia 1.20</strong> and <strong>Phosphorus 0.10</strong> — each beside its reference. The inlet table shows <strong>No Data Available</strong>.",
          voice: "Lab results list each monthly test beside its reference. Vatika Tower's outlet reads B O D six point four and C O D nineteen point eight.",
        },
        {
          label: 'Energy', title: 'Energy, site by site',
          body: "<strong>Energy Consumption</strong> gives each site's kWh with its change: <strong>Vatika Tower</strong> used <strong>37.5 kWh</strong>, up <strong>70%</strong>, and its <strong>Energy per KL</strong> tile reads <strong>NA</strong>. Vatika Atrium used <strong>7.9</strong>, with Energy per KL at <strong>Infinity</strong>.",
          voice: "Energy consumption shows each site's use. Vatika Tower used thirty seven point five kilowatt hours, up seventy percent.",
        },
        {
          label: 'Status', title: 'Flow, tanks and run hours now',
          body: "<strong>Current Status</strong> for Vatika Tower: <strong>Inlet and Outlet Flow (KL/hr)</strong> ends at <strong>3.97</strong> in and <strong>4.79</strong> out; <strong>Tank Levels</strong> — Equalization <strong>69%</strong>, Treated Water <strong>57</strong>, Chlorine Contact <strong>52</strong>; <strong>Equipment Running Hours</strong> — Sewage Transfer Pump-1 <strong>3.52</strong>, Air Blower-1 <strong>1.53</strong>, Air Blower-2 <strong>1.98</strong>, Filter Feed Pump-2 <strong>3.52</strong>. Atrium's status follows, then a <strong>Floc Detector</strong> panel per site, showing <strong>No data available</strong>.",
          voice: "Current status shows the flow, every tank's level, and each pump's running hours.",
        },
        {
          label: 'Expand', title: 'Open any chart full size',
          body: "Hover a chart for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (switch to <strong>Table</strong> or <strong>Bar Graph</strong>), <strong>edit</strong> and <strong>info</strong>. Expanded, click a legend entry to hide a line — with <strong>Outlet Flow</strong> hidden, the inlet line fills the chart — and <strong>Reset Zoom</strong> returns. Any change brings up <strong>Save Current View</strong> with <strong>Save</strong> and <strong>Save As</strong>.",
          voice: "Hover any chart to download it, expand it, or switch it to a table or bar graph. Click the legend to hide a line, then save the view.",
        },
        {
          label: 'Inventory', title: 'Stock in the Tower store',
          body: "From the sidebar, open <strong>Inventory</strong>. Tabs cover <strong>All Store</strong>, <strong>Vatika Atrium Store</strong> and <strong>Vatika Tower Store</strong>. In the Tower store, each item shows its <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> use: Urea <strong>23.5 Kg</strong>, DAP <strong>30.3 Kg</strong>, Hypo <strong>140.9 L</strong>, Poly-cationic <strong>1.79 Kg</strong> (flagged with a warning), Bioculture <strong>20 Kg</strong>, Jaggery <strong>12 Kg</strong>.",
          voice: "From the sidebar, open Inventory. The Vatika Tower store lists every chemical with its stock, last use, and actual against expected consumption.",
        },
        {
          label: 'Logs', title: 'Every dose, logged',
          body: "Click an item to open its <strong>Chemical Logs</strong>. For Urea: <strong>Current Balance 23.5 kg</strong>, <strong>Current Month Usage 6 kg</strong>, <strong>Last Month Usage 10 kg</strong>. Each entry — <em>Consumed in the plant</em>, <strong>−1 Kg</strong> — carries its date; narrow them by <strong>Date</strong>, <strong>Remarks</strong> or <strong>Amount</strong>.",
          voice: "Click an item for its chemical logs: the balance, monthly usage, and every dated entry.",
        },
        {
          label: 'Insights', title: 'Every alarm, counted',
          body: "From the sidebar, open <strong>Insight List</strong>. <strong>Insights</strong> counts <strong>15423 All Insights</strong>, <strong>21 Open Alarms</strong>, <strong>15402 Closed Alarms</strong> and <strong>00 Achievements</strong>. Filter by workspace, asset, type, priority or time. Each row shows its name, the action to take, priority, asset and type — like <em>DMF PT showing 0 for more than 1 hour</em> at Vatika Tower, an <strong>Issue</strong>. <strong>Create Insight</strong> sits top right.",
          voice: "From the sidebar, open Insight List. Insights counts open and closed alarms, and lists each one with the action to take and its asset.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>12 Open Tickets</strong> (7 overdue, 7 escalated) and <strong>41 Close Tickets</strong>, split by category — Electrical, Process, Mechanical and more. Each ticket shows its tags (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), created time, category and plant — like <em>Inlet Flow meter data showing 0 While Reactor Feed Pump is Running</em> at Vatika Tower. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Tickets counts open and closed issues by category.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "The ticket opened here is Vatika Atrium's <em>PSF PT showing 0 for more than 1 hour</em>: tags, <strong>Ticket Created</strong>, <strong>Plant</strong>, <strong>Problem</strong> and <strong>Description</strong> on the left, and a <strong>History</strong> of every step on the right. Add a comment, or <strong>Resolve</strong> it.",
          voice: "Each ticket keeps the problem, its description, and a history of every step. Comment on it, then resolve it.",
        },
        {
          label: 'ScadaView', title: 'Both plants, one live canvas',
          body: "From the sidebar, open <strong>ScadaView – Enviro</strong>. The <strong>Enviro</strong> canvas shows <strong>Vatika Atrium (75KLD)</strong> and <strong>Vatika Tower (75KLD)</strong> <strong>LIVE</strong>. Pick a date and time and press <strong>play</strong> to replay it; click a plant to open its process.",
          voice: "From the sidebar, open ScadaView, Enviro. Both Vatika plants sit on one live canvas. Click Vatika Tower to open its process.",
        },
        {
          label: 'Process', title: 'Vatika Tower, end to end',
          body: "<strong>Vatika Tower (75KLD)</strong> opens as a live process diagram: <strong>Bar Screen</strong>, <strong>Oil &amp; Grease Tank</strong>, <strong>Equalization Tank</strong>, <strong>MBBR</strong>, <strong>Tube Settler</strong>, <strong>Chlorine Contact Tank</strong>, the <strong>Dual Media Filter</strong> and the <strong>Treated Water Tank</strong>; sludge runs to the <strong>Sludge Holding Tank</strong>, <strong>Centrifuge</strong> and <strong>Sump</strong>. Use <strong>Group Control</strong>, <strong>Unit Processes</strong>, <strong>Set as Default</strong>, and zoom bottom right.",
          voice: "Vatika Tower opens as a live process diagram, from the bar screen through the MBBR and filters to the treated water tank, with the sludge line below.",
        },
        {
          label: 'Analytics', title: "Vatika Tower's analytics page",
          body: "From the sidebar, open <strong>Vatika Tower (75 KLD)</strong> → <strong>Vatika Tower (75 KLD) Analytics</strong>. Its bar adds an <strong>AI insights</strong> button. <strong>Plant Summary</strong> opens on <strong>STP Inlet Flow</strong> against the <strong>75 KLD</strong> capacity, climbing to <strong>43.5</strong>; <strong>STP Outlet Flow</strong> at <strong>0</strong> across the window; <strong>Total Energy Consumption</strong> <strong>175 kWh</strong>; <strong>Energy Per KL</strong> <strong>Infinity</strong>; and treated-water turbidity <strong>0.17 NTU</strong>.",
          voice: "From the sidebar, open Vatika Tower, then its analytics page. The plant summary shows inlet flow against its seventy five K L D capacity, outlet flow, energy, and turbidity.",
        },
        {
          label: 'Chart menu', title: 'A chart your way',
          body: "Each chart's <strong>≡</strong> menu switches it to a <strong>Table</strong> or a <strong>Bar Graph</strong>. <strong>Edit Widget</strong> gives one chart its own window: here STP Inlet Flow was set to <strong>Aug 1 – Nov 25</strong> (Mean), ending at <strong>135.51</strong>, while the rest of the page stayed on the last 24 hours.",
          voice: "Switch any chart to a table or bar graph, or give one chart its own time window with edit widget.",
        },
        {
          label: 'Primary', title: 'Primary unit: equalization',
          body: "<strong>Primary Unit</strong>: <strong>Level of Equalization Tank</strong> ends at <strong>69%</strong>; <strong>Inlet Flow (KL/hr.)</strong> ends at <strong>4.03</strong>, after reading <strong>0</strong> overnight; <strong>Levels in Each Tank</strong> — Equalization Tank (10 KL) <strong>6.90</strong>; and the manual readings — equalization <strong>pH 8.20</strong> (ref 6.5–8.5) and <strong>TDS 473</strong> (ref &lt; 1000 ppm).",
          voice: "The primary unit shows the equalization tank level, the inlet flow, and the manual p H and T D S readings.",
        },
        {
          label: 'Secondary', title: 'Secondary unit: aeration',
          body: "<strong>Secondary Unit</strong>: <strong>Manual Parameters In Aeration Tank</strong> — pH, SV-30 and DO — show <strong>No Data Available</strong>, as does the <strong>Aeration Tank SV-30</strong> tile. <strong>Air Demand</strong> reads <strong>0.00 m³/hr</strong> and <strong>Sludge Generation per day</strong> <strong>0.04</strong>.",
          voice: "The secondary unit covers the aeration tank. Its manual readings show no data here, beside air demand and sludge generation.",
        },
        {
          label: 'Tertiary', title: 'Tertiary unit: CCT, DMF, ACF',
          body: "<strong>Tertiary Unit</strong>: <strong>Tank Levels of CCT and TWT</strong> end at <strong>52%</strong> and <strong>57%</strong>; <strong>Level of CCT</strong> — Contact Chlorine Tank (10 KL) <strong>5.10</strong>; <strong>Pressure of DMF</strong> <strong>1.18</strong> against its <strong>&lt; 2.5 kg/cm²</strong> reference; and the <strong>ACF Outlet Flowmeter</strong> at <strong>4.89 KL/hr</strong>, after reading <strong>0</strong> overnight.",
          voice: "The tertiary unit tracks the chlorine contact and treated water tanks, the filter pressure, and the outlet flowmeter.",
        },
        {
          label: 'Treated', title: 'Treated water, then sludge',
          body: "<strong>Treated Water Tank Turbidity</strong> stays at <strong>0.17 NTU</strong>, inside the green band, and the <strong>Treated water Tank Manual Parameters</strong> read <strong>pH 7.50</strong> and <strong>TDS 488</strong> (ref &lt; 500 ppm). Below, <strong>Sludge Dewatering System</strong> shows the <strong>Sludge Holding Tank Level Switch</strong> — SHT High Level <strong>0.00</strong>.",
          voice: "Treated water turbidity stays in the green, with its manual p H and T D S. Below, the sludge holding tank's high level switch.",
        },
        {
          label: 'Equipment', title: 'Which equipment ran, and when',
          body: "<strong>Energy and Equipment Status</strong> charts each machine on or off (<strong>1 = Operating</strong>): the two <strong>Sewage Transfer Pumps</strong> take turns, <strong>Air Blower-1</strong> and <strong>-2</strong> alternate all day, the <strong>Filter Feed Pumps</strong> run in bursts, and the <strong>Filter Press Feed Pump</strong> stays at <strong>0</strong>.",
          voice: "Equipment status shows each pump and blower on or off through the day.",
        },
        {
          label: 'Run hours', title: 'Run hours, trips and the meter',
          body: "<strong>All Equipment Running Hours</strong> — Sewage Transfer Pump-1 <strong>12.6</strong>, Air Blower-1 <strong>12.03</strong>, Air Blower-2 <strong>11.92</strong>, Filter Feed Pump-2 <strong>7.62</strong> — beside <strong>Auto Manual Status</strong> and <strong>Trip Status (1 = Trip)</strong>, all at <strong>0.00</strong>: no trips. The <strong>Energy Consumption Totalizer</strong> reads <strong>89499.4</strong>, and this <strong>Energy Per KL</strong> tile reads <strong>Infinity</strong>.",
          voice: "Running hours, auto manual status and trip status follow every machine. No trips in this window.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "Pick <strong>Granularity</strong> (Hours, Days) and a preset — <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, up to <strong>Last 30 Days</strong>. The clock icon opens the full picker: presets to <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12 Hour</strong> or <strong>24 Hour</strong> time format, <strong>Smart Hours</strong> for a daily time slot, and granularity that follows the window — Days or Weeks here, Weeks or Months for <strong>Last 3 Months</strong>. <strong>Apply Selection</strong> redraws the page.",
          voice: "Pick a granularity and a preset, or open the full picker for custom dates, a twenty four hour clock and smart hours.",
        },
        {
          label: 'Weekly', title: 'Three months, week by week',
          body: "On <strong>Weeks</strong> over <strong>Last 3 Months</strong> (01 Aug – 25 Nov 2026), Plant Summary redraws: <strong>STP Inlet Flow</strong> ends at <strong>135.57</strong>, <strong>STP Outlet Flow</strong> at <strong>384</strong>, energy at <strong>655.6</strong>, and <strong>Energy Per KL</strong> now reads <strong>4.29</strong>. <strong>Save Current View</strong> keeps it.",
          voice: "Over three months, week by week, outlet flow and energy per kilolitre now read in full. Save the view to keep it.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> to compare Vatika Tower and Atrium. <strong>Insight List</strong> and <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemical stock and logs. <strong>ScadaView – Enviro</strong> for the live process. <strong>Vatika Tower (75 KLD) Analytics</strong> for every unit, the equipment and energy. Every page is one click away in the sidebar — open it from the <strong>menu icon</strong> at the top left.",
          voice: "Dashboard to compare your sites, insights and tickets for what needs attention, inventory for stock, ScadaView live, and Vatika Tower analytics for the detail. All of them sit in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'वाटिका टावर,<br><em>आपका प्लांट, पेज दर पेज।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — एनवायरो डैशबोर्ड, इन्वेंटरी, इनसाइट्स, टिकट, स्काडाव्यू और वाटिका टावर का एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · वाटिका टावर',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर पेज, एक मेन्यू दूर',
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइड नेविगेशन खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – एनवायरो</strong>, और हर साइट की एक एंट्री — <strong>वाटिका एट्रियम (75 KLD)</strong> और <strong>वाटिका टावर (75 KLD)</strong>। <strong>वाटिका टावर (75 KLD)</strong> खोलें, उसके <strong>मेंटेनेंस</strong> और <strong>वाटिका टावर (75 KLD) एनालिटिक्स</strong> पेज के लिए।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन से। यह डैशबोर्ड, इन्वेंटरी, इनसाइट्स, टिकट, स्काडाव्यू, और हर वाटिका साइट की एंट्री खोलता है। एनालिटिक्स और मेंटेनेंस के लिए वाटिका टावर खोलें।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> चयन (यहाँ <strong>एनवायरो डैशबोर्ड</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> समय — ये मिलकर नीचे के हर विजेट को चलाते हैं। <strong>स्मार्ट आवर्स एक्टिव</strong> बताता है कि एक रोज़ का टाइम स्लॉट लागू है। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "हर पेज पर पेज चयन, ग्रैन्युलैरिटी और समय सीमा सभी विजेट को चलाते हैं। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'टिकट और मैप, साथ-साथ',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। यह <strong>मैप और टिकट हिस्ट्री</strong> पर खुलता है: <strong>टिकट हिस्ट्री</strong> हर टिकट को उसके प्लांट और प्रकार के साथ दिखाती है — जैसे वाटिका एट्रियम पर <em>SHT level is showing high as shown by the WLC</em> — और साथ में <strong>मैप व्यू</strong> हर साइट को चुनी गई रीडिंग के साथ दिखाता है, यहाँ <strong>आउटलेट वॉटर क्वालिटी</strong> <strong>0.2</strong>।",
          voice: "साइडबार से डैशबोर्ड खोलें। यह टिकट हिस्ट्री पर खुलता है, साथ में एक मैप जो हर साइट को उसकी रीडिंग के साथ दिखाता है।",
        },
        {
          label: 'मात्रा', title: 'पानी अंदर, पानी बाहर',
          body: "<strong>वॉटर क्वांटिटी</strong> हर साइट की <strong>प्लांट एफ़िशिएंसी</strong>, <strong>इनलेट फ़्लो</strong> और <strong>आउटलेट फ़्लो</strong> दिखाती है, पिछली अवधि से बदलाव के साथ। <strong>वाटिका टावर</strong> में <strong>14.46 KL</strong> आया, <strong>253%</strong> ऊपर; इस अवधि में उसका आउटलेट कार्ड <strong>0 KL</strong> और एफ़िशिएंसी <strong>0%</strong> दिखाती है। वाटिका एट्रियम में <strong>1 KL</strong> आया।",
          voice: "वॉटर क्वांटिटी हर साइट की एफ़िशिएंसी, इनलेट और आउटलेट दिखाती है। वाटिका टावर में चौदह दशमलव चार छह K L आया, जबकि उसका आउटलेट कार्ड शून्य दिखाता है।",
        },
        {
          label: 'गुणवत्ता', title: 'सीमा के सामने टर्बिडिटी',
          body: "<strong>वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टैंक टर्बिडिटी</strong> को उसके <strong>&lt; 5 NTU</strong> रेफ़रेंस के सामने दिखाती है: वाटिका टावर <strong>0.17 NTU</strong> पर स्थिर, एट्रियम <strong>0.05</strong> पर, पूरी तरह हरे में। <strong>मैनुअल वॉटर क्वालिटी पैरामीटर</strong> <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाते हैं, और नीचे <strong>SV-30</strong> और <strong>एरेशन टैंक DO</strong> टाइल दोनों साइट के लिए <strong>NA</strong> हैं।",
          voice: "ट्रीटेड वॉटर टर्बिडिटी पाँच की सीमा के सामने दिखती है। वाटिका टावर शून्य दशमलव एक सात पर है, सीमा के काफ़ी अंदर।",
        },
        {
          label: 'लैब', title: 'मासिक लैब नतीजे',
          body: "<strong>लैब पैरामीटर रिज़ल्ट</strong> मासिक लैब टेस्ट दिखाते हैं। <strong>वाटिका टावर</strong> का आउटलेट सैंपल (27–28 मई): <strong>pH 6.80</strong>, <strong>BOD 6.40</strong> (रेफ़ 10), <strong>COD 19.80</strong> (रेफ़ 50), <strong>TSS 6.10</strong> (रेफ़ 20), <strong>अमोनिया 1.20</strong> और <strong>फ़ॉस्फ़ोरस 0.10</strong> — हर एक अपने रेफ़रेंस के साथ। इनलेट टेबल <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाती है।",
          voice: "लैब रिज़ल्ट हर मासिक टेस्ट को उसके रेफ़रेंस के साथ दिखाते हैं। वाटिका टावर का आउटलेट B O D छह दशमलव चार और C O D उन्नीस दशमलव आठ है।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइट दर साइट',
          body: "<strong>एनर्जी कंज़म्पशन</strong> हर साइट का kWh बदलाव के साथ दिखाता है: <strong>वाटिका टावर</strong> ने <strong>37.5 kWh</strong> इस्तेमाल किए, <strong>70%</strong> ऊपर, और उसकी <strong>एनर्जी प्रति KL</strong> टाइल <strong>NA</strong> है। वाटिका एट्रियम ने <strong>7.9</strong> इस्तेमाल किए, एनर्जी प्रति KL <strong>Infinity</strong>।",
          voice: "एनर्जी कंज़म्पशन हर साइट की खपत दिखाता है। वाटिका टावर ने साढ़े सैंतीस किलोवाट घंटे इस्तेमाल किए, सत्तर प्रतिशत ऊपर।",
        },
        {
          label: 'स्थिति', title: 'अभी का फ़्लो, टैंक और रन आवर्स',
          body: "वाटिका टावर का <strong>करंट स्टेटस</strong>: <strong>इनलेट और आउटलेट फ़्लो (KL/hr)</strong> अंत में <strong>3.97</strong> इन और <strong>4.79</strong> आउट; <strong>टैंक लेवल</strong> — इक्वलाइज़ेशन <strong>69%</strong>, ट्रीटेड वॉटर <strong>57</strong>, क्लोरीन कॉन्टैक्ट <strong>52</strong>; <strong>इक्विपमेंट रनिंग आवर्स</strong> — सीवेज ट्रांसफ़र पंप-1 <strong>3.52</strong>, एयर ब्लोअर-1 <strong>1.53</strong>, एयर ब्लोअर-2 <strong>1.98</strong>, फ़िल्टर फ़ीड पंप-2 <strong>3.52</strong>। इसके बाद एट्रियम का स्टेटस, फिर हर साइट का <strong>फ़्लॉक डिटेक्टर</strong> पैनल, जो <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाता है।",
          voice: "करंट स्टेटस फ़्लो, हर टैंक का लेवल और हर पंप के रनिंग आवर्स दिखाता है।",
        },
        {
          label: 'बड़ा करें', title: 'कोई भी चार्ट पूरे आकार में',
          body: "चार्ट पर होवर करें, उसके टूल के लिए — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong> (<strong>टेबल</strong> या <strong>बार ग्राफ़</strong> पर बदलें), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। बड़ा करने पर लेजेंड की एंट्री क्लिक कर लाइन छिपाएँ — <strong>आउटलेट फ़्लो</strong> छिपाने पर इनलेट लाइन पूरा चार्ट भर देती है — और <strong>रीसेट ज़ूम</strong> वापस लाता है। कोई भी बदलाव <strong>करंट व्यू सेव करें</strong> लाता है, <strong>सेव</strong> और <strong>सेव ऐज़</strong> के साथ।",
          voice: "किसी भी चार्ट पर होवर कर उसे डाउनलोड करें, बड़ा करें, या टेबल या बार ग्राफ़ में बदलें। लेजेंड क्लिक कर लाइन छिपाएँ, फिर व्यू सेव करें।",
        },
        {
          label: 'इन्वेंटरी', title: 'टावर स्टोर का स्टॉक',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। टैब हैं <strong>ऑल स्टोर</strong>, <strong>वाटिका एट्रियम स्टोर</strong> और <strong>वाटिका टावर स्टोर</strong>। टावर स्टोर में हर आइटम का <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> उपयोग दिखता है: यूरिया <strong>23.5 Kg</strong>, DAP <strong>30.3 Kg</strong>, हाइपो <strong>140.9 L</strong>, पॉली-कैटायनिक <strong>1.79 Kg</strong> (चेतावनी के साथ), बायोकल्चर <strong>20 Kg</strong>, गुड़ <strong>12 Kg</strong>।",
          voice: "साइडबार से इन्वेंटरी खोलें। वाटिका टावर स्टोर हर केमिकल को उसके स्टॉक, पिछली खपत, और अपेक्षित के सामने वास्तविक खपत के साथ दिखाता है।",
        },
        {
          label: 'लॉग', title: 'हर खुराक, दर्ज',
          body: "किसी आइटम पर क्लिक करें, उसके <strong>केमिकल लॉग</strong> के लिए। यूरिया के लिए: <strong>करंट बैलेंस 23.5 kg</strong>, <strong>इस महीने का उपयोग 6 kg</strong>, <strong>पिछले महीने का उपयोग 10 kg</strong>। हर एंट्री — <em>Consumed in the plant</em>, <strong>−1 Kg</strong> — अपनी तारीख के साथ; <strong>तारीख</strong>, <strong>रिमार्क</strong> या <strong>मात्रा</strong> से छाँटें।",
          voice: "किसी आइटम पर क्लिक करें, उसके केमिकल लॉग के लिए: बैलेंस, इस और पिछले महीने का उपयोग, और हर एंट्री उसकी तारीख के साथ।",
        },
        {
          label: 'इनसाइट्स', title: 'हर अलार्म, गिना हुआ',
          body: "साइडबार से <strong>इनसाइट लिस्ट</strong> खोलें। <strong>इनसाइट्स</strong> गिनता है <strong>15423 सभी इनसाइट्स</strong>, <strong>21 खुले अलार्म</strong>, <strong>15402 बंद अलार्म</strong> और <strong>00 उपलब्धियाँ</strong>। वर्कस्पेस, एसेट, प्रकार, प्राथमिकता या समय से फ़िल्टर करें। हर पंक्ति में नाम, करने वाला काम, प्राथमिकता, एसेट और प्रकार — जैसे वाटिका टावर पर <em>DMF PT showing 0 for more than 1 hour</em>, एक <strong>इश्यू</strong>। <strong>इनसाइट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। इनसाइट्स खुले और बंद अलार्म गिनता है, और हर एक को करने वाले काम और उसके एसेट के साथ दिखाता है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>12 खुले टिकट</strong> (7 ओवरड्यू, 7 एस्केलेटेड) और <strong>41 बंद टिकट</strong>, श्रेणी के अनुसार — इलेक्ट्रिकल, प्रोसेस, मैकेनिकल और बाकी। हर टिकट में उसके टैग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), बनने का समय, श्रेणी और प्लांट — जैसे वाटिका टावर पर <em>Inlet Flow meter data showing 0 While Reactor Feed Pump is Running</em>। <strong>नया टिकट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। टिकट खुले और बंद मुद्दों को श्रेणी के अनुसार गिनता है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "यहाँ खोला गया टिकट वाटिका एट्रियम का <em>PSF PT showing 0 for more than 1 hour</em> है: बाईं ओर टैग, <strong>टिकट बना</strong>, <strong>प्लांट</strong>, <strong>समस्या</strong> और <strong>विवरण</strong>, और दाईं ओर हर कदम की <strong>हिस्ट्री</strong>। टिप्पणी जोड़ें, या <strong>रिज़ॉल्व</strong> करें।",
          voice: "हर टिकट समस्या, उसका विवरण, और हर कदम की हिस्ट्री रखता है। उस पर टिप्पणी करें, फिर रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'दोनों प्लांट, एक लाइव कैनवास',
          body: "साइडबार से <strong>स्काडाव्यू – एनवायरो</strong> खोलें। <strong>एनवायरो</strong> कैनवास <strong>वाटिका एट्रियम (75KLD)</strong> और <strong>वाटिका टावर (75KLD)</strong> को <strong>लाइव</strong> दिखाता है। तारीख और समय चुनें और <strong>प्ले</strong> दबाकर दोबारा देखें; प्रोसेस खोलने के लिए प्लांट पर क्लिक करें।",
          voice: "साइडबार से स्काडाव्यू, एनवायरो खोलें। दोनों वाटिका प्लांट एक लाइव कैनवास पर हैं। प्रोसेस खोलने के लिए वाटिका टावर पर क्लिक करें।",
        },
        {
          label: 'प्रोसेस', title: 'वाटिका टावर, शुरू से अंत तक',
          body: "<strong>वाटिका टावर (75KLD)</strong> एक लाइव प्रोसेस डायग्राम के रूप में खुलता है: <strong>बार स्क्रीन</strong>, <strong>ऑयल और ग्रीस टैंक</strong>, <strong>इक्वलाइज़ेशन टैंक</strong>, <strong>MBBR</strong>, <strong>ट्यूब सेटलर</strong>, <strong>क्लोरीन कॉन्टैक्ट टैंक</strong>, <strong>ड्युअल मीडिया फ़िल्टर</strong> और <strong>ट्रीटेड वॉटर टैंक</strong>; स्लज <strong>स्लज होल्डिंग टैंक</strong>, <strong>सेंट्रीफ़्यूज</strong> और <strong>सम्प</strong> तक जाता है। <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong>, <strong>डिफ़ॉल्ट सेट करें</strong>, और नीचे दाईं ओर ज़ूम।",
          voice: "वाटिका टावर एक लाइव प्रोसेस डायग्राम के रूप में खुलता है, बार स्क्रीन से MBBR और फ़िल्टर होते हुए ट्रीटेड वॉटर टैंक तक, नीचे स्लज लाइन के साथ।",
        },
        {
          label: 'एनालिटिक्स', title: 'वाटिका टावर का एनालिटिक्स पेज',
          body: "साइडबार से <strong>वाटिका टावर (75 KLD)</strong> → <strong>वाटिका टावर (75 KLD) एनालिटिक्स</strong> खोलें। इसके बार में एक <strong>AI इनसाइट्स</strong> बटन भी है। <strong>प्लांट समरी</strong> <strong>75 KLD</strong> क्षमता के सामने <strong>STP इनलेट फ़्लो</strong> पर खुलती है, जो <strong>43.5</strong> तक चढ़ता है; <strong>STP आउटलेट फ़्लो</strong> पूरी अवधि <strong>0</strong>; <strong>कुल एनर्जी खपत</strong> <strong>175 kWh</strong>; <strong>एनर्जी प्रति KL</strong> <strong>Infinity</strong>; और ट्रीटेड वॉटर टर्बिडिटी <strong>0.17 NTU</strong>।",
          voice: "साइडबार से वाटिका टावर, फिर उसका एनालिटिक्स पेज खोलें। प्लांट समरी पचहत्तर K L D क्षमता के सामने इनलेट फ़्लो, आउटलेट फ़्लो, एनर्जी और टर्बिडिटी दिखाती है।",
        },
        {
          label: 'चार्ट मेन्यू', title: 'चार्ट आपके हिसाब से',
          body: "हर चार्ट का <strong>≡</strong> मेन्यू उसे <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में बदलता है। <strong>एडिट विजेट</strong> एक चार्ट को उसकी अपनी अवधि देता है: यहाँ STP इनलेट फ़्लो को <strong>1 अगस्त – 25 नवंबर</strong> (मीन) पर सेट किया गया, जो <strong>135.51</strong> पर ख़त्म होता है, जबकि बाकी पेज पिछले 24 घंटे पर रहा।",
          voice: "किसी भी चार्ट को टेबल या बार ग्राफ़ में बदलें, या एडिट विजेट से एक चार्ट को उसकी अपनी समय अवधि दें।",
        },
        {
          label: 'प्राइमरी', title: 'प्राइमरी यूनिट: इक्वलाइज़ेशन',
          body: "<strong>प्राइमरी यूनिट</strong>: <strong>इक्वलाइज़ेशन टैंक का लेवल</strong> अंत में <strong>69%</strong>; <strong>इनलेट फ़्लो (KL/hr.)</strong> अंत में <strong>4.03</strong>, रात में <strong>0</strong> रहने के बाद; <strong>हर टैंक का लेवल</strong> — इक्वलाइज़ेशन टैंक (10 KL) <strong>6.90</strong>; और मैनुअल रीडिंग — इक्वलाइज़ेशन <strong>pH 8.20</strong> (रेफ़ 6.5–8.5) और <strong>TDS 473</strong> (रेफ़ &lt; 1000 ppm)।",
          voice: "प्राइमरी यूनिट इक्वलाइज़ेशन टैंक का लेवल, इनलेट फ़्लो, और मैनुअल p H और T D S रीडिंग दिखाती है।",
        },
        {
          label: 'सेकेंडरी', title: 'सेकेंडरी यूनिट: एरेशन',
          body: "<strong>सेकेंडरी यूनिट</strong>: <strong>एरेशन टैंक के मैनुअल पैरामीटर</strong> — pH, SV-30 और DO — <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाते हैं, और <strong>एरेशन टैंक SV-30</strong> टाइल भी। <strong>एयर डिमांड</strong> <strong>0.00 m³/hr</strong> और <strong>प्रति दिन स्लज जनरेशन</strong> <strong>0.04</strong>।",
          voice: "सेकेंडरी यूनिट एरेशन टैंक को दिखाती है। इसकी मैनुअल रीडिंग में यहाँ डेटा नहीं है, साथ में एयर डिमांड और स्लज जनरेशन।",
        },
        {
          label: 'टर्शियरी', title: 'टर्शियरी यूनिट: CCT, DMF, ACF',
          body: "<strong>टर्शियरी यूनिट</strong>: <strong>CCT और TWT के टैंक लेवल</strong> अंत में <strong>52%</strong> और <strong>57%</strong>; <strong>CCT का लेवल</strong> — कॉन्टैक्ट क्लोरीन टैंक (10 KL) <strong>5.10</strong>; <strong>DMF का प्रेशर</strong> <strong>1.18</strong>, <strong>&lt; 2.5 kg/cm²</strong> रेफ़रेंस के सामने; और <strong>ACF आउटलेट फ़्लोमीटर</strong> <strong>4.89 KL/hr</strong>, रात में <strong>0</strong> रहने के बाद।",
          voice: "टर्शियरी यूनिट क्लोरीन कॉन्टैक्ट और ट्रीटेड वॉटर टैंक, फ़िल्टर प्रेशर, और आउटलेट फ़्लोमीटर दिखाती है।",
        },
        {
          label: 'ट्रीटेड', title: 'ट्रीटेड वॉटर, फिर स्लज',
          body: "<strong>ट्रीटेड वॉटर टैंक टर्बिडिटी</strong> <strong>0.17 NTU</strong> पर, हरे बैंड के अंदर, और <strong>ट्रीटेड वॉटर टैंक के मैनुअल पैरामीटर</strong> <strong>pH 7.50</strong> और <strong>TDS 488</strong> (रेफ़ &lt; 500 ppm)। नीचे <strong>स्लज डीवॉटरिंग सिस्टम</strong> <strong>स्लज होल्डिंग टैंक लेवल स्विच</strong> दिखाता है — SHT हाई लेवल <strong>0.00</strong>।",
          voice: "ट्रीटेड वॉटर टर्बिडिटी हरे में रहती है, साथ में मैनुअल p H और T D S। नीचे स्लज होल्डिंग टैंक का हाई लेवल स्विच।",
        },
        {
          label: 'इक्विपमेंट', title: 'कौन सा उपकरण कब चला',
          body: "<strong>एनर्जी और इक्विपमेंट स्टेटस</strong> हर मशीन को चालू या बंद दिखाता है (<strong>1 = चालू</strong>): दोनों <strong>सीवेज ट्रांसफ़र पंप</strong> बारी-बारी चलते हैं, <strong>एयर ब्लोअर-1</strong> और <strong>-2</strong> पूरे दिन बारी-बारी, <strong>फ़िल्टर फ़ीड पंप</strong> रुक-रुक कर, और <strong>फ़िल्टर प्रेस फ़ीड पंप</strong> <strong>0</strong> पर रहता है।",
          voice: "इक्विपमेंट स्टेटस हर पंप और ब्लोअर को दिन भर चालू या बंद दिखाता है।",
        },
        {
          label: 'रन आवर्स', title: 'रन आवर्स, ट्रिप और मीटर',
          body: "<strong>सभी इक्विपमेंट के रनिंग आवर्स</strong> — सीवेज ट्रांसफ़र पंप-1 <strong>12.6</strong>, एयर ब्लोअर-1 <strong>12.03</strong>, एयर ब्लोअर-2 <strong>11.92</strong>, फ़िल्टर फ़ीड पंप-2 <strong>7.62</strong> — साथ में <strong>ऑटो मैनुअल स्टेटस</strong> और <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong>, सब <strong>0.00</strong> पर: कोई ट्रिप नहीं। <strong>एनर्जी कंज़म्पशन टोटलाइज़र</strong> <strong>89499.4</strong> दिखाता है, और यह <strong>एनर्जी प्रति KL</strong> टाइल <strong>Infinity</strong>।",
          voice: "रनिंग आवर्स, ऑटो मैनुअल स्टेटस और ट्रिप स्टेटस हर मशीन को दिखाते हैं। इस अवधि में कोई ट्रिप नहीं।",
        },
        {
          label: 'रेंज', title: 'कोई भी अवधि, कोई भी रेज़ोल्यूशन',
          body: "<strong>ग्रैन्युलैरिटी</strong> (घंटे, दिन) और एक प्रीसेट चुनें — <strong>आज</strong>, <strong>पिछले 24 घंटे</strong>, <strong>कल</strong>, से <strong>पिछले 30 दिन</strong> तक। घड़ी का आइकन पूरा पिकर खोलता है: <strong>पिछले 6 महीने</strong> तक के प्रीसेट या <strong>कस्टम</strong> तारीखें, <strong>12 घंटे</strong> या <strong>24 घंटे</strong> का टाइम फ़ॉर्मेट, रोज़ के टाइम स्लॉट के लिए <strong>स्मार्ट आवर्स</strong>, और अवधि के अनुसार ग्रैन्युलैरिटी — यहाँ दिन या हफ़्ते, <strong>पिछले 3 महीने</strong> के लिए हफ़्ते या महीने। <strong>अप्लाई सिलेक्शन</strong> पेज फिर से बनाता है।",
          voice: "एक ग्रैन्युलैरिटी और प्रीसेट चुनें, या कस्टम तारीख, चौबीस घंटे की घड़ी और स्मार्ट आवर्स के लिए पूरा पिकर खोलें।",
        },
        {
          label: 'साप्ताहिक', title: 'तीन महीने, हफ़्ते दर हफ़्ते',
          body: "<strong>पिछले 3 महीने</strong> (01 अगस्त – 25 नवंबर 2026) पर <strong>हफ़्ते</strong> के हिसाब से प्लांट समरी फिर बनती है: <strong>STP इनलेट फ़्लो</strong> अंत में <strong>135.57</strong>, <strong>STP आउटलेट फ़्लो</strong> <strong>384</strong>, एनर्जी <strong>655.6</strong>, और <strong>एनर्जी प्रति KL</strong> अब <strong>4.29</strong>। <strong>करंट व्यू सेव करें</strong> इसे रखता है।",
          voice: "तीन महीने, हफ़्ते दर हफ़्ते, आउटलेट फ़्लो और प्रति किलोलीटर एनर्जी अब पूरी दिखती हैं। इसे रखने के लिए व्यू सेव करें।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "वाटिका टावर और एट्रियम की तुलना के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>इनसाइट लिस्ट</strong> और <strong>टिकट</strong>। केमिकल स्टॉक और लॉग के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू – एनवायरो</strong>। हर यूनिट, उपकरण और एनर्जी के लिए <strong>वाटिका टावर (75 KLD) एनालिटिक्स</strong>। हर पेज साइडबार में एक क्लिक दूर है — ऊपर बाईं ओर के <strong>मेन्यू आइकन</strong> से खोलें।",
          voice: "साइट्स की तुलना के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए इनसाइट्स और टिकट, स्टॉक के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और विस्तार के लिए वाटिका टावर एनालिटिक्स। ये सब साइडबार में हैं।",
        },
      ],
    },
    ta: {
      title: 'வாடிகா டவர்,<br><em>உங்கள் ஆலை, பக்கம் பக்கமாக.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — என்விரோ டாஷ்போர்டு, இன்வென்டரி, இன்சைட்ஸ், டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் வாடிகா டவர் அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · வாடிகா டவர்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு பக்கமும், ஒரு மெனு தூரத்தில்',
          body: "எல்லாம் <strong>சைட்பார்</strong>-இல் தொடங்குகிறது. மேல் இடதுபுற <strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – என்விரோ</strong>, மற்றும் ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — <strong>வாடிகா ஏட்ரியம் (75 KLD)</strong>, <strong>வாடிகா டவர் (75 KLD)</strong>. <strong>வாடிகா டவர் (75 KLD)</strong>-ஐத் திறந்தால் அதன் <strong>மெயின்டனன்ஸ்</strong> மற்றும் <strong>வாடிகா டவர் (75 KLD) அனலிட்டிக்ஸ்</strong> பக்கங்கள்.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேல் இடதுபுற மெனு ஐகானில். அது டாஷ்போர்டு, இன்வென்டரி, இன்சைட்ஸ், டிக்கெட்டுகள், ஸ்காடாவியூ, ஒவ்வொரு வாடிகா தளத்தையும் திறக்கிறது. அனலிட்டிக்ஸ், மெயின்டனன்ஸுக்கு வாடிகா டவரைத் திறக்கவும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கத்</strong> தேர்வு (இங்கே <strong>என்விரோ டாஷ்போர்டு</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong> மற்றும் <strong>தொடக்க</strong> / <strong>முடிவு</strong> நேரங்கள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. <strong>ஸ்மார்ட் ஹவர்ஸ் ஆக்டிவ்</strong> ஒரு தினசரி நேர இடைவெளி பயன்பாட்டில் இருப்பதைக் காட்டுகிறது. மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "ஒவ்வொரு பக்கத்திலும், பக்கத் தேர்வு, கிரானுலாரிட்டி, நேர வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'டிக்கெட்டுகளும் வரைபடமும், அருகருகே',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong>-ஐத் திறக்கவும். அது <strong>மேப் &amp; டிக்கெட்ஸ் ஹிஸ்டரி</strong>யில் திறக்கிறது: <strong>டிக்கெட்ஸ் ஹிஸ்டரி</strong> ஒவ்வொரு டிக்கெட்டையும் அதன் ஆலை, வகையுடன் காட்டுகிறது — வாடிகா ஏட்ரியத்தில் <em>SHT level is showing high as shown by the WLC</em> போல — அருகே <strong>மேப் வியூ</strong> ஒவ்வொரு தளத்தையும் தேர்ந்த அளவீட்டுடன் காட்டுகிறது, இங்கே <strong>அவுட்லெட் வாட்டர் குவாலிட்டி</strong> <strong>0.2</strong>.",
          voice: "சைட்பாரில் டாஷ்போர்டைத் திறக்கவும். அது டிக்கெட் வரலாற்றில் திறக்கிறது, அருகே ஒவ்வொரு தளத்தையும் அதன் அளவீட்டுடன் காட்டும் வரைபடம்.",
        },
        {
          label: 'அளவு', title: 'உள்ளே நீர், வெளியே நீர்',
          body: "<strong>வாட்டர் குவான்டிட்டி</strong> ஒவ்வொரு தளத்துக்கும் <strong>பிளான்ட் எஃபிஷியன்சி</strong>, <strong>இன்லெட் ஃப்ளோ</strong>, <strong>அவுட்லெட் ஃப்ளோ</strong> ஆகியவற்றை முந்தைய காலத்திலிருந்து மாற்றத்துடன் தருகிறது. <strong>வாடிகா டவர்</strong> <strong>14.46 KL</strong> பெற்றது, <strong>253%</strong> அதிகம்; இந்தக் காலத்தில் அதன் அவுட்லெட் அட்டை <strong>0 KL</strong>, எஃபிஷியன்சி <strong>0%</strong>. வாடிகா ஏட்ரியம் <strong>1 KL</strong> பெற்றது.",
          voice: "வாட்டர் குவான்டிட்டி ஒவ்வொரு தளத்தின் எஃபிஷியன்சி, இன்லெட், அவுட்லெட்டைக் காட்டுகிறது. வாடிகா டவர் பதினான்கு புள்ளி நான்கு ஆறு K L பெற்றது, அதன் அவுட்லெட் அட்டை பூஜ்யம்.",
        },
        {
          label: 'தரம்', title: 'வரம்புக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>வாட்டர் குவாலிட்டி</strong> <strong>சுத்திகரித்த நீர் டேங்க் டர்பிடிட்டி</strong>-ஐ அதன் <strong>&lt; 5 NTU</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது: வாடிகா டவர் <strong>0.17 NTU</strong>-இல் நிலையாக, ஏட்ரியம் <strong>0.05</strong>-இல், பச்சைக்குள் ஆழமாக. <strong>மேனுவல் வாட்டர் குவாலிட்டி பாராமீட்டர்ஸ்</strong> <strong>தரவு இல்லை</strong> எனக் காட்டுகின்றன; கீழே <strong>SV-30</strong>, <strong>ஏரேஷன் டேங்க் DO</strong> டைல்கள் இரு தளங்களுக்கும் <strong>NA</strong>.",
          voice: "சுத்திகரித்த நீரின் டர்பிடிட்டி ஐந்து என்ற வரம்புக்கு எதிராகக் காட்டப்படுகிறது. வாடிகா டவர் பூஜ்யம் புள்ளி ஒன்று ஏழில், வரம்புக்குள் நன்றாக உள்ளது.",
        },
        {
          label: 'ஆய்வகம்', title: 'மாதாந்திர ஆய்வக முடிவுகள்',
          body: "<strong>லேப் பாராமீட்டர்ஸ் ரிசல்ட்ஸ்</strong> மாதாந்திர ஆய்வகச் சோதனைகளைப் பட்டியலிடுகிறது. <strong>வாடிகா டவர்</strong> அவுட்லெட் மாதிரி (மே 27–28): <strong>pH 6.80</strong>, <strong>BOD 6.40</strong> (குறிப்பு 10), <strong>COD 19.80</strong> (குறிப்பு 50), <strong>TSS 6.10</strong> (குறிப்பு 20), <strong>அம்மோனியா 1.20</strong>, <strong>பாஸ்பரஸ் 0.10</strong> — ஒவ்வொன்றும் அதன் குறிப்புடன். இன்லெட் அட்டவணை <strong>தரவு இல்லை</strong>.",
          voice: "ஆய்வக முடிவுகள் ஒவ்வொரு மாதாந்திரச் சோதனையையும் அதன் குறிப்புடன் காட்டுகின்றன. வாடிகா டவரின் அவுட்லெட் B O D ஆறு புள்ளி நான்கு, C O D பத்தொன்பது புள்ளி எட்டு.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், தளம் தளமாக',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன்</strong> ஒவ்வொரு தளத்தின் kWh-ஐ மாற்றத்துடன் தருகிறது: <strong>வாடிகா டவர்</strong> <strong>37.5 kWh</strong> பயன்படுத்தியது, <strong>70%</strong> அதிகம்; அதன் <strong>KL-க்கு ஆற்றல்</strong> டைல் <strong>NA</strong>. வாடிகா ஏட்ரியம் <strong>7.9</strong> பயன்படுத்தியது, KL-க்கு ஆற்றல் <strong>Infinity</strong>.",
          voice: "எனர்ஜி கன்சம்ப்ஷன் ஒவ்வொரு தளத்தின் பயன்பாட்டைக் காட்டுகிறது. வாடிகா டவர் முப்பத்தேழரை கிலோவாட் மணிநேரம் பயன்படுத்தியது, எழுபது சதவீதம் அதிகம்.",
        },
        {
          label: 'நிலை', title: 'இப்போதைய ஓட்டம், டேங்குகள், இயக்க நேரம்',
          body: "வாடிகா டவரின் <strong>கரண்ட் ஸ்டேட்டஸ்</strong>: <strong>இன்லெட் அண்ட் அவுட்லெட் ஃப்ளோ (KL/hr)</strong> இறுதியில் உள்ளே <strong>3.97</strong>, வெளியே <strong>4.79</strong>; <strong>டேங்க் லெவல்ஸ்</strong> — ஈக்வலைசேஷன் <strong>69%</strong>, சுத்திகரித்த நீர் <strong>57</strong>, குளோரின் காண்டாக்ட் <strong>52</strong>; <strong>உபகரண இயக்க நேரம்</strong> — சீவேஜ் டிரான்ஸ்ஃபர் பம்ப்-1 <strong>3.52</strong>, ஏர் ப்ளோவர்-1 <strong>1.53</strong>, ஏர் ப்ளோவர்-2 <strong>1.98</strong>, ஃபில்டர் ஃபீட் பம்ப்-2 <strong>3.52</strong>. அடுத்து ஏட்ரியத்தின் நிலை, பிறகு ஒவ்வொரு தளத்துக்கும் ஒரு <strong>ஃப்ளாக் டிடெக்டர்</strong> பேனல், <strong>தரவு இல்லை</strong> எனக் காட்டுகிறது.",
          voice: "கரண்ட் ஸ்டேட்டஸ் ஓட்டம், ஒவ்வொரு டேங்கின் நிலை, ஒவ்வொரு பம்பின் இயக்க நேரத்தைக் காட்டுகிறது.",
        },
        {
          label: 'பெரிதாக்கு', title: 'எந்த சார்ட்டையும் முழு அளவில்',
          body: "சார்ட்டின் மேல் கர்சரை வைத்தால் கருவிகள் — <strong>டவுன்லோட்</strong>, <strong>விரிவாக்கு</strong>, <strong>சார்ட் தேர்வு</strong> (<strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong>), <strong>திருத்து</strong>, <strong>தகவல்</strong>. விரிவாக்கியதும் லெஜெண்ட் பதிவைக் கிளிக் செய்து ஒரு கோட்டை மறைக்கவும் — <strong>அவுட்லெட் ஃப்ளோ</strong> மறைந்தால் இன்லெட் கோடு சார்ட் முழுதும் நிரம்புகிறது — <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும். எந்த மாற்றமும் <strong>சேவ் கரண்ட் வியூ</strong>-ஐ <strong>சேவ்</strong>, <strong>சேவ் அஸ்</strong> உடன் கொண்டுவருகிறது.",
          voice: "எந்த சார்ட்டையும் டவுன்லோட் செய்யலாம், விரிவாக்கலாம், டேபிள் அல்லது பார் கிராஃபாக மாற்றலாம். லெஜெண்டைக் கிளிக் செய்து கோட்டை மறைத்து, வியூவைச் சேமிக்கவும்.",
        },
        {
          label: 'இன்வென்டரி', title: 'டவர் ஸ்டோரின் இருப்பு',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong>-ஐத் திறக்கவும். டேப்கள்: <strong>ஆல் ஸ்டோர்</strong>, <strong>வாடிகா ஏட்ரியம் ஸ்டோர்</strong>, <strong>வாடிகா டவர் ஸ்டோர்</strong>. டவர் ஸ்டோரில் ஒவ்வொரு பொருளும் அதன் <strong>கிடைக்கும் இருப்பு</strong>, <strong>கடைசி பயன்பாடு</strong>, <strong>எதிர்பார்ப்பு</strong>க்கு எதிராக <strong>உண்மையான</strong> பயன்பாட்டைக் காட்டுகிறது: யூரியா <strong>23.5 Kg</strong>, DAP <strong>30.3 Kg</strong>, ஹைப்போ <strong>140.9 L</strong>, பாலி-கேட்டயானிக் <strong>1.79 Kg</strong> (எச்சரிக்கையுடன்), பயோகல்ச்சர் <strong>20 Kg</strong>, வெல்லம் <strong>12 Kg</strong>.",
          voice: "சைட்பாரில் இன்வென்டரியைத் திறக்கவும். வாடிகா டவர் ஸ்டோர் ஒவ்வொரு ரசாயனத்தையும் அதன் இருப்பு, கடைசி பயன்பாடு, எதிர்பார்ப்புக்கு எதிரான உண்மையான பயன்பாட்டுடன் காட்டுகிறது.",
        },
        {
          label: 'பதிவுகள்', title: 'ஒவ்வொரு அளவும், பதிவில்',
          body: "ஒரு பொருளைக் கிளிக் செய்தால் அதன் <strong>கெமிக்கல் லாக்ஸ்</strong>. யூரியாவுக்கு: <strong>தற்போதைய இருப்பு 23.5 kg</strong>, <strong>இந்த மாதப் பயன்பாடு 6 kg</strong>, <strong>கடந்த மாதப் பயன்பாடு 10 kg</strong>. ஒவ்வொரு பதிவும் — <em>Consumed in the plant</em>, <strong>−1 Kg</strong> — அதன் தேதியுடன்; <strong>தேதி</strong>, <strong>குறிப்புகள்</strong> அல்லது <strong>அளவு</strong> மூலம் வடிகட்டவும்.",
          voice: "ஒரு பொருளைக் கிளிக் செய்தால் அதன் கெமிக்கல் லாக்ஸ்: இருப்பு, இந்த மற்றும் கடந்த மாதப் பயன்பாடு, ஒவ்வொரு பதிவும் அதன் தேதியுடன்.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'ஒவ்வொரு அலாரமும், எண்ணிக்கையில்',
          body: "சைட்பாரில் <strong>இன்சைட் லிஸ்ட்</strong>-ஐத் திறக்கவும். <strong>இன்சைட்ஸ்</strong> <strong>15423 அனைத்து இன்சைட்ஸ்</strong>, <strong>21 திறந்த அலாரங்கள்</strong>, <strong>15402 மூடிய அலாரங்கள்</strong>, <strong>00 சாதனைகள்</strong> என எண்ணுகிறது. வொர்க்ஸ்பேஸ், அசெட், வகை, முன்னுரிமை அல்லது நேரம் மூலம் வடிகட்டவும். ஒவ்வொரு வரியும் பெயர், செய்ய வேண்டியது, முன்னுரிமை, அசெட், வகையைக் காட்டுகிறது — வாடிகா டவரில் <em>DMF PT showing 0 for more than 1 hour</em> போல, ஒரு <strong>இஷ்யூ</strong>. <strong>கிரியேட் இன்சைட்</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரில் இன்சைட் லிஸ்டைத் திறக்கவும். இன்சைட்ஸ் திறந்த, மூடிய அலாரங்களை எண்ணி, ஒவ்வொன்றையும் செய்ய வேண்டியதுடனும் அதன் அசெட்டுடனும் பட்டியலிடுகிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணி வரிசைப்படுத்தி',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong>-ஐத் திறக்கவும். <strong>12 திறந்த டிக்கெட்டுகள்</strong> (7 காலாவதி, 7 எஸ்கலேட் செய்யப்பட்டவை), <strong>41 மூடிய டிக்கெட்டுகள்</strong>, வகைவாரியாக — எலக்ட்ரிக்கல், பிராசஸ், மெக்கானிக்கல் மற்றும் பிற. ஒவ்வொரு டிக்கெட்டும் அதன் டேக்குகள் (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), உருவான நேரம், வகை, ஆலையைக் காட்டுகிறது — வாடிகா டவரில் <em>Inlet Flow meter data showing 0 While Reactor Feed Pump is Running</em> போல. <strong>கிரியேட் நியூ டிக்கெட்</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறக்கவும். டிக்கெட்டுகள் திறந்த, மூடிய பிரச்சினைகளை வகைவாரியாக எண்ணுகின்றன.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "இங்கே திறந்த டிக்கெட் வாடிகா ஏட்ரியத்தின் <em>PSF PT showing 0 for more than 1 hour</em>: இடதுபுறம் டேக்குகள், <strong>டிக்கெட் உருவானது</strong>, <strong>ஆலை</strong>, <strong>பிரச்சினை</strong>, <strong>விவரம்</strong>; வலதுபுறம் ஒவ்வொரு படியின் <strong>வரலாறு</strong>. கருத்து சேர்க்கவும், அல்லது <strong>ரிசால்வ்</strong> செய்யவும்.",
          voice: "ஒவ்வொரு டிக்கெட்டும் பிரச்சினை, அதன் விவரம், ஒவ்வொரு படியின் வரலாற்றை வைத்திருக்கிறது. கருத்து சேர்த்து, பின்னர் ரிசால்வ் செய்யவும்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'இரு ஆலைகள், ஒரே நேரலைத் திரை',
          body: "சைட்பாரில் <strong>ஸ்காடாவியூ – என்விரோ</strong>-ஐத் திறக்கவும். <strong>என்விரோ</strong> திரை <strong>வாடிகா ஏட்ரியம் (75KLD)</strong>, <strong>வாடிகா டவர் (75KLD)</strong>-ஐ <strong>நேரலை</strong>யில் காட்டுகிறது. தேதி, நேரத்தைத் தேர்ந்து <strong>ப்ளே</strong> அழுத்தி மீண்டும் பார்க்கவும்; செயல்முறையைத் திறக்க ஆலையைக் கிளிக் செய்யவும்.",
          voice: "சைட்பாரில் ஸ்காடாவியூ, என்விரோவைத் திறக்கவும். இரு வாடிகா ஆலைகளும் ஒரே நேரலைத் திரையில் உள்ளன. செயல்முறையைத் திறக்க வாடிகா டவரைக் கிளிக் செய்யவும்.",
        },
        {
          label: 'செயல்முறை', title: 'வாடிகா டவர், தொடக்கம் முதல் முடிவு வரை',
          body: "<strong>வாடிகா டவர் (75KLD)</strong> நேரலை செயல்முறை வரைபடமாகத் திறக்கிறது: <strong>பார் ஸ்கிரீன்</strong>, <strong>ஆயில் &amp; கிரீஸ் டேங்க்</strong>, <strong>ஈக்வலைசேஷன் டேங்க்</strong>, <strong>MBBR</strong>, <strong>டியூப் செட்லர்</strong>, <strong>குளோரின் காண்டாக்ட் டேங்க்</strong>, <strong>டூயல் மீடியா ஃபில்டர்</strong>, <strong>சுத்திகரித்த நீர் டேங்க்</strong>; ஸ்லட்ஜ் <strong>ஸ்லட்ஜ் ஹோல்டிங் டேங்க்</strong>, <strong>சென்ட்ரிஃபியூஜ்</strong>, <strong>சம்ப்</strong> வரை செல்கிறது. <strong>குரூப் கன்ட்ரோல்</strong>, <strong>யூனிட் பிராசஸஸ்</strong>, <strong>இயல்பாக அமை</strong>, கீழ் வலதுபுறம் ஜூம்.",
          voice: "வாடிகா டவர் நேரலை செயல்முறை வரைபடமாகத் திறக்கிறது, பார் ஸ்கிரீனிலிருந்து MBBR, ஃபில்டர்கள் வழியாக சுத்திகரித்த நீர் டேங்க் வரை, கீழே ஸ்லட்ஜ் வரியுடன்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'வாடிகா டவரின் அனலிட்டிக்ஸ் பக்கம்',
          body: "சைட்பாரில் <strong>வாடிகா டவர் (75 KLD)</strong> → <strong>வாடிகா டவர் (75 KLD) அனலிட்டிக்ஸ்</strong> பக்கத்தைத் திறக்கவும். இதன் பட்டையில் ஒரு <strong>AI இன்சைட்ஸ்</strong> பொத்தானும் உண்டு. <strong>பிளான்ட் சம்மரி</strong> <strong>75 KLD</strong> திறனுக்கு எதிராக <strong>STP இன்லெட் ஃப்ளோ</strong>-வில் திறக்கிறது, <strong>43.5</strong> வரை ஏறுகிறது; <strong>STP அவுட்லெட் ஃப்ளோ</strong> காலம் முழுதும் <strong>0</strong>; <strong>மொத்த ஆற்றல் பயன்பாடு</strong> <strong>175 kWh</strong>; <strong>KL-க்கு ஆற்றல்</strong> <strong>Infinity</strong>; சுத்திகரித்த நீர் டர்பிடிட்டி <strong>0.17 NTU</strong>.",
          voice: "சைட்பாரில் வாடிகா டவர், பின்னர் அதன் அனலிட்டிக்ஸ் பக்கத்தைத் திறக்கவும். பிளான்ட் சம்மரி எழுபத்தைந்து K L D திறனுக்கு எதிராக இன்லெட் ஃப்ளோ, அவுட்லெட் ஃப்ளோ, ஆற்றல், டர்பிடிட்டியைக் காட்டுகிறது.",
        },
        {
          label: 'சார்ட் மெனு', title: 'உங்கள் விருப்பப்படி சார்ட்',
          body: "ஒவ்வொரு சார்ட்டின் <strong>≡</strong> மெனுவும் அதை <strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆக மாற்றுகிறது. <strong>எடிட் விட்ஜெட்</strong> ஒரு சார்ட்டுக்கு அதன் சொந்த காலத்தைத் தருகிறது: இங்கே STP இன்லெட் ஃப்ளோ <strong>ஆக 1 – நவ 25</strong> (சராசரி) என அமைக்கப்பட்டு <strong>135.51</strong>-இல் முடிகிறது; மீதிப் பக்கம் கடந்த 24 மணிநேரத்திலேயே இருந்தது.",
          voice: "எந்த சார்ட்டையும் டேபிள் அல்லது பார் கிராஃபாக மாற்றலாம், அல்லது எடிட் விட்ஜெட் மூலம் ஒரு சார்ட்டுக்கு அதன் சொந்த நேர வரம்பைத் தரலாம்.",
        },
        {
          label: 'பிரைமரி', title: 'பிரைமரி யூனிட்: ஈக்வலைசேஷன்',
          body: "<strong>பிரைமரி யூனிட்</strong>: <strong>ஈக்வலைசேஷன் டேங்க் நிலை</strong> இறுதியில் <strong>69%</strong>; <strong>இன்லெட் ஃப்ளோ (KL/hr.)</strong> இரவில் <strong>0</strong> ஆக இருந்த பின் <strong>4.03</strong>-இல் முடிகிறது; <strong>ஒவ்வொரு டேங்கின் நிலை</strong> — ஈக்வலைசேஷன் டேங்க் (10 KL) <strong>6.90</strong>; கைமுறை அளவீடுகள் — ஈக்வலைசேஷன் <strong>pH 8.20</strong> (குறிப்பு 6.5–8.5), <strong>TDS 473</strong> (குறிப்பு &lt; 1000 ppm).",
          voice: "பிரைமரி யூனிட் ஈக்வலைசேஷன் டேங்க் நிலை, இன்லெட் ஃப்ளோ, கைமுறை p H, T D S அளவீடுகளைக் காட்டுகிறது.",
        },
        {
          label: 'செகண்டரி', title: 'செகண்டரி யூனிட்: ஏரேஷன்',
          body: "<strong>செகண்டரி யூனிட்</strong>: <strong>ஏரேஷன் டேங்கின் கைமுறை அளவுருக்கள்</strong> — pH, SV-30, DO — <strong>தரவு இல்லை</strong>; <strong>ஏரேஷன் டேங்க் SV-30</strong> டைலும் அப்படியே. <strong>ஏர் டிமாண்ட்</strong> <strong>0.00 m³/hr</strong>, <strong>நாளொன்றுக்கு ஸ்லட்ஜ் உற்பத்தி</strong> <strong>0.04</strong>.",
          voice: "செகண்டரி யூனிட் ஏரேஷன் டேங்கைக் காட்டுகிறது. அதன் கைமுறை அளவீடுகளில் இங்கே தரவு இல்லை, அருகே ஏர் டிமாண்டும் ஸ்லட்ஜ் உற்பத்தியும்.",
        },
        {
          label: 'டெர்ஷியரி', title: 'டெர்ஷியரி யூனிட்: CCT, DMF, ACF',
          body: "<strong>டெர்ஷியரி யூனிட்</strong>: <strong>CCT, TWT டேங்க் நிலைகள்</strong> இறுதியில் <strong>52%</strong>, <strong>57%</strong>; <strong>CCT நிலை</strong> — காண்டாக்ட் குளோரின் டேங்க் (10 KL) <strong>5.10</strong>; <strong>DMF அழுத்தம்</strong> <strong>1.18</strong>, <strong>&lt; 2.5 kg/cm²</strong> குறிப்புக்கு எதிராக; <strong>ACF அவுட்லெட் ஃப்ளோமீட்டர்</strong> இரவில் <strong>0</strong> ஆக இருந்த பின் <strong>4.89 KL/hr</strong>.",
          voice: "டெர்ஷியரி யூனிட் குளோரின் காண்டாக்ட், சுத்திகரித்த நீர் டேங்குகள், ஃபில்டர் அழுத்தம், அவுட்லெட் ஃப்ளோமீட்டரைக் கண்காணிக்கிறது.",
        },
        {
          label: 'சுத்திகரிப்பு', title: 'சுத்திகரித்த நீர், பிறகு ஸ்லட்ஜ்',
          body: "<strong>சுத்திகரித்த நீர் டேங்க் டர்பிடிட்டி</strong> பச்சைப் பட்டைக்குள் <strong>0.17 NTU</strong>-இல், <strong>சுத்திகரித்த நீர் டேங்க் கைமுறை அளவுருக்கள்</strong> <strong>pH 7.50</strong>, <strong>TDS 488</strong> (குறிப்பு &lt; 500 ppm). கீழே <strong>ஸ்லட்ஜ் டீவாட்டரிங் சிஸ்டம்</strong> <strong>ஸ்லட்ஜ் ஹோல்டிங் டேங்க் லெவல் ஸ்விட்ச்</strong>-ஐக் காட்டுகிறது — SHT ஹை லெவல் <strong>0.00</strong>.",
          voice: "சுத்திகரித்த நீரின் டர்பிடிட்டி பச்சையில் உள்ளது, அதன் கைமுறை p H, T D S உடன். கீழே ஸ்லட்ஜ் ஹோல்டிங் டேங்கின் ஹை லெவல் ஸ்விட்ச்.",
        },
        {
          label: 'உபகரணம்', title: 'எந்த உபகரணம், எப்போது இயங்கியது',
          body: "<strong>எனர்ஜி அண்ட் எக்விப்மென்ட் ஸ்டேட்டஸ்</strong> ஒவ்வொரு இயந்திரத்தையும் இயக்கம் அல்லது நிறுத்தம் எனக் காட்டுகிறது (<strong>1 = இயக்கம்</strong>): இரண்டு <strong>சீவேஜ் டிரான்ஸ்ஃபர் பம்புகள்</strong> மாறி மாறி இயங்குகின்றன, <strong>ஏர் ப்ளோவர்-1</strong>, <strong>-2</strong> நாள் முழுதும் மாறி மாறி, <strong>ஃபில்டர் ஃபீட் பம்புகள்</strong> இடைவிட்டு, <strong>ஃபில்டர் பிரஸ் ஃபீட் பம்ப்</strong> <strong>0</strong>-இல் இருக்கிறது.",
          voice: "உபகரண நிலை ஒவ்வொரு பம்பையும் ப்ளோவரையும் நாள் முழுதும் இயக்கம் அல்லது நிறுத்தம் எனக் காட்டுகிறது.",
        },
        {
          label: 'இயக்க நேரம்', title: 'இயக்க நேரம், டிரிப்கள், மீட்டர்',
          body: "<strong>அனைத்து உபகரண இயக்க நேரம்</strong> — சீவேஜ் டிரான்ஸ்ஃபர் பம்ப்-1 <strong>12.6</strong>, ஏர் ப்ளோவர்-1 <strong>12.03</strong>, ஏர் ப்ளோவர்-2 <strong>11.92</strong>, ஃபில்டர் ஃபீட் பம்ப்-2 <strong>7.62</strong> — அருகே <strong>ஆட்டோ மேனுவல் ஸ்டேட்டஸ்</strong>, <strong>டிரிப் ஸ்டேட்டஸ் (1 = டிரிப்)</strong>, அனைத்தும் <strong>0.00</strong>: டிரிப் இல்லை. <strong>எனர்ஜி கன்சம்ப்ஷன் டோட்டலைசர்</strong> <strong>89499.4</strong>, இந்த <strong>KL-க்கு ஆற்றல்</strong> டைல் <strong>Infinity</strong>.",
          voice: "இயக்க நேரம், ஆட்டோ மேனுவல் நிலை, டிரிப் நிலை ஒவ்வொரு இயந்திரத்தையும் பின்தொடர்கின்றன. இந்தக் காலத்தில் டிரிப் இல்லை.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவும்',
          body: "<strong>கிரானுலாரிட்டி</strong> (மணிநேரம், நாட்கள்) மற்றும் ஒரு முன்னமைவைத் தேர்ந்தெடுக்கவும் — <strong>இன்று</strong>, <strong>கடந்த 24 மணிநேரம்</strong>, <strong>நேற்று</strong>, <strong>கடந்த 30 நாட்கள்</strong> வரை. கடிகார ஐகான் முழுத் தேர்வியைத் திறக்கிறது: <strong>கடந்த 6 மாதங்கள்</strong> வரை முன்னமைவுகள் அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12 மணிநேர</strong> அல்லது <strong>24 மணிநேர</strong> நேர வடிவம், தினசரி நேர இடைவெளிக்கு <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>, காலத்துக்கு ஏற்ற கிரானுலாரிட்டி — இங்கே நாட்கள் அல்லது வாரங்கள், <strong>கடந்த 3 மாதங்களுக்கு</strong> வாரங்கள் அல்லது மாதங்கள். <strong>அப்ளை செலக்ஷன்</strong> பக்கத்தை மீண்டும் வரைகிறது.",
          voice: "ஒரு கிரானுலாரிட்டியையும் முன்னமைவையும் தேர்ந்தெடுக்கவும், அல்லது கஸ்டம் தேதிகள், இருபத்து நான்கு மணிநேரக் கடிகாரம், ஸ்மார்ட் ஹவர்ஸுக்கு முழுத் தேர்வியைத் திறக்கவும்.",
        },
        {
          label: 'வாராந்திரம்', title: 'மூன்று மாதங்கள், வாரம் வாரமாக',
          body: "<strong>கடந்த 3 மாதங்கள்</strong> (01 ஆக – 25 நவ 2026) <strong>வாரங்கள்</strong> அடிப்படையில் பிளான்ட் சம்மரி மீண்டும் வரைகிறது: <strong>STP இன்லெட் ஃப்ளோ</strong> <strong>135.57</strong>-இல், <strong>STP அவுட்லெட் ஃப்ளோ</strong> <strong>384</strong>-இல், ஆற்றல் <strong>655.6</strong>-இல் முடிகின்றன; <strong>KL-க்கு ஆற்றல்</strong> இப்போது <strong>4.29</strong>. <strong>சேவ் கரண்ட் வியூ</strong> இதை வைத்திருக்கும்.",
          voice: "மூன்று மாதங்கள், வாரம் வாரமாக, அவுட்லெட் ஃப்ளோவும் கிலோலிட்டருக்கான ஆற்றலும் இப்போது முழுமையாகத் தெரிகின்றன. வைத்திருக்க வியூவைச் சேமிக்கவும்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "வாடிகா டவரையும் ஏட்ரியத்தையும் ஒப்பிட <strong>டாஷ்போர்டு</strong>. கவனம் தேவைப்படுவதற்கு <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டிக்கெட்டுகள்</strong>. ரசாயன இருப்பு, பதிவுகளுக்கு <strong>இன்வென்டரி</strong>. நேரலைச் செயல்முறைக்கு <strong>ஸ்காடாவியூ – என்விரோ</strong>. ஒவ்வொரு யூனிட், உபகரணம், ஆற்றலுக்கு <strong>வாடிகா டவர் (75 KLD) அனலிட்டிக்ஸ்</strong>. ஒவ்வொரு பக்கமும் சைட்பாரில் ஒரு கிளிக் தூரத்தில் — மேல் இடதுபுற <strong>மெனு ஐகானிலிருந்து</strong> திறக்கவும்.",
          voice: "தளங்களை ஒப்பிட டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு இன்சைட்ஸ், டிக்கெட்டுகள், இருப்புக்கு இன்வென்டரி, நேரலைக்கு ஸ்காடாவியூ, விவரங்களுக்கு வாடிகா டவர் அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரில் உள்ளன.",
        },
      ],
    },
    mr: {
      title: 'वाटिका टॉवर,<br><em>तुमचा प्लांट, पेज दर पेज.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — एनव्हायरो डॅशबोर्ड, इन्व्हेंटरी, इनसाइट्स, तिकिटे, स्काडाव्ह्यू आणि वाटिका टॉवरचे अ‍ॅनालिटिक्स पेज — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · वाटिका टॉवर',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक पेज, एका मेन्यूवर',
          body: "सगळे काही <strong>साइडबार</strong>मधून सुरू होते. वर डावीकडील <strong>मेन्यू आयकॉन</strong> साइड नेव्हिगेशन उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – एनव्हायरो</strong>, आणि प्रत्येक साइटची एक एंट्री — <strong>वाटिका ॲट्रियम (75 KLD)</strong> आणि <strong>वाटिका टॉवर (75 KLD)</strong>. <strong>वाटिका टॉवर (75 KLD)</strong> उघडा, त्याच्या <strong>मेंटेनन्स</strong> आणि <strong>वाटिका टॉवर (75 KLD) अ‍ॅनालिटिक्स</strong> पेजसाठी.",
          voice: "सगळे काही साइडबारमधून सुरू होते, वर डावीकडील मेन्यू आयकॉनमधून. तो डॅशबोर्ड, इन्व्हेंटरी, इनसाइट्स, तिकिटे, स्काडाव्ह्यू, आणि प्रत्येक वाटिका साइटची एंट्री उघडतो. अ‍ॅनालिटिक्स आणि मेंटेनन्ससाठी वाटिका टॉवर उघडा.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "प्रत्येक पेजवर एकच बार: <strong>पेज</strong> निवड (इथे <strong>एनव्हायरो डॅशबोर्ड</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> वेळ — हे मिळून खालील प्रत्येक विजेट चालवतात. <strong>स्मार्ट अवर्स ॲक्टिव्ह</strong> सांगते की रोजचा टाइम स्लॉट लागू आहे. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong>.",
          voice: "प्रत्येक पेजवर पेज निवड, ग्रॅन्युलॅरिटी आणि वेळ मर्यादा सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'मॅप', title: 'तिकिटे आणि मॅप, शेजारी शेजारी',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. तो <strong>मॅप आणि तिकीट हिस्टरी</strong>वर उघडतो: <strong>तिकीट हिस्टरी</strong> प्रत्येक तिकीट त्याच्या प्लांट आणि प्रकारासह दाखवते — जसे वाटिका ॲट्रियमवर <em>SHT level is showing high as shown by the WLC</em> — आणि शेजारी <strong>मॅप व्ह्यू</strong> प्रत्येक साइट निवडलेल्या रीडिंगसह दाखवतो, इथे <strong>आउटलेट वॉटर क्वालिटी</strong> <strong>0.2</strong>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. तो तिकीट हिस्टरीवर उघडतो, शेजारी प्रत्येक साइट तिच्या रीडिंगसह दाखवणारा मॅप.",
        },
        {
          label: 'प्रमाण', title: 'पाणी आत, पाणी बाहेर',
          body: "<strong>वॉटर क्वांटिटी</strong> प्रत्येक साइटची <strong>प्लांट एफिशियन्सी</strong>, <strong>इनलेट फ्लो</strong> आणि <strong>आउटलेट फ्लो</strong> मागील कालावधीतील बदलासह दाखवते. <strong>वाटिका टॉवर</strong>मध्ये <strong>14.46 KL</strong> आले, <strong>253%</strong> जास्त; या कालावधीत त्याचे आउटलेट कार्ड <strong>0 KL</strong> आणि एफिशियन्सी <strong>0%</strong> दाखवते. वाटिका ॲट्रियममध्ये <strong>1 KL</strong> आले.",
          voice: "वॉटर क्वांटिटी प्रत्येक साइटची एफिशियन्सी, इनलेट आणि आउटलेट दाखवते. वाटिका टॉवरमध्ये चौदा पूर्णांक चार सहा K L आले, तर त्याचे आउटलेट कार्ड शून्य दाखवते.",
        },
        {
          label: 'गुणवत्ता', title: 'मर्यादेसमोर टर्बिडिटी',
          body: "<strong>वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टँक टर्बिडिटी</strong> त्याच्या <strong>&lt; 5 NTU</strong> संदर्भासमोर दाखवते: वाटिका टॉवर <strong>0.17 NTU</strong> वर स्थिर, ॲट्रियम <strong>0.05</strong> वर, पूर्णपणे हिरव्यात. <strong>मॅन्युअल वॉटर क्वालिटी पॅरामीटर्स</strong> <strong>डेटा उपलब्ध नाही</strong> दाखवतात, आणि खाली <strong>SV-30</strong> आणि <strong>एरेशन टँक DO</strong> टाइल दोन्ही साइटसाठी <strong>NA</strong> आहेत.",
          voice: "ट्रीटेड वॉटर टर्बिडिटी पाचच्या मर्यादेसमोर दाखवली जाते. वाटिका टॉवर शून्य पूर्णांक एक सात वर आहे, मर्यादेच्या चांगलेच आत.",
        },
        {
          label: 'लॅब', title: 'मासिक लॅब निकाल',
          body: "<strong>लॅब पॅरामीटर्स रिझल्ट्स</strong> मासिक लॅब चाचण्या दाखवतात. <strong>वाटिका टॉवर</strong>चा आउटलेट नमुना (27–28 मे): <strong>pH 6.80</strong>, <strong>BOD 6.40</strong> (संदर्भ 10), <strong>COD 19.80</strong> (संदर्भ 50), <strong>TSS 6.10</strong> (संदर्भ 20), <strong>अमोनिया 1.20</strong> आणि <strong>फॉस्फरस 0.10</strong> — प्रत्येक त्याच्या संदर्भासह. इनलेट टेबल <strong>डेटा उपलब्ध नाही</strong> दाखवते.",
          voice: "लॅब निकाल प्रत्येक मासिक चाचणी तिच्या संदर्भासह दाखवतात. वाटिका टॉवरचे आउटलेट B O D सहा पूर्णांक चार आणि C O D एकोणीस पूर्णांक आठ आहे.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइट दर साइट',
          body: "<strong>एनर्जी कन्झम्प्शन</strong> प्रत्येक साइटचे kWh बदलासह दाखवते: <strong>वाटिका टॉवर</strong>ने <strong>37.5 kWh</strong> वापरले, <strong>70%</strong> जास्त, आणि त्याची <strong>प्रति KL एनर्जी</strong> टाइल <strong>NA</strong> आहे. वाटिका ॲट्रियमने <strong>7.9</strong> वापरले, प्रति KL एनर्जी <strong>Infinity</strong>.",
          voice: "एनर्जी कन्झम्प्शन प्रत्येक साइटचा वापर दाखवते. वाटिका टॉवरने साडेसदतीस किलोवॅट तास वापरले, सत्तर टक्के जास्त.",
        },
        {
          label: 'स्थिती', title: 'आत्ताचा फ्लो, टँक आणि रन अवर्स',
          body: "वाटिका टॉवरचे <strong>करंट स्टेटस</strong>: <strong>इनलेट आणि आउटलेट फ्लो (KL/hr)</strong> शेवटी <strong>3.97</strong> आत आणि <strong>4.79</strong> बाहेर; <strong>टँक लेव्हल</strong> — इक्वलायझेशन <strong>69%</strong>, ट्रीटेड वॉटर <strong>57</strong>, क्लोरीन कॉन्टॅक्ट <strong>52</strong>; <strong>इक्विपमेंट रनिंग अवर्स</strong> — सीवेज ट्रान्सफर पंप-1 <strong>3.52</strong>, एअर ब्लोअर-1 <strong>1.53</strong>, एअर ब्लोअर-2 <strong>1.98</strong>, फिल्टर फीड पंप-2 <strong>3.52</strong>. त्यानंतर ॲट्रियमचे स्टेटस, मग प्रत्येक साइटचे <strong>फ्लॉक डिटेक्टर</strong> पॅनल, जे <strong>डेटा उपलब्ध नाही</strong> दाखवते.",
          voice: "करंट स्टेटस फ्लो, प्रत्येक टँकची लेव्हल आणि प्रत्येक पंपाचे रनिंग अवर्स दाखवते.",
        },
        {
          label: 'मोठे करा', title: 'कोणताही चार्ट पूर्ण आकारात',
          body: "चार्टवर होव्हर करा, त्याच्या टूलसाठी — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong> (<strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्ये बदला), <strong>एडिट</strong> आणि <strong>इन्फो</strong>. मोठे केल्यावर लेजेंडची एंट्री क्लिक करून रेषा लपवा — <strong>आउटलेट फ्लो</strong> लपवल्यावर इनलेट रेषा पूर्ण चार्ट भरते — आणि <strong>रीसेट झूम</strong> परत आणतो. कोणताही बदल <strong>करंट व्ह्यू सेव्ह करा</strong> आणतो, <strong>सेव्ह</strong> आणि <strong>सेव्ह ॲज</strong>सह.",
          voice: "कोणत्याही चार्टवर होव्हर करून तो डाउनलोड करा, मोठा करा, किंवा टेबल किंवा बार ग्राफमध्ये बदला. लेजेंड क्लिक करून रेषा लपवा, मग व्ह्यू सेव्ह करा.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'टॉवर स्टोअरचा साठा',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. टॅब आहेत <strong>ऑल स्टोअर</strong>, <strong>वाटिका ॲट्रियम स्टोअर</strong> आणि <strong>वाटिका टॉवर स्टोअर</strong>. टॉवर स्टोअरमध्ये प्रत्येक आयटमचा <strong>उपलब्ध साठा</strong>, <strong>मागील वापर</strong>, आणि <strong>अपेक्षित</strong> विरुद्ध <strong>प्रत्यक्ष</strong> वापर दिसतो: युरिया <strong>23.5 Kg</strong>, DAP <strong>30.3 Kg</strong>, हायपो <strong>140.9 L</strong>, पॉली-कॅटायनिक <strong>1.79 Kg</strong> (इशाऱ्यासह), बायोकल्चर <strong>20 Kg</strong>, गूळ <strong>12 Kg</strong>.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. वाटिका टॉवर स्टोअर प्रत्येक केमिकल त्याचा साठा, मागील वापर, आणि अपेक्षित विरुद्ध प्रत्यक्ष वापरासह दाखवते.",
        },
        {
          label: 'लॉग', title: 'प्रत्येक डोस, नोंदवलेला',
          body: "एखाद्या आयटमवर क्लिक करा, त्याच्या <strong>केमिकल लॉग</strong>साठी. युरियासाठी: <strong>करंट बॅलन्स 23.5 kg</strong>, <strong>या महिन्याचा वापर 6 kg</strong>, <strong>मागील महिन्याचा वापर 10 kg</strong>. प्रत्येक एंट्री — <em>Consumed in the plant</em>, <strong>−1 Kg</strong> — तिच्या तारखेसह; <strong>तारीख</strong>, <strong>रिमार्क</strong> किंवा <strong>प्रमाण</strong>ने गाळा.",
          voice: "एखाद्या आयटमवर क्लिक करा, त्याच्या केमिकल लॉगसाठी: बॅलन्स, या आणि मागील महिन्याचा वापर, आणि प्रत्येक एंट्री तिच्या तारखेसह.",
        },
        {
          label: 'इनसाइट्स', title: 'प्रत्येक अलार्म, मोजलेला',
          body: "साइडबारमधून <strong>इनसाइट लिस्ट</strong> उघडा. <strong>इनसाइट्स</strong> मोजते <strong>15423 सर्व इनसाइट्स</strong>, <strong>21 उघडे अलार्म</strong>, <strong>15402 बंद अलार्म</strong> आणि <strong>00 यश</strong>. वर्कस्पेस, ॲसेट, प्रकार, प्राधान्य किंवा वेळेनुसार फिल्टर करा. प्रत्येक ओळीत नाव, करायची कृती, प्राधान्य, ॲसेट आणि प्रकार — जसे वाटिका टॉवरवर <em>DMF PT showing 0 for more than 1 hour</em>, एक <strong>इश्यू</strong>. <strong>इनसाइट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. इनसाइट्स उघडे आणि बंद अलार्म मोजते, आणि प्रत्येक करायच्या कृती आणि त्याच्या ॲसेटसह दाखवते.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>12 उघडी तिकिटे</strong> (7 ओव्हरड्यू, 7 एस्केलेटेड) आणि <strong>41 बंद तिकिटे</strong>, श्रेणीनुसार — इलेक्ट्रिकल, प्रोसेस, मेकॅनिकल आणि इतर. प्रत्येक तिकिटावर त्याचे टॅग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), तयार झाल्याची वेळ, श्रेणी आणि प्लांट — जसे वाटिका टॉवरवर <em>Inlet Flow meter data showing 0 While Reactor Feed Pump is Running</em>. <strong>नवीन तिकीट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे उघडे आणि बंद मुद्दे श्रेणीनुसार मोजतात.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची संपूर्ण कहाणी',
          body: "इथे उघडलेले तिकीट वाटिका ॲट्रियमचे <em>PSF PT showing 0 for more than 1 hour</em> आहे: डावीकडे टॅग, <strong>तिकीट तयार झाले</strong>, <strong>प्लांट</strong>, <strong>समस्या</strong> आणि <strong>वर्णन</strong>, आणि उजवीकडे प्रत्येक टप्प्याची <strong>हिस्टरी</strong>. टिप्पणी जोडा, किंवा <strong>रिझॉल्व्ह</strong> करा.",
          voice: "प्रत्येक तिकीट समस्या, तिचे वर्णन, आणि प्रत्येक टप्प्याची हिस्टरी ठेवते. त्यावर टिप्पणी करा, मग रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'दोन्ही प्लांट, एक लाइव्ह कॅनव्हास',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू – एनव्हायरो</strong> उघडा. <strong>एनव्हायरो</strong> कॅनव्हास <strong>वाटिका ॲट्रियम (75KLD)</strong> आणि <strong>वाटिका टॉवर (75KLD)</strong> <strong>लाइव्ह</strong> दाखवतो. तारीख आणि वेळ निवडा आणि <strong>प्ले</strong> दाबून पुन्हा पाहा; प्रोसेस उघडण्यासाठी प्लांटवर क्लिक करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू, एनव्हायरो उघडा. दोन्ही वाटिका प्लांट एका लाइव्ह कॅनव्हासवर आहेत. प्रोसेस उघडण्यासाठी वाटिका टॉवरवर क्लिक करा.",
        },
        {
          label: 'प्रोसेस', title: 'वाटिका टॉवर, सुरुवातीपासून शेवटपर्यंत',
          body: "<strong>वाटिका टॉवर (75KLD)</strong> लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो: <strong>बार स्क्रीन</strong>, <strong>ऑइल आणि ग्रीस टँक</strong>, <strong>इक्वलायझेशन टँक</strong>, <strong>MBBR</strong>, <strong>ट्यूब सेटलर</strong>, <strong>क्लोरीन कॉन्टॅक्ट टँक</strong>, <strong>ड्युअल मीडिया फिल्टर</strong> आणि <strong>ट्रीटेड वॉटर टँक</strong>; स्लज <strong>स्लज होल्डिंग टँक</strong>, <strong>सेंट्रिफ्यूज</strong> आणि <strong>सम्प</strong>पर्यंत जातो. <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong>, <strong>डिफॉल्ट सेट करा</strong>, आणि खाली उजवीकडे झूम.",
          voice: "वाटिका टॉवर लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो, बार स्क्रीनपासून MBBR आणि फिल्टरमधून ट्रीटेड वॉटर टँकपर्यंत, खाली स्लज लाइनसह.",
        },
        {
          label: 'अ‍ॅनालिटिक्स', title: 'वाटिका टॉवरचे अ‍ॅनालिटिक्स पेज',
          body: "साइडबारमधून <strong>वाटिका टॉवर (75 KLD)</strong> → <strong>वाटिका टॉवर (75 KLD) अ‍ॅनालिटिक्स</strong> उघडा. त्याच्या बारमध्ये एक <strong>AI इनसाइट्स</strong> बटणही आहे. <strong>प्लांट समरी</strong> <strong>75 KLD</strong> क्षमतेसमोर <strong>STP इनलेट फ्लो</strong>वर उघडते, जो <strong>43.5</strong> पर्यंत चढतो; <strong>STP आउटलेट फ्लो</strong> संपूर्ण कालावधीत <strong>0</strong>; <strong>एकूण एनर्जी वापर</strong> <strong>175 kWh</strong>; <strong>प्रति KL एनर्जी</strong> <strong>Infinity</strong>; आणि ट्रीटेड वॉटर टर्बिडिटी <strong>0.17 NTU</strong>.",
          voice: "साइडबारमधून वाटिका टॉवर, मग त्याचे अ‍ॅनालिटिक्स पेज उघडा. प्लांट समरी पंचाहत्तर K L D क्षमतेसमोर इनलेट फ्लो, आउटलेट फ्लो, एनर्जी आणि टर्बिडिटी दाखवते.",
        },
        {
          label: 'चार्ट मेन्यू', title: 'तुमच्या पद्धतीने चार्ट',
          body: "प्रत्येक चार्टचा <strong>≡</strong> मेन्यू त्याला <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्ये बदलतो. <strong>एडिट विजेट</strong> एका चार्टला त्याचा स्वतःचा कालावधी देतो: इथे STP इनलेट फ्लो <strong>1 ऑगस्ट – 25 नोव्हेंबर</strong> (मीन) वर सेट केला, जो <strong>135.51</strong> वर संपतो, तर बाकीचे पेज मागील 24 तासांवरच राहिले.",
          voice: "कोणताही चार्ट टेबल किंवा बार ग्राफमध्ये बदला, किंवा एडिट विजेटने एका चार्टला त्याचा स्वतःचा कालावधी द्या.",
        },
        {
          label: 'प्रायमरी', title: 'प्रायमरी युनिट: इक्वलायझेशन',
          body: "<strong>प्रायमरी युनिट</strong>: <strong>इक्वलायझेशन टँकची लेव्हल</strong> शेवटी <strong>69%</strong>; <strong>इनलेट फ्लो (KL/hr.)</strong> रात्री <strong>0</strong> राहिल्यानंतर शेवटी <strong>4.03</strong>; <strong>प्रत्येक टँकची लेव्हल</strong> — इक्वलायझेशन टँक (10 KL) <strong>6.90</strong>; आणि मॅन्युअल रीडिंग — इक्वलायझेशन <strong>pH 8.20</strong> (संदर्भ 6.5–8.5) आणि <strong>TDS 473</strong> (संदर्भ &lt; 1000 ppm).",
          voice: "प्रायमरी युनिट इक्वलायझेशन टँकची लेव्हल, इनलेट फ्लो, आणि मॅन्युअल p H आणि T D S रीडिंग दाखवते.",
        },
        {
          label: 'सेकंडरी', title: 'सेकंडरी युनिट: एरेशन',
          body: "<strong>सेकंडरी युनिट</strong>: <strong>एरेशन टँकचे मॅन्युअल पॅरामीटर्स</strong> — pH, SV-30 आणि DO — <strong>डेटा उपलब्ध नाही</strong> दाखवतात, तसेच <strong>एरेशन टँक SV-30</strong> टाइलही. <strong>एअर डिमांड</strong> <strong>0.00 m³/hr</strong> आणि <strong>दररोज स्लज निर्मिती</strong> <strong>0.04</strong>.",
          voice: "सेकंडरी युनिट एरेशन टँक दाखवते. त्याच्या मॅन्युअल रीडिंगमध्ये इथे डेटा नाही, शेजारी एअर डिमांड आणि स्लज निर्मिती.",
        },
        {
          label: 'टर्शरी', title: 'टर्शरी युनिट: CCT, DMF, ACF',
          body: "<strong>टर्शरी युनिट</strong>: <strong>CCT आणि TWT च्या टँक लेव्हल</strong> शेवटी <strong>52%</strong> आणि <strong>57%</strong>; <strong>CCT ची लेव्हल</strong> — कॉन्टॅक्ट क्लोरीन टँक (10 KL) <strong>5.10</strong>; <strong>DMF चे प्रेशर</strong> <strong>1.18</strong>, <strong>&lt; 2.5 kg/cm²</strong> संदर्भासमोर; आणि <strong>ACF आउटलेट फ्लोमीटर</strong> रात्री <strong>0</strong> राहिल्यानंतर <strong>4.89 KL/hr</strong>.",
          voice: "टर्शरी युनिट क्लोरीन कॉन्टॅक्ट आणि ट्रीटेड वॉटर टँक, फिल्टर प्रेशर, आणि आउटलेट फ्लोमीटर दाखवते.",
        },
        {
          label: 'ट्रीटेड', title: 'ट्रीटेड वॉटर, मग स्लज',
          body: "<strong>ट्रीटेड वॉटर टँक टर्बिडिटी</strong> हिरव्या पट्ट्यात <strong>0.17 NTU</strong> वर, आणि <strong>ट्रीटेड वॉटर टँकचे मॅन्युअल पॅरामीटर्स</strong> <strong>pH 7.50</strong> आणि <strong>TDS 488</strong> (संदर्भ &lt; 500 ppm). खाली <strong>स्लज डीवॉटरिंग सिस्टम</strong> <strong>स्लज होल्डिंग टँक लेव्हल स्विच</strong> दाखवते — SHT हाय लेव्हल <strong>0.00</strong>.",
          voice: "ट्रीटेड वॉटर टर्बिडिटी हिरव्यात राहते, मॅन्युअल p H आणि T D S सह. खाली स्लज होल्डिंग टँकचा हाय लेव्हल स्विच.",
        },
        {
          label: 'इक्विपमेंट', title: 'कोणते उपकरण कधी चालले',
          body: "<strong>एनर्जी आणि इक्विपमेंट स्टेटस</strong> प्रत्येक मशीन चालू किंवा बंद दाखवते (<strong>1 = चालू</strong>): दोन्ही <strong>सीवेज ट्रान्सफर पंप</strong> आळीपाळीने चालतात, <strong>एअर ब्लोअर-1</strong> आणि <strong>-2</strong> दिवसभर आळीपाळीने, <strong>फिल्टर फीड पंप</strong> थांबून थांबून, आणि <strong>फिल्टर प्रेस फीड पंप</strong> <strong>0</strong> वर राहतो.",
          voice: "इक्विपमेंट स्टेटस प्रत्येक पंप आणि ब्लोअर दिवसभर चालू किंवा बंद दाखवते.",
        },
        {
          label: 'रन अवर्स', title: 'रन अवर्स, ट्रिप आणि मीटर',
          body: "<strong>सर्व इक्विपमेंटचे रनिंग अवर्स</strong> — सीवेज ट्रान्सफर पंप-1 <strong>12.6</strong>, एअर ब्लोअर-1 <strong>12.03</strong>, एअर ब्लोअर-2 <strong>11.92</strong>, फिल्टर फीड पंप-2 <strong>7.62</strong> — शेजारी <strong>ऑटो मॅन्युअल स्टेटस</strong> आणि <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong>, सर्व <strong>0.00</strong> वर: एकही ट्रिप नाही. <strong>एनर्जी कन्झम्प्शन टोटलायझर</strong> <strong>89499.4</strong> दाखवतो, आणि ही <strong>प्रति KL एनर्जी</strong> टाइल <strong>Infinity</strong>.",
          voice: "रनिंग अवर्स, ऑटो मॅन्युअल स्टेटस आणि ट्रिप स्टेटस प्रत्येक मशीन दाखवतात. या कालावधीत एकही ट्रिप नाही.",
        },
        {
          label: 'रेंज', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<strong>ग्रॅन्युलॅरिटी</strong> (तास, दिवस) आणि एक प्रीसेट निवडा — <strong>आज</strong>, <strong>मागील 24 तास</strong>, <strong>काल</strong>, ते <strong>मागील 30 दिवस</strong>. घड्याळ आयकॉन पूर्ण पिकर उघडतो: <strong>मागील 6 महिने</strong>पर्यंत प्रीसेट किंवा <strong>कस्टम</strong> तारखा, <strong>12 तास</strong> किंवा <strong>24 तास</strong> वेळ स्वरूप, रोजच्या टाइम स्लॉटसाठी <strong>स्मार्ट अवर्स</strong>, आणि कालावधीनुसार ग्रॅन्युलॅरिटी — इथे दिवस किंवा आठवडे, <strong>मागील 3 महिने</strong>साठी आठवडे किंवा महिने. <strong>अप्लाय सिलेक्शन</strong> पेज पुन्हा काढते.",
          voice: "एक ग्रॅन्युलॅरिटी आणि प्रीसेट निवडा, किंवा कस्टम तारखा, चोवीस तासांचे घड्याळ आणि स्मार्ट अवर्ससाठी पूर्ण पिकर उघडा.",
        },
        {
          label: 'साप्ताहिक', title: 'तीन महिने, आठवड्यागणिक',
          body: "<strong>मागील 3 महिने</strong> (01 ऑगस्ट – 25 नोव्हेंबर 2026) <strong>आठवड्यां</strong>नुसार प्लांट समरी पुन्हा काढली जाते: <strong>STP इनलेट फ्लो</strong> शेवटी <strong>135.57</strong>, <strong>STP आउटलेट फ्लो</strong> <strong>384</strong>, एनर्जी <strong>655.6</strong>, आणि <strong>प्रति KL एनर्जी</strong> आता <strong>4.29</strong>. <strong>करंट व्ह्यू सेव्ह करा</strong> ते ठेवते.",
          voice: "तीन महिने, आठवड्यागणिक, आउटलेट फ्लो आणि प्रति किलोलिटर एनर्जी आता पूर्ण दिसतात. ते ठेवण्यासाठी व्ह्यू सेव्ह करा.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "वाटिका टॉवर आणि ॲट्रियमची तुलना करण्यासाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>इनसाइट लिस्ट</strong> आणि <strong>तिकिटे</strong>. केमिकल साठा आणि लॉगसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू – एनव्हायरो</strong>. प्रत्येक युनिट, उपकरणे आणि एनर्जीसाठी <strong>वाटिका टॉवर (75 KLD) अ‍ॅनालिटिक्स</strong>. प्रत्येक पेज साइडबारमध्ये एका क्लिकवर आहे — वर डावीकडील <strong>मेन्यू आयकॉन</strong>मधून उघडा.",
          voice: "साइट्सची तुलना करण्यासाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी इनसाइट्स आणि तिकिटे, साठ्यासाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि तपशिलासाठी वाटिका टॉवर अ‍ॅनालिटिक्स. हे सर्व साइडबारमध्ये आहेत.",
        },
      ],
    },
  },
};

export default lesson;
