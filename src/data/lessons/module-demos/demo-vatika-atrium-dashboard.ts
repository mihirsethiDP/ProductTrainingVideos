import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-vatika-atrium-dashboard`;

/**
 * Demo — Vatika Atrium (75 KLD), platform tour.  (hidden module-demos)
 *
 * Built from the 6:18 recording uploaded 2026-11-25 (Content Studio job
 * 6700848f, demo_style=overview, no notes). New demo — no earlier Atrium demo.
 *
 * The recording: the Enviro workspace Dashboard (page "Enviro Dashboard",
 * Hours / Custom, Smart Hours Active) top to bottom — Map & Tickets History,
 * Water Quantity, Water Quality (turbidity, Manual Water Quality Parameters,
 * SV-30 / DO tiles), Lab Parameters Results, Energy Consumption, Current
 * Status, Floc Detector, SVOL1 Sample → side menu → Inventory (store tabs,
 * Vatika Atrium Store items, Urea's Chemical Logs) → Insight List (counters,
 * list, one insight opened) → Tickets (counters, list, one ticket opened) →
 * ScadaView - Enviro → Vatika Atrium (75 KLD) live process → Vatika Atrium
 * (75 KLD) Analytics (Plant Summary, an expanded STP Inlet Flow chart, Choose
 * chart → Bar Graph / table with the Save Current View bar, turbidity, Primary
 * Unit, Tertiary Unit, Sludge Dewatering System, Energy and Equipment Status,
 * Auto Manual and Trip Status) → granularity and preset dropdowns (Last 7
 * Days) → range picker (Last 30 Days, Last 3 Months, Days / Weeks) → the Last
 * 3 Months / Weeks view and the Secondary Unit.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one — exact
 * cross-frame patches where the page was unchanged (dashboard header, map
 * card, Water Quantity / Quality, the menu icon on Inventory, the analytics
 * title, Primary Unit, Secondary Unit), an offset patch from the next scrolled
 * frame on Current Status and Energy and Equipment, and in-frame clones on flat
 * ground (menu highlight, blank card bodies, the Bar/Line menu, process canvas).
 *
 * Judgement calls:
 *  - The dashboard is the shared Enviro view (Vatika Atrium + Vatika Tower);
 *    the copy leads with Atrium's numbers and names Tower's alongside. The one
 *    insight opened in the recording is a Tower insight; said so.
 *  - Odd values stated plainly, not diagnosed: Atrium outlet 0 KL → efficiency
 *    0% and Energy per KL "Infinity"; equalization pH 10.00 vs 6.5–8.5; SV-30
 *    10% vs 15–20%; MBBR DO 70.00 vs 2–4 ppm; 3-month Energy per KL 4.8 vs
 *    1.5–2; NA / No Data Available tiles.
 *  - Secondary Unit was only scrolled past in the 24-hour view; it is shown
 *    from the Last 3 Months view, where the recording stops on it.
 *  - The Tertiary Unit's top row (CCT/TWT levels, PSF/ACF pressures, delta
 *    pressure) is named in the body; the screenshot shows its lower row and
 *    the Sludge Dewatering System.
 *  - Maintenance and Vatika Tower (75 KLD) appear in the menu only, so they
 *    are named with their path, not demonstrated. The fifth dashboard header
 *    icon is not named.
 */
const lesson: Lesson = {
  id: 'demo-vatika-atrium-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 26,
  estimatedMinutes: 4,
  expiresAt: '2026-12-25', // 30 days after the job's upload (2026-11-25) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    map: `${BASE}/map.jpg`,
    quantity: `${BASE}/quantity.jpg`,
    quality: `${BASE}/quality.jpg`,
    do: `${BASE}/do.jpg`,
    lab: `${BASE}/lab.jpg`,
    energy: `${BASE}/energy.jpg`,
    status: `${BASE}/status.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    chemlogs: `${BASE}/chemlogs.jpg`,
    insights: `${BASE}/insights.jpg`,
    insight: `${BASE}/insight.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    expand: `${BASE}/expand.jpg`,
    charttype: `${BASE}/charttype.jpg`,
    primary: `${BASE}/primary.jpg`,
    sludge: `${BASE}/sludge.jpg`,
    equip: `${BASE}/equip.jpg`,
    range: `${BASE}/range.jpg`,
    months: `${BASE}/months.jpg`,
    secondary: `${BASE}/secondary.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '0%', left: '0%', width: '18%', height: '76%' },
      cursor: [
        { at: 0, x: 16.7, y: 3.7 },
        { at: 0.12, x: 4, y: 12.9 },
        { at: 0.22, x: 4, y: 19.8 },
        { at: 0.32, x: 5, y: 26.6 },
        { at: 0.42, x: 3.5, y: 33.6 },
        { at: 0.52, x: 7, y: 40.3 },
        { at: 0.64, x: 8, y: 47.3 },
        { at: 0.74, x: 6, y: 54.2 },
        { at: 0.84, x: 9, y: 62.5 },
        { at: 0.94, x: 7, y: 71.5 },
      ],
    },
    // S2 — page controls (dashboard header)
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '9%', left: '1%', width: '98.5%', height: '23%' },
      cursor: [
        { at: 0, x: 10.6, y: 25.4 },
        { at: 0.14, x: 42.2, y: 25.4 },
        { at: 0.26, x: 49.4, y: 25.4 },
        { at: 0.38, x: 56.5, y: 25.4 },
        { at: 0.5, x: 71.5, y: 25.4 },
        { at: 0.62, x: 88, y: 25.4 },
        { at: 0.74, x: 75.8, y: 13.9 },
        { at: 0.84, x: 80.8, y: 13.9 },
        { at: 0.94, x: 85.8, y: 13.9 },
      ],
    },
    // S3 — Map & Tickets History
    {
      mode: 'detail', screenshot: 'map', caption: 'Tickets and the map, side by side',
      spotlight: { top: '11%', left: '1%', width: '98.5%', height: '76%' },
      cursor: [
        { at: 0, x: 5.4, y: 20.2 },
        { at: 0.15, x: 12, y: 34.6 },
        { at: 0.28, x: 12, y: 46.8 },
        { at: 0.4, x: 10, y: 59.3 },
        { at: 0.52, x: 11.6, y: 83.4 },
        { at: 0.68, x: 90.4, y: 20.7 },
        { at: 0.85, x: 75.9, y: 55.6 },
      ],
    },
    // S4 — Water Quantity
    {
      mode: 'detail', screenshot: 'quantity', caption: 'Water in, water out',
      spotlight: { top: '31%', left: '1%', width: '98.5%', height: '41%' },
      cursor: [
        { at: 0, x: 24.8, y: 52 },
        { at: 0.15, x: 30.5, y: 68 },
        { at: 0.3, x: 41, y: 52 },
        { at: 0.45, x: 9.1, y: 56 },
        { at: 0.62, x: 57.8, y: 56.3 },
        { at: 0.76, x: 73.5, y: 52 },
        { at: 0.9, x: 89.8, y: 52 },
      ],
    },
    // S5 — Water Quality (turbidity + Tower manual parameters)
    {
      mode: 'detail', screenshot: 'quality', caption: 'Turbidity against its band',
      spotlight: { top: '21%', left: '1%', width: '98.5%', height: '77%' },
      cursor: [
        { at: 0, x: 17, y: 50 },
        { at: 0.2, x: 29.9, y: 78.5 },
        { at: 0.38, x: 62.5, y: 65.3 },
        { at: 0.55, x: 74, y: 53.7 },
        { at: 0.7, x: 74, y: 66.8 },
        { at: 0.85, x: 74, y: 80 },
      ],
    },
    // S6 — Atrium manual parameters, SV-30 and DO tiles
    {
      mode: 'detail', screenshot: 'do', caption: 'Manual readings, SV-30 and DO',
      spotlight: { top: '25.5%', left: '1%', width: '65%', height: '70%' },
      cursor: [
        { at: 0, x: 10, y: 28.6 },
        { at: 0.16, x: 31, y: 51.5 },
        { at: 0.3, x: 31, y: 58.1 },
        { at: 0.42, x: 31, y: 71.2 },
        { at: 0.58, x: 41.3, y: 40.3 },
        { at: 0.72, x: 57.9, y: 40 },
        { at: 0.86, x: 41.3, y: 75.4 },
        { at: 0.95, x: 57.9, y: 75.4 },
      ],
    },
    // S7 — Lab Parameters Results
    {
      mode: 'detail', screenshot: 'lab', caption: 'Lab results, inlet and outlet',
      spotlight: { top: '12%', left: '1%', width: '65%', height: '78.5%' },
      cursor: [
        { at: 0, x: 11.7, y: 22.4 },
        { at: 0.16, x: 28.8, y: 42.2 },
        { at: 0.3, x: 42.7, y: 27.1 },
        { at: 0.44, x: 63.9, y: 42.2 },
        { at: 0.56, x: 63.9, y: 48.6 },
        { at: 0.68, x: 63.9, y: 55.3 },
        { at: 0.8, x: 63.9, y: 61.7 },
        { at: 0.92, x: 63.9, y: 68.3 },
      ],
    },
    // S8 — Energy Consumption tiles
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, and energy per KL',
      spotlight: { top: '13%', left: '1%', width: '65%', height: '43%' },
      cursor: [
        { at: 0, x: 9.1, y: 35.4 },
        { at: 0.2, x: 14.5, y: 51.2 },
        { at: 0.42, x: 25.4, y: 34.9 },
        { at: 0.62, x: 41.6, y: 35.4 },
        { at: 0.76, x: 46.5, y: 51.2 },
        { at: 0.9, x: 57.9, y: 35.4 },
      ],
    },
    // S9 — Current Status (Atrium) + Floc Detector
    {
      mode: 'detail', screenshot: 'status', caption: 'Current status, hour by hour',
      spotlight: { top: '13%', left: '1%', width: '98.5%', height: '78%' },
      cursor: [
        { at: 0, x: 8.2, y: 16.3 },
        { at: 0.14, x: 18.4, y: 31.7 },
        { at: 0.28, x: 62.9, y: 38.8 },
        { at: 0.38, x: 62.9, y: 55.4 },
        { at: 0.48, x: 62.6, y: 63 },
        { at: 0.6, x: 96.5, y: 65.4 },
        { at: 0.7, x: 96.5, y: 72 },
        { at: 0.8, x: 96.5, y: 32.7 },
        { at: 0.92, x: 8.9, y: 86.8 },
      ],
    },
    // S10 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock, store by store',
      spotlight: { top: '9.5%', left: '1%', width: '98.5%', height: '90.5%' },
      cursor: [
        { at: 0, x: 4.8, y: 21 },
        { at: 0.12, x: 15.9, y: 21 },
        { at: 0.24, x: 29.3, y: 21 },
        { at: 0.38, x: 3.5, y: 60.2 },
        { at: 0.5, x: 30.9, y: 60.2 },
        { at: 0.62, x: 44.7, y: 60.2 },
        { at: 0.74, x: 74.2, y: 58.6 },
        { at: 0.84, x: 87.3, y: 58.6 },
        { at: 0.94, x: 8.8, y: 92.7 },
      ],
    },
    // S11 — Chemical Logs
    {
      mode: 'detail', screenshot: 'chemlogs', caption: "One chemical's history",
      spotlight: { top: '9%', left: '1%', width: '98.5%', height: '64%' },
      cursor: [
        { at: 0, x: 4.1, y: 11.4 },
        { at: 0.15, x: 52, y: 18 },
        { at: 0.28, x: 38.1, y: 28.5 },
        { at: 0.42, x: 62.6, y: 28.5 },
        { at: 0.56, x: 86.9, y: 28.5 },
        { at: 0.7, x: 13.3, y: 39.2 },
        { at: 0.82, x: 13.3, y: 60.3 },
        { at: 0.94, x: 62.6, y: 49.5 },
      ],
    },
    // S12 — Insight List
    {
      mode: 'detail', screenshot: 'insights', caption: 'Every alarm, in one list',
      spotlight: { top: '9%', left: '1%', width: '98.5%', height: '91%' },
      cursor: [
        { at: 0, x: 33.2, y: 22 },
        { at: 0.12, x: 74.2, y: 22 },
        { at: 0.24, x: 13.1, y: 32.9 },
        { at: 0.36, x: 6.6, y: 44.4 },
        { at: 0.46, x: 32.4, y: 44.4 },
        { at: 0.56, x: 55.2, y: 44.4 },
        { at: 0.66, x: 79.7, y: 44.4 },
        { at: 0.78, x: 12, y: 63.7 },
        { at: 0.88, x: 63.3, y: 66.9 },
        { at: 0.96, x: 90.8, y: 66.9 },
      ],
    },
    // S13 — one insight
    {
      mode: 'detail', screenshot: 'insight', caption: 'Inside one insight',
      spotlight: { top: '8.5%', left: '15.6%', width: '68.4%', height: '82%' },
      cursor: [
        { at: 0, x: 30.9, y: 14.6 },
        { at: 0.14, x: 50.9, y: 14.6 },
        { at: 0.28, x: 63, y: 14.6 },
        { at: 0.4, x: 74.3, y: 14.6 },
        { at: 0.54, x: 48.4, y: 35.8 },
        { at: 0.68, x: 18.5, y: 46.3 },
        { at: 0.78, x: 53.1, y: 46.3 },
        { at: 0.9, x: 67.6, y: 85.3 },
      ],
    },
    // S14 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '9%', left: '1%', width: '98.5%', height: '91%' },
      cursor: [
        { at: 0, x: 13.8, y: 22.7 },
        { at: 0.14, x: 17, y: 28.3 },
        { at: 0.28, x: 42, y: 22.7 },
        { at: 0.42, x: 63.3, y: 20 },
        { at: 0.54, x: 86.6, y: 20 },
        { at: 0.66, x: 16, y: 41.7 },
        { at: 0.76, x: 18, y: 45.6 },
        { at: 0.86, x: 89.1, y: 48 },
        { at: 0.95, x: 93.2, y: 13.9 },
      ],
    },
    // S15 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '11%', left: '8.8%', width: '82%', height: '77.5%' },
      cursor: [
        { at: 0, x: 27.2, y: 17.6 },
        { at: 0.12, x: 22.7, y: 24.7 },
        { at: 0.24, x: 15.5, y: 34.9 },
        { at: 0.36, x: 18.6, y: 46.8 },
        { at: 0.48, x: 23.1, y: 58.8 },
        { at: 0.58, x: 11.9, y: 70.8 },
        { at: 0.7, x: 54.6, y: 30.7 },
        { at: 0.8, x: 64.5, y: 52 },
        { at: 0.88, x: 57.5, y: 64.2 },
        { at: 0.96, x: 86.9, y: 82 },
      ],
    },
    // S16 — ScadaView, Vatika Atrium process
    {
      mode: 'detail', screenshot: 'scada', caption: 'Atrium, end to end',
      spotlight: { top: '10%', left: '1%', width: '98.5%', height: '89%' },
      cursor: [
        { at: 0, x: 2.8, y: 12.2 },
        { at: 0.1, x: 15.2, y: 18 },
        { at: 0.2, x: 23.7, y: 36.4 },
        { at: 0.3, x: 33.6, y: 36.1 },
        { at: 0.4, x: 51.3, y: 39 },
        { at: 0.48, x: 59.6, y: 36.4 },
        { at: 0.56, x: 69, y: 40 },
        { at: 0.64, x: 78.5, y: 37 },
        { at: 0.72, x: 55.9, y: 66.1 },
        { at: 0.78, x: 65.5, y: 64.4 },
        { at: 0.84, x: 40.5, y: 67 },
        { at: 0.9, x: 22.5, y: 68.6 },
        { at: 0.96, x: 65.2, y: 17.8 },
      ],
    },
    // S17 — Vatika Atrium (75 KLD) Analytics, Plant Summary
    {
      mode: 'detail', screenshot: 'analytics', caption: "Atrium's analytics page",
      spotlight: { top: '33.5%', left: '1%', width: '98.5%', height: '66%' },
      cursor: [
        { at: 0, x: 16, y: 14 },
        { at: 0.18, x: 11.7, y: 43 },
        { at: 0.34, x: 22.7, y: 55.8 },
        { at: 0.5, x: 47, y: 65.3 },
        { at: 0.66, x: 70.6, y: 54.7 },
        { at: 0.8, x: 83, y: 43 },
        { at: 0.92, x: 13.7, y: 96.8 },
      ],
    },
    // S18 — expanded STP Inlet Flow
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open any chart full size',
      spotlight: { top: '12.5%', left: '4.4%', width: '91%', height: '74.5%' },
      cursor: [
        { at: 0, x: 18.8, y: 16.3 },
        { at: 0.22, x: 12.2, y: 70.8 },
        { at: 0.45, x: 40.6, y: 58.6 },
        { at: 0.65, x: 90, y: 27.5 },
        { at: 0.85, x: 88.6, y: 16.3 },
      ],
    },
    // S19 — Choose chart: bar graph / table + Save Current View
    {
      mode: 'detail', screenshot: 'charttype', caption: 'Line, bar or table',
      spotlight: { top: '40%', left: '1.4%', width: '97.5%', height: '59.6%' },
      cursor: [
        { at: 0, x: 15.6, y: 67.8 },
        { at: 0.18, x: 48, y: 42.9 },
        { at: 0.32, x: 47.7, y: 47.8 },
        { at: 0.44, x: 47.9, y: 52.9 },
        { at: 0.58, x: 36.7, y: 69 },
        { at: 0.72, x: 12.3, y: 94.6 },
        { at: 0.84, x: 77.3, y: 94.6 },
        { at: 0.94, x: 87.1, y: 94.6 },
      ],
    },
    // S20 — Primary Unit
    {
      mode: 'detail', screenshot: 'primary', caption: 'Primary Unit',
      spotlight: { top: '24%', left: '1.4%', width: '97.5%', height: '61.5%' },
      cursor: [
        { at: 0, x: 6.6, y: 28.3 },
        { at: 0.2, x: 22.4, y: 69.7 },
        { at: 0.4, x: 39.2, y: 49 },
        { at: 0.6, x: 72, y: 61.5 },
        { at: 0.8, x: 93.7, y: 58.3 },
      ],
    },
    // S21 — Tertiary Unit (lower row) + Sludge Dewatering System
    {
      mode: 'detail', screenshot: 'sludge', caption: 'Tertiary and sludge',
      spotlight: { top: '10.5%', left: '1.4%', width: '97.5%', height: '89.5%' },
      cursor: [
        { at: 0, x: 30.8, y: 36.3 },
        { at: 0.18, x: 48.8, y: 29.7 },
        { at: 0.32, x: 62.5, y: 45.1 },
        { at: 0.48, x: 93.7, y: 36.6 },
        { at: 0.64, x: 10.5, y: 68 },
        { at: 0.78, x: 40.5, y: 86.9 },
        { at: 0.92, x: 53.2, y: 75 },
      ],
    },
    // S22 — Energy and Equipment Status, Auto Manual, Trip
    {
      mode: 'detail', screenshot: 'equip', caption: 'Every pump, every blower',
      spotlight: { top: '10%', left: '1.4%', width: '97.5%', height: '90%' },
      cursor: [
        { at: 0, x: 22, y: 34.4 },
        { at: 0.16, x: 47, y: 36.8 },
        { at: 0.3, x: 71.3, y: 23.7 },
        { at: 0.44, x: 95.5, y: 36.8 },
        { at: 0.58, x: 47.7, y: 86.4 },
        { at: 0.72, x: 57.8, y: 67 },
        { at: 0.88, x: 79.8, y: 67 },
      ],
    },
    // S23 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '5.5%', left: '13.9%', width: '72%', height: '85.5%' },
      cursor: [
        { at: 0, x: 23, y: 16.8 },
        { at: 0.1, x: 39.7, y: 15.6 },
        { at: 0.2, x: 66.8, y: 15.6 },
        { at: 0.3, x: 41, y: 22.2 },
        { at: 0.4, x: 48.8, y: 22.2 },
        { at: 0.5, x: 63.5, y: 22.2 },
        { at: 0.6, x: 31, y: 30.7 },
        { at: 0.68, x: 23, y: 41.2 },
        { at: 0.76, x: 21.3, y: 61.7 },
        { at: 0.82, x: 21.7, y: 67.8 },
        { at: 0.88, x: 42.3, y: 68.3 },
        { at: 0.96, x: 77.7, y: 85.6 },
      ],
    },
    // S24 — Last 3 Months by Weeks
    {
      mode: 'detail', screenshot: 'months', caption: 'Three months, week by week',
      spotlight: { top: '19.5%', left: '1.4%', width: '97.5%', height: '73%' },
      cursor: [
        { at: 0, x: 48.8, y: 25.4 },
        { at: 0.12, x: 57.5, y: 25.4 },
        { at: 0.24, x: 67.4, y: 25.4 },
        { at: 0.38, x: 14.4, y: 53.6 },
        { at: 0.5, x: 22.9, y: 78 },
        { at: 0.62, x: 47.2, y: 76.4 },
        { at: 0.76, x: 70.3, y: 74 },
        { at: 0.9, x: 95, y: 73.6 },
      ],
    },
    // S25 — Secondary Unit
    {
      mode: 'detail', screenshot: 'secondary', caption: 'Secondary Unit',
      spotlight: { top: '23%', left: '1.4%', width: '67.5%', height: '61%' },
      cursor: [
        { at: 0, x: 7.4, y: 26.3 },
        { at: 0.2, x: 43.2, y: 53 },
        { at: 0.36, x: 42.7, y: 59.5 },
        { at: 0.52, x: 43, y: 66.1 },
        { at: 0.7, x: 48.4, y: 45.1 },
        { at: 0.88, x: 60.1, y: 43.6 },
      ],
    },
    // S26 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '0%', left: '0%', width: '18%', height: '76%' },
      cursor: [
        { at: 0, x: 16.7, y: 3.7 },
        { at: 0.15, x: 4, y: 12.9 },
        { at: 0.3, x: 5, y: 26.6 },
        { at: 0.42, x: 3.5, y: 33.6 },
        { at: 0.54, x: 4, y: 19.8 },
        { at: 0.68, x: 7, y: 40.3 },
        { at: 0.84, x: 9, y: 62.5 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Vatika Atrium,<br><em>your plant, page by page.</em>',
      subtitle:
        'A quick tour of your platform — the Enviro dashboard, inventory, insights, tickets, ScadaView and the Vatika Atrium (75 KLD) analytics page — and how to move between them.',
      chapter: 'Demo · Vatika Atrium',
      steps: [
        {
          label: 'Navigate', title: 'Every page, one menu away',
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens it: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Tickets</strong>, <strong>ScadaView - Enviro</strong>, then one entry per site — <strong>Vatika Atrium (75 KLD)</strong> and <strong>Vatika Tower (75 KLD)</strong>. Open <strong>Vatika Atrium (75 KLD)</strong> for its <strong>Maintenance</strong> and <strong>Vatika Atrium (75 KLD) Analytics</strong> pages.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. It lists the dashboard, inventory, insights, tickets, ScadaView, and one entry per site. Open Vatika Atrium for its maintenance and analytics pages.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector (here <strong>Enviro Dashboard</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the range preset (<strong>Custom</strong>) and the <strong>From</strong> / <strong>To</strong> dates — 05 Nov 09:00 to 06 Nov 09:00. <strong>Smart Hours Active</strong> marks a repeating daily time slot. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and the layout buttons.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets below. Refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Tickets and the map, side by side',
          body: "From the sidebar, open <strong>Dashboard</strong>. It opens on <strong>Map &amp; Tickets History</strong>: <strong>Tickets History</strong> lists each issue with its plant, date and tags — <em>SHT level is showing high as shown by the WLC</em>, <em>Any of the Sewage Transfer pump in Manual mode</em>, <em>PSF PT showing 0 for more than 1 hour</em>, all at Vatika Atrium. <strong>Map View</strong> pins the site with its <strong>Outlet Water Quality</strong> reading, <strong>0.2</strong>.",
          voice: "From the sidebar, open Dashboard. It opens on the tickets history for your sites, next to a map showing each site's outlet water quality.",
        },
        {
          label: 'Quantity', title: 'Water in, water out',
          body: "<strong>Water Quantity</strong> gives each site three cards for the window. <strong>Vatika Atrium</strong>: <strong>Inlet Flow 19 KL</strong>, up <strong>138%</strong>; <strong>Outlet Flow 0 KL</strong>, so <strong>Plant Efficiency</strong> reads <strong>0%</strong>. <strong>Vatika Tower</strong> alongside: efficiency <strong>87.39%</strong>, inlet <strong>45.77 KL</strong>, outlet <strong>40 KL</strong>.",
          voice: "Atrium took in nineteen kilolitres, but its outlet reads zero, so efficiency shows zero percent.",
        },
        {
          label: 'Quality', title: 'Turbidity against its band',
          body: "<strong>Water Quality</strong> charts <strong>Treated Water Tank Turbidity</strong> against its <strong>&lt; 5 NTU</strong> reference, shaded green inside the band and red above it: Atrium sits at <strong>0.06 NTU</strong>, Tower at <strong>0.19</strong>. <strong>Manual Water Quality Parameters</strong> lists Tower's entries — equalization pH <strong>7.73</strong>, treated-water TDS <strong>469</strong>; aeration pH shows <strong>No Data Available</strong>.",
          voice: "Water quality charts treated water turbidity against its limit of five. Atrium sits at zero point zero six, well inside the green band.",
        },
        {
          label: 'Manual', title: 'Manual readings, SV-30 and DO',
          body: "Atrium's <strong>Manual Water Quality Parameters</strong>: equalization tank pH <strong>10.00</strong> against a <strong>6.5–8.5</strong> reference, equalization TDS <strong>220</strong>, aeration pH <strong>7.80</strong>, treated-water pH <strong>7.50</strong> and TDS <strong>220</strong>. Beside it, <strong>Aeration tank SV-30</strong> reads <strong>10%</strong> against <strong>15–20%</strong>, and <strong>Aeration tank DO</strong> reads <strong>NA</strong>; Tower's two tiles read <strong>NA</strong> as well.",
          voice: "Atrium's equalization p H reads ten, above its reference range. Aeration S V thirty reads ten percent, and D O reads N A.",
        },
        {
          label: 'Lab', title: 'Lab results, inlet and outlet',
          body: "<strong>Lab Parameters Results</strong> holds the monthly lab tests. Atrium's <strong>inlet</strong> card shows <strong>No Data Available</strong>; the <strong>outlet</strong> card (May 27–29) shows pH <strong>6.20</strong>, BOD <strong>8.40</strong> (ref 10), COD <strong>23.70</strong> (ref 50), TSS <strong>4.80</strong> (ref 20), ammonia <strong>1.50</strong> and phosphorus <strong>0.10</strong>. Tower's pair follows below.",
          voice: "Atrium's monthly outlet B O D, C O D and T S S all sit under their references; the inlet card has no data yet.",
        },
        {
          label: 'Energy', title: 'Energy, and energy per KL',
          body: "<strong>Energy Consumption</strong>: Atrium used <strong>56.7 kWh/day</strong>, up <strong>8%</strong>. Its <strong>Energy per KL</strong> reads <strong>Infinity</strong> — energy divided by an outlet of zero. Tower reads <strong>0 kWh</strong>, down <strong>100%</strong>, with energy per KL <strong>NA</strong>.",
          voice: "Atrium used fifty six point seven kilowatt hours, up eight percent. Energy per kilolitre reads infinity, because the outlet recorded zero.",
        },
        {
          label: 'Status', title: 'Current status, hour by hour',
          body: "<strong>Current Status</strong> repeats for each site. For Atrium: <strong>Inlet &amp; Outlet Flow (KL/hr)</strong>, with inlet spikes up to about <strong>4.3</strong> and outlet flat at <strong>0</strong>; <strong>Tank Levels (%)</strong> — Chlorine Contact <strong>86</strong>, Equalization <strong>30</strong>, Treated water <strong>4</strong>; and <strong>Equipment Running Hours</strong> — Aeration Blower-1 <strong>12.1</strong>, Blower-2 <strong>11.9</strong>, Sewage Transfer Pump-1 <strong>2.72</strong>, Filter Feed Pump-1 <strong>1.03</strong>. Below, <strong>Floc Detector (Vatika Atrium)</strong> shows <strong>No data available</strong>, then the <strong>SVOL1 Sample</strong> chart.",
          voice: "Current status shows hourly flow, tank levels and equipment running hours. The floc detector shows no data in this window.",
        },
        {
          label: 'Inventory', title: 'Stock, store by store',
          body: "From the sidebar, open <strong>Inventory</strong>. Tabs cover <strong>All Store</strong>, <strong>Vatika Atrium Store</strong> and <strong>Vatika Tower Store</strong>. Atrium's store lists <strong>Urea 431.5 Kg</strong>, <strong>DAP 114.8 Kg</strong>, <strong>Hypo 543.5 Kg</strong>, <strong>Poly-cationic</strong> (no stock entered) and <strong>Bioculture 194.1 Kg</strong>, each with <strong>Last Consumption</strong> and <strong>Actual</strong> against <strong>Expected</strong> use. A warning icon flags every item.",
          voice: "From the sidebar, open Inventory. Each store lists its chemicals with stock, last use, and actual against expected consumption.",
        },
        {
          label: 'Logs', title: "One chemical's history",
          body: "Click an item to open its <strong>Chemical Logs</strong> (<strong>Store Details › Chemical Logs</strong>). Urea shows <strong>Current Balance 431.5 kg</strong>, <strong>Current Month Usage 0 kg</strong> and <strong>Last Month Usage 0 kg</strong>. Pick a <strong>Date</strong> range and filter by <strong>Remarks</strong> or <strong>Amount</strong>; here the log reads <strong>No details available</strong>.",
          voice: "Click any item for its chemical log: current balance, this month's and last month's usage, and every entry by date.",
        },
        {
          label: 'Insights', title: 'Every alarm, in one list',
          body: "From the sidebar, open <strong>Insight List</strong>. <strong>Insights</strong> counts <strong>15332</strong> insights — <strong>21 Open Alarms</strong>, <strong>15311 Closed Alarms</strong>, <strong>00 Achievements</strong>. Filter by workspace, asset, type, priority or time. Each row gives the alarm, its advice, priority, asset and type — <em>DMF inlet pressure is above 2 kg/cm2</em> at Vatika Tower, <em>PSF PT showing 0 for more than 1 hour</em> at Vatika Atrium.",
          voice: "From the sidebar, open Insight List. Insights counts every alarm raised, with twenty one open now.",
        },
        {
          label: 'Insight', title: 'Inside one insight',
          body: "Open an insight for the full picture — here <em>DMF PT showing 0 for more than 1 hour</em> at Vatika Tower: an <strong>Average Recurrence Time</strong> of <strong>1.23 days</strong>, opened <strong>164</strong> times, a written <strong>Description</strong>, <strong>Details</strong> and <strong>Comments</strong>. <strong>Mark Insight Closed</strong> once it is handled.",
          voice: "Open an insight to see how often it recurs, a plain description of the problem, and comments.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>12 Open Tickets</strong> (7 overdue, 7 escalated) and <strong>41 Closed</strong>, split by category — open: 7 Electrical, 3 Process, 4 Mechanical. Each ticket carries its tags (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), created time, category and plant. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. Twelve tickets are open, seven of them overdue. Each shows its tags, category and plant.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "A ticket opens with its tags, <strong>Plant</strong> (Vatika Atrium), <strong>Problem</strong> — <em>PSF PT showing 0 for more than 1 hour</em> — the <strong>Description</strong>, <strong>Equipment</strong> (PSF) and <strong>Category</strong>. <strong>History</strong> logs each event, newest first, with a box to add a comment. <strong>Resolve</strong> closes it.",
          voice: "Each ticket keeps the problem, the equipment, and a history of every event. Add a comment, then resolve it.",
        },
        {
          label: 'ScadaView', title: 'Atrium, end to end',
          body: "From the sidebar, open <strong>ScadaView - Enviro</strong>, then <strong>Vatika Atrium (75 KLD)</strong>. The <strong>LIVE</strong> process runs from the <strong>Collection Tank</strong>, <strong>Bar Screen</strong> and <strong>Oil &amp; Grease Tank</strong> through <strong>Equalization</strong>, <strong>MBBR</strong>, <strong>Tube Settler</strong> and <strong>Chlorine Contact Tank</strong> to the <strong>Treated Water Tank</strong> and the activated carbon and pressure sand filters; sludge goes to the <strong>Sludge Holding Tank</strong> and <strong>Filter Press</strong>. Pick a time and press <strong>play</strong> to replay; <strong>Group Control</strong>, <strong>Unit Processes</strong> and zoom sit alongside.",
          voice: "From the sidebar, open ScadaView, Enviro, then Vatika Atrium. The live diagram runs from the collection tank through the MBBR and tube settler to the filters and treated water tank.",
        },
        {
          label: 'Analytics', title: "Atrium's analytics page",
          body: "From the sidebar, open <strong>Vatika Atrium (75 KLD)</strong> → <strong>Vatika Atrium (75 KLD) Analytics</strong>. It opens on <strong>Dashboard page</strong>, <strong>Hours</strong>, <strong>Last 24 Hours</strong>. <strong>Plant Summary</strong>: <strong>STP Inlet Flow</strong> climbs to <strong>8 KLD</strong> against a <strong>75 KLD</strong> capacity, <strong>Outlet Flow</strong> stays at <strong>0</strong>, <strong>Total Energy Consumption</strong> reaches <strong>56.6 kWh</strong>, and <strong>Energy Per KL</strong> (ref 1.5–2) has no line. Below, treated-water turbidity holds at <strong>0.05 NTU</strong>.",
          voice: "From the sidebar, open Vatika Atrium, then its analytics page. Plant summary shows inlet climbing to eight K L D, outlet at zero, and energy at fifty six point six.",
        },
        {
          label: 'Expand', title: 'Open any chart full size',
          body: "Hover a chart for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>edit</strong> and <strong>info</strong>. Expanded, <strong>STP Inlet Flow</strong> shows its cumulative climb hour by hour; hover a point for its value and aggregation type, drag to zoom, and <strong>Reset Zoom</strong> returns.",
          voice: "Hover any chart to download or expand it. Expanded, hover a point for its value, drag to zoom, and reset.",
        },
        {
          label: 'Chart type', title: 'Line, bar or table',
          body: "<strong>Choose chart</strong> switches a widget between <strong>Line Graph</strong>, <strong>Bar Graph</strong> and a table: here STP Inlet Flow is now bars, and Outlet Flow is a table reading <strong>STP outlet Flow 0.00</strong>. Any change raises the <strong>Save Current View</strong> bar — <strong>Save</strong>, <strong>Save As</strong> or <strong>Cancel</strong>.",
          voice: "Switch any widget to a bar graph, line graph or table. Save current view keeps the layout for next time.",
        },
        {
          label: 'Primary', title: 'Primary Unit',
          body: "<strong>Primary Unit</strong>: <strong>Equalization Tank (%)</strong> between <strong>36</strong> and <strong>37</strong>, <strong>Inlet Flow (KL/Hr)</strong> peaking above <strong>5</strong>, <strong>Levels in Each Tank</strong> — Equalization Tank (10 KL) <strong>3.60</strong> — and <strong>Manual Parameters- Equalization Tank</strong>, with pH and TDS showing <strong>No Data Available</strong>.",
          voice: "The primary unit tracks the equalization tank level, hourly inlet flow, and manual p H and T D S, which have no entries in this window.",
        },
        {
          label: 'Tertiary', title: 'Tertiary and sludge',
          body: "<strong>Tertiary Unit</strong> follows the polishing stage: tank levels of the CCT (<strong>49%</strong>) and TWT (<strong>87%</strong>), Level of CCT <strong>4.80 KL</strong>, PSF and ACF pressures, and <strong>Delta Pressure</strong> at <strong>0.16</strong> against <strong>&lt; 0.7 Bar</strong>. Its lower row: <strong>ACF Outlet Flow</strong> at <strong>0</strong>, <strong>Treated Water Tank Turbidity</strong> at <strong>0.05</strong>, and treated-water manual pH and TDS with no data. <strong>Sludge Dewatering System</strong> adds <strong>Energy Consumption</strong> (<strong>56.6</strong>) and <strong>Level of Sludge Holding Tank</strong>.",
          voice: "The tertiary unit covers the filters and treated water tank — pressures, outlet flow and turbidity. Sludge dewatering follows, with energy and the sludge tank level.",
        },
        {
          label: 'Equipment', title: 'Every pump, every blower',
          body: "<strong>Energy and Equipment Status</strong>: hourly <strong>Energy Consumption (KWh/hr)</strong> between <strong>2.1</strong> and <strong>2.55</strong>, ending at <strong>2.37</strong>; on/off charts (1 = Operating) for the <strong>Sewage Transfer</strong>, <strong>Filter Feed</strong> and <strong>Filter Press Feed</strong> pumps — all at 0 — and the <strong>Air Blowers</strong>, alternating hour by hour. <strong>All Equipment Running Hours</strong> lists Air Blower-1 <strong>12.1</strong> and Blower-2 <strong>11.9</strong>; <strong>Auto Manual Status (1 = Auto)</strong> and <strong>Trip Status (1 = Trip)</strong> follow each machine — no trips here.",
          voice: "Equipment status charts every pump and blower, on or off. The two air blowers take turns hour by hour, and trip status shows no trips.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The <strong>Granularity</strong> and range dropdowns change the window — <strong>Hours</strong> or <strong>Days</strong> for a day, <strong>Last 7 Days</strong> by days, and so on. The range picker offers <strong>Today</strong> through <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> format, <strong>Smart Hours</strong> for a repeating daily slot, and a matching granularity — <strong>Days</strong> or <strong>Weeks</strong> for <strong>Last 30 Days</strong>. <strong>Apply Selection</strong> redraws every chart.",
          voice: "Pick a preset or custom dates, choose the granularity, and apply. Every chart on the page redraws.",
        },
        {
          label: '3 months', title: 'Three months, week by week',
          body: "On <strong>Last 3 Months</strong> by <strong>Weeks</strong> (01 Aug – 24 Nov), Plant Summary becomes a trend: weekly inlet peaks near <strong>350 KLD</strong> and ends at <strong>56</strong>, outlet ends at <strong>49</strong>, energy at <strong>235.2 kWh</strong>, and <strong>Energy Per KL</strong> ends at <strong>4.8</strong>, above its <strong>1.5–2</strong> reference.",
          voice: "Stretch the range to three months by week, and the summary becomes a trend. Energy per kilolitre ends at four point eight, above its reference.",
        },
        {
          label: 'Secondary', title: 'Secondary Unit',
          body: "Further down, the <strong>Secondary Unit</strong>: <strong>Manual Parameters In Aeration Tank</strong> — MBBR tank pH <strong>7.50</strong>, TDS <strong>220</strong> (ref &lt; 500), SV-30 <strong>10</strong> (ref &lt; 20%) — beside the <strong>MBBR DO</strong> tile, whose DO sensor reads <strong>70.00</strong> against a <strong>2–4 ppm</strong> reference, and <strong>SV-30 (%)</strong> at <strong>10.00</strong>.",
          voice: "The secondary unit lists the MBBR tank's p H, T D S and S V thirty. The MBBR D O tile reads seventy, against a reference of two to four.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> to compare Vatika Atrium and Vatika Tower. <strong>Insight List</strong> and <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemicals. <strong>ScadaView - Enviro</strong> for the live process. <strong>Vatika Atrium (75 KLD) Analytics</strong> for each treatment unit, energy and every pump. All of them sit in the <strong>sidebar</strong>, behind the <strong>menu icon</strong> at the top left.",
          voice: "Dashboard to compare your sites, insights and tickets for what needs attention, inventory for chemicals, ScadaView live, and Atrium analytics for the detail. All of them sit in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'वाटिका एट्रियम,<br><em>आपका प्लांट, पेज दर पेज।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — एनवायरो डैशबोर्ड, इन्वेंटरी, इनसाइट्स, टिकट, स्काडाव्यू और वाटिका एट्रियम (75 KLD) का एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · वाटिका एट्रियम',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर पेज, एक मेन्यू दूर',
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> इसे खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू - एनवायरो</strong>, फिर हर साइट की एक एंट्री — <strong>वाटिका एट्रियम (75 KLD)</strong> और <strong>वाटिका टावर (75 KLD)</strong>। <strong>वाटिका एट्रियम (75 KLD)</strong> खोलें, उसके <strong>मेंटेनेंस</strong> और <strong>वाटिका एट्रियम (75 KLD) एनालिटिक्स</strong> पेज के लिए।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन से। इसमें डैशबोर्ड, इन्वेंटरी, इनसाइट्स, टिकट, स्काडाव्यू और हर साइट की एंट्री है। मेंटेनेंस और एनालिटिक्स के लिए वाटिका एट्रियम खोलें।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर (यहाँ <strong>एनवायरो डैशबोर्ड</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), रेंज प्रीसेट (<strong>कस्टम</strong>) और <strong>से</strong> / <strong>तक</strong> की तारीखें — 05 नवंबर 09:00 से 06 नवंबर 09:00। <strong>स्मार्ट आवर्स एक्टिव</strong> रोज़ दोहराने वाला एक समय-स्लॉट दिखाता है। ऊपर दाईं ओर <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और लेआउट बटन हैं।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की सीमा नीचे के सभी विजेट चलाते हैं। रिफ्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'टिकट और मैप, साथ-साथ',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। यह <strong>मैप और टिकट हिस्ट्री</strong> पर खुलता है: <strong>टिकट हिस्ट्री</strong> हर समस्या को उसके प्लांट, तारीख और टैग के साथ दिखाती है — <em>SHT level is showing high as shown by the WLC</em>, <em>Any of the Sewage Transfer pump in Manual mode</em>, <em>PSF PT showing 0 for more than 1 hour</em>, सभी वाटिका एट्रियम पर। <strong>मैप व्यू</strong> साइट को उसकी <strong>आउटलेट वॉटर क्वालिटी</strong> रीडिंग <strong>0.2</strong> के साथ दिखाता है।",
          voice: "साइडबार से डैशबोर्ड खोलें। यह आपकी साइटों की टिकट हिस्ट्री पर खुलता है, साथ में एक मैप जो हर साइट की आउटलेट वॉटर क्वालिटी दिखाता है।",
        },
        {
          label: 'मात्रा', title: 'आने वाला पानी, जाने वाला पानी',
          body: "<strong>वॉटर क्वांटिटी</strong> हर साइट को इस अवधि के तीन कार्ड देती है। <strong>वाटिका एट्रियम</strong>: <strong>इनलेट फ़्लो 19 KL</strong>, <strong>138%</strong> ऊपर; <strong>आउटलेट फ़्लो 0 KL</strong>, इसलिए <strong>प्लांट एफ़िशिएंसी</strong> <strong>0%</strong> दिखाती है। साथ में <strong>वाटिका टावर</strong>: एफ़िशिएंसी <strong>87.39%</strong>, इनलेट <strong>45.77 KL</strong>, आउटलेट <strong>40 KL</strong>।",
          voice: "एट्रियम में उन्नीस किलोलीटर आया, पर आउटलेट शून्य है, इसलिए एफ़िशिएंसी शून्य प्रतिशत दिखती है।",
        },
        {
          label: 'गुणवत्ता', title: 'बैंड के सामने टर्बिडिटी',
          body: "<strong>वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टैंक टर्बिडिटी</strong> को उसके <strong>&lt; 5 NTU</strong> रेफ़रेंस के सामने दिखाती है, बैंड के अंदर हरा और ऊपर लाल: एट्रियम <strong>0.06 NTU</strong> पर, टावर <strong>0.19</strong> पर। <strong>मैनुअल वॉटर क्वालिटी पैरामीटर्स</strong> में टावर की एंट्री हैं — इक्वलाइज़ेशन pH <strong>7.73</strong>, ट्रीटेड-वॉटर TDS <strong>469</strong>; एरेशन pH <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाता है।",
          voice: "वॉटर क्वालिटी ट्रीटेड वॉटर की टर्बिडिटी को पाँच की सीमा के सामने दिखाती है। एट्रियम शून्य दशमलव शून्य छह पर है, हरे बैंड के काफ़ी अंदर।",
        },
        {
          label: 'मैनुअल', title: 'मैनुअल रीडिंग, SV-30 और DO',
          body: "एट्रियम के <strong>मैनुअल वॉटर क्वालिटी पैरामीटर्स</strong>: इक्वलाइज़ेशन टैंक pH <strong>10.00</strong>, जबकि रेफ़रेंस <strong>6.5–8.5</strong> है; इक्वलाइज़ेशन TDS <strong>220</strong>, एरेशन pH <strong>7.80</strong>, ट्रीटेड-वॉटर pH <strong>7.50</strong> और TDS <strong>220</strong>। बगल में <strong>एरेशन टैंक SV-30</strong> <strong>10%</strong> दिखाता है (रेफ़रेंस <strong>15–20%</strong>), और <strong>एरेशन टैंक DO</strong> <strong>NA</strong>; टावर की दोनों टाइलें भी <strong>NA</strong> हैं।",
          voice: "इक्वलाइज़ेशन p H दस है, अपनी रेफ़रेंस सीमा से ऊपर। एरेशन S V तीस दस प्रतिशत है, और D O N A है।",
        },
        {
          label: 'लैब', title: 'लैब नतीजे, इनलेट और आउटलेट',
          body: "<strong>लैब पैरामीटर्स रिज़ल्ट्स</strong> में मासिक लैब टेस्ट हैं। एट्रियम का <strong>इनलेट</strong> कार्ड <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाता है; <strong>आउटलेट</strong> कार्ड (27–29 मई) में pH <strong>6.20</strong>, BOD <strong>8.40</strong> (रेफ़ 10), COD <strong>23.70</strong> (रेफ़ 50), TSS <strong>4.80</strong> (रेफ़ 20), अमोनिया <strong>1.50</strong> और फ़ॉस्फ़ोरस <strong>0.10</strong>। नीचे टावर की जोड़ी है।",
          voice: "एट्रियम के आउटलेट का B O D, C O D और T S S अपने रेफ़रेंस से नीचे हैं; इनलेट कार्ड में अभी डेटा नहीं है।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कंज़म्पशन</strong>: एट्रियम ने <strong>56.7 kWh/दिन</strong> इस्तेमाल किया, <strong>8%</strong> ऊपर। उसका <strong>एनर्जी पर KL</strong> <strong>Infinity</strong> दिखाता है — ऊर्जा को शून्य आउटलेट से भाग दिया गया। टावर <strong>0 kWh</strong> दिखाता है, <strong>100%</strong> नीचे, और एनर्जी पर KL <strong>NA</strong>।",
          voice: "एट्रियम ने छप्पन दशमलव सात किलोवाट घंटे इस्तेमाल किए, आठ प्रतिशत ऊपर। प्रति किलोलीटर ऊर्जा इन्फ़िनिटी दिखाती है, क्योंकि आउटलेट शून्य दर्ज हुआ।",
        },
        {
          label: 'स्थिति', title: 'मौजूदा स्थिति, घंटे दर घंटे',
          body: "<strong>करंट स्टेटस</strong> हर साइट के लिए दोहराया गया है। एट्रियम के लिए: <strong>इनलेट और आउटलेट फ़्लो (KL/hr)</strong>, इनलेट के उछाल लगभग <strong>4.3</strong> तक और आउटलेट <strong>0</strong> पर सपाट; <strong>टैंक लेवल्स (%)</strong> — क्लोरीन कॉन्टैक्ट <strong>86</strong>, इक्वलाइज़ेशन <strong>30</strong>, ट्रीटेड वॉटर <strong>4</strong>; और <strong>इक्विपमेंट रनिंग आवर्स</strong> — एरेशन ब्लोअर-1 <strong>12.1</strong>, ब्लोअर-2 <strong>11.9</strong>, सीवेज ट्रांसफ़र पंप-1 <strong>2.72</strong>, फ़िल्टर फ़ीड पंप-1 <strong>1.03</strong>। नीचे <strong>फ़्लॉक डिटेक्टर (वाटिका एट्रियम)</strong> <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाता है, फिर <strong>SVOL1 सैंपल</strong> चार्ट।",
          voice: "करंट स्टेटस हर घंटे का फ़्लो, टैंक लेवल और इक्विपमेंट रनिंग आवर्स दिखाता है। फ़्लॉक डिटेक्टर में इस अवधि का डेटा नहीं है।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टोर दर स्टोर स्टॉक',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। टैब हैं <strong>ऑल स्टोर</strong>, <strong>वाटिका एट्रियम स्टोर</strong> और <strong>वाटिका टावर स्टोर</strong>। एट्रियम के स्टोर में <strong>यूरिया 431.5 Kg</strong>, <strong>DAP 114.8 Kg</strong>, <strong>हाइपो 543.5 Kg</strong>, <strong>पॉली-कैटायनिक</strong> (स्टॉक दर्ज नहीं) और <strong>बायोकल्चर 194.1 Kg</strong> हैं, हर एक के साथ <strong>लास्ट कंज़म्पशन</strong> और <strong>एक्चुअल</strong> बनाम <strong>एक्सपेक्टेड</strong> खपत। हर आइटम पर चेतावनी आइकन है।",
          voice: "साइडबार से इन्वेंटरी खोलें। हर स्टोर अपने केमिकल्स को स्टॉक, आखिरी खपत, और असल बनाम अपेक्षित खपत के साथ दिखाता है।",
        },
        {
          label: 'लॉग', title: 'एक केमिकल का इतिहास',
          body: "किसी आइटम पर क्लिक करें, उसके <strong>केमिकल लॉग्स</strong> खुलते हैं (<strong>स्टोर डिटेल्स › केमिकल लॉग्स</strong>)। यूरिया में <strong>करंट बैलेंस 431.5 kg</strong>, <strong>करंट मंथ यूसेज 0 kg</strong> और <strong>लास्ट मंथ यूसेज 0 kg</strong> है। <strong>तारीख</strong> की सीमा चुनें, <strong>रिमार्क्स</strong> या <strong>अमाउंट</strong> से फ़िल्टर करें; यहाँ लॉग में <strong>कोई विवरण उपलब्ध नहीं</strong> है।",
          voice: "किसी भी आइटम पर क्लिक करें, उसका केमिकल लॉग खुलता है: मौजूदा बैलेंस, इस महीने और पिछले महीने की खपत, और तारीख के अनुसार हर एंट्री।",
        },
        {
          label: 'इनसाइट्स', title: 'हर अलार्म, एक सूची में',
          body: "साइडबार से <strong>इनसाइट लिस्ट</strong> खोलें। <strong>इनसाइट्स</strong> कुल <strong>15332</strong> इनसाइट गिनता है — <strong>21 ओपन अलार्म</strong>, <strong>15311 क्लोज़्ड अलार्म</strong>, <strong>00 अचीवमेंट्स</strong>। वर्कस्पेस, एसेट, प्रकार, प्राथमिकता या समय से फ़िल्टर करें। हर पंक्ति अलार्म, उसकी सलाह, प्राथमिकता, एसेट और प्रकार दिखाती है — वाटिका टावर पर <em>DMF inlet pressure is above 2 kg/cm2</em>, वाटिका एट्रियम पर <em>PSF PT showing 0 for more than 1 hour</em>।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। इनसाइट्स हर उठे अलार्म को गिनता है, अभी इक्कीस खुले हैं।",
        },
        {
          label: 'इनसाइट', title: 'एक इनसाइट के अंदर',
          body: "पूरी तस्वीर के लिए एक इनसाइट खोलें — यहाँ वाटिका टावर पर <em>DMF PT showing 0 for more than 1 hour</em>: <strong>एवरेज रिकरेंस टाइम</strong> <strong>1.23 दिन</strong>, <strong>164</strong> बार खुला, एक लिखित <strong>विवरण</strong>, <strong>डिटेल्स</strong> और <strong>कमेंट्स</strong>। निपटने के बाद <strong>मार्क इनसाइट क्लोज़्ड</strong> करें।",
          voice: "एक इनसाइट खोलें, देखें कि यह कितनी बार दोहराती है, समस्या का सीधा विवरण और कमेंट्स।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>12 ओपन टिकट</strong> (7 ओवरड्यू, 7 एस्केलेटेड) और <strong>41 क्लोज़्ड</strong>, श्रेणी के अनुसार — ओपन: 7 इलेक्ट्रिकल, 3 प्रोसेस, 4 मैकेनिकल। हर टिकट पर उसके टैग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), बनने का समय, श्रेणी और प्लांट है। <strong>क्रिएट न्यू टिकट</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। बारह टिकट खुले हैं, उनमें से सात ओवरड्यू। हर टिकट अपने टैग, श्रेणी और प्लांट दिखाता है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "टिकट उसके टैग, <strong>प्लांट</strong> (वाटिका एट्रियम), <strong>समस्या</strong> — <em>PSF PT showing 0 for more than 1 hour</em> — <strong>विवरण</strong>, <strong>इक्विपमेंट</strong> (PSF) और <strong>श्रेणी</strong> के साथ खुलता है। <strong>हिस्ट्री</strong> हर घटना दर्ज करती है, नई सबसे ऊपर, कमेंट जोड़ने के बॉक्स के साथ। <strong>रिज़ॉल्व</strong> इसे बंद करता है।",
          voice: "हर टिकट में समस्या, इक्विपमेंट और हर घटना का इतिहास रहता है। कमेंट जोड़ें, फिर इसे रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'एट्रियम, शुरू से अंत तक',
          body: "साइडबार से <strong>स्काडाव्यू - एनवायरो</strong> खोलें, फिर <strong>वाटिका एट्रियम (75 KLD)</strong>। <strong>LIVE</strong> प्रोसेस <strong>कलेक्शन टैंक</strong>, <strong>बार स्क्रीन</strong> और <strong>ऑयल एंड ग्रीस टैंक</strong> से <strong>इक्वलाइज़ेशन</strong>, <strong>MBBR</strong>, <strong>ट्यूब सेटलर</strong> और <strong>क्लोरीन कॉन्टैक्ट टैंक</strong> होते हुए <strong>ट्रीटेड वॉटर टैंक</strong> और एक्टिवेटेड कार्बन व प्रेशर सैंड फ़िल्टर तक जाता है; स्लज <strong>स्लज होल्डिंग टैंक</strong> और <strong>फ़िल्टर प्रेस</strong> में जाता है। समय चुनें और दोबारा देखने के लिए <strong>प्ले</strong> दबाएँ; <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेसेज़</strong> और ज़ूम साथ में हैं।",
          voice: "साइडबार से स्काडाव्यू, एनवायरो खोलें, फिर वाटिका एट्रियम। लाइव डायग्राम कलेक्शन टैंक से MBBR और ट्यूब सेटलर होते हुए फ़िल्टर और ट्रीटेड वॉटर टैंक तक जाता है।",
        },
        {
          label: 'एनालिटिक्स', title: 'एट्रियम का एनालिटिक्स पेज',
          body: "साइडबार से <strong>वाटिका एट्रियम (75 KLD)</strong> → <strong>वाटिका एट्रियम (75 KLD) एनालिटिक्स</strong> खोलें। यह <strong>डैशबोर्ड पेज</strong>, <strong>घंटे</strong>, <strong>पिछले 24 घंटे</strong> पर खुलता है। <strong>प्लांट समरी</strong>: <strong>STP इनलेट फ़्लो</strong> <strong>75 KLD</strong> क्षमता के सामने <strong>8 KLD</strong> तक चढ़ता है, <strong>आउटलेट फ़्लो</strong> <strong>0</strong> पर रहता है, <strong>टोटल एनर्जी कंज़म्पशन</strong> <strong>56.6 kWh</strong> तक पहुँचता है, और <strong>एनर्जी पर KL</strong> (रेफ़ 1.5–2) में कोई लाइन नहीं है। नीचे ट्रीटेड-वॉटर टर्बिडिटी <strong>0.05 NTU</strong> पर है।",
          voice: "साइडबार से वाटिका एट्रियम खोलें, फिर उसका एनालिटिक्स पेज। प्लांट समरी में इनलेट आठ K L D तक चढ़ता है, आउटलेट शून्य पर है, और ऊर्जा छप्पन दशमलव छह पर।",
        },
        {
          label: 'बड़ा करें', title: 'कोई भी चार्ट पूरे आकार में',
          body: "किसी चार्ट पर होवर करें, उसके टूल दिखते हैं — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चूज़ चार्ट</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। बड़ा करने पर <strong>STP इनलेट फ़्लो</strong> घंटे दर घंटे अपनी संचयी बढ़त दिखाता है; किसी बिंदु पर होवर करें उसका मान और एग्रीगेशन टाइप देखने के लिए, ज़ूम के लिए खींचें, और <strong>रीसेट ज़ूम</strong> से वापस आएँ।",
          voice: "किसी भी चार्ट पर होवर करके उसे डाउनलोड या बड़ा करें। बड़ा करने पर किसी बिंदु का मान देखें, खींचकर ज़ूम करें, और रीसेट करें।",
        },
        {
          label: 'चार्ट प्रकार', title: 'लाइन, बार या टेबल',
          body: "<strong>चूज़ चार्ट</strong> विजेट को <strong>लाइन ग्राफ़</strong>, <strong>बार ग्राफ़</strong> और टेबल के बीच बदलता है: यहाँ STP इनलेट फ़्लो अब बार में है, और आउटलेट फ़्लो एक टेबल है जो <strong>STP outlet Flow 0.00</strong> दिखाती है। कोई भी बदलाव <strong>सेव करंट व्यू</strong> बार लाता है — <strong>सेव</strong>, <strong>सेव ऐज़</strong> या <strong>कैंसल</strong>।",
          voice: "किसी भी विजेट को बार ग्राफ़, लाइन ग्राफ़ या टेबल में बदलें। सेव करंट व्यू लेआउट को अगली बार के लिए रखता है।",
        },
        {
          label: 'प्राइमरी', title: 'प्राइमरी यूनिट',
          body: "<strong>प्राइमरी यूनिट</strong>: <strong>इक्वलाइज़ेशन टैंक (%)</strong> <strong>36</strong> और <strong>37</strong> के बीच, <strong>इनलेट फ़्लो (KL/Hr)</strong> <strong>5</strong> से ऊपर का शिखर, <strong>लेवल्स इन ईच टैंक</strong> — इक्वलाइज़ेशन टैंक (10 KL) <strong>3.60</strong> — और <strong>मैनुअल पैरामीटर्स- इक्वलाइज़ेशन टैंक</strong>, जिसमें pH और TDS <strong>कोई डेटा उपलब्ध नहीं</strong> दिखाते हैं।",
          voice: "प्राइमरी यूनिट इक्वलाइज़ेशन टैंक का लेवल, हर घंटे का इनलेट फ़्लो, और मैनुअल p H व T D S दिखाती है, जिनकी इस अवधि में कोई एंट्री नहीं है।",
        },
        {
          label: 'टर्शियरी', title: 'टर्शियरी और स्लज',
          body: "<strong>टर्शियरी यूनिट</strong> पॉलिशिंग चरण दिखाती है: CCT (<strong>49%</strong>) और TWT (<strong>87%</strong>) के टैंक लेवल, CCT का लेवल <strong>4.80 KL</strong>, PSF और ACF प्रेशर, और <strong>डेल्टा प्रेशर</strong> <strong>0.16</strong>, रेफ़रेंस <strong>&lt; 0.7 बार</strong>। इसकी निचली पंक्ति: <strong>ACF आउटलेट फ़्लो</strong> <strong>0</strong>, <strong>ट्रीटेड वॉटर टैंक टर्बिडिटी</strong> <strong>0.05</strong>, और ट्रीटेड-वॉटर के मैनुअल pH व TDS बिना डेटा के। <strong>स्लज डीवॉटरिंग सिस्टम</strong> में <strong>एनर्जी कंज़म्पशन</strong> (<strong>56.6</strong>) और <strong>लेवल ऑफ़ स्लज होल्डिंग टैंक</strong> है।",
          voice: "टर्शियरी यूनिट फ़िल्टर और ट्रीटेड वॉटर टैंक को दिखाती है — प्रेशर, आउटलेट फ़्लो और टर्बिडिटी। फिर स्लज डीवॉटरिंग, ऊर्जा और स्लज टैंक लेवल के साथ।",
        },
        {
          label: 'उपकरण', title: 'हर पंप, हर ब्लोअर',
          body: "<strong>एनर्जी एंड इक्विपमेंट स्टेटस</strong>: हर घंटे का <strong>एनर्जी कंज़म्पशन (KWh/hr)</strong> <strong>2.1</strong> और <strong>2.55</strong> के बीच, अंत में <strong>2.37</strong>; <strong>सीवेज ट्रांसफ़र</strong>, <strong>फ़िल्टर फ़ीड</strong> और <strong>फ़िल्टर प्रेस फ़ीड</strong> पंपों के ऑन/ऑफ़ चार्ट (1 = चालू) — सभी 0 पर — और <strong>एयर ब्लोअर</strong>, जो घंटे दर घंटे बारी-बारी चलते हैं। <strong>ऑल इक्विपमेंट रनिंग आवर्स</strong> में एयर ब्लोअर-1 <strong>12.1</strong> और ब्लोअर-2 <strong>11.9</strong>; <strong>ऑटो मैनुअल स्टेटस (1 = ऑटो)</strong> और <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> हर मशीन को दिखाते हैं — यहाँ कोई ट्रिप नहीं।",
          voice: "इक्विपमेंट स्टेटस हर पंप और ब्लोअर का ऑन या ऑफ़ दिखाता है। दोनों एयर ब्लोअर घंटे दर घंटे बारी-बारी चलते हैं, और ट्रिप स्टेटस में कोई ट्रिप नहीं है।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रेज़ोल्यूशन',
          body: "<strong>ग्रैन्युलैरिटी</strong> और रेंज ड्रॉपडाउन अवधि बदलते हैं — एक दिन के लिए <strong>घंटे</strong> या <strong>दिन</strong>, <strong>पिछले 7 दिन</strong> दिनों के हिसाब से, वगैरह। रेंज पिकर में <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> का फ़ॉर्मेट, रोज़ दोहराने वाले स्लॉट के लिए <strong>स्मार्ट आवर्स</strong>, और मेल खाती ग्रैन्युलैरिटी है — <strong>पिछले 30 दिन</strong> के लिए <strong>दिन</strong> या <strong>हफ़्ते</strong>। <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है।",
          voice: "कोई प्रीसेट या कस्टम तारीखें चुनें, ग्रैन्युलैरिटी चुनें, और अप्लाई करें। पेज का हर चार्ट दोबारा बनता है।",
        },
        {
          label: '3 महीने', title: 'तीन महीने, हफ़्ते दर हफ़्ते',
          body: "<strong>पिछले 3 महीने</strong> और <strong>हफ़्ते</strong> (01 अगस्त – 24 नवंबर) पर प्लांट समरी एक ट्रेंड बन जाती है: साप्ताहिक इनलेट का शिखर लगभग <strong>350 KLD</strong> और अंत <strong>56</strong> पर, आउटलेट <strong>49</strong> पर, ऊर्जा <strong>235.2 kWh</strong> पर, और <strong>एनर्जी पर KL</strong> <strong>4.8</strong> पर खत्म होता है, अपने <strong>1.5–2</strong> रेफ़रेंस से ऊपर।",
          voice: "अवधि को तीन महीने और हफ़्तों में फैलाएँ, समरी एक ट्रेंड बन जाती है। प्रति किलोलीटर ऊर्जा चार दशमलव आठ पर खत्म होती है, अपने रेफ़रेंस से ऊपर।",
        },
        {
          label: 'सेकेंडरी', title: 'सेकेंडरी यूनिट',
          body: "और नीचे, <strong>सेकेंडरी यूनिट</strong>: <strong>मैनुअल पैरामीटर्स इन एरेशन टैंक</strong> — MBBR टैंक pH <strong>7.50</strong>, TDS <strong>220</strong> (रेफ़ &lt; 500), SV-30 <strong>10</strong> (रेफ़ &lt; 20%) — बगल में <strong>MBBR DO</strong> टाइल, जिसका DO सेंसर <strong>2–4 ppm</strong> रेफ़रेंस के सामने <strong>70.00</strong> दिखाता है, और <strong>SV-30 (%)</strong> <strong>10.00</strong> पर।",
          voice: "सेकेंडरी यूनिट MBBR टैंक का p H, T D S और S V तीस दिखाती है। MBBR D O टाइल सत्तर दिखाती है, जबकि रेफ़रेंस दो से चार है।",
        },
        {
          label: 'सारांश', title: 'किस काम के लिए कौन-सा पेज',
          body: "वाटिका एट्रियम और वाटिका टावर की तुलना के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>इनसाइट लिस्ट</strong> और <strong>टिकट</strong>। केमिकल्स के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू - एनवायरो</strong>। हर ट्रीटमेंट यूनिट, ऊर्जा और हर पंप के लिए <strong>वाटिका एट्रियम (75 KLD) एनालिटिक्स</strong>। ये सभी <strong>साइडबार</strong> में हैं, ऊपर बाईं ओर के <strong>मेन्यू आइकन</strong> के पीछे।",
          voice: "साइटों की तुलना के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए इनसाइट्स और टिकट, केमिकल्स के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और विस्तार के लिए एट्रियम एनालिटिक्स। ये सभी साइडबार में हैं।",
        },
      ],
    },
    ta: {
      title: 'வாடிகா ஏட்ரியம்,<br><em>உங்கள் ஆலை, பக்கம் பக்கமாக.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — என்விரோ டாஷ்போர்டு, இன்வென்டரி, இன்சைட்ஸ், டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் வாடிகா ஏட்ரியம் (75 KLD) அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · வாடிகா ஏட்ரியம்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு பக்கமும், ஒரு மெனு தூரத்தில்',
          body: "எல்லாம் <strong>சைட்பார்</strong>-இல் தொடங்குகிறது. மேல் இடதுபுற <strong>மெனு ஐகான்</strong> அதைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ - என்விரோ</strong>, பிறகு ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — <strong>வாடிகா ஏட்ரியம் (75 KLD)</strong>, <strong>வாடிகா டவர் (75 KLD)</strong>. <strong>வாடிகா ஏட்ரியம் (75 KLD)</strong>-ஐத் திறந்தால் அதன் <strong>மெயின்டனன்ஸ்</strong> மற்றும் <strong>வாடிகா ஏட்ரியம் (75 KLD) அனலிட்டிக்ஸ்</strong> பக்கங்கள்.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேல் இடதுபுற மெனு ஐகானில். அதில் டாஷ்போர்டு, இன்வென்டரி, இன்சைட்ஸ், டிக்கெட்டுகள், ஸ்காடாவியூ, ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு உள்ளன. மெயின்டனன்ஸ், அனலிட்டிக்ஸுக்கு வாடிகா ஏட்ரியத்தைத் திறக்கவும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கத்</strong> தேர்வு (இங்கே <strong>என்விரோ டாஷ்போர்டு</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), வரம்பு முன்னமைவு (<strong>கஸ்டம்</strong>), <strong>தொடக்க</strong> / <strong>முடிவு</strong> தேதிகள் — நவ 05 09:00 முதல் நவ 06 09:00 வரை. <strong>ஸ்மார்ட் ஹவர்ஸ் ஆக்டிவ்</strong> தினமும் மீளும் ஒரு நேரப் பகுதியைக் குறிக்கிறது. மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, லேஅவுட் பொத்தான்கள்.",
          voice: "ஒவ்வொரு பக்கத்திலும், பக்கத் தேர்வு, கிரானுலாரிட்டி, தேதி வரம்பு கீழே உள்ள எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'டிக்கெட்டுகளும் வரைபடமும், அருகருகே',
          body: "சைட்பாரிலிருந்து <strong>டாஷ்போர்டு</strong>-ஐத் திறக்கவும். அது <strong>மேப் &amp; டிக்கெட்ஸ் ஹிஸ்டரி</strong>-இல் திறக்கிறது: <strong>டிக்கெட்ஸ் ஹிஸ்டரி</strong> ஒவ்வொரு பிரச்சினையையும் அதன் ஆலை, தேதி, டேக்குகளுடன் காட்டுகிறது — <em>SHT level is showing high as shown by the WLC</em>, <em>Any of the Sewage Transfer pump in Manual mode</em>, <em>PSF PT showing 0 for more than 1 hour</em>, அனைத்தும் வாடிகா ஏட்ரியத்தில். <strong>மேப் வியூ</strong> தளத்தை அதன் <strong>அவுட்லெட் வாட்டர் குவாலிட்டி</strong> அளவு <strong>0.2</strong>-உடன் காட்டுகிறது.",
          voice: "சைட்பாரிலிருந்து டாஷ்போர்டைத் திறக்கவும். அது உங்கள் தளங்களின் டிக்கெட் வரலாற்றில் திறக்கிறது, அருகில் ஒவ்வொரு தளத்தின் அவுட்லெட் நீர் தரத்தைக் காட்டும் வரைபடம்.",
        },
        {
          label: 'அளவு', title: 'உள்ளே வரும் நீர், வெளியே போகும் நீர்',
          body: "<strong>வாட்டர் குவான்டிட்டி</strong> ஒவ்வொரு தளத்துக்கும் இந்தக் காலத்துக்கான மூன்று கார்டுகளைத் தருகிறது. <strong>வாடிகா ஏட்ரியம்</strong>: <strong>இன்லெட் ஃப்ளோ 19 KL</strong>, <strong>138%</strong> உயர்வு; <strong>அவுட்லெட் ஃப்ளோ 0 KL</strong>, அதனால் <strong>பிளான்ட் எஃபிஷியன்சி</strong> <strong>0%</strong>. அருகில் <strong>வாடிகா டவர்</strong>: எஃபிஷியன்சி <strong>87.39%</strong>, இன்லெட் <strong>45.77 KL</strong>, அவுட்லெட் <strong>40 KL</strong>.",
          voice: "ஏட்ரியம் பத்தொன்பது கிலோலிட்டர் பெற்றது, ஆனால் அவுட்லெட் பூஜ்யம், அதனால் எஃபிஷியன்சி பூஜ்யம் சதவீதம்.",
        },
        {
          label: 'தரம்', title: 'பேண்டுக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>வாட்டர் குவாலிட்டி</strong> <strong>ட்ரீட்டட் வாட்டர் டேங்க் டர்பிடிட்டி</strong>-ஐ அதன் <strong>&lt; 5 NTU</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது, பேண்டுக்குள் பச்சை, மேலே சிவப்பு: ஏட்ரியம் <strong>0.06 NTU</strong>, டவர் <strong>0.19</strong>. <strong>மேனுவல் வாட்டர் குவாலிட்டி பாராமீட்டர்ஸ்</strong> டவரின் பதிவுகளைக் காட்டுகிறது — ஈக்வலைசேஷன் pH <strong>7.73</strong>, ட்ரீட்டட்-வாட்டர் TDS <strong>469</strong>; ஏரேஷன் pH <strong>தரவு இல்லை</strong>.",
          voice: "வாட்டர் குவாலிட்டி ட்ரீட்டட் வாட்டர் டர்பிடிட்டியை ஐந்து என்ற வரம்புக்கு எதிராகக் காட்டுகிறது. ஏட்ரியம் பூஜ்யம் புள்ளி பூஜ்யம் ஆறில், பச்சை பேண்டுக்கு நன்றாக உள்ளே.",
        },
        {
          label: 'மேனுவல்', title: 'மேனுவல் அளவீடுகள், SV-30, DO',
          body: "ஏட்ரியத்தின் <strong>மேனுவல் வாட்டர் குவாலிட்டி பாராமீட்டர்ஸ்</strong>: ஈக்வலைசேஷன் டேங்க் pH <strong>10.00</strong>, குறிப்பு <strong>6.5–8.5</strong>; ஈக்வலைசேஷன் TDS <strong>220</strong>, ஏரேஷன் pH <strong>7.80</strong>, ட்ரீட்டட்-வாட்டர் pH <strong>7.50</strong>, TDS <strong>220</strong>. அருகில் <strong>ஏரேஷன் டேங்க் SV-30</strong> <strong>10%</strong> (குறிப்பு <strong>15–20%</strong>), <strong>ஏரேஷன் டேங்க் DO</strong> <strong>NA</strong>; டவரின் இரண்டு டைல்களும் <strong>NA</strong>.",
          voice: "ஈக்வலைசேஷன் p H பத்து, அதன் குறிப்பு வரம்புக்கு மேலே. ஏரேஷன் S V முப்பது பத்து சதவீதம், D O N A.",
        },
        {
          label: 'லேப்', title: 'லேப் முடிவுகள், இன்லெட், அவுட்லெட்',
          body: "<strong>லேப் பாராமீட்டர்ஸ் ரிசல்ட்ஸ்</strong> மாதாந்திர லேப் சோதனைகளைக் கொண்டுள்ளது. ஏட்ரியத்தின் <strong>இன்லெட்</strong> கார்டு <strong>தரவு இல்லை</strong>; <strong>அவுட்லெட்</strong> கார்டு (மே 27–29): pH <strong>6.20</strong>, BOD <strong>8.40</strong> (குறிப்பு 10), COD <strong>23.70</strong> (குறிப்பு 50), TSS <strong>4.80</strong> (குறிப்பு 20), அம்மோனியா <strong>1.50</strong>, பாஸ்பரஸ் <strong>0.10</strong>. கீழே டவரின் ஜோடி.",
          voice: "ஏட்ரியத்தின் அவுட்லெட் B O D, C O D, T S S அனைத்தும் குறிப்புக்குக் கீழே; இன்லெட் கார்டில் இன்னும் தரவு இல்லை.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், KL-க்கு ஆற்றல்',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன்</strong>: ஏட்ரியம் <strong>56.7 kWh/நாள்</strong> பயன்படுத்தியது, <strong>8%</strong> உயர்வு. அதன் <strong>எனர்ஜி பர் KL</strong> <strong>Infinity</strong> — ஆற்றலைப் பூஜ்ய அவுட்லெட்டால் வகுத்தது. டவர் <strong>0 kWh</strong>, <strong>100%</strong> குறைவு, எனர்ஜி பர் KL <strong>NA</strong>.",
          voice: "ஏட்ரியம் ஐம்பத்தாறு புள்ளி ஏழு கிலோவாட் மணி பயன்படுத்தியது, எட்டு சதவீதம் உயர்வு. கிலோலிட்டருக்கு ஆற்றல் இன்ஃபினிட்டி, ஏனெனில் அவுட்லெட் பூஜ்யம் பதிவானது.",
        },
        {
          label: 'நிலை', title: 'தற்போதைய நிலை, மணிக்கு மணி',
          body: "<strong>கரண்ட் ஸ்டேட்டஸ்</strong> ஒவ்வொரு தளத்துக்கும் மீண்டும் வருகிறது. ஏட்ரியத்துக்கு: <strong>இன்லெட் &amp; அவுட்லெட் ஃப்ளோ (KL/hr)</strong>, இன்லெட் சுமார் <strong>4.3</strong> வரை உயர்ந்து, அவுட்லெட் <strong>0</strong>-இல் சமமாக; <strong>டேங்க் லெவல்ஸ் (%)</strong> — குளோரின் காண்டாக்ட் <strong>86</strong>, ஈக்வலைசேஷன் <strong>30</strong>, ட்ரீட்டட் வாட்டர் <strong>4</strong>; <strong>எக்யூப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong> — ஏரேஷன் ப்ளோவர்-1 <strong>12.1</strong>, ப்ளோவர்-2 <strong>11.9</strong>, சீவேஜ் டிரான்ஸ்ஃபர் பம்ப்-1 <strong>2.72</strong>, ஃபில்டர் ஃபீட் பம்ப்-1 <strong>1.03</strong>. கீழே <strong>ஃப்ளாக் டிடெக்டர் (வாடிகா ஏட்ரியம்)</strong> <strong>தரவு இல்லை</strong>, பிறகு <strong>SVOL1 சாம்பிள்</strong> விளக்கப்படம்.",
          voice: "கரண்ட் ஸ்டேட்டஸ் மணிநேர ஓட்டம், டேங்க் அளவுகள், உபகரண இயக்க நேரங்களைக் காட்டுகிறது. ஃப்ளாக் டிடெக்டரில் இந்தக் காலத்துக்குத் தரவு இல்லை.",
        },
        {
          label: 'இன்வென்டரி', title: 'கடை வாரியாக இருப்பு',
          body: "சைட்பாரிலிருந்து <strong>இன்வென்டரி</strong>-ஐத் திறக்கவும். டேப்கள்: <strong>ஆல் ஸ்டோர்</strong>, <strong>வாடிகா ஏட்ரியம் ஸ்டோர்</strong>, <strong>வாடிகா டவர் ஸ்டோர்</strong>. ஏட்ரியம் ஸ்டோரில் <strong>யூரியா 431.5 Kg</strong>, <strong>DAP 114.8 Kg</strong>, <strong>ஹைப்போ 543.5 Kg</strong>, <strong>பாலி-கேட்டயானிக்</strong> (இருப்பு பதிவில்லை), <strong>பயோகல்ச்சர் 194.1 Kg</strong>, ஒவ்வொன்றுக்கும் <strong>லாஸ்ட் கன்சம்ப்ஷன்</strong>, <strong>ஆக்சுவல்</strong> எதிர் <strong>எக்ஸ்பெக்டட்</strong> பயன்பாடு. ஒவ்வொரு பொருளிலும் எச்சரிக்கை ஐகான் உள்ளது.",
          voice: "சைட்பாரிலிருந்து இன்வென்டரியைத் திறக்கவும். ஒவ்வொரு ஸ்டோரும் அதன் ரசாயனங்களை இருப்பு, கடைசிப் பயன்பாடு, உண்மை எதிர் எதிர்பார்த்த பயன்பாட்டுடன் பட்டியலிடுகிறது.",
        },
        {
          label: 'லாக்', title: 'ஒரு ரசாயனத்தின் வரலாறு',
          body: "ஒரு பொருளைக் கிளிக் செய்தால் அதன் <strong>கெமிக்கல் லாக்ஸ்</strong> திறக்கும் (<strong>ஸ்டோர் டீடெயில்ஸ் › கெமிக்கல் லாக்ஸ்</strong>). யூரியா: <strong>கரண்ட் பேலன்ஸ் 431.5 kg</strong>, <strong>கரண்ட் மந்த் யூசேஜ் 0 kg</strong>, <strong>லாஸ்ட் மந்த் யூசேஜ் 0 kg</strong>. <strong>தேதி</strong> வரம்பைத் தேர்ந்தெடுத்து, <strong>ரிமார்க்ஸ்</strong> அல்லது <strong>அமவுண்ட்</strong> மூலம் வடிகட்டவும்; இங்கே லாக் <strong>விவரங்கள் இல்லை</strong> என்கிறது.",
          voice: "எந்தப் பொருளையும் கிளிக் செய்தால் அதன் ரசாயன லாக்: தற்போதைய இருப்பு, இந்த மாதம், கடந்த மாதப் பயன்பாடு, தேதி வாரியாக ஒவ்வொரு பதிவும்.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'ஒவ்வொரு அலாரமும், ஒரே பட்டியலில்',
          body: "சைட்பாரிலிருந்து <strong>இன்சைட் லிஸ்ட்</strong>-ஐத் திறக்கவும். <strong>இன்சைட்ஸ்</strong> <strong>15332</strong> இன்சைட்டுகளை எண்ணுகிறது — <strong>21 ஓப்பன் அலாரம்ஸ்</strong>, <strong>15311 க்ளோஸ்டு அலாரம்ஸ்</strong>, <strong>00 அச்சீவ்மென்ட்ஸ்</strong>. வொர்க்ஸ்பேஸ், அசெட், வகை, முன்னுரிமை அல்லது நேரம் மூலம் வடிகட்டவும். ஒவ்வொரு வரிசையும் அலாரம், அதன் ஆலோசனை, முன்னுரிமை, அசெட், வகையைத் தருகிறது — வாடிகா டவரில் <em>DMF inlet pressure is above 2 kg/cm2</em>, வாடிகா ஏட்ரியத்தில் <em>PSF PT showing 0 for more than 1 hour</em>.",
          voice: "சைட்பாரிலிருந்து இன்சைட் லிஸ்டைத் திறக்கவும். எழுந்த ஒவ்வொரு அலாரத்தையும் இன்சைட்ஸ் எண்ணுகிறது, இப்போது இருபத்தொன்று திறந்துள்ளன.",
        },
        {
          label: 'இன்சைட்', title: 'ஒரு இன்சைட்டின் உள்ளே',
          body: "முழுப் படத்துக்கு ஒரு இன்சைட்டைத் திறக்கவும் — இங்கே வாடிகா டவரில் <em>DMF PT showing 0 for more than 1 hour</em>: <strong>ஆவரேஜ் ரெக்கரன்ஸ் டைம்</strong> <strong>1.23 நாட்கள்</strong>, <strong>164</strong> முறை திறக்கப்பட்டது, எழுதப்பட்ட <strong>விளக்கம்</strong>, <strong>டீடெயில்ஸ்</strong>, <strong>கமென்ட்ஸ்</strong>. கையாண்ட பிறகு <strong>மார்க் இன்சைட் க்ளோஸ்டு</strong>.",
          voice: "ஒரு இன்சைட்டைத் திறந்து அது எவ்வளவு அடிக்கடி மீள்கிறது, பிரச்சினையின் எளிய விளக்கம், கமென்ட்டுகளைப் பாருங்கள்.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணி வகைப்படுத்தி',
          body: "சைட்பாரிலிருந்து <strong>டிக்கெட்டுகள்</strong>-ஐத் திறக்கவும். <strong>12 ஓப்பன் டிக்கெட்டுகள்</strong> (7 ஓவர்டியூ, 7 எஸ்கலேட்டட்), <strong>41 க்ளோஸ்டு</strong>, வகை வாரியாக — ஓப்பன்: 7 எலக்ட்ரிக்கல், 3 ப்ராசஸ், 4 மெக்கானிக்கல். ஒவ்வொரு டிக்கெட்டிலும் அதன் டேக்குகள் (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), உருவான நேரம், வகை, ஆலை. <strong>கிரியேட் நியூ டிக்கெட்</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரிலிருந்து டிக்கெட்டுகளைத் திறக்கவும். பன்னிரண்டு டிக்கெட்டுகள் திறந்துள்ளன, அவற்றில் ஏழு ஓவர்டியூ. ஒவ்வொன்றும் அதன் டேக்குகள், வகை, ஆலையைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "டிக்கெட் அதன் டேக்குகள், <strong>ஆலை</strong> (வாடிகா ஏட்ரியம்), <strong>பிரச்சினை</strong> — <em>PSF PT showing 0 for more than 1 hour</em> — <strong>விளக்கம்</strong>, <strong>உபகரணம்</strong> (PSF), <strong>வகை</strong>-உடன் திறக்கிறது. <strong>ஹிஸ்டரி</strong> ஒவ்வொரு நிகழ்வையும் பதிவு செய்கிறது, புதியது முதலில், கமென்ட் சேர்க்க ஒரு பெட்டியுடன். <strong>ரிசால்வ்</strong> அதை மூடுகிறது.",
          voice: "ஒவ்வொரு டிக்கெட்டும் பிரச்சினை, உபகரணம், ஒவ்வொரு நிகழ்வின் வரலாற்றையும் வைத்திருக்கிறது. கமென்ட் சேர்த்து, பிறகு ரிசால்வ் செய்யவும்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'ஏட்ரியம், தொடக்கம் முதல் முடிவு வரை',
          body: "சைட்பாரிலிருந்து <strong>ஸ்காடாவியூ - என்விரோ</strong>-ஐத் திறந்து, பிறகு <strong>வாடிகா ஏட்ரியம் (75 KLD)</strong>. <strong>LIVE</strong> செயல்முறை <strong>கலெக்ஷன் டேங்க்</strong>, <strong>பார் ஸ்கிரீன்</strong>, <strong>ஆயில் &amp; கிரீஸ் டேங்க்</strong>-இலிருந்து <strong>ஈக்வலைசேஷன்</strong>, <strong>MBBR</strong>, <strong>ட்யூப் செட்லர்</strong>, <strong>குளோரின் காண்டாக்ட் டேங்க்</strong> வழியாக <strong>ட்ரீட்டட் வாட்டர் டேங்க்</strong>, ஆக்டிவேட்டட் கார்பன், பிரஷர் சாண்ட் ஃபில்டர்கள் வரை செல்கிறது; கசடு <strong>ஸ்லட்ஜ் ஹோல்டிங் டேங்க்</strong>, <strong>ஃபில்டர் பிரஸ்</strong>-க்குச் செல்கிறது. நேரத்தைத் தேர்ந்தெடுத்து <strong>ப்ளே</strong> அழுத்தி மீண்டும் பார்க்கவும்; <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong>, ஜூம் அருகில்.",
          voice: "சைட்பாரிலிருந்து ஸ்காடாவியூ, என்விரோவைத் திறந்து, பிறகு வாடிகா ஏட்ரியம். லைவ் வரைபடம் கலெக்ஷன் டேங்கிலிருந்து MBBR, ட்யூப் செட்லர் வழியாக ஃபில்டர்கள், ட்ரீட்டட் வாட்டர் டேங்க் வரை செல்கிறது.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'ஏட்ரியத்தின் அனலிட்டிக்ஸ் பக்கம்',
          body: "சைட்பாரிலிருந்து <strong>வாடிகா ஏட்ரியம் (75 KLD)</strong> → <strong>வாடிகா ஏட்ரியம் (75 KLD) அனலிட்டிக்ஸ்</strong>-ஐத் திறக்கவும். அது <strong>டாஷ்போர்டு பேஜ்</strong>, <strong>மணிநேரம்</strong>, <strong>கடந்த 24 மணிநேரம்</strong>-இல் திறக்கிறது. <strong>பிளான்ட் சம்மரி</strong>: <strong>STP இன்லெட் ஃப்ளோ</strong> <strong>75 KLD</strong> திறனுக்கு எதிராக <strong>8 KLD</strong> வரை ஏறுகிறது, <strong>அவுட்லெட் ஃப்ளோ</strong> <strong>0</strong>-இல் இருக்கிறது, <strong>டோட்டல் எனர்ஜி கன்சம்ப்ஷன்</strong> <strong>56.6 kWh</strong>, <strong>எனர்ஜி பர் KL</strong> (குறிப்பு 1.5–2)-இல் கோடு இல்லை. கீழே ட்ரீட்டட்-வாட்டர் டர்பிடிட்டி <strong>0.05 NTU</strong>.",
          voice: "சைட்பாரிலிருந்து வாடிகா ஏட்ரியத்தைத் திறந்து, பிறகு அதன் அனலிட்டிக்ஸ் பக்கம். பிளான்ட் சம்மரியில் இன்லெட் எட்டு K L D வரை ஏறுகிறது, அவுட்லெட் பூஜ்யம், ஆற்றல் ஐம்பத்தாறு புள்ளி ஆறு.",
        },
        {
          label: 'பெரிதாக்கு', title: 'எந்த விளக்கப்படத்தையும் முழு அளவில்',
          body: "விளக்கப்படத்தின் மேல் ஹோவர் செய்தால் அதன் கருவிகள் — <strong>டவுன்லோட்</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>சூஸ் சார்ட்</strong>, <strong>எடிட்</strong>, <strong>இன்ஃபோ</strong>. பெரிதாக்கியதும் <strong>STP இன்லெட் ஃப்ளோ</strong> மணிக்கு மணி அதன் கூட்டு ஏற்றத்தைக் காட்டுகிறது; ஒரு புள்ளியின் மேல் ஹோவர் செய்து அதன் மதிப்பு, அக்ரிகேஷன் வகையைப் பாருங்கள், இழுத்து ஜூம் செய்யுங்கள், <strong>ரீசெட் ஜூம்</strong> திரும்பக் கொண்டுவரும்.",
          voice: "எந்த விளக்கப்படத்தின் மேலும் ஹோவர் செய்து டவுன்லோட் அல்லது பெரிதாக்கவும். பெரிதாக்கியதும் ஒரு புள்ளியின் மதிப்பைப் பார்த்து, இழுத்து ஜூம் செய்து, ரீசெட் செய்யவும்.",
        },
        {
          label: 'சார்ட் வகை', title: 'லைன், பார் அல்லது டேபிள்',
          body: "<strong>சூஸ் சார்ட்</strong> விட்ஜெட்டை <strong>லைன் கிராஃப்</strong>, <strong>பார் கிராஃப்</strong>, டேபிள் இடையே மாற்றுகிறது: இங்கே STP இன்லெட் ஃப்ளோ இப்போது பார்களாக, அவுட்லெட் ஃப்ளோ <strong>STP outlet Flow 0.00</strong> காட்டும் டேபிளாக. எந்த மாற்றமும் <strong>சேவ் கரண்ட் வியூ</strong> பட்டையைக் கொண்டுவருகிறது — <strong>சேவ்</strong>, <strong>சேவ் அஸ்</strong> அல்லது <strong>கேன்சல்</strong>.",
          voice: "எந்த விட்ஜெட்டையும் பார் கிராஃப், லைன் கிராஃப் அல்லது டேபிளாக மாற்றவும். சேவ் கரண்ட் வியூ லேஅவுட்டை அடுத்த முறைக்கு வைக்கிறது.",
        },
        {
          label: 'பிரைமரி', title: 'பிரைமரி யூனிட்',
          body: "<strong>பிரைமரி யூனிட்</strong>: <strong>ஈக்வலைசேஷன் டேங்க் (%)</strong> <strong>36</strong>-க்கும் <strong>37</strong>-க்கும் இடையே, <strong>இன்லெட் ஃப்ளோ (KL/Hr)</strong> <strong>5</strong>-க்கு மேல் உச்சம், <strong>லெவல்ஸ் இன் ஈச் டேங்க்</strong> — ஈக்வலைசேஷன் டேங்க் (10 KL) <strong>3.60</strong> — மற்றும் <strong>மேனுவல் பாராமீட்டர்ஸ்- ஈக்வலைசேஷன் டேங்க்</strong>, அதில் pH, TDS <strong>தரவு இல்லை</strong>.",
          voice: "பிரைமரி யூனிட் ஈக்வலைசேஷன் டேங்க் அளவு, மணிநேர இன்லெட் ஓட்டம், மேனுவல் p H, T D S-ஐக் காட்டுகிறது; இந்தக் காலத்தில் அவற்றுக்குப் பதிவு இல்லை.",
        },
        {
          label: 'டெர்ஷியரி', title: 'டெர்ஷியரி மற்றும் கசடு',
          body: "<strong>டெர்ஷியரி யூனிட்</strong> இறுதிச் சுத்திகரிப்பு நிலையைக் காட்டுகிறது: CCT (<strong>49%</strong>), TWT (<strong>87%</strong>) டேங்க் அளவுகள், CCT அளவு <strong>4.80 KL</strong>, PSF, ACF அழுத்தங்கள், <strong>டெல்டா பிரஷர்</strong> <strong>0.16</strong>, குறிப்பு <strong>&lt; 0.7 பார்</strong>. அதன் கீழ் வரிசை: <strong>ACF அவுட்லெட் ஃப்ளோ</strong> <strong>0</strong>, <strong>ட்ரீட்டட் வாட்டர் டேங்க் டர்பிடிட்டி</strong> <strong>0.05</strong>, தரவு இல்லாத ட்ரீட்டட்-வாட்டர் மேனுவல் pH, TDS. <strong>ஸ்லட்ஜ் டீவாட்டரிங் சிஸ்டம்</strong> <strong>எனர்ஜி கன்சம்ப்ஷன்</strong> (<strong>56.6</strong>), <strong>லெவல் ஆஃப் ஸ்லட்ஜ் ஹோல்டிங் டேங்க்</strong>-ஐச் சேர்க்கிறது.",
          voice: "டெர்ஷியரி யூனிட் ஃபில்டர்கள், ட்ரீட்டட் வாட்டர் டேங்கைக் காட்டுகிறது — அழுத்தம், அவுட்லெட் ஓட்டம், டர்பிடிட்டி. பிறகு ஸ்லட்ஜ் டீவாட்டரிங், ஆற்றல், கசடு டேங்க் அளவுடன்.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு பம்ப், ஒவ்வொரு ப்ளோவர்',
          body: "<strong>எனர்ஜி அண்ட் எக்யூப்மென்ட் ஸ்டேட்டஸ்</strong>: மணிநேர <strong>எனர்ஜி கன்சம்ப்ஷன் (KWh/hr)</strong> <strong>2.1</strong>-க்கும் <strong>2.55</strong>-க்கும் இடையே, இறுதியில் <strong>2.37</strong>; <strong>சீவேஜ் டிரான்ஸ்ஃபர்</strong>, <strong>ஃபில்டர் ஃபீட்</strong>, <strong>ஃபில்டர் பிரஸ் ஃபீட்</strong> பம்ப்களின் ஆன்/ஆஃப் விளக்கப்படங்கள் (1 = இயங்குகிறது) — அனைத்தும் 0 — மற்றும் மணிக்கு மணி மாறி மாறி இயங்கும் <strong>ஏர் ப்ளோவர்கள்</strong>. <strong>ஆல் எக்யூப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong>: ஏர் ப்ளோவர்-1 <strong>12.1</strong>, ப்ளோவர்-2 <strong>11.9</strong>; <strong>ஆட்டோ மேனுவல் ஸ்டேட்டஸ் (1 = ஆட்டோ)</strong>, <strong>ட்ரிப் ஸ்டேட்டஸ் (1 = ட்ரிப்)</strong> ஒவ்வொரு இயந்திரத்தையும் பின்தொடர்கின்றன — இங்கே ட்ரிப் இல்லை.",
          voice: "உபகரண நிலை ஒவ்வொரு பம்ப், ப்ளோவரின் ஆன் அல்லது ஆஃப் நிலையைக் காட்டுகிறது. இரண்டு ஏர் ப்ளோவர்களும் மணிக்கு மணி மாறி இயங்குகின்றன, ட்ரிப் ஸ்டேட்டஸில் ட்ரிப் இல்லை.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவுத்திறனும்',
          body: "<strong>கிரானுலாரிட்டி</strong>, வரம்பு டிராப்டவுன்கள் காலத்தை மாற்றுகின்றன — ஒரு நாளுக்கு <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, <strong>கடந்த 7 நாட்கள்</strong> நாள் வாரியாக, இப்படியே. வரம்புத் தேர்வியில் <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> வடிவம், தினமும் மீளும் பகுதிக்கு <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>, பொருந்தும் கிரானுலாரிட்டி — <strong>கடந்த 30 நாட்கள்</strong>-க்கு <strong>நாட்கள்</strong> அல்லது <strong>வாரங்கள்</strong>. <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு விளக்கப்படத்தையும் மீண்டும் வரைகிறது.",
          voice: "ஒரு முன்னமைவு அல்லது கஸ்டம் தேதிகளைத் தேர்ந்தெடுத்து, கிரானுலாரிட்டியைத் தேர்ந்தெடுத்து, அப்ளை செய்யவும். பக்கத்தின் ஒவ்வொரு விளக்கப்படமும் மீண்டும் வரையப்படுகிறது.",
        },
        {
          label: '3 மாதங்கள்', title: 'மூன்று மாதங்கள், வாரத்துக்கு வாரம்',
          body: "<strong>கடந்த 3 மாதங்கள்</strong>, <strong>வாரங்கள்</strong> (ஆக 01 – நவ 24) அமைப்பில் பிளான்ட் சம்மரி ஒரு போக்காக மாறுகிறது: வாராந்திர இன்லெட் சுமார் <strong>350 KLD</strong> உச்சம், இறுதியில் <strong>56</strong>; அவுட்லெட் <strong>49</strong>; ஆற்றல் <strong>235.2 kWh</strong>; <strong>எனர்ஜி பர் KL</strong> <strong>4.8</strong>-இல் முடிகிறது, அதன் <strong>1.5–2</strong> குறிப்புக்கு மேலே.",
          voice: "வரம்பை மூன்று மாதங்களுக்கு வார வாரியாக நீட்டினால் சம்மரி ஒரு போக்காகிறது. கிலோலிட்டருக்கு ஆற்றல் நான்கு புள்ளி எட்டில் முடிகிறது, அதன் குறிப்புக்கு மேலே.",
        },
        {
          label: 'செகண்டரி', title: 'செகண்டரி யூனிட்',
          body: "மேலும் கீழே, <strong>செகண்டரி யூனிட்</strong>: <strong>மேனுவல் பாராமீட்டர்ஸ் இன் ஏரேஷன் டேங்க்</strong> — MBBR டேங்க் pH <strong>7.50</strong>, TDS <strong>220</strong> (குறிப்பு &lt; 500), SV-30 <strong>10</strong> (குறிப்பு &lt; 20%) — அருகில் <strong>MBBR DO</strong> டைல், அதன் DO சென்சார் <strong>2–4 ppm</strong> குறிப்புக்கு எதிராக <strong>70.00</strong> காட்டுகிறது, <strong>SV-30 (%)</strong> <strong>10.00</strong>.",
          voice: "செகண்டரி யூனிட் MBBR டேங்கின் p H, T D S, S V முப்பதைப் பட்டியலிடுகிறது. MBBR D O டைல் எழுபது காட்டுகிறது, குறிப்பு இரண்டு முதல் நான்கு.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "வாடிகா ஏட்ரியம், வாடிகா டவரை ஒப்பிட <strong>டாஷ்போர்டு</strong>. கவனிக்க வேண்டியவற்றுக்கு <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டிக்கெட்டுகள்</strong>. ரசாயனங்களுக்கு <strong>இன்வென்டரி</strong>. நேரடிச் செயல்முறைக்கு <strong>ஸ்காடாவியூ - என்விரோ</strong>. ஒவ்வொரு சுத்திகரிப்பு யூனிட், ஆற்றல், ஒவ்வொரு பம்புக்கும் <strong>வாடிகா ஏட்ரியம் (75 KLD) அனலிட்டிக்ஸ்</strong>. இவை அனைத்தும் <strong>சைட்பார்</strong>-இல், மேல் இடதுபுற <strong>மெனு ஐகான்</strong>-இன் பின்னால்.",
          voice: "தளங்களை ஒப்பிட டாஷ்போர்டு, கவனிக்க வேண்டியவற்றுக்கு இன்சைட்ஸ், டிக்கெட்டுகள், ரசாயனங்களுக்கு இன்வென்டரி, நேரடியாக ஸ்காடாவியூ, விவரங்களுக்கு ஏட்ரியம் அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரில் உள்ளன.",
        },
      ],
    },
    mr: {
      title: 'वाटिका एट्रियम,<br><em>तुमचा प्लांट, पेज दर पेज.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — एन्व्हायरो डॅशबोर्ड, इन्व्हेंटरी, इनसाइट्स, तिकिटे, स्काडाव्ह्यू आणि वाटिका एट्रियम (75 KLD) चे अ‍ॅनालिटिक्स पेज — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · वाटिका एट्रियम',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक पेज, एका मेन्यूवर',
          body: "सगळे काही <strong>साइडबार</strong>मधून सुरू होते. वर डावीकडील <strong>मेन्यू आयकॉन</strong> तो उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू - एन्व्हायरो</strong>, मग प्रत्येक साइटची एक एंट्री — <strong>वाटिका एट्रियम (75 KLD)</strong> आणि <strong>वाटिका टॉवर (75 KLD)</strong>. <strong>वाटिका एट्रियम (75 KLD)</strong> उघडा, त्याच्या <strong>मेंटेनन्स</strong> आणि <strong>वाटिका एट्रियम (75 KLD) अ‍ॅनालिटिक्स</strong> पेजसाठी.",
          voice: "सगळे काही साइडबारमधून सुरू होते, वर डावीकडील मेन्यू आयकॉनमधून. त्यात डॅशबोर्ड, इन्व्हेंटरी, इनसाइट्स, तिकिटे, स्काडाव्ह्यू आणि प्रत्येक साइटची एंट्री आहे. मेंटेनन्स आणि अ‍ॅनालिटिक्ससाठी वाटिका एट्रियम उघडा.",
        },
        {
          label: 'नियंत्रणे', title: 'प्रत्येक पेज चालवणारी नियंत्रणे',
          body: "प्रत्येक पेजवर एकच बार: <strong>पेज</strong> सिलेक्टर (इथे <strong>एन्व्हायरो डॅशबोर्ड</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), रेंज प्रीसेट (<strong>कस्टम</strong>) आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — 05 नोव्हें 09:00 ते 06 नोव्हें 09:00. <strong>स्मार्ट अवर्स अ‍ॅक्टिव्ह</strong> रोज पुन्हा येणारा एक वेळ-स्लॉट दाखवते. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि लेआउट बटणे.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखांची रेंज खालचे सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'तिकिटे आणि नकाशा, शेजारी शेजारी',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. तो <strong>मॅप अँड टिकेट्स हिस्ट्री</strong>वर उघडतो: <strong>टिकेट्स हिस्ट्री</strong> प्रत्येक समस्या तिच्या प्लांट, तारीख आणि टॅगसह दाखवते — <em>SHT level is showing high as shown by the WLC</em>, <em>Any of the Sewage Transfer pump in Manual mode</em>, <em>PSF PT showing 0 for more than 1 hour</em>, सर्व वाटिका एट्रियमवर. <strong>मॅप व्ह्यू</strong> साइट तिच्या <strong>आउटलेट वॉटर क्वालिटी</strong> रीडिंग <strong>0.2</strong> सह दाखवतो.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. तो तुमच्या साइट्सच्या तिकीट इतिहासावर उघडतो, शेजारी प्रत्येक साइटची आउटलेट पाण्याची गुणवत्ता दाखवणारा नकाशा.",
        },
        {
          label: 'प्रमाण', title: 'येणारे पाणी, जाणारे पाणी',
          body: "<strong>वॉटर क्वांटिटी</strong> प्रत्येक साइटला या कालावधीची तीन कार्डे देते. <strong>वाटिका एट्रियम</strong>: <strong>इनलेट फ्लो 19 KL</strong>, <strong>138%</strong> वर; <strong>आउटलेट फ्लो 0 KL</strong>, म्हणून <strong>प्लांट एफिशियन्सी</strong> <strong>0%</strong>. शेजारी <strong>वाटिका टॉवर</strong>: एफिशियन्सी <strong>87.39%</strong>, इनलेट <strong>45.77 KL</strong>, आउटलेट <strong>40 KL</strong>.",
          voice: "एट्रियममध्ये एकोणीस किलोलीटर आले, पण आउटलेट शून्य आहे, म्हणून एफिशियन्सी शून्य टक्के दिसते.",
        },
        {
          label: 'गुणवत्ता', title: 'बँडसमोर टर्बिडिटी',
          body: "<strong>वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टँक टर्बिडिटी</strong> तिच्या <strong>&lt; 5 NTU</strong> संदर्भासमोर दाखवते, बँडच्या आत हिरवा आणि वर लाल: एट्रियम <strong>0.06 NTU</strong>, टॉवर <strong>0.19</strong>. <strong>मॅन्युअल वॉटर क्वालिटी पॅरामीटर्स</strong>मध्ये टॉवरच्या नोंदी — इक्वलायझेशन pH <strong>7.73</strong>, ट्रीटेड-वॉटर TDS <strong>469</strong>; एरेशन pH <strong>डेटा उपलब्ध नाही</strong>.",
          voice: "वॉटर क्वालिटी ट्रीटेड वॉटरची टर्बिडिटी पाचच्या मर्यादेसमोर दाखवते. एट्रियम शून्य पूर्णांक शून्य सहावर आहे, हिरव्या बँडच्या चांगलेच आत.",
        },
        {
          label: 'मॅन्युअल', title: 'मॅन्युअल रीडिंग, SV-30 आणि DO',
          body: "एट्रियमचे <strong>मॅन्युअल वॉटर क्वालिटी पॅरामीटर्स</strong>: इक्वलायझेशन टँक pH <strong>10.00</strong>, संदर्भ <strong>6.5–8.5</strong>; इक्वलायझेशन TDS <strong>220</strong>, एरेशन pH <strong>7.80</strong>, ट्रीटेड-वॉटर pH <strong>7.50</strong> आणि TDS <strong>220</strong>. शेजारी <strong>एरेशन टँक SV-30</strong> <strong>10%</strong> (संदर्भ <strong>15–20%</strong>), आणि <strong>एरेशन टँक DO</strong> <strong>NA</strong>; टॉवरच्या दोन्ही टाइल्सही <strong>NA</strong>.",
          voice: "इक्वलायझेशन p H दहा आहे, संदर्भ मर्यादेच्या वर. एरेशन S V तीस दहा टक्के आहे, आणि D O N A आहे.",
        },
        {
          label: 'लॅब', title: 'लॅब निकाल, इनलेट आणि आउटलेट',
          body: "<strong>लॅब पॅरामीटर्स रिझल्ट्स</strong>मध्ये मासिक लॅब चाचण्या आहेत. एट्रियमचे <strong>इनलेट</strong> कार्ड <strong>डेटा उपलब्ध नाही</strong> दाखवते; <strong>आउटलेट</strong> कार्ड (27–29 मे): pH <strong>6.20</strong>, BOD <strong>8.40</strong> (संदर्भ 10), COD <strong>23.70</strong> (संदर्भ 50), TSS <strong>4.80</strong> (संदर्भ 20), अमोनिया <strong>1.50</strong> आणि फॉस्फरस <strong>0.10</strong>. खाली टॉवरची जोडी.",
          voice: "एट्रियमच्या आउटलेटचे B O D, C O D आणि T S S संदर्भापेक्षा खाली आहेत; इनलेट कार्डमध्ये अजून डेटा नाही.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कन्झम्प्शन</strong>: एट्रियमने <strong>56.7 kWh/दिवस</strong> वापरले, <strong>8%</strong> वर. त्याचे <strong>एनर्जी पर KL</strong> <strong>Infinity</strong> दाखवते — ऊर्जेला शून्य आउटलेटने भागले. टॉवर <strong>0 kWh</strong>, <strong>100%</strong> खाली, आणि एनर्जी पर KL <strong>NA</strong>.",
          voice: "एट्रियमने छप्पन्न पूर्णांक सात किलोवॅट तास वापरले, आठ टक्के वर. प्रति किलोलीटर ऊर्जा इन्फिनिटी दाखवते, कारण आउटलेट शून्य नोंदला गेला.",
        },
        {
          label: 'स्थिती', title: 'सद्य स्थिती, तासागणिक',
          body: "<strong>करंट स्टेटस</strong> प्रत्येक साइटसाठी पुन्हा येतो. एट्रियमसाठी: <strong>इनलेट अँड आउटलेट फ्लो (KL/hr)</strong>, इनलेटचे उसळे सुमारे <strong>4.3</strong> पर्यंत आणि आउटलेट <strong>0</strong> वर सपाट; <strong>टँक लेव्हल्स (%)</strong> — क्लोरीन कॉन्टॅक्ट <strong>86</strong>, इक्वलायझेशन <strong>30</strong>, ट्रीटेड वॉटर <strong>4</strong>; आणि <strong>इक्विपमेंट रनिंग अवर्स</strong> — एरेशन ब्लोअर-1 <strong>12.1</strong>, ब्लोअर-2 <strong>11.9</strong>, सीवेज ट्रान्सफर पंप-1 <strong>2.72</strong>, फिल्टर फीड पंप-1 <strong>1.03</strong>. खाली <strong>फ्लॉक डिटेक्टर (वाटिका एट्रियम)</strong> <strong>डेटा उपलब्ध नाही</strong> दाखवतो, मग <strong>SVOL1 सॅम्पल</strong> चार्ट.",
          voice: "करंट स्टेटस तासागणिक फ्लो, टँक लेव्हल आणि उपकरणांचे चालू तास दाखवतो. फ्लॉक डिटेक्टरमध्ये या कालावधीचा डेटा नाही.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'स्टोअरनुसार साठा',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. टॅब: <strong>ऑल स्टोअर</strong>, <strong>वाटिका एट्रियम स्टोअर</strong> आणि <strong>वाटिका टॉवर स्टोअर</strong>. एट्रियमच्या स्टोअरमध्ये <strong>युरिया 431.5 Kg</strong>, <strong>DAP 114.8 Kg</strong>, <strong>हायपो 543.5 Kg</strong>, <strong>पॉली-कॅटायनिक</strong> (साठा नोंदलेला नाही) आणि <strong>बायोकल्चर 194.1 Kg</strong>, प्रत्येकासोबत <strong>लास्ट कन्झम्प्शन</strong> आणि <strong>अ‍ॅक्च्युअल</strong> विरुद्ध <strong>एक्स्पेक्टेड</strong> वापर. प्रत्येक आयटमवर इशारा आयकॉन आहे.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. प्रत्येक स्टोअर त्याची रसायने साठा, शेवटचा वापर, आणि प्रत्यक्ष विरुद्ध अपेक्षित वापरासह दाखवते.",
        },
        {
          label: 'लॉग', title: 'एका रसायनाचा इतिहास',
          body: "एखाद्या आयटमवर क्लिक करा, त्याचे <strong>केमिकल लॉग्स</strong> उघडतात (<strong>स्टोअर डिटेल्स › केमिकल लॉग्स</strong>). युरिया: <strong>करंट बॅलन्स 431.5 kg</strong>, <strong>करंट मंथ यूसेज 0 kg</strong> आणि <strong>लास्ट मंथ यूसेज 0 kg</strong>. <strong>तारीख</strong> रेंज निवडा, <strong>रिमार्क्स</strong> किंवा <strong>अमाउंट</strong>ने फिल्टर करा; इथे लॉगमध्ये <strong>तपशील उपलब्ध नाहीत</strong>.",
          voice: "कोणत्याही आयटमवर क्लिक करा, त्याचा केमिकल लॉग उघडतो: सध्याचा बॅलन्स, या महिन्याचा आणि मागच्या महिन्याचा वापर, आणि तारखेनुसार प्रत्येक नोंद.",
        },
        {
          label: 'इनसाइट्स', title: 'प्रत्येक अलार्म, एकाच यादीत',
          body: "साइडबारमधून <strong>इनसाइट लिस्ट</strong> उघडा. <strong>इनसाइट्स</strong> एकूण <strong>15332</strong> इनसाइट मोजते — <strong>21 ओपन अलार्म्स</strong>, <strong>15311 क्लोज्ड अलार्म्स</strong>, <strong>00 अचिव्हमेंट्स</strong>. वर्कस्पेस, अ‍ॅसेट, प्रकार, प्राधान्य किंवा वेळेनुसार फिल्टर करा. प्रत्येक ओळ अलार्म, त्याचा सल्ला, प्राधान्य, अ‍ॅसेट आणि प्रकार देते — वाटिका टॉवरवर <em>DMF inlet pressure is above 2 kg/cm2</em>, वाटिका एट्रियमवर <em>PSF PT showing 0 for more than 1 hour</em>.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. इनसाइट्स उठलेला प्रत्येक अलार्म मोजते, सध्या एकवीस उघडे आहेत.",
        },
        {
          label: 'इनसाइट', title: 'एका इनसाइटच्या आत',
          body: "संपूर्ण चित्रासाठी एक इनसाइट उघडा — इथे वाटिका टॉवरवर <em>DMF PT showing 0 for more than 1 hour</em>: <strong>अ‍ॅव्हरेज रिकरन्स टाइम</strong> <strong>1.23 दिवस</strong>, <strong>164</strong> वेळा उघडले, लिखित <strong>वर्णन</strong>, <strong>डिटेल्स</strong> आणि <strong>कमेंट्स</strong>. हाताळल्यानंतर <strong>मार्क इनसाइट क्लोज्ड</strong>.",
          voice: "एक इनसाइट उघडा आणि ती किती वेळा परत येते, समस्येचे साधे वर्णन आणि कमेंट्स पाहा.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>12 ओपन तिकिटे</strong> (7 ओव्हरड्यू, 7 एस्कलेटेड) आणि <strong>41 क्लोज्ड</strong>, श्रेणीनुसार — ओपन: 7 इलेक्ट्रिकल, 3 प्रोसेस, 4 मेकॅनिकल. प्रत्येक तिकिटावर त्याचे टॅग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), तयार झाल्याची वेळ, श्रेणी आणि प्लांट. <strong>क्रिएट न्यू टिकेट</strong> वर उजवीकडे.",
          voice: "साइडबारमधून तिकिटे उघडा. बारा तिकिटे उघडी आहेत, त्यातली सात ओव्हरड्यू. प्रत्येक तिकीट त्याचे टॅग, श्रेणी आणि प्लांट दाखवते.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची संपूर्ण कहाणी',
          body: "तिकीट त्याचे टॅग, <strong>प्लांट</strong> (वाटिका एट्रियम), <strong>समस्या</strong> — <em>PSF PT showing 0 for more than 1 hour</em> — <strong>वर्णन</strong>, <strong>उपकरण</strong> (PSF) आणि <strong>श्रेणी</strong>सह उघडते. <strong>हिस्ट्री</strong> प्रत्येक घटना नोंदवते, नवीन आधी, कमेंट जोडण्याच्या बॉक्ससह. <strong>रिझॉल्व्ह</strong> ते बंद करते.",
          voice: "प्रत्येक तिकीट समस्या, उपकरण आणि प्रत्येक घटनेचा इतिहास ठेवते. कमेंट जोडा, मग ते रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'एट्रियम, सुरुवातीपासून शेवटपर्यंत',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू - एन्व्हायरो</strong> उघडा, मग <strong>वाटिका एट्रियम (75 KLD)</strong>. <strong>LIVE</strong> प्रक्रिया <strong>कलेक्शन टँक</strong>, <strong>बार स्क्रीन</strong> आणि <strong>ऑइल अँड ग्रीस टँक</strong>पासून <strong>इक्वलायझेशन</strong>, <strong>MBBR</strong>, <strong>ट्यूब सेटलर</strong> आणि <strong>क्लोरीन कॉन्टॅक्ट टँक</strong>मार्गे <strong>ट्रीटेड वॉटर टँक</strong> आणि अ‍ॅक्टिव्हेटेड कार्बन व प्रेशर सँड फिल्टरपर्यंत जाते; गाळ <strong>स्लज होल्डिंग टँक</strong> आणि <strong>फिल्टर प्रेस</strong>कडे जातो. वेळ निवडा आणि पुन्हा पाहण्यासाठी <strong>प्ले</strong> दाबा; <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong> आणि झूम शेजारी.",
          voice: "साइडबारमधून स्काडाव्ह्यू, एन्व्हायरो उघडा, मग वाटिका एट्रियम. लाइव्ह आकृती कलेक्शन टँकपासून MBBR आणि ट्यूब सेटलरमार्गे फिल्टर आणि ट्रीटेड वॉटर टँकपर्यंत जाते.",
        },
        {
          label: 'अ‍ॅनालिटिक्स', title: 'एट्रियमचे अ‍ॅनालिटिक्स पेज',
          body: "साइडबारमधून <strong>वाटिका एट्रियम (75 KLD)</strong> → <strong>वाटिका एट्रियम (75 KLD) अ‍ॅनालिटिक्स</strong> उघडा. ते <strong>डॅशबोर्ड पेज</strong>, <strong>तास</strong>, <strong>मागील 24 तास</strong> वर उघडते. <strong>प्लांट समरी</strong>: <strong>STP इनलेट फ्लो</strong> <strong>75 KLD</strong> क्षमतेसमोर <strong>8 KLD</strong> पर्यंत चढतो, <strong>आउटलेट फ्लो</strong> <strong>0</strong> वर राहतो, <strong>टोटल एनर्जी कन्झम्प्शन</strong> <strong>56.6 kWh</strong> पर्यंत, आणि <strong>एनर्जी पर KL</strong> (संदर्भ 1.5–2) मध्ये रेषा नाही. खाली ट्रीटेड-वॉटर टर्बिडिटी <strong>0.05 NTU</strong> वर.",
          voice: "साइडबारमधून वाटिका एट्रियम उघडा, मग त्याचे अ‍ॅनालिटिक्स पेज. प्लांट समरीमध्ये इनलेट आठ K L D पर्यंत चढतो, आउटलेट शून्यावर, आणि ऊर्जा छप्पन्न पूर्णांक सहावर.",
        },
        {
          label: 'मोठे करा', title: 'कोणताही चार्ट पूर्ण आकारात',
          body: "चार्टवर होव्हर करा, त्याची साधने दिसतात — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चूज चार्ट</strong>, <strong>एडिट</strong> आणि <strong>इन्फो</strong>. मोठा केल्यावर <strong>STP इनलेट फ्लो</strong> तासागणिक त्याची एकत्रित वाढ दाखवतो; मूल्य आणि अ‍ॅग्रिगेशन प्रकारासाठी बिंदूवर होव्हर करा, झूमसाठी ओढा, आणि <strong>रीसेट झूम</strong>ने परत या.",
          voice: "कोणत्याही चार्टवर होव्हर करून तो डाउनलोड करा किंवा मोठा करा. मोठा केल्यावर बिंदूचे मूल्य पाहा, ओढून झूम करा, आणि रीसेट करा.",
        },
        {
          label: 'चार्ट प्रकार', title: 'लाइन, बार किंवा टेबल',
          body: "<strong>चूज चार्ट</strong> विजेटला <strong>लाइन ग्राफ</strong>, <strong>बार ग्राफ</strong> आणि टेबल यांच्यात बदलते: इथे STP इनलेट फ्लो आता बारमध्ये, आणि आउटलेट फ्लो <strong>STP outlet Flow 0.00</strong> दाखवणारे टेबल. कोणताही बदल <strong>सेव्ह करंट व्ह्यू</strong> बार आणतो — <strong>सेव्ह</strong>, <strong>सेव्ह अ‍ॅज</strong> किंवा <strong>कॅन्सल</strong>.",
          voice: "कोणतेही विजेट बार ग्राफ, लाइन ग्राफ किंवा टेबलमध्ये बदला. सेव्ह करंट व्ह्यू लेआउट पुढच्या वेळेसाठी जपतो.",
        },
        {
          label: 'प्रायमरी', title: 'प्रायमरी युनिट',
          body: "<strong>प्रायमरी युनिट</strong>: <strong>इक्वलायझेशन टँक (%)</strong> <strong>36</strong> आणि <strong>37</strong> दरम्यान, <strong>इनलेट फ्लो (KL/Hr)</strong> <strong>5</strong> च्या वर शिखर, <strong>लेव्हल्स इन ईच टँक</strong> — इक्वलायझेशन टँक (10 KL) <strong>3.60</strong> — आणि <strong>मॅन्युअल पॅरामीटर्स- इक्वलायझेशन टँक</strong>, ज्यात pH आणि TDS <strong>डेटा उपलब्ध नाही</strong>.",
          voice: "प्रायमरी युनिट इक्वलायझेशन टँकची पातळी, तासागणिक इनलेट फ्लो, आणि मॅन्युअल p H व T D S दाखवते, ज्यांची या कालावधीत नोंद नाही.",
        },
        {
          label: 'टर्शियरी', title: 'टर्शियरी आणि गाळ',
          body: "<strong>टर्शियरी युनिट</strong> अंतिम शुद्धीकरण टप्पा दाखवते: CCT (<strong>49%</strong>) आणि TWT (<strong>87%</strong>) च्या टँक लेव्हल्स, CCT ची पातळी <strong>4.80 KL</strong>, PSF आणि ACF प्रेशर, आणि <strong>डेल्टा प्रेशर</strong> <strong>0.16</strong>, संदर्भ <strong>&lt; 0.7 बार</strong>. त्याची खालची ओळ: <strong>ACF आउटलेट फ्लो</strong> <strong>0</strong>, <strong>ट्रीटेड वॉटर टँक टर्बिडिटी</strong> <strong>0.05</strong>, आणि डेटा नसलेले ट्रीटेड-वॉटर मॅन्युअल pH व TDS. <strong>स्लज डीवॉटरिंग सिस्टम</strong> <strong>एनर्जी कन्झम्प्शन</strong> (<strong>56.6</strong>) आणि <strong>लेव्हल ऑफ स्लज होल्डिंग टँक</strong> जोडते.",
          voice: "टर्शियरी युनिट फिल्टर आणि ट्रीटेड वॉटर टँक दाखवते — प्रेशर, आउटलेट फ्लो आणि टर्बिडिटी. मग स्लज डीवॉटरिंग, ऊर्जा आणि गाळ टँकच्या पातळीसह.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप, प्रत्येक ब्लोअर',
          body: "<strong>एनर्जी अँड इक्विपमेंट स्टेटस</strong>: तासागणिक <strong>एनर्जी कन्झम्प्शन (KWh/hr)</strong> <strong>2.1</strong> आणि <strong>2.55</strong> दरम्यान, शेवटी <strong>2.37</strong>; <strong>सीवेज ट्रान्सफर</strong>, <strong>फिल्टर फीड</strong> आणि <strong>फिल्टर प्रेस फीड</strong> पंपांचे ऑन/ऑफ चार्ट (1 = चालू) — सर्व 0 — आणि तासागणिक आलटून पालटून चालणारे <strong>एअर ब्लोअर</strong>. <strong>ऑल इक्विपमेंट रनिंग अवर्स</strong>: एअर ब्लोअर-1 <strong>12.1</strong> आणि ब्लोअर-2 <strong>11.9</strong>; <strong>ऑटो मॅन्युअल स्टेटस (1 = ऑटो)</strong> आणि <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> प्रत्येक मशीनचा मागोवा घेतात — इथे एकही ट्रिप नाही.",
          voice: "इक्विपमेंट स्टेटस प्रत्येक पंप आणि ब्लोअर चालू की बंद ते दाखवतो. दोन्ही एअर ब्लोअर तासागणिक आलटून पालटून चालतात, आणि ट्रिप स्टेटसमध्ये एकही ट्रिप नाही.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<strong>ग्रॅन्युलॅरिटी</strong> आणि रेंज ड्रॉपडाउन कालावधी बदलतात — एका दिवसासाठी <strong>तास</strong> किंवा <strong>दिवस</strong>, <strong>मागील 7 दिवस</strong> दिवसांनुसार, वगैरे. रेंज पिकरमध्ये <strong>आज</strong> ते <strong>मागील 6 महिने</strong> किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचा</strong> फॉरमॅट, रोज पुन्हा येणाऱ्या स्लॉटसाठी <strong>स्मार्ट अवर्स</strong>, आणि जुळणारी ग्रॅन्युलॅरिटी — <strong>मागील 30 दिवस</strong>साठी <strong>दिवस</strong> किंवा <strong>आठवडे</strong>. <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा, ग्रॅन्युलॅरिटी निवडा, आणि अप्लाय करा. पेजवरचा प्रत्येक चार्ट पुन्हा काढला जातो.",
        },
        {
          label: '3 महिने', title: 'तीन महिने, आठवड्यागणिक',
          body: "<strong>मागील 3 महिने</strong> आणि <strong>आठवडे</strong> (01 ऑग – 24 नोव्हें) वर प्लांट समरी एक ट्रेंड बनते: साप्ताहिक इनलेटचे शिखर सुमारे <strong>350 KLD</strong> आणि शेवट <strong>56</strong> वर, आउटलेट <strong>49</strong>, ऊर्जा <strong>235.2 kWh</strong>, आणि <strong>एनर्जी पर KL</strong> <strong>4.8</strong> वर संपते, त्याच्या <strong>1.5–2</strong> संदर्भाच्या वर.",
          voice: "रेंज तीन महिने आणि आठवड्यांनुसार वाढवा, समरी एक ट्रेंड बनते. प्रति किलोलीटर ऊर्जा चार पूर्णांक आठवर संपते, संदर्भाच्या वर.",
        },
        {
          label: 'सेकंडरी', title: 'सेकंडरी युनिट',
          body: "आणखी खाली, <strong>सेकंडरी युनिट</strong>: <strong>मॅन्युअल पॅरामीटर्स इन एरेशन टँक</strong> — MBBR टँक pH <strong>7.50</strong>, TDS <strong>220</strong> (संदर्भ &lt; 500), SV-30 <strong>10</strong> (संदर्भ &lt; 20%) — शेजारी <strong>MBBR DO</strong> टाइल, जिचा DO सेन्सर <strong>2–4 ppm</strong> संदर्भासमोर <strong>70.00</strong> दाखवतो, आणि <strong>SV-30 (%)</strong> <strong>10.00</strong>.",
          voice: "सेकंडरी युनिट MBBR टँकचा p H, T D S आणि S V तीस दाखवते. MBBR D O टाइल सत्तर दाखवते, तर संदर्भ दोन ते चार आहे.",
        },
        {
          label: 'सारांश', title: 'कोणत्या कामासाठी कोणते पेज',
          body: "वाटिका एट्रियम आणि वाटिका टॉवरची तुलना करण्यासाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>इनसाइट लिस्ट</strong> आणि <strong>तिकिटे</strong>. रसायनांसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रक्रियेसाठी <strong>स्काडाव्ह्यू - एन्व्हायरो</strong>. प्रत्येक ट्रीटमेंट युनिट, ऊर्जा आणि प्रत्येक पंपसाठी <strong>वाटिका एट्रियम (75 KLD) अ‍ॅनालिटिक्स</strong>. हे सर्व <strong>साइडबार</strong>मध्ये आहेत, वर डावीकडील <strong>मेन्यू आयकॉन</strong>मागे.",
          voice: "साइट्सची तुलना करण्यासाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी इनसाइट्स आणि तिकिटे, रसायनांसाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि तपशिलासाठी एट्रियम अ‍ॅनालिटिक्स. हे सर्व साइडबारमध्ये आहेत.",
        },
      ],
    },
  },
};

export default lesson;
