import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-amazon-del-5-dashboard`;

/**
 * Demo — Amazon DEL-5, platform tour.  (hidden module-demos)
 *
 * Built from the 5:37 recording uploaded 2026-11-25 (Content Studio job
 * cd8c9510, demo_style=overview, no notes). New demo — no earlier DEL-5 demo.
 *
 * The recording: the Amazon group Dashboard ("Unified- Drag and Drop page",
 * last 24 hours) scrolled top to bottom — Map Widget and Manual Tickets (all
 * DEL-5's), Plant Efficiency, Inlet and Outlet Water, Turbidity, Aeration DO,
 * Total Energy Consumption, Energy Per (KL) and the Total Inlet & Outlet Water
 * charts → side menu → Inventory (Amazon DEL-5 asset tab) → Tickets (counters,
 * list, one Lucknow ticket with its history) → ScadaView – Amazon Workspace →
 * the Amazon DEL-5 live process → Amazon DEL-5 → Amazon DEL-5 Analytics
 * (granularity Hours → Days, range Today → Last 7 Days, Save Current View
 * bar), a quick scroll of the whole page, back to the top: Tank Levels
 * expanded with series toggled, Choose chart → Bar Graph on Tank Levels and
 * the Inlet & Outlet Flowmeter (expanded with tooltips), Inlet & Outlet Flow
 * expanded, Water Volume in Tanks and the flowmeter tiles, Inlet and Outlet
 * Water Quality, Biological Process Health → range picker (12/24 Hour,
 * Last 3 Months with Weeks / Months granularity) → the page redrawn by week,
 * scrolled to Auto Manual and Trip Status.
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one — mostly
 * by exact cross-frame patches (same box from a frame ±0.6 s away where the
 * page is unchanged), plus in-frame clones where the page was scrolling under
 * a parked pointer (grid-pitch clone on the red turbidity band, card-pitch
 * clone between the inlet / outlet cards, white-margin clones beside axis
 * labels on the analytics widgets, a row-background clone on the tickets
 * list, and a scroll-offset patch from a later frame on the quality tiles).
 *
 * Judgement calls:
 *  - The dashboard is the Amazon group view (eight sites); the copy names
 *    DEL-5's own numbers where a card shows them and the group otherwise.
 *  - Plant Efficiency shows six gauges (Lucknow twice, AMD-2, ISK 3, DEL-2,
 *    DEL-4) and none for DEL-5; DEL-4 reads 594.57. Both stated as shown.
 *  - The only ticket opened in the recording is a Lucknow one; the step says
 *    so and teaches the ticket view generically.
 *  - DEL-5's analytics is shown on the Last 7 Days / Days view the recording
 *    settles on; the last day (24 Nov) is partial, so its bars run lower —
 *    numbers are quoted as shown, not interpreted.
 *  - Aeration tank DO 1.47 against its 2–4 ppm reference, SV30 / UF pressure
 *    with no readings, and the No Data Available quality tiles are stated
 *    plainly without diagnosing them.
 *  - The Last 3 Months / Weeks redraw is folded into the range step; its
 *    Auto Manual / Trip Status frame was swapped for the same widgets on the
 *    7-day view (cleaner frame, same widgets).
 *  - DEL-5's Maintenance page appears in the menu only (never opened), so it
 *    is named, not demonstrated.
 */
const lesson: Lesson = {
  id: 'demo-amazon-del-5-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 25,
  estimatedMinutes: 4,
  expiresAt: '2026-12-25', // 30 days after the job's upload (2026-11-25) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    ctrl: `${BASE}/ctrl.jpg`,
    map: `${BASE}/map.jpg`,
    eff: `${BASE}/eff.jpg`,
    inout: `${BASE}/inout.jpg`,
    turb: `${BASE}/turb.jpg`,
    do: `${BASE}/do.jpg`,
    energy: `${BASE}/energy.jpg`,
    perkl: `${BASE}/perkl.jpg`,
    inv: `${BASE}/inv.jpg`,
    tix: `${BASE}/tix.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    tanks: `${BASE}/tanks.jpg`,
    bar: `${BASE}/bar.jpg`,
    volume: `${BASE}/volume.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
    aenergy: `${BASE}/aenergy.jpg`,
    equip: `${BASE}/equip.jpg`,
    uf: `${BASE}/uf.jpg`,
    trips: `${BASE}/trips.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '9.3%', left: '0%', width: '15.5%', height: '90.7%' },
      cursor: [
        { at: 0, x: 16.8, y: 3.9 },
        { at: 0.12, x: 5, y: 13.2 },
        { at: 0.22, x: 5, y: 20 },
        { at: 0.32, x: 5, y: 26.9 },
        { at: 0.42, x: 8, y: 35.5 },
        { at: 0.55, x: 6, y: 57.8 },
        { at: 0.68, x: 6, y: 64.7 },
        { at: 0.8, x: 9, y: 71.6 },
        { at: 0.92, x: 6, y: 92.2 },
      ],
    },
    // S2 — page controls (analytics page bar)
    {
      mode: 'detail', screenshot: 'ctrl', caption: 'The controls that drive every page',
      spotlight: { top: '9.8%', left: '1.5%', width: '96.7%', height: '22.3%' },
      cursor: [
        { at: 0, x: 10.9, y: 25.8 },
        { at: 0.18, x: 50.2, y: 25.8 },
        { at: 0.3, x: 57, y: 25.8 },
        { at: 0.42, x: 68.8, y: 25.8 },
        { at: 0.54, x: 85.2, y: 25.8 },
        { at: 0.66, x: 75.8, y: 14.4 },
        { at: 0.76, x: 80.8, y: 14.4 },
        { at: 0.84, x: 85.8, y: 14.4 },
        { at: 0.92, x: 90.8, y: 14.4 },
        { at: 0.98, x: 95.9, y: 14.4 },
      ],
    },
    // S3 — Map Widget and Manual Tickets
    {
      mode: 'detail', screenshot: 'map', caption: 'Every site on one map',
      spotlight: { top: '35.1%', left: '1.1%', width: '97.3%', height: '64.9%' },
      cursor: [
        { at: 0, x: 11, y: 25.8 },
        { at: 0.18, x: 27.2, y: 71.8 },
        { at: 0.32, x: 30.2, y: 74.7 },
        { at: 0.46, x: 42.2, y: 44.8 },
        { at: 0.6, x: 62.5, y: 58.4 },
        { at: 0.72, x: 62.5, y: 70 },
        { at: 0.84, x: 78, y: 58.4 },
        { at: 0.94, x: 87.5, y: 58.4 },
      ],
    },
    // S4 — Plant Efficiency
    {
      mode: 'detail', screenshot: 'eff', caption: 'Plant efficiency, site by site',
      spotlight: { top: '50%', left: '1.1%', width: '97.3%', height: '40.5%' },
      cursor: [
        { at: 0, x: 9.1, y: 74.8 },
        { at: 0.18, x: 25.4, y: 74.8 },
        { at: 0.34, x: 41.6, y: 74.8 },
        { at: 0.5, x: 57.9, y: 74.8 },
        { at: 0.66, x: 74.1, y: 74.8 },
        { at: 0.82, x: 90.4, y: 74.8 },
        { at: 0.94, x: 94.5, y: 86.8 },
      ],
    },
    // S5 — Inlet and Outlet Water
    {
      mode: 'detail', screenshot: 'inout', caption: 'Water in, water out',
      spotlight: { top: '8.8%', left: '1.1%', width: '97.3%', height: '62.5%' },
      cursor: [
        { at: 0, x: 9.1, y: 16.4 },
        { at: 0.16, x: 41.6, y: 51.2 },
        { at: 0.3, x: 46.9, y: 67.2 },
        { at: 0.44, x: 57.9, y: 51.2 },
        { at: 0.56, x: 63.5, y: 67.2 },
        { at: 0.7, x: 74.1, y: 51.2 },
        { at: 0.82, x: 90.4, y: 51.2 },
        { at: 0.94, x: 9.1, y: 51.2 },
      ],
    },
    // S6 — Turbidity
    {
      mode: 'detail', screenshot: 'turb', caption: 'Turbidity against its band',
      spotlight: { top: '34.1%', left: '1.1%', width: '97.3%', height: '65.9%' },
      cursor: [
        { at: 0, x: 16.4, y: 69.3 },
        { at: 0.2, x: 58.6, y: 71.6 },
        { at: 0.42, x: 72.3, y: 61.5 },
        { at: 0.6, x: 87, y: 82.8 },
        { at: 0.8, x: 92.3, y: 77.7 },
        { at: 0.94, x: 96.8, y: 37 },
      ],
    },
    // S7 — Aeration DO
    {
      mode: 'detail', screenshot: 'do', caption: 'Aeration DO, every site',
      spotlight: { top: '33.1%', left: '1.1%', width: '97.3%', height: '66.9%' },
      cursor: [
        { at: 0, x: 25.4, y: 53.2 },
        { at: 0.16, x: 9.1, y: 53.2 },
        { at: 0.3, x: 41.6, y: 53.2 },
        { at: 0.44, x: 57.9, y: 53.2 },
        { at: 0.58, x: 74.1, y: 53.2 },
        { at: 0.72, x: 90.4, y: 53.2 },
        { at: 0.84, x: 9.1, y: 88.7 },
        { at: 0.94, x: 25.4, y: 88.7 },
      ],
    },
    // S8 — Total Energy Consumption
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, site by site',
      spotlight: { top: '9.1%', left: '1.1%', width: '97.3%', height: '75.2%' },
      cursor: [
        { at: 0, x: 9.1, y: 29.6 },
        { at: 0.2, x: 90.4, y: 29.6 },
        { at: 0.36, x: 94.9, y: 45.1 },
        { at: 0.52, x: 25.4, y: 29.6 },
        { at: 0.7, x: 25.4, y: 64.2 },
        { at: 0.86, x: 9.1, y: 64.2 },
      ],
    },
    // S9 — Energy per KL + Total Inlet & Outlet Water charts
    {
      mode: 'detail', screenshot: 'perkl', caption: 'Energy per kilolitre',
      spotlight: { top: '30.1%', left: '1.1%', width: '97.3%', height: '69.9%' },
      cursor: [
        { at: 0, x: 9.1, y: 50.3 },
        { at: 0.2, x: 41.6, y: 50.3 },
        { at: 0.34, x: 57.9, y: 50.3 },
        { at: 0.48, x: 74.1, y: 50.3 },
        { at: 0.66, x: 42.2, y: 91.2 },
        { at: 0.86, x: 75.8, y: 92 },
      ],
    },
    // S10 — Inventory
    {
      mode: 'detail', screenshot: 'inv', caption: 'Stock, store by store',
      spotlight: { top: '10.1%', left: '1.1%', width: '97.3%', height: '89.9%' },
      cursor: [
        { at: 0, x: 5.6, y: 12.8 },
        { at: 0.14, x: 31.1, y: 21.3 },
        { at: 0.28, x: 26.4, y: 29.2 },
        { at: 0.42, x: 3.5, y: 62.5 },
        { at: 0.56, x: 37.5, y: 84 },
        { at: 0.7, x: 50, y: 82.4 },
        { at: 0.82, x: 71.7, y: 62.5 },
        { at: 0.92, x: 84.8, y: 62.5 },
      ],
    },
    // S11 — Tickets
    {
      mode: 'detail', screenshot: 'tix', caption: 'Tickets, counted and sorted',
      spotlight: { top: '10.5%', left: '1.1%', width: '97.3%', height: '89.5%' },
      cursor: [
        { at: 0, x: 13.9, y: 23 },
        { at: 0.14, x: 42.6, y: 23 },
        { at: 0.28, x: 62.5, y: 23.6 },
        { at: 0.42, x: 19.5, y: 41.9 },
        { at: 0.54, x: 12.1, y: 45.8 },
        { at: 0.68, x: 36.7, y: 88.5 },
        { at: 0.8, x: 88.1, y: 94.8 },
        { at: 0.92, x: 93.1, y: 14.2 },
      ],
    },
    // S12 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '11.8%', left: '9%', width: '81.9%', height: '76%' },
      cursor: [
        { at: 0, x: 27.3, y: 17.9 },
        { at: 0.12, x: 14.5, y: 35.1 },
        { at: 0.24, x: 21.9, y: 47.1 },
        { at: 0.36, x: 21.1, y: 59 },
        { at: 0.48, x: 14.5, y: 70.9 },
        { at: 0.6, x: 54.7, y: 30.9 },
        { at: 0.72, x: 64.5, y: 40.9 },
        { at: 0.84, x: 69.5, y: 53 },
        { at: 0.94, x: 86.8, y: 82.1 },
      ],
    },
    // S13 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Five plants, one live canvas',
      spotlight: { top: '9.8%', left: '1.3%', width: '97.2%', height: '89.5%' },
      cursor: [
        { at: 0, x: 14.1, y: 13.7 },
        { at: 0.16, x: 40.4, y: 35.5 },
        { at: 0.3, x: 57.5, y: 35.5 },
        { at: 0.44, x: 40.4, y: 56.6 },
        { at: 0.56, x: 57.5, y: 56.6 },
        { at: 0.68, x: 40.4, y: 77.7 },
        { at: 0.8, x: 75, y: 13.5 },
        { at: 0.88, x: 82.9, y: 13.5 },
        { at: 0.96, x: 57.5, y: 35.5 },
      ],
    },
    // S14 — Amazon DEL-5 process
    {
      mode: 'detail', screenshot: 'process', caption: 'DEL-5, end to end',
      spotlight: { top: '10.1%', left: '1.3%', width: '97.2%', height: '89.2%' },
      cursor: [
        { at: 0, x: 6.3, y: 12.3 },
        { at: 0.12, x: 20.5, y: 51.5 },
        { at: 0.22, x: 32, y: 53.7 },
        { at: 0.32, x: 42.6, y: 45.3 },
        { at: 0.42, x: 53.4, y: 47 },
        { at: 0.52, x: 72.3, y: 46 },
        { at: 0.6, x: 84.3, y: 46 },
        { at: 0.7, x: 76.6, y: 79.4 },
        { at: 0.8, x: 70.8, y: 18.1 },
        { at: 0.88, x: 79.7, y: 18.1 },
        { at: 0.96, x: 91, y: 83.1 },
      ],
    },
    // S15 — DEL-5 Analytics, Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'analytics', caption: "DEL-5's analytics page",
      spotlight: { top: '33.8%', left: '1.1%', width: '97.3%', height: '58.8%' },
      cursor: [
        { at: 0, x: 21.1, y: 64.5 },
        { at: 0.2, x: 33.6, y: 44.3 },
        { at: 0.36, x: 44.3, y: 82.8 },
        { at: 0.5, x: 46.1, y: 79.2 },
        { at: 0.68, x: 70.3, y: 68.4 },
        { at: 0.86, x: 94.5, y: 72.6 },
      ],
    },
    // S16 — expanded Tank Levels, series toggled
    {
      mode: 'detail', screenshot: 'tanks', caption: 'Pick the lines you want',
      spotlight: { top: '13.9%', left: '4.5%', width: '90.8%', height: '72.3%' },
      cursor: [
        { at: 0, x: 20.3, y: 25 },
        { at: 0.16, x: 32.8, y: 25 },
        { at: 0.3, x: 46.1, y: 25 },
        { at: 0.42, x: 74.8, y: 25 },
        { at: 0.56, x: 17.7, y: 34 },
        { at: 0.7, x: 68.1, y: 78.2 },
        { at: 0.82, x: 91.4, y: 47.6 },
        { at: 0.94, x: 88.5, y: 16.7 },
      ],
    },
    // S17 — Choose chart: bar graph
    {
      mode: 'detail', screenshot: 'bar', caption: 'Lines, bars or a table',
      spotlight: { top: '12.8%', left: '1.4%', width: '96.7%', height: '52.7%' },
      cursor: [
        { at: 0, x: 23.8, y: 15.9 },
        { at: 0.18, x: 11.7, y: 45.6 },
        { at: 0.36, x: 48, y: 15.9 },
        { at: 0.52, x: 36.7, y: 42.2 },
        { at: 0.66, x: 46.5, y: 40.5 },
        { at: 0.8, x: 90.3, y: 15.9 },
        { at: 0.92, x: 93.3, y: 15.9 },
      ],
    },
    // S18 — Water Volume in Tanks + flowmeter tiles
    {
      mode: 'detail', screenshot: 'volume', caption: 'What every tank holds',
      spotlight: { top: '31.4%', left: '1.4%', width: '66.9%', height: '52.7%' },
      cursor: [
        { at: 0, x: 42.8, y: 47.5 },
        { at: 0.12, x: 42.8, y: 53.9 },
        { at: 0.24, x: 42.8, y: 60.5 },
        { at: 0.36, x: 42.8, y: 67.1 },
        { at: 0.48, x: 42.8, y: 73.6 },
        { at: 0.62, x: 48.9, y: 46.1 },
        { at: 0.76, x: 60.5, y: 46.1 },
        { at: 0.88, x: 48, y: 71.6 },
        { at: 0.96, x: 50.5, y: 76.7 },
      ],
    },
    // S19 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality against its reference',
      spotlight: { top: '14.9%', left: '1.1%', width: '67.3%', height: '59.1%' },
      cursor: [
        { at: 0, x: 11.1, y: 24 },
        { at: 0.2, x: 21.1, y: 38.9 },
        { at: 0.38, x: 41.7, y: 47.8 },
        { at: 0.54, x: 51, y: 30.4 },
        { at: 0.66, x: 62.6, y: 30.4 },
        { at: 0.78, x: 51, y: 55.7 },
        { at: 0.9, x: 62.6, y: 55.7 },
      ],
    },
    // S20 — Biological Process Health
    {
      mode: 'detail', screenshot: 'bio', caption: 'The biology at a glance',
      spotlight: { top: '18.9%', left: '1.1%', width: '97.3%', height: '81.1%' },
      cursor: [
        { at: 0, x: 3.3, y: 50.7 },
        { at: 0.16, x: 22.5, y: 64.2 },
        { at: 0.34, x: 46.7, y: 54.6 },
        { at: 0.5, x: 61.7, y: 50.7 },
        { at: 0.64, x: 95.3, y: 53 },
        { at: 0.8, x: 6.6, y: 81.4 },
        { at: 0.92, x: 50.9, y: 84.5 },
      ],
    },
    // S21 — Energy Consumption (analytics)
    {
      mode: 'detail', screenshot: 'aenergy', caption: 'Energy, and what it costs per KL',
      spotlight: { top: '10.5%', left: '1.4%', width: '66.9%', height: '52.9%' },
      cursor: [
        { at: 0, x: 7.4, y: 38.9 },
        { at: 0.24, x: 25, y: 33 },
        { at: 0.46, x: 41.4, y: 34 },
        { at: 0.66, x: 48, y: 23.6 },
        { at: 0.86, x: 60.9, y: 27.5 },
      ],
    },
    // S22 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'equip', caption: 'Every pump, every hour',
      spotlight: { top: '10.5%', left: '1.4%', width: '96.7%', height: '52.7%' },
      cursor: [
        { at: 0, x: 22.7, y: 19.3 },
        { at: 0.12, x: 22.7, y: 25.9 },
        { at: 0.24, x: 22.7, y: 32.3 },
        { at: 0.36, x: 22.7, y: 38.9 },
        { at: 0.48, x: 22.7, y: 45.4 },
        { at: 0.6, x: 46.9, y: 38.7 },
        { at: 0.72, x: 60.9, y: 29.9 },
        { at: 0.84, x: 95.3, y: 24 },
        { at: 0.94, x: 95.3, y: 53.7 },
      ],
    },
    // S23 — Delta pressure, UF pressure, UF pumps
    {
      mode: 'detail', screenshot: 'uf', caption: 'Filters, pressures and UF',
      spotlight: { top: '29.4%', left: '1.4%', width: '96.7%', height: '52.7%' },
      cursor: [
        { at: 0, x: 11.7, y: 48.1 },
        { at: 0.2, x: 22.3, y: 62.3 },
        { at: 0.4, x: 27.3, y: 55.7 },
        { at: 0.6, x: 71.3, y: 59.1 },
        { at: 0.78, x: 95.3, y: 59.1 },
        { at: 0.92, x: 9.4, y: 86.1 },
      ],
    },
    // S24 — Centrifuge, Auto Manual status, Trip Status
    {
      mode: 'detail', screenshot: 'trips', caption: 'Auto, manual and trips',
      spotlight: { top: '45.9%', left: '1.4%', width: '96.7%', height: '52.4%' },
      cursor: [
        { at: 0, x: 18.8, y: 75.5 },
        { at: 0.18, x: 41.4, y: 48.8 },
        { at: 0.34, x: 43.8, y: 75.3 },
        { at: 0.5, x: 63.1, y: 67.6 },
        { at: 0.66, x: 71.5, y: 48.8 },
        { at: 0.8, x: 82, y: 82.3 },
        { at: 0.92, x: 95.3, y: 70.9 },
      ],
    },
    // S25 — range picker + Save Current View
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '5.4%', left: '7%', width: '85.9%', height: '94.1%' },
      cursor: [
        { at: 0, x: 22.7, y: 17.1 },
        { at: 0.1, x: 39.7, y: 15.9 },
        { at: 0.2, x: 66.8, y: 15.9 },
        { at: 0.3, x: 48.8, y: 22.5 },
        { at: 0.38, x: 63.5, y: 22.5 },
        { at: 0.48, x: 31.1, y: 31.1 },
        { at: 0.56, x: 18.1, y: 43.1 },
        { at: 0.66, x: 18.8, y: 61.8 },
        { at: 0.76, x: 57.4, y: 45.4 },
        { at: 0.86, x: 77.7, y: 85.6 },
        { at: 0.96, x: 77.3, y: 94.6 },
      ],
    },
    // S26 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9.3%', left: '0%', width: '15.5%', height: '90.7%' },
      cursor: [
        { at: 0, x: 16.8, y: 3.9 },
        { at: 0.16, x: 5, y: 13.2 },
        { at: 0.3, x: 5, y: 26.9 },
        { at: 0.42, x: 5, y: 20 },
        { at: 0.56, x: 8, y: 35.5 },
        { at: 0.72, x: 6, y: 57.8 },
        { at: 0.86, x: 9, y: 71.6 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Amazon DEL-5,<br><em>your plant in the whole picture.</em>',
      subtitle:
        'A quick tour of your platform — the Amazon dashboard, inventory, tickets, ScadaView and the Amazon DEL-5 analytics page — and how to move between them.',
      chapter: 'Demo · Amazon DEL-5',
      steps: [
        {
          label: 'Navigate', title: 'Every page, one menu away',
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens the side navigation: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView - Amazon Workspace</strong>, and one entry per site — Amazon Lucknow, DED, <strong>DEL-5</strong>, DEL-2, DEL-4, ISK 3, AMD-2 and MBOX. Open <strong>Amazon DEL-5</strong> for its <strong>Maintenance</strong> and <strong>Amazon DEL-5 Analytics</strong> pages.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. It opens the dashboard, inventory, tickets, ScadaView, and an entry for each Amazon site. Open Amazon DEL-5 for its maintenance and analytics pages.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector, <strong>Granularity</strong> (<strong>Hours</strong> or <strong>Days</strong>), a preset range such as <strong>Today</strong> or <strong>Last 7 Days</strong>, and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit the <strong>AI insights</strong> button, <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets. AI insights, refresh, download and settings sit top right.",
        },
        {
          label: 'Map', title: 'Every site on one map',
          body: "From the sidebar, open <strong>Dashboard</strong>. It opens on the <strong>Unified- Drag and Drop page</strong> for the last 24 hours: a <strong>Map Widget</strong> pinning each Amazon site with its <strong>Turbidity</strong> reading, beside <strong>Manual Tickets</strong>. Every ticket listed here is Amazon DEL-5's — <em>EQT tank level is high (reached 90%)</em>, chlorine contact tank levels high, blowers and the reactor feed pump out of auto mode, ACF and MGF inlet pressure high.",
          voice: "From the sidebar, open Dashboard. It opens on a map of every Amazon site, next to the manual tickets — here, every one of them raised at DEL-5.",
        },
        {
          label: 'Efficiency', title: 'Plant efficiency, site by site',
          body: "<strong>Plant Efficiency</strong> gives a gauge per site: Amazon Lucknow <strong>82.88</strong> (down <strong>20%</strong>), DEL-2 <strong>31.62</strong>, DEL-4 <strong>594.57</strong>; AMD-2 and ISK 3 read <strong>NA</strong>. <strong>Amazon DEL-5</strong> has no gauge in this row. Hover any card for download, edit and info.",
          voice: "Plant efficiency gives a gauge per site. Lucknow reads eighty two point eight eight; DEL-5 has no gauge in this row.",
        },
        {
          label: 'Water', title: 'Water in, water out',
          body: "<strong>Inlet and Outlet Water</strong> gives each site's KL for the window and the change from the one before: <strong>Amazon DEL-5</strong> took in <strong>71 KL</strong> (up <strong>20%</strong>) and sent out <strong>71.2 KL</strong> (up <strong>9%</strong>). Lucknow inlet <strong>58.6</strong>, MBOX <strong>43.45</strong> in and <strong>39.68</strong> out; ISK 3 and AMD-2 read <strong>0</strong>.",
          voice: "Inlet and outlet cards show each site's volume and its change. DEL-5 took in seventy one K L and sent out seventy one point two, both up on the day before.",
        },
        {
          label: 'Turbidity', title: 'Turbidity against its band',
          body: "<strong>Turbidity</strong> charts treated-water turbidity (TWT-TUR) per site, shaded <strong>green</strong> inside the acceptable band and <strong>red</strong> outside it. <strong>Amazon DEL-5</strong> stays in the green, easing to <strong>4.6 NTU</strong>; DEL-4 ends at <strong>123.8</strong> in the red. Hover any chart for download, expand, chart type, edit and info.",
          voice: "Turbidity charts are green inside the band and red outside it. DEL-5 stays in the green, ending at four point six N T U.",
        },
        {
          label: 'DO', title: 'Aeration DO, every site',
          body: "<strong>Aeration DO</strong> sets every site's dissolved oxygen side by side: <strong>Amazon DEL-5</strong> <strong>1.4 ppm</strong>, DEL-4 <strong>1.66</strong>, MBOX <strong>1.47</strong>, AMD-2 <strong>1.45</strong>, Lucknow <strong>0.1</strong> and DEL-2 <strong>9.68</strong>; DED and ISK 3 read <strong>NA</strong>.",
          voice: "Aeration D O sets every site side by side. DEL-5 reads one point four p p m.",
        },
        {
          label: 'Energy', title: 'Energy, site by site',
          body: "<strong>Total Energy Consumption</strong> gives each site's kWh with its change: Lucknow <strong>278.2</strong>, <strong>Amazon DEL-5</strong> <strong>276 kWh</strong>, down <strong>3%</strong>, MBOX <strong>137.19</strong>, AMD-2 <strong>70.7</strong>, DEL-4 <strong>32</strong>, DEL-2 <strong>2.54</strong>; ISK 3 reads NA and DED 0.",
          voice: "Total energy shows each site's consumption. DEL-5 used two hundred seventy six kilowatt hours, down three percent.",
        },
        {
          label: 'Per KL', title: 'Energy per kilolitre',
          body: "<strong>Energy Per (KL)</strong> divides energy by treated water: <strong>Amazon DEL-5</strong> <strong>11.78</strong>, MBOX <strong>5.93</strong>, Lucknow <strong>4.75</strong>, DEL-4 <strong>1.2</strong>; DED, ISK 3 and AMD-2 read <strong>NA</strong>. Below, <strong>Total Inlet &amp; Outlet Water</strong> charts each site's cumulative inlet and outlet — DEL-5 climbs to <strong>71</strong> and <strong>71.2 KL</strong>.",
          voice: "Energy per kilolitre shows how hard each site works for its water; DEL-5 reads eleven point seven eight. Below, cumulative inlet and outlet for each site.",
        },
        {
          label: 'Inventory', title: 'Stock, store by store',
          body: "From the sidebar, open <strong>Inventory</strong>. Tabs cover <strong>All Store</strong> and each site's store, plus an asset tab per site. On <strong>Amazon DEL-5</strong>, every item in the Amazon DEL-5 Store — <strong>Urea</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong> (9.5 Kg), <strong>PAC</strong> (5 Kg), DAP, Jaggery (1.9 Kg), HCL (20 Kg), Caustic, Citric acid and more — shows <strong>Stock Available</strong>, <strong>Last Consumption</strong>, and <strong>Actual</strong> against <strong>Expected</strong> consumption. Each carries a warning icon.",
          voice: "From the sidebar, open Inventory. The DEL-5 tab lists every chemical with its stock, last use, and actual against expected consumption.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. It counts <strong>48 open</strong> (2 critical, 42 overdue, 42 escalated) and <strong>191 closed</strong>, split by category — Process, Electrical, Admin, Lab and more. Each ticket shows its tags (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), created time, category and plant — like DEL-5's <em>Reactor Feed Pump has been out of auto mode for the last hour</em>. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. It counts open and closed issues across all sites. Each ticket shows its tags, its plant and its escalation level.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "Click a ticket to open it — here a Lucknow one: its tags, <strong>Plant</strong>, <strong>Problem</strong> (a choked UF membrane), <strong>Description</strong>, <strong>Equipment</strong> and <strong>Category</strong>. The <strong>History</strong> records every step, from <em>The problem arose</em> to <em>auto resolved by system</em>. Add a comment, or <strong>Resolve</strong> it.",
          voice: "Open any ticket to see the problem, the equipment, and a history of every step. Comment on it, or resolve it.",
        },
        {
          label: 'ScadaView', title: 'Five plants, one live canvas',
          body: "From the sidebar, open <strong>ScadaView - Amazon Workspace</strong>. It shows Amazon Lucknow, <strong>DEL-5</strong>, DEL-4, AMD-2 and DED on one <strong>LIVE</strong> canvas. Pick a time and press <strong>play</strong> to replay it; click a plant to open its process.",
          voice: "From the sidebar, open ScadaView, Amazon Workspace. Your Amazon plants share one live canvas. Click DEL-5 to open its process.",
        },
        {
          label: 'Process', title: 'DEL-5, end to end',
          body: "<strong>Amazon DEL-5</strong> opens as a live process diagram: bar screen chamber and oil &amp; grease trap, equalization, the anoxic and two MBBR tanks, the tube settler, filter feed, pressure sand and activated carbon filters, the treated water tank, then MCF, UF membrane and the UF filter outlet tank — with sludge holding and dosing alongside. Use <strong>Group Control</strong>, <strong>Unit Processes</strong>, <strong>Set as Default</strong>, and zoom bottom right.",
          voice: "DEL-5 opens as a live process diagram, from the bar screen through the MBBR tanks and filters to U F. Drag and zoom to follow any line.",
        },
        {
          label: 'Analytics', title: "DEL-5's analytics page",
          body: "From the sidebar, open <strong>Amazon DEL-5</strong> → <strong>Amazon DEL-5 Analytics</strong>. It opens on <strong>Water Quantity and Availability</strong> — here <strong>Days</strong> over the <strong>Last 7 Days</strong>: <strong>Tank Levels (%)</strong> (treated water ending at 67.4), the <strong>Inlet &amp; Outlet Flowmeter</strong> against the <strong>100 KLD</strong> capacity — <strong>48</strong> in and <strong>51.36</strong> out on the last day — <strong>Inlet &amp; Outlet Flow</strong> (1.51 and 3.48 KL/hr) and <strong>Irrigation Flow</strong> (3.97).",
          voice: "From the sidebar, open Amazon DEL-5, then its analytics page. It opens on tank levels, inlet and outlet against the hundred K L D capacity, and irrigation flow.",
        },
        {
          label: 'Tank levels', title: 'Pick the lines you want',
          body: "Expand <strong>Tank Levels</strong> and click legend entries to hide or show each tank. Here only the <strong>Equalization Tank</strong> is left on: it peaks near <strong>61%</strong> on 18 Nov, dips to about <strong>35%</strong> on 23 Nov and ends at <strong>53.28%</strong>. Drag to zoom; <strong>Reset Zoom</strong> returns.",
          voice: "Expand any chart and click the legend to hide or show a tank. Here just the equalization tank is left, ending at fifty three percent.",
        },
        {
          label: 'Chart type', title: 'Lines, bars or a table',
          body: "Each chart's menu opens <strong>Choose chart</strong>: switch it to a <strong>Table</strong> or a <strong>Bar Graph</strong>. Here <strong>Tank Levels</strong> and the <strong>Inlet &amp; Outlet Flowmeter</strong> are bars, so each day's inlet and outlet sit side by side. Hover a chart for <strong>download</strong>, <strong>expand</strong>, <strong>edit</strong> and <strong>info</strong>.",
          voice: "Each chart's menu switches it to a table or a bar graph. Here tank levels and the flowmeter are shown as daily bars.",
        },
        {
          label: 'Volume', title: 'What every tank holds',
          body: "<strong>Water Volume in Tanks (KL)</strong> lists each tank against its size: Equalization Tank (30 KL) <strong>15.95</strong>, Sludge Holding Tank (14.7 KL) <strong>3.72</strong>, UF TWT (20 KL) <strong>5.15</strong>, Treated Water Tank (20 KL) <strong>13.56</strong>, Chlorine Contact Tank (10 KL) <strong>3.83</strong>. Tiles add the <strong>Inlet Flowmeter</strong> (<strong>539.00 KL</strong>), <strong>Outlet Flowmeter</strong> (<strong>510.86</strong>) and <strong>Irrigation &amp; UF Flow</strong> — UF water <strong>0.00</strong>, irrigation <strong>499.50</strong> on its second slide.",
          voice: "Water volume lists what each tank holds against its size. Tiles add the inlet and outlet flowmeter totals, five thirty nine and five ten K L.",
        },
        {
          label: 'Quality', title: 'Quality against its reference',
          body: "<strong>Inlet and Outlet Water Quality</strong> charts <strong>Treated water Turbidity</strong> against its <strong>&lt; 5 NTU</strong> reference: it stays in the green all week, ending at <strong>4.73</strong>. The tiles for equalization tank pH and TDS and treated water pH and TDS show <strong>No Data Available</strong>.",
          voice: "Treated water turbidity stays inside its limit of five all week, ending at four point seven three. The p H and T D S tiles show no data.",
        },
        {
          label: 'Biology', title: 'The biology at a glance',
          body: "<strong>Biological Process Health</strong> charts <strong>Aeration tank DO</strong> against its <strong>2–4 ppm</strong> reference — <strong>1.47</strong> here, below the band — beside <strong>Blower's VFD Frequency</strong> (<strong>45 Hz</strong>), <strong>Aeration tank SV30</strong> (no readings) and <strong>Air Demand</strong> (<strong>0</strong>). Below, <strong>Sludge Generation</strong> holds flat at <strong>35,400</strong> and the <strong>Aeration Tank pH</strong> tile shows no data.",
          voice: "Biology charts aeration D O against its two to four p p m reference, one point four seven here, beside the blower frequency, S V thirty and air demand.",
        },
        {
          label: 'Energy', title: 'Energy, and what it costs per KL',
          body: "<strong>Energy Consumption (KW)</strong> charts each day's energy — around <strong>280</strong> most days, <strong>190.69</strong> on 24 Nov. The tiles give <strong>Energy per KL</strong> at <strong>4.04</strong> and total <strong>Energy Consumption</strong> of <strong>2176.88</strong> for the week.",
          voice: "Energy consumption shows each day's use. The tiles give four point zero four per kilolitre, and the week's total.",
        },
        {
          label: 'Equipment', title: 'Every pump, every hour',
          body: "<strong>Equipment Performance and Maintenance</strong> starts with <strong>Equipment Running hours</strong> — Reactor Feed Pump-1 <strong>136.15</strong>, Pump-2 <strong>21.07</strong>, Blower-1 <strong>0.18</strong>, Blower-2 <strong>160.85</strong>, Sludge Recirculation Pumps 1–3 about <strong>35</strong> each — then on/off charts for the <strong>Bar screen levels</strong>, <strong>Reactor Feed Pumps</strong> and <strong>Blowers</strong>: Blower-2 at <strong>1</strong>, Blower-1 at <strong>0</strong>.",
          voice: "Equipment lists each machine's running hours, then on off charts. Here blower two ran all week while blower one stayed off.",
        },
        {
          label: 'Pressures', title: 'Filters, pressures and UF',
          body: "Further down, <strong>Delta Pressure</strong> stays inside its <strong>&lt; 0.75 Bar</strong> reference, ending at <strong>0.3</strong>; <strong>UF Pressure</strong> (ref 1.5–5 Bar) has no readings; <strong>UF Feed Pumps</strong> and <strong>UF Backwash Pumps</strong> read <strong>0</strong>. Then come the <strong>Solenoid Valve</strong>, <strong>Irrigation pumps</strong>, <strong>UV System</strong> and <strong>Centrifuge</strong> charts.",
          voice: "Delta pressure stays inside its reference. U F pressure has no readings, and the U F feed and backwash pumps read zero.",
        },
        {
          label: 'Trips', title: 'Auto, manual and trips',
          body: "The <strong>Centrifuge Feed Pump</strong> reads <strong>1</strong> throughout. <strong>Auto Manual status (1 = Auto)</strong> follows every reactor feed, filter feed, sludge recirculation and UF pump, the blowers and the anoxic mixer, and <strong>Trip Status (1 = Trip)</strong> reads <strong>0</strong> for all of them — no trips in this window.",
          voice: "Auto manual status shows which equipment ran in auto. Trip status reads zero for every pump and blower, so no trips this week.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker offers <strong>Today</strong> through <strong>Last 6 Months</strong> or <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to repeat a daily time slot. <strong>Granularity</strong> follows the window — Hours or Days for a week, <strong>Weeks</strong> or <strong>Months</strong> for <strong>Last 3 Months</strong> (here 1 Aug – 24 Nov). <strong>Apply Selection</strong> redraws every chart, and <strong>Save Current View</strong> — <strong>Save</strong> or <strong>Save As</strong> — keeps it.",
          voice: "Pick a preset or custom dates, choose the granularity, and apply. Save current view keeps it for next time.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> to compare every Amazon site. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for DEL-5's chemicals. <strong>ScadaView</strong> for the live process. <strong>Amazon DEL-5 Analytics</strong> for tanks, quality, biology, energy and every pump. Every page is one click away in the sidebar — open it from the <strong>menu icon</strong> at the top left.",
          voice: "Dashboard to compare your sites, tickets for what needs attention, inventory for stock, ScadaView live, and DEL-5 analytics for the detail. All of them sit in the sidebar.",
        },
      ],
    },
    hi: {
      title: 'अमेज़न DEL-5,<br><em>पूरी तस्वीर में आपका प्लांट।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — अमेज़न डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और अमेज़न DEL-5 का एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अमेज़न DEL-5',
      steps: [
        {
          label: 'नेविगेशन', title: 'हर पेज, एक मेन्यू दूर',
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइड नेविगेशन खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू - अमेज़न वर्कस्पेस</strong>, और हर साइट की एक एंट्री — अमेज़न लखनऊ, DED, <strong>DEL-5</strong>, DEL-2, DEL-4, ISK 3, AMD-2 और MBOX। <strong>अमेज़न DEL-5</strong> खोलें, उसके <strong>मेंटेनेंस</strong> और <strong>अमेज़न DEL-5 एनालिटिक्स</strong> पेज के लिए।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन से। यह डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और हर अमेज़न साइट की एंट्री खोलता है। मेंटेनेंस और एनालिटिक्स के लिए अमेज़न DEL-5 खोलें।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज को चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong> या <strong>दिन</strong>), <strong>आज</strong> या <strong>पिछले 7 दिन</strong> जैसी तय अवधि, और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>AI इनसाइट्स</strong> बटन, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की सीमा सभी विजेट चलाते हैं। AI इनसाइट्स, रिफ्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मैप', title: 'हर साइट एक मैप पर',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। यह पिछले 24 घंटों के लिए <strong>यूनिफ़ाइड- ड्रैग एंड ड्रॉप पेज</strong> पर खुलता है: एक <strong>मैप विजेट</strong> जो हर अमेज़न साइट को उसकी <strong>टर्बिडिटी</strong> रीडिंग के साथ दिखाता है, और साथ में <strong>मैनुअल टिकट</strong>। यहाँ हर टिकट अमेज़न DEL-5 का है — <em>EQT टैंक लेवल ऊँचा है (90% तक पहुँचा)</em>, क्लोरीन कॉन्टैक्ट टैंक लेवल ऊँचे, ब्लोअर और रिएक्टर फ़ीड पंप ऑटो मोड से बाहर, ACF और MGF इनलेट प्रेशर ऊँचा।",
          voice: "साइडबार से डैशबोर्ड खोलें। यह हर अमेज़न साइट के मैप पर खुलता है, साथ में मैनुअल टिकट — यहाँ सारे DEL-5 पर दर्ज हुए हैं।",
        },
        {
          label: 'एफ़िशिएंसी', title: 'प्लांट एफ़िशिएंसी, साइट दर साइट',
          body: "<strong>प्लांट एफ़िशिएंसी</strong> हर साइट का एक गेज देती है: अमेज़न लखनऊ <strong>82.88</strong> (<strong>20%</strong> नीचे), DEL-2 <strong>31.62</strong>, DEL-4 <strong>594.57</strong>; AMD-2 और ISK 3 <strong>NA</strong> दिखाते हैं। इस पंक्ति में <strong>अमेज़न DEL-5</strong> का कोई गेज नहीं है। किसी भी कार्ड पर होवर करें — डाउनलोड, एडिट और इन्फ़ो।",
          voice: "प्लांट एफ़िशिएंसी हर साइट का एक गेज देती है। लखनऊ बयासी दशमलव आठ आठ दिखाता है; इस पंक्ति में DEL-5 का कोई गेज नहीं है।",
        },
        {
          label: 'पानी', title: 'आने वाला पानी, जाने वाला पानी',
          body: "<strong>इनलेट और आउटलेट वॉटर</strong> हर साइट के KL और पिछली अवधि से बदलाव दिखाता है: <strong>अमेज़न DEL-5</strong> में <strong>71 KL</strong> आया (<strong>20%</strong> ऊपर) और <strong>71.2 KL</strong> गया (<strong>9%</strong> ऊपर)। लखनऊ इनलेट <strong>58.6</strong>, MBOX <strong>43.45</strong> इन और <strong>39.68</strong> आउट; ISK 3 और AMD-2 <strong>0</strong> दिखाते हैं।",
          voice: "इनलेट और आउटलेट कार्ड हर साइट की मात्रा और उसका बदलाव दिखाते हैं। DEL-5 में इकहत्तर K L आया और इकहत्तर दशमलव दो गया, दोनों पिछले दिन से ऊपर।",
        },
        {
          label: 'टर्बिडिटी', title: 'बैंड के सामने टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> हर साइट की ट्रीटेड-वॉटर टर्बिडिटी (TWT-TUR) दिखाती है, स्वीकार्य बैंड के अंदर <strong>हरा</strong> और बाहर <strong>लाल</strong>। <strong>अमेज़न DEL-5</strong> हरे में रहता है और <strong>4.6 NTU</strong> पर आता है; DEL-4 लाल में <strong>123.8</strong> पर खत्म होता है। किसी भी चार्ट पर होवर करें — डाउनलोड, एक्सपैंड, चार्ट टाइप, एडिट और इन्फ़ो।",
          voice: "टर्बिडिटी चार्ट बैंड के अंदर हरे और बाहर लाल हैं। DEL-5 हरे में रहता है, चार दशमलव छह N T U पर खत्म होता है।",
        },
        {
          label: 'DO', title: 'एरेशन DO, हर साइट',
          body: "<strong>एरेशन DO</strong> हर साइट की घुली ऑक्सीजन साथ-साथ रखता है: <strong>अमेज़न DEL-5</strong> <strong>1.4 ppm</strong>, DEL-4 <strong>1.66</strong>, MBOX <strong>1.47</strong>, AMD-2 <strong>1.45</strong>, लखनऊ <strong>0.1</strong> और DEL-2 <strong>9.68</strong>; DED और ISK 3 <strong>NA</strong> दिखाते हैं।",
          voice: "एरेशन D O हर साइट को साथ-साथ रखता है। DEL-5 एक दशमलव चार p p m दिखाता है।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइट दर साइट',
          body: "<strong>टोटल एनर्जी कंज़म्प्शन</strong> हर साइट का kWh और उसका बदलाव देता है: लखनऊ <strong>278.2</strong>, <strong>अमेज़न DEL-5</strong> <strong>276 kWh</strong>, <strong>3%</strong> नीचे, MBOX <strong>137.19</strong>, AMD-2 <strong>70.7</strong>, DEL-4 <strong>32</strong>, DEL-2 <strong>2.54</strong>; ISK 3 NA और DED 0 दिखाते हैं।",
          voice: "टोटल एनर्जी हर साइट की खपत दिखाती है। DEL-5 ने दो सौ छिहत्तर किलोवाट घंटे इस्तेमाल किए, तीन प्रतिशत कम।",
        },
        {
          label: 'प्रति KL', title: 'प्रति किलोलीटर ऊर्जा',
          body: "<strong>एनर्जी पर (KL)</strong> ऊर्जा को ट्रीट किए पानी से भाग देता है: <strong>अमेज़न DEL-5</strong> <strong>11.78</strong>, MBOX <strong>5.93</strong>, लखनऊ <strong>4.75</strong>, DEL-4 <strong>1.2</strong>; DED, ISK 3 और AMD-2 <strong>NA</strong> दिखाते हैं। नीचे <strong>टोटल इनलेट और आउटलेट वॉटर</strong> हर साइट का संचयी इनलेट और आउटलेट दिखाता है — DEL-5 <strong>71</strong> और <strong>71.2 KL</strong> तक पहुँचता है।",
          voice: "प्रति किलोलीटर ऊर्जा दिखाती है कि हर साइट अपने पानी के लिए कितनी मेहनत करती है; DEL-5 ग्यारह दशमलव सात आठ दिखाता है। नीचे हर साइट का संचयी इनलेट और आउटलेट।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक, स्टोर दर स्टोर',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। टैब में <strong>ऑल स्टोर</strong> और हर साइट का स्टोर है, साथ ही हर साइट का एक एसेट टैब। <strong>अमेज़न DEL-5</strong> पर, अमेज़न DEL-5 स्टोर की हर चीज़ — <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>पॉली</strong> (9.5 Kg), <strong>PAC</strong> (5 Kg), DAP, गुड़ (1.9 Kg), HCL (20 Kg), कॉस्टिक, सिट्रिक एसिड और भी — <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong>, और <strong>अपेक्षित</strong> के सामने <strong>वास्तविक</strong> खपत दिखाती है। हर एक पर चेतावनी आइकन है।",
          voice: "साइडबार से इन्वेंटरी खोलें। DEL-5 टैब हर केमिकल का स्टॉक, पिछली खपत, और अपेक्षित के सामने वास्तविक खपत दिखाता है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। यह <strong>48 खुले</strong> (2 क्रिटिकल, 42 ओवरड्यू, 42 एस्केलेटेड) और <strong>191 बंद</strong> टिकट गिनता है, श्रेणी के अनुसार — प्रोसेस, इलेक्ट्रिकल, एडमिन, लैब और अन्य। हर टिकट अपने टैग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), बनने का समय, श्रेणी और प्लांट दिखाता है — जैसे DEL-5 का <em>रिएक्टर फ़ीड पंप पिछले एक घंटे से ऑटो मोड से बाहर है</em>। <strong>क्रिएट न्यू टिकट</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। यह सभी साइटों के खुले और बंद मुद्दे गिनता है। हर टिकट अपने टैग, प्लांट और एस्केलेशन लेवल दिखाता है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "किसी टिकट पर क्लिक करके खोलें — यहाँ लखनऊ का एक: उसके टैग, <strong>प्लांट</strong>, <strong>समस्या</strong> (चोक हुई UF मेम्ब्रेन), <strong>विवरण</strong>, <strong>उपकरण</strong> और <strong>श्रेणी</strong>। <strong>हिस्ट्री</strong> हर कदम दर्ज करती है, <em>समस्या उत्पन्न हुई</em> से <em>सिस्टम द्वारा ऑटो रिज़ॉल्व</em> तक। कमेंट जोड़ें, या <strong>रिज़ॉल्व</strong> करें।",
          voice: "कोई भी टिकट खोलकर समस्या, उपकरण और हर कदम की हिस्ट्री देखें। उस पर कमेंट करें, या उसे रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'पाँच प्लांट, एक लाइव कैनवास',
          body: "साइडबार से <strong>स्काडाव्यू - अमेज़न वर्कस्पेस</strong> खोलें। यह अमेज़न लखनऊ, <strong>DEL-5</strong>, DEL-4, AMD-2 और DED को एक <strong>लाइव</strong> कैनवास पर दिखाता है। समय चुनें और <strong>प्ले</strong> दबाकर दोबारा देखें; किसी प्लांट पर क्लिक करके उसकी प्रोसेस खोलें।",
          voice: "साइडबार से स्काडाव्यू, अमेज़न वर्कस्पेस खोलें। आपके अमेज़न प्लांट एक लाइव कैनवास पर हैं। DEL-5 पर क्लिक करके उसकी प्रोसेस खोलें।",
        },
        {
          label: 'प्रोसेस', title: 'DEL-5, शुरू से अंत तक',
          body: "<strong>अमेज़न DEL-5</strong> एक लाइव प्रोसेस डायग्राम के रूप में खुलता है: बार स्क्रीन चैंबर और ऑयल एंड ग्रीस ट्रैप, इक्वलाइज़ेशन, एनॉक्सिक और दो MBBR टैंक, ट्यूब सेटलर, फ़िल्टर फ़ीड, प्रेशर सैंड और एक्टिवेटेड कार्बन फ़िल्टर, ट्रीटेड वॉटर टैंक, फिर MCF, UF मेम्ब्रेन और UF फ़िल्टर आउटलेट टैंक — साथ में स्लज होल्डिंग और डोज़िंग। <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेसेज़</strong>, <strong>सेट ऐज़ डिफ़ॉल्ट</strong> और नीचे दाईं ओर ज़ूम का उपयोग करें।",
          voice: "DEL-5 एक लाइव प्रोसेस डायग्राम के रूप में खुलता है, बार स्क्रीन से MBBR टैंक और फ़िल्टर होते हुए U F तक। किसी भी लाइन को देखने के लिए ड्रैग और ज़ूम करें।",
        },
        {
          label: 'एनालिटिक्स', title: 'DEL-5 का एनालिटिक्स पेज',
          body: "साइडबार से <strong>अमेज़न DEL-5</strong> → <strong>अमेज़न DEL-5 एनालिटिक्स</strong> खोलें। यह <strong>वॉटर क्वांटिटी एंड अवेलेबिलिटी</strong> पर खुलता है — यहाँ <strong>पिछले 7 दिन</strong>, <strong>दिन</strong> के हिसाब से: <strong>टैंक लेवल (%)</strong> (ट्रीटेड वॉटर 67.4 पर), <strong>100 KLD</strong> क्षमता के सामने <strong>इनलेट और आउटलेट फ़्लोमीटर</strong> — आखिरी दिन <strong>48</strong> इन और <strong>51.36</strong> आउट — <strong>इनलेट और आउटलेट फ़्लो</strong> (1.51 और 3.48 KL/hr) और <strong>इरिगेशन फ़्लो</strong> (3.97)।",
          voice: "साइडबार से अमेज़न DEL-5, फिर उसका एनालिटिक्स पेज खोलें। यह टैंक लेवल, सौ K L D क्षमता के सामने इनलेट और आउटलेट, और इरिगेशन फ़्लो पर खुलता है।",
        },
        {
          label: 'टैंक लेवल', title: 'जो लाइनें चाहिए, वही चुनें',
          body: "<strong>टैंक लेवल</strong> को बड़ा करें और लेजेंड पर क्लिक करके हर टैंक छिपाएँ या दिखाएँ। यहाँ सिर्फ़ <strong>इक्वलाइज़ेशन टैंक</strong> चालू है: 18 नवंबर को लगभग <strong>61%</strong> तक जाता है, 23 नवंबर को करीब <strong>35%</strong> तक गिरता है और <strong>53.28%</strong> पर खत्म होता है। ड्रैग करके ज़ूम करें; <strong>रीसेट ज़ूम</strong> से वापस आएँ।",
          voice: "किसी भी चार्ट को बड़ा करें और लेजेंड पर क्लिक करके टैंक छिपाएँ या दिखाएँ। यहाँ सिर्फ़ इक्वलाइज़ेशन टैंक बचा है, तिरपन प्रतिशत पर खत्म।",
        },
        {
          label: 'चार्ट टाइप', title: 'लाइन, बार या टेबल',
          body: "हर चार्ट का मेन्यू <strong>चूज़ चार्ट</strong> खोलता है: उसे <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में बदलें। यहाँ <strong>टैंक लेवल</strong> और <strong>इनलेट और आउटलेट फ़्लोमीटर</strong> बार में हैं, ताकि हर दिन का इनलेट और आउटलेट साथ-साथ दिखे। चार्ट पर होवर करें — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong>।",
          voice: "हर चार्ट का मेन्यू उसे टेबल या बार ग्राफ़ में बदलता है। यहाँ टैंक लेवल और फ़्लोमीटर रोज़ के बार में दिख रहे हैं।",
        },
        {
          label: 'वॉल्यूम', title: 'हर टैंक में कितना है',
          body: "<strong>वॉटर वॉल्यूम इन टैंक्स (KL)</strong> हर टैंक को उसके आकार के सामने दिखाता है: इक्वलाइज़ेशन टैंक (30 KL) <strong>15.95</strong>, स्लज होल्डिंग टैंक (14.7 KL) <strong>3.72</strong>, UF TWT (20 KL) <strong>5.15</strong>, ट्रीटेड वॉटर टैंक (20 KL) <strong>13.56</strong>, क्लोरीन कॉन्टैक्ट टैंक (10 KL) <strong>3.83</strong>। टाइल में <strong>इनलेट फ़्लोमीटर</strong> (<strong>539.00 KL</strong>), <strong>आउटलेट फ़्लोमीटर</strong> (<strong>510.86</strong>) और <strong>इरिगेशन और UF फ़्लो</strong> — UF वॉटर <strong>0.00</strong>, दूसरी स्लाइड पर इरिगेशन <strong>499.50</strong>।",
          voice: "वॉटर वॉल्यूम हर टैंक में भरा पानी उसके आकार के सामने दिखाता है। टाइल इनलेट और आउटलेट फ़्लोमीटर का कुल जोड़ती हैं, पाँच सौ उनतालीस और पाँच सौ दस K L।",
        },
        {
          label: 'गुणवत्ता', title: 'रेफ़रेंस के सामने गुणवत्ता',
          body: "<strong>इनलेट और आउटलेट वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टर्बिडिटी</strong> को उसके <strong>&lt; 5 NTU</strong> रेफ़रेंस के सामने दिखाती है: पूरे हफ़्ते हरे में रहती है, <strong>4.73</strong> पर खत्म। इक्वलाइज़ेशन टैंक pH और TDS, और ट्रीटेड वॉटर pH और TDS की टाइल <strong>नो डेटा अवेलेबल</strong> दिखाती हैं।",
          voice: "ट्रीटेड वॉटर टर्बिडिटी पूरे हफ़्ते पाँच की सीमा के अंदर रहती है, चार दशमलव सात तीन पर खत्म। p H और T D S टाइल में डेटा नहीं है।",
        },
        {
          label: 'बायोलॉजी', title: 'बायोलॉजी एक नज़र में',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टैंक DO</strong> को उसके <strong>2–4 ppm</strong> रेफ़रेंस के सामने दिखाती है — यहाँ <strong>1.47</strong>, बैंड से नीचे — साथ में <strong>ब्लोअर की VFD फ़्रीक्वेंसी</strong> (<strong>45 Hz</strong>), <strong>एरेशन टैंक SV30</strong> (कोई रीडिंग नहीं) और <strong>एयर डिमांड</strong> (<strong>0</strong>)। नीचे <strong>स्लज जनरेशन</strong> <strong>35,400</strong> पर सपाट है और <strong>एरेशन टैंक pH</strong> टाइल में डेटा नहीं है।",
          voice: "बायोलॉजी एरेशन D O को दो से चार p p m के रेफ़रेंस के सामने दिखाती है, यहाँ एक दशमलव चार सात, साथ में ब्लोअर फ़्रीक्वेंसी, S V तीस और एयर डिमांड।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL उसकी लागत',
          body: "<strong>एनर्जी कंज़म्प्शन (KW)</strong> हर दिन की ऊर्जा दिखाता है — ज़्यादातर दिन लगभग <strong>280</strong>, 24 नवंबर को <strong>190.69</strong>। टाइल <strong>एनर्जी पर KL</strong> <strong>4.04</strong> और हफ़्ते की कुल <strong>एनर्जी कंज़म्प्शन</strong> <strong>2176.88</strong> देती हैं।",
          voice: "एनर्जी कंज़म्प्शन हर दिन की खपत दिखाता है। टाइल प्रति किलोलीटर चार दशमलव शून्य चार, और हफ़्ते का कुल देती हैं।",
        },
        {
          label: 'उपकरण', title: 'हर पंप, हर घंटा',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस एंड मेंटेनेंस</strong> <strong>इक्विपमेंट रनिंग आवर्स</strong> से शुरू होता है — रिएक्टर फ़ीड पंप-1 <strong>136.15</strong>, पंप-2 <strong>21.07</strong>, ब्लोअर-1 <strong>0.18</strong>, ब्लोअर-2 <strong>160.85</strong>, स्लज रीसर्कुलेशन पंप 1–3 लगभग <strong>35</strong> हर एक — फिर <strong>बार स्क्रीन लेवल</strong>, <strong>रिएक्टर फ़ीड पंप</strong> और <strong>ब्लोअर</strong> के ऑन/ऑफ़ चार्ट: ब्लोअर-2 <strong>1</strong> पर, ब्लोअर-1 <strong>0</strong> पर।",
          voice: "इक्विपमेंट हर मशीन के रनिंग आवर्स दिखाता है, फिर ऑन ऑफ़ चार्ट। यहाँ ब्लोअर दो पूरे हफ़्ते चला और ब्लोअर एक बंद रहा।",
        },
        {
          label: 'प्रेशर', title: 'फ़िल्टर, प्रेशर और UF',
          body: "आगे नीचे, <strong>डेल्टा प्रेशर</strong> अपने <strong>&lt; 0.75 बार</strong> रेफ़रेंस के अंदर रहता है, <strong>0.3</strong> पर खत्म; <strong>UF प्रेशर</strong> (रेफ़ 1.5–5 बार) में कोई रीडिंग नहीं; <strong>UF फ़ीड पंप</strong> और <strong>UF बैकवॉश पंप</strong> <strong>0</strong> दिखाते हैं। फिर <strong>सोलेनॉइड वाल्व</strong>, <strong>इरिगेशन पंप</strong>, <strong>UV सिस्टम</strong> और <strong>सेंट्रीफ़्यूज</strong> के चार्ट।",
          voice: "डेल्टा प्रेशर अपने रेफ़रेंस के अंदर रहता है। U F प्रेशर में कोई रीडिंग नहीं, और U F फ़ीड और बैकवॉश पंप शून्य दिखाते हैं।",
        },
        {
          label: 'ट्रिप', title: 'ऑटो, मैनुअल और ट्रिप',
          body: "<strong>सेंट्रीफ़्यूज फ़ीड पंप</strong> पूरे समय <strong>1</strong> दिखाता है। <strong>ऑटो मैनुअल स्टेटस (1 = ऑटो)</strong> हर रिएक्टर फ़ीड, फ़िल्टर फ़ीड, स्लज रीसर्कुलेशन और UF पंप, ब्लोअर और एनॉक्सिक मिक्सर को दिखाता है, और <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> सबके लिए <strong>0</strong> है — इस अवधि में कोई ट्रिप नहीं।",
          voice: "ऑटो मैनुअल स्टेटस दिखाता है कि कौन सा उपकरण ऑटो में चला। ट्रिप स्टेटस हर पंप और ब्लोअर के लिए शून्य है, इस हफ़्ते कोई ट्रिप नहीं।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "रेंज पिकर में <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक या <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong> हैं। <strong>ग्रैन्युलैरिटी</strong> अवधि के अनुसार बदलती है — एक हफ़्ते के लिए घंटे या दिन, <strong>पिछले 3 महीने</strong> के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong> (यहाँ 1 अगस्त – 24 नवंबर)। <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है, और <strong>सेव करंट व्यू</strong> — <strong>सेव</strong> या <strong>सेव ऐज़</strong> — उसे रखता है।",
          voice: "कोई प्रीसेट या कस्टम तारीखें चुनें, ग्रैन्युलैरिटी चुनें, और अप्लाई करें। सेव करंट व्यू उसे अगली बार के लिए रखता है।",
        },
        {
          label: 'सारांश', title: 'किस काम के लिए कौन सा पेज',
          body: "हर अमेज़न साइट की तुलना के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। DEL-5 के केमिकल के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। टैंक, गुणवत्ता, बायोलॉजी, ऊर्जा और हर पंप के लिए <strong>अमेज़न DEL-5 एनालिटिक्स</strong>। हर पेज साइडबार में एक क्लिक दूर है — ऊपर बाईं ओर के <strong>मेन्यू आइकन</strong> से खोलें।",
          voice: "साइटों की तुलना के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए टिकट, स्टॉक के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू, और बारीकी के लिए DEL-5 एनालिटिक्स। ये सब साइडबार में हैं।",
        },
      ],
    },
    ta: {
      title: 'அமேசான் DEL-5,<br><em>முழுப் படத்தில் உங்கள் ஆலை.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுலா — அமேசான் டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் அமேசான் DEL-5 அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · அமேசான் DEL-5',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'ஒவ்வொரு பக்கமும், ஒரு மெனு தூரத்தில்',
          body: "எல்லாம் <strong>சைட்பார்</strong>-இல் தொடங்குகிறது. மேல் இடதுபுற <strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ - அமேசான் வொர்க்ஸ்பேஸ்</strong>, மற்றும் ஒவ்வொரு தளத்துக்கும் ஒரு பதிவு — அமேசான் லக்னோ, DED, <strong>DEL-5</strong>, DEL-2, DEL-4, ISK 3, AMD-2, MBOX. <strong>அமேசான் DEL-5</strong>-ஐத் திறந்தால் அதன் <strong>மெயின்டனன்ஸ்</strong> மற்றும் <strong>அமேசான் DEL-5 அனலிட்டிக்ஸ்</strong> பக்கங்கள்.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேல் இடதுபுற மெனு ஐகானில். அது டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, ஒவ்வொரு அமேசான் தளத்தின் பதிவையும் திறக்கிறது. மெயின்டனன்ஸ், அனலிட்டிக்ஸுக்கு அமேசான் DEL-5-ஐத் திறக்கவும்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கத்</strong> தேர்வு, <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong> அல்லது <strong>நாள்</strong>), <strong>இன்று</strong> அல்லது <strong>கடந்த 7 நாட்கள்</strong> போன்ற முன்னமைவு, மற்றும் <strong>தொடக்க</strong> / <strong>முடிவு</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>AI இன்சைட்ஸ்</strong> பொத்தான், <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "ஒவ்வொரு பக்கத்திலும், பக்கத் தேர்வு, கிரானுலாரிட்டி, தேதி வரம்பு எல்லா விட்ஜெட்டுகளையும் இயக்குகின்றன. AI இன்சைட்ஸ், ரிஃப்ரெஷ், டவுன்லோட், அமைப்புகள் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'வரைபடம்', title: 'ஒரே வரைபடத்தில் எல்லா தளங்களும்',
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong> பக்கத்தைத் திறக்கவும். அது கடந்த 24 மணிநேரத்துக்கு <strong>யூனிஃபைட்- டிராக் அண்ட் டிராப் பக்கத்தில்</strong> திறக்கிறது: ஒவ்வொரு அமேசான் தளத்தையும் அதன் <strong>டர்பிடிட்டி</strong> அளவீட்டுடன் காட்டும் <strong>மேப் விட்ஜெட்</strong>, அருகில் <strong>மேனுவல் டிக்கெட்டுகள்</strong>. இங்குள்ள ஒவ்வொரு டிக்கெட்டும் அமேசான் DEL-5-உடையது — <em>EQT டேங்க் நிலை அதிகம் (90% எட்டியது)</em>, குளோரின் காண்டாக்ட் டேங்க் நிலை அதிகம், ப்ளோயர்களும் ரியாக்டர் ஃபீட் பம்பும் ஆட்டோ மோடுக்கு வெளியே, ACF, MGF இன்லெட் அழுத்தம் அதிகம்.",
          voice: "சைட்பாரில் டாஷ்போர்டைத் திறக்கவும். அது எல்லா அமேசான் தளங்களின் வரைபடத்தில் திறக்கிறது, அருகில் மேனுவல் டிக்கெட்டுகள் — இங்கே அனைத்தும் DEL-5-இல் எழுப்பப்பட்டவை.",
        },
        {
          label: 'திறன்', title: 'ஆலைத் திறன், தளம் தளமாக',
          body: "<strong>பிளான்ட் எஃபிஷியன்சி</strong> ஒவ்வொரு தளத்துக்கும் ஒரு கேஜ் தருகிறது: அமேசான் லக்னோ <strong>82.88</strong> (<strong>20%</strong> குறைவு), DEL-2 <strong>31.62</strong>, DEL-4 <strong>594.57</strong>; AMD-2, ISK 3 <strong>NA</strong> காட்டுகின்றன. இந்த வரிசையில் <strong>அமேசான் DEL-5</strong>-க்கு கேஜ் இல்லை. எந்த கார்டின் மேலும் ஹோவர் செய்தால் டவுன்லோட், திருத்தம், தகவல்.",
          voice: "பிளான்ட் எஃபிஷியன்சி ஒவ்வொரு தளத்துக்கும் ஒரு கேஜ் தருகிறது. லக்னோ எண்பத்திரண்டு புள்ளி எட்டு எட்டு; இந்த வரிசையில் DEL-5-க்கு கேஜ் இல்லை.",
        },
        {
          label: 'நீர்', title: 'உள்ளே நீர், வெளியே நீர்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> ஒவ்வொரு தளத்தின் KL-ஐயும் முந்தைய காலத்திலிருந்து மாற்றத்தையும் காட்டுகிறது: <strong>அமேசான் DEL-5</strong> <strong>71 KL</strong> உள்ளே (<strong>20%</strong> உயர்வு), <strong>71.2 KL</strong> வெளியே (<strong>9%</strong> உயர்வு). லக்னோ இன்லெட் <strong>58.6</strong>, MBOX உள்ளே <strong>43.45</strong>, வெளியே <strong>39.68</strong>; ISK 3, AMD-2 <strong>0</strong>.",
          voice: "இன்லெட், அவுட்லெட் கார்டுகள் ஒவ்வொரு தளத்தின் அளவையும் மாற்றத்தையும் காட்டுகின்றன. DEL-5 எழுபத்தொன்று K L உள்ளே, எழுபத்தொன்று புள்ளி இரண்டு வெளியே, இரண்டும் முந்தைய நாளை விட அதிகம்.",
        },
        {
          label: 'டர்பிடிட்டி', title: 'பட்டைக்கு எதிராக டர்பிடிட்டி',
          body: "<strong>டர்பிடிட்டி</strong> ஒவ்வொரு தளத்தின் சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டியை (TWT-TUR) காட்டுகிறது, ஏற்கத்தக்க பட்டைக்குள் <strong>பச்சை</strong>, வெளியே <strong>சிவப்பு</strong>. <strong>அமேசான் DEL-5</strong> பச்சையிலேயே இருந்து <strong>4.6 NTU</strong>-க்கு இறங்குகிறது; DEL-4 சிவப்பில் <strong>123.8</strong>-இல் முடிகிறது. எந்த சார்ட்டின் மேலும் ஹோவர் செய்தால் டவுன்லோட், விரிவாக்கம், சார்ட் வகை, திருத்தம், தகவல்.",
          voice: "டர்பிடிட்டி சார்ட்டுகள் பட்டைக்குள் பச்சை, வெளியே சிவப்பு. DEL-5 பச்சையிலேயே இருந்து நான்கு புள்ளி ஆறு N T U-இல் முடிகிறது.",
        },
        {
          label: 'DO', title: 'ஏரேஷன் DO, ஒவ்வொரு தளமும்',
          body: "<strong>ஏரேஷன் DO</strong> ஒவ்வொரு தளத்தின் கரைந்த ஆக்ஸிஜனையும் அருகருகே வைக்கிறது: <strong>அமேசான் DEL-5</strong> <strong>1.4 ppm</strong>, DEL-4 <strong>1.66</strong>, MBOX <strong>1.47</strong>, AMD-2 <strong>1.45</strong>, லக்னோ <strong>0.1</strong>, DEL-2 <strong>9.68</strong>; DED, ISK 3 <strong>NA</strong>.",
          voice: "ஏரேஷன் D O ஒவ்வொரு தளத்தையும் அருகருகே வைக்கிறது. DEL-5 ஒன்று புள்ளி நான்கு p p m காட்டுகிறது.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், தளம் தளமாக',
          body: "<strong>டோட்டல் எனர்ஜி கன்சம்ப்ஷன்</strong> ஒவ்வொரு தளத்தின் kWh-ஐயும் மாற்றத்தையும் தருகிறது: லக்னோ <strong>278.2</strong>, <strong>அமேசான் DEL-5</strong> <strong>276 kWh</strong>, <strong>3%</strong> குறைவு, MBOX <strong>137.19</strong>, AMD-2 <strong>70.7</strong>, DEL-4 <strong>32</strong>, DEL-2 <strong>2.54</strong>; ISK 3 NA, DED 0.",
          voice: "மொத்த ஆற்றல் ஒவ்வொரு தளத்தின் நுகர்வைக் காட்டுகிறது. DEL-5 இருநூற்று எழுபத்தாறு கிலோவாட் மணிநேரம் பயன்படுத்தியது, மூன்று சதவீதம் குறைவு.",
        },
        {
          label: 'ஒரு KL-க்கு', title: 'ஒரு கிலோலிட்டருக்கு ஆற்றல்',
          body: "<strong>எனர்ஜி பெர் (KL)</strong> ஆற்றலைச் சுத்திகரிக்கப்பட்ட நீரால் வகுக்கிறது: <strong>அமேசான் DEL-5</strong> <strong>11.78</strong>, MBOX <strong>5.93</strong>, லக்னோ <strong>4.75</strong>, DEL-4 <strong>1.2</strong>; DED, ISK 3, AMD-2 <strong>NA</strong>. கீழே <strong>டோட்டல் இன்லெட் அண்ட் அவுட்லெட் வாட்டர்</strong> ஒவ்வொரு தளத்தின் ஒட்டுமொத்த இன்லெட், அவுட்லெட்டைக் காட்டுகிறது — DEL-5 <strong>71</strong>, <strong>71.2 KL</strong> வரை ஏறுகிறது.",
          voice: "ஒரு கிலோலிட்டருக்கு ஆற்றல், ஒவ்வொரு தளமும் தன் நீருக்கு எவ்வளவு உழைக்கிறது என்று காட்டுகிறது; DEL-5 பதினொன்று புள்ளி ஏழு எட்டு. கீழே ஒவ்வொரு தளத்தின் ஒட்டுமொத்த இன்லெட், அவுட்லெட்.",
        },
        {
          label: 'இன்வென்டரி', title: 'கையிருப்பு, கடை கடையாக',
          body: "சைட்பாரில் <strong>இன்வென்டரி</strong> பக்கத்தைத் திறக்கவும். டேப்கள் <strong>ஆல் ஸ்டோர்</strong>, ஒவ்வொரு தளத்தின் ஸ்டோர், மற்றும் ஒவ்வொரு தளத்துக்கும் ஒரு அசெட் டேப். <strong>அமேசான் DEL-5</strong>-இல், அமேசான் DEL-5 ஸ்டோரின் ஒவ்வொரு பொருளும் — <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>பாலி</strong> (9.5 Kg), <strong>PAC</strong> (5 Kg), DAP, வெல்லம் (1.9 Kg), HCL (20 Kg), காஸ்டிக், சிட்ரிக் அமிலம் மற்றும் பிற — <strong>கிடைக்கும் கையிருப்பு</strong>, <strong>கடைசி நுகர்வு</strong>, <strong>எதிர்பார்த்த</strong> நுகர்வுக்கு எதிராக <strong>உண்மையான</strong> நுகர்வு காட்டுகிறது. ஒவ்வொன்றிலும் எச்சரிக்கை ஐகான் உள்ளது.",
          voice: "சைட்பாரில் இன்வென்டரியைத் திறக்கவும். DEL-5 டேப் ஒவ்வொரு ரசாயனத்தின் கையிருப்பு, கடைசி பயன்பாடு, எதிர்பார்த்ததற்கு எதிரான உண்மையான நுகர்வைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'டிக்கெட்டுகள், எண்ணி வரிசைப்படுத்தப்பட்டவை',
          body: "சைட்பாரில் <strong>டிக்கெட்டுகள்</strong> பக்கத்தைத் திறக்கவும். அது <strong>48 திறந்த</strong> (2 கிரிட்டிகல், 42 தாமதம், 42 எஸ்கலேட்டட்), <strong>191 மூடிய</strong> டிக்கெட்டுகளை வகை வாரியாக எண்ணுகிறது — ப்ராசஸ், எலக்ட்ரிகல், அட்மின், லேப் மற்றும் பிற. ஒவ்வொரு டிக்கெட்டும் அதன் டேக்குகள் (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), உருவான நேரம், வகை, ஆலையைக் காட்டுகிறது — உதா. DEL-5-இன் <em>ரியாக்டர் ஃபீட் பம்ப் கடந்த ஒரு மணிநேரமாக ஆட்டோ மோடுக்கு வெளியே</em>. <strong>கிரியேட் நியூ டிக்கெட்</strong> மேல் வலதுபுறம்.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறக்கவும். அது எல்லா தளங்களின் திறந்த, மூடிய பிரச்சினைகளை எண்ணுகிறது. ஒவ்வொரு டிக்கெட்டும் அதன் டேக்குகள், ஆலை, எஸ்கலேஷன் நிலையைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "ஒரு டிக்கெட்டைக் கிளிக் செய்து திறக்கவும் — இங்கே லக்னோவின் ஒன்று: அதன் டேக்குகள், <strong>ஆலை</strong>, <strong>பிரச்சினை</strong> (அடைபட்ட UF மெம்ப்ரேன்), <strong>விளக்கம்</strong>, <strong>உபகரணம்</strong>, <strong>வகை</strong>. <strong>ஹிஸ்டரி</strong> ஒவ்வொரு படியையும் பதிவு செய்கிறது, <em>பிரச்சினை எழுந்தது</em> முதல் <em>சிஸ்டம் தானாகத் தீர்த்தது</em> வரை. கருத்து சேர்க்கவும், அல்லது <strong>ரிசால்வ்</strong> செய்யவும்.",
          voice: "எந்த டிக்கெட்டையும் திறந்து பிரச்சினை, உபகரணம், ஒவ்வொரு படியின் வரலாற்றையும் பாருங்கள். அதில் கருத்து சொல்லுங்கள், அல்லது தீர்த்து வையுங்கள்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'ஐந்து ஆலைகள், ஒரே நேரடி கேன்வாஸ்',
          body: "சைட்பாரில் <strong>ஸ்காடாவியூ - அமேசான் வொர்க்ஸ்பேஸ்</strong> பக்கத்தைத் திறக்கவும். அது அமேசான் லக்னோ, <strong>DEL-5</strong>, DEL-4, AMD-2, DED-ஐ ஒரே <strong>LIVE</strong> கேன்வாஸில் காட்டுகிறது. ஒரு நேரத்தைத் தேர்ந்தெடுத்து <strong>பிளே</strong> அழுத்தி மீண்டும் பாருங்கள்; ஒரு ஆலையைக் கிளிக் செய்தால் அதன் செயல்முறை திறக்கும்.",
          voice: "சைட்பாரில் ஸ்காடாவியூ, அமேசான் வொர்க்ஸ்பேஸைத் திறக்கவும். உங்கள் அமேசான் ஆலைகள் ஒரே நேரடி கேன்வாஸில் உள்ளன. DEL-5-ஐக் கிளிக் செய்து அதன் செயல்முறையைத் திறக்கவும்.",
        },
        {
          label: 'செயல்முறை', title: 'DEL-5, தொடக்கம் முதல் முடிவு வரை',
          body: "<strong>அமேசான் DEL-5</strong> ஒரு நேரடி செயல்முறை வரைபடமாகத் திறக்கிறது: பார் ஸ்கிரீன் சேம்பர், ஆயில் அண்ட் கிரீஸ் டிராப், ஈக்வலைசேஷன், அனாக்ஸிக் மற்றும் இரண்டு MBBR டேங்குகள், டியூப் செட்லர், ஃபில்டர் ஃபீட், பிரஷர் சாண்ட் மற்றும் ஆக்டிவேட்டட் கார்பன் ஃபில்டர்கள், சுத்திகரிக்கப்பட்ட நீர் டேங்க், பின் MCF, UF மெம்ப்ரேன், UF ஃபில்டர் அவுட்லெட் டேங்க் — அருகில் ஸ்லட்ஜ் ஹோல்டிங், டோசிங். <strong>குரூப் கன்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong>, <strong>செட் ஆஸ் டிஃபால்ட்</strong>, கீழ் வலதுபுற ஜூம் பயன்படுத்தவும்.",
          voice: "DEL-5 ஒரு நேரடி செயல்முறை வரைபடமாகத் திறக்கிறது, பார் ஸ்கிரீனிலிருந்து MBBR டேங்குகள், ஃபில்டர்கள் வழியாக U F வரை. எந்தக் கோட்டையும் பின்தொடர இழுத்து ஜூம் செய்யவும்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'DEL-5-இன் அனலிட்டிக்ஸ் பக்கம்',
          body: "சைட்பாரில் <strong>அமேசான் DEL-5</strong> → <strong>அமேசான் DEL-5 அனலிட்டிக்ஸ்</strong> திறக்கவும். அது <strong>வாட்டர் குவான்டிட்டி அண்ட் அவைலபிலிட்டி</strong>-இல் திறக்கிறது — இங்கே <strong>கடந்த 7 நாட்கள்</strong>, <strong>நாள்</strong> வாரியாக: <strong>டேங்க் லெவல்ஸ் (%)</strong> (சுத்திகரிக்கப்பட்ட நீர் 67.4-இல்), <strong>100 KLD</strong> திறனுக்கு எதிராக <strong>இன்லெட் அண்ட் அவுட்லெட் ஃப்ளோமீட்டர்</strong> — கடைசி நாள் <strong>48</strong> உள்ளே, <strong>51.36</strong> வெளியே — <strong>இன்லெட் அண்ட் அவுட்லெட் ஃப்ளோ</strong> (1.51, 3.48 KL/hr), <strong>இரிகேஷன் ஃப்ளோ</strong> (3.97).",
          voice: "சைட்பாரில் அமேசான் DEL-5, பின் அதன் அனலிட்டிக்ஸ் பக்கத்தைத் திறக்கவும். அது டேங்க் நிலைகள், நூறு K L D திறனுக்கு எதிரான இன்லெட், அவுட்லெட், இரிகேஷன் ஃப்ளோவில் திறக்கிறது.",
        },
        {
          label: 'டேங்க் நிலைகள்', title: 'வேண்டிய கோடுகளைத் தேர்ந்தெடுங்கள்',
          body: "<strong>டேங்க் லெவல்ஸ்</strong>-ஐ விரிவாக்கி, லெஜண்டைக் கிளிக் செய்து ஒவ்வொரு டேங்கையும் மறைக்கவும் அல்லது காட்டவும். இங்கே <strong>ஈக்வலைசேஷன் டேங்க்</strong> மட்டும்: நவம்பர் 18 அன்று சுமார் <strong>61%</strong> உச்சம், நவம்பர் 23 அன்று சுமார் <strong>35%</strong>-க்கு இறக்கம், <strong>53.28%</strong>-இல் முடிவு. இழுத்து ஜூம் செய்யவும்; <strong>ரீசெட் ஜூம்</strong> திரும்பும்.",
          voice: "எந்த சார்ட்டையும் விரிவாக்கி, லெஜண்டைக் கிளிக் செய்து ஒரு டேங்கை மறைக்கவும் அல்லது காட்டவும். இங்கே ஈக்வலைசேஷன் டேங்க் மட்டும், ஐம்பத்து மூன்று சதவீதத்தில் முடிகிறது.",
        },
        {
          label: 'சார்ட் வகை', title: 'கோடுகள், பார்கள் அல்லது அட்டவணை',
          body: "ஒவ்வொரு சார்ட்டின் மெனுவும் <strong>சூஸ் சார்ட்</strong> திறக்கிறது: அதை <strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong>-ஆக மாற்றவும். இங்கே <strong>டேங்க் லெவல்ஸ்</strong>, <strong>இன்லெட் அண்ட் அவுட்லெட் ஃப்ளோமீட்டர்</strong> பார்களாக உள்ளன, எனவே ஒவ்வொரு நாளின் இன்லெட், அவுட்லெட் அருகருகே. சார்ட்டின் மேல் ஹோவர் செய்தால் <strong>டவுன்லோட்</strong>, <strong>விரிவாக்கம்</strong>, <strong>திருத்தம்</strong>, <strong>தகவல்</strong>.",
          voice: "ஒவ்வொரு சார்ட்டின் மெனுவும் அதை அட்டவணையாக அல்லது பார் கிராஃபாக மாற்றுகிறது. இங்கே டேங்க் நிலைகளும் ஃப்ளோமீட்டரும் தினசரி பார்களாக.",
        },
        {
          label: 'அளவு', title: 'ஒவ்வொரு டேங்கிலும் எவ்வளவு',
          body: "<strong>வாட்டர் வால்யூம் இன் டேங்க்ஸ் (KL)</strong> ஒவ்வொரு டேங்கையும் அதன் அளவுக்கு எதிராகப் பட்டியலிடுகிறது: ஈக்வலைசேஷன் டேங்க் (30 KL) <strong>15.95</strong>, ஸ்லட்ஜ் ஹோல்டிங் டேங்க் (14.7 KL) <strong>3.72</strong>, UF TWT (20 KL) <strong>5.15</strong>, சுத்திகரிக்கப்பட்ட நீர் டேங்க் (20 KL) <strong>13.56</strong>, குளோரின் காண்டாக்ட் டேங்க் (10 KL) <strong>3.83</strong>. டைல்கள் <strong>இன்லெட் ஃப்ளோமீட்டர்</strong> (<strong>539.00 KL</strong>), <strong>அவுட்லெட் ஃப்ளோமீட்டர்</strong> (<strong>510.86</strong>), <strong>இரிகேஷன் அண்ட் UF ஃப்ளோ</strong> — UF நீர் <strong>0.00</strong>, இரண்டாவது ஸ்லைடில் இரிகேஷன் <strong>499.50</strong>.",
          voice: "வாட்டர் வால்யூம் ஒவ்வொரு டேங்கும் தன் அளவுக்கு எதிராக எவ்வளவு வைத்திருக்கிறது என்று காட்டுகிறது. டைல்கள் இன்லெட், அவுட்லெட் ஃப்ளோமீட்டர் மொத்தங்களைச் சேர்க்கின்றன, ஐந்நூற்று முப்பத்தொன்பது, ஐந்நூற்றுப் பத்து K L.",
        },
        {
          label: 'தரம்', title: 'குறிப்புக்கு எதிராகத் தரம்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர் குவாலிட்டி</strong> <strong>சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி</strong>-ஐ அதன் <strong>&lt; 5 NTU</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது: வாரம் முழுவதும் பச்சையில், <strong>4.73</strong>-இல் முடிவு. ஈக்வலைசேஷன் டேங்க் pH, TDS, சுத்திகரிக்கப்பட்ட நீர் pH, TDS டைல்கள் <strong>நோ டேட்டா அவைலபிள்</strong> காட்டுகின்றன.",
          voice: "சுத்திகரிக்கப்பட்ட நீர் டர்பிடிட்டி வாரம் முழுவதும் ஐந்து என்ற வரம்புக்குள், நான்கு புள்ளி ஏழு மூன்றில் முடிகிறது. p H, T D S டைல்களில் தரவு இல்லை.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியல் ஒரே பார்வையில்',
          body: "<strong>பயலாஜிகல் ப்ராசஸ் ஹெல்த்</strong> <strong>ஏரேஷன் டேங்க் DO</strong>-ஐ அதன் <strong>2–4 ppm</strong> குறிப்புக்கு எதிராகக் காட்டுகிறது — இங்கே <strong>1.47</strong>, பட்டைக்குக் கீழே — அருகில் <strong>ப்ளோயர் VFD ஃப்ரீக்வென்சி</strong> (<strong>45 Hz</strong>), <strong>ஏரேஷன் டேங்க் SV30</strong> (அளவீடுகள் இல்லை), <strong>ஏர் டிமாண்ட்</strong> (<strong>0</strong>). கீழே <strong>ஸ்லட்ஜ் ஜெனரேஷன்</strong> <strong>35,400</strong>-இல் சமமாக உள்ளது, <strong>ஏரேஷன் டேங்க் pH</strong> டைலில் தரவு இல்லை.",
          voice: "உயிரியல், ஏரேஷன் D O-வை இரண்டு முதல் நான்கு p p m குறிப்புக்கு எதிராகக் காட்டுகிறது, இங்கே ஒன்று புள்ளி நான்கு ஏழு, அருகில் ப்ளோயர் ஃப்ரீக்வென்சி, S V முப்பது, ஏர் டிமாண்ட்.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், ஒரு KL-க்கு அதன் செலவு',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன் (KW)</strong> ஒவ்வொரு நாளின் ஆற்றலைக் காட்டுகிறது — பெரும்பாலான நாட்கள் சுமார் <strong>280</strong>, நவம்பர் 24 அன்று <strong>190.69</strong>. டைல்கள் <strong>எனர்ஜி பெர் KL</strong> <strong>4.04</strong>, வாரத்தின் மொத்த <strong>எனர்ஜி கன்சம்ப்ஷன்</strong> <strong>2176.88</strong> தருகின்றன.",
          voice: "எனர்ஜி கன்சம்ப்ஷன் ஒவ்வொரு நாளின் பயன்பாட்டைக் காட்டுகிறது. டைல்கள் ஒரு கிலோலிட்டருக்கு நான்கு புள்ளி பூஜ்யம் நான்கு, வாரத்தின் மொத்தம் தருகின்றன.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு பம்ப், ஒவ்வொரு மணிநேரம்',
          body: "<strong>எக்விப்மென்ட் பெர்ஃபார்மன்ஸ் அண்ட் மெயின்டனன்ஸ்</strong> <strong>எக்விப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong>-இல் தொடங்குகிறது — ரியாக்டர் ஃபீட் பம்ப்-1 <strong>136.15</strong>, பம்ப்-2 <strong>21.07</strong>, ப்ளோயர்-1 <strong>0.18</strong>, ப்ளோயர்-2 <strong>160.85</strong>, ஸ்லட்ஜ் ரீசர்குலேஷன் பம்புகள் 1–3 ஒவ்வொன்றும் சுமார் <strong>35</strong> — பின் <strong>பார் ஸ்கிரீன் லெவல்ஸ்</strong>, <strong>ரியாக்டர் ஃபீட் பம்புகள்</strong>, <strong>ப்ளோயர்கள்</strong> ஆன்/ஆஃப் சார்ட்டுகள்: ப்ளோயர்-2 <strong>1</strong>, ப்ளோயர்-1 <strong>0</strong>.",
          voice: "உபகரணம் ஒவ்வொரு இயந்திரத்தின் இயங்கும் மணிநேரங்களைக் காட்டுகிறது, பின் ஆன் ஆஃப் சார்ட்டுகள். இங்கே ப்ளோயர் இரண்டு வாரம் முழுவதும் இயங்கியது, ப்ளோயர் ஒன்று நின்றிருந்தது.",
        },
        {
          label: 'அழுத்தம்', title: 'ஃபில்டர்கள், அழுத்தம், UF',
          body: "மேலும் கீழே, <strong>டெல்டா பிரஷர்</strong> அதன் <strong>&lt; 0.75 பார்</strong> குறிப்புக்குள் இருந்து <strong>0.3</strong>-இல் முடிகிறது; <strong>UF பிரஷர்</strong> (குறிப்பு 1.5–5 பார்) அளவீடுகள் இல்லை; <strong>UF ஃபீட் பம்புகள்</strong>, <strong>UF பேக்வாஷ் பம்புகள்</strong> <strong>0</strong>. பின் <strong>சோலனாய்டு வால்வு</strong>, <strong>இரிகேஷன் பம்புகள்</strong>, <strong>UV சிஸ்டம்</strong>, <strong>சென்ட்ரிஃபியூஜ்</strong> சார்ட்டுகள்.",
          voice: "டெல்டா பிரஷர் அதன் குறிப்புக்குள் உள்ளது. U F பிரஷரில் அளவீடுகள் இல்லை, U F ஃபீட், பேக்வாஷ் பம்புகள் பூஜ்யம் காட்டுகின்றன.",
        },
        {
          label: 'ட்ரிப்', title: 'ஆட்டோ, மேனுவல், ட்ரிப்',
          body: "<strong>சென்ட்ரிஃபியூஜ் ஃபீட் பம்ப்</strong> முழுவதும் <strong>1</strong> காட்டுகிறது. <strong>ஆட்டோ மேனுவல் ஸ்டேட்டஸ் (1 = ஆட்டோ)</strong> ஒவ்வொரு ரியாக்டர் ஃபீட், ஃபில்டர் ஃபீட், ஸ்லட்ஜ் ரீசர்குலேஷன், UF பம்ப், ப்ளோயர்கள், அனாக்ஸிக் மிக்சரைப் பின்தொடர்கிறது, <strong>ட்ரிப் ஸ்டேட்டஸ் (1 = ட்ரிப்)</strong> அனைத்துக்கும் <strong>0</strong> — இந்தக் காலத்தில் ட்ரிப் இல்லை.",
          voice: "ஆட்டோ மேனுவல் ஸ்டேட்டஸ் எந்த உபகரணம் ஆட்டோவில் இயங்கியது என்று காட்டுகிறது. ட்ரிப் ஸ்டேட்டஸ் ஒவ்வொரு பம்புக்கும் ப்ளோயருக்கும் பூஜ்யம், இந்த வாரம் ட்ரிப் இல்லை.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்தத் தெளிவும்',
          body: "ரேஞ்ச் பிக்கரில் <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை அல்லது <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி ஒரு நேர இடைவெளியை மீண்டும் பயன்படுத்த <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>. <strong>கிரானுலாரிட்டி</strong> காலத்தைப் பின்தொடர்கிறது — ஒரு வாரத்துக்கு மணிநேரம் அல்லது நாள், <strong>கடந்த 3 மாதங்கள்</strong>-க்கு <strong>வாரம்</strong> அல்லது <strong>மாதம்</strong> (இங்கே ஆகஸ்ட் 1 – நவம்பர் 24). <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு சார்ட்டையும் மீண்டும் வரைகிறது, <strong>சேவ் கரண்ட் வியூ</strong> — <strong>சேவ்</strong> அல்லது <strong>சேவ் ஆஸ்</strong> — அதைச் சேமிக்கிறது.",
          voice: "ஒரு முன்னமைவு அல்லது கஸ்டம் தேதிகளைத் தேர்ந்தெடுத்து, கிரானுலாரிட்டியைத் தேர்ந்தெடுத்து, அப்ளை செய்யவும். சேவ் கரண்ட் வியூ அடுத்த முறைக்கு அதைச் சேமிக்கிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஒவ்வொரு அமேசான் தளத்தையும் ஒப்பிட <strong>டாஷ்போர்டு</strong>. கவனிக்க வேண்டியவற்றுக்கு <strong>டிக்கெட்டுகள்</strong>. DEL-5-இன் ரசாயனங்களுக்கு <strong>இன்வென்டரி</strong>. நேரடி செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>. டேங்குகள், தரம், உயிரியல், ஆற்றல், ஒவ்வொரு பம்புக்கும் <strong>அமேசான் DEL-5 அனலிட்டிக்ஸ்</strong>. ஒவ்வொரு பக்கமும் சைட்பாரில் ஒரு கிளிக் தூரத்தில் — மேல் இடதுபுற <strong>மெனு ஐகான்</strong>-இலிருந்து திறக்கவும்.",
          voice: "தளங்களை ஒப்பிட டாஷ்போர்டு, கவனிக்க வேண்டியவற்றுக்கு டிக்கெட்டுகள், கையிருப்புக்கு இன்வென்டரி, நேரடியாக ஸ்காடாவியூ, விவரங்களுக்கு DEL-5 அனலிட்டிக்ஸ். இவை அனைத்தும் சைட்பாரில் உள்ளன.",
        },
      ],
    },
    mr: {
      title: 'अमेझॉन DEL-5,<br><em>संपूर्ण चित्रात तुमचा प्लांट.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — अमेझॉन डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि अमेझॉन DEL-5 चे अ‍ॅनालिटिक्स पेज — आणि त्यांच्यामध्ये कसे जायचे.',
      chapter: 'डेमो · अमेझॉन DEL-5',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'प्रत्येक पेज, एका मेन्यूवर',
          body: "सगळे काही <strong>साइडबार</strong>मधून सुरू होते. वर डावीकडील <strong>मेन्यू आयकॉन</strong> साइड नेव्हिगेशन उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू - अमेझॉन वर्कस्पेस</strong>, आणि प्रत्येक साइटची एक एंट्री — अमेझॉन लखनौ, DED, <strong>DEL-5</strong>, DEL-2, DEL-4, ISK 3, AMD-2 आणि MBOX. <strong>अमेझॉन DEL-5</strong> उघडा, त्याच्या <strong>मेंटेनन्स</strong> आणि <strong>अमेझॉन DEL-5 अ‍ॅनालिटिक्स</strong> पेजसाठी.",
          voice: "सगळे काही साइडबारमधून सुरू होते, वर डावीकडील मेन्यू आयकॉनमधून. तो डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि प्रत्येक अमेझॉन साइटची एंट्री उघडतो. मेंटेनन्स आणि अ‍ॅनालिटिक्ससाठी अमेझॉन DEL-5 उघडा.",
        },
        {
          label: 'नियंत्रणे', title: 'प्रत्येक पेज चालवणारी नियंत्रणे',
          body: "प्रत्येक पेजवर एकच बार आहे: <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong> किंवा <strong>दिवस</strong>), <strong>आज</strong> किंवा <strong>मागील 7 दिवस</strong> असा ठरलेला कालावधी, आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — हे मिळून खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>AI इनसाइट्स</strong> बटण, <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख कालावधी सर्व विजेट चालवतात. AI इनसाइट्स, रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'नकाशा', title: 'एका नकाशावर प्रत्येक साइट',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. तो मागील 24 तासांसाठी <strong>युनिफाइड- ड्रॅग अँड ड्रॉप पेज</strong>वर उघडतो: प्रत्येक अमेझॉन साइट तिच्या <strong>टर्बिडिटी</strong> रीडिंगसह दाखवणारा <strong>मॅप विजेट</strong>, आणि शेजारी <strong>मॅन्युअल तिकिटे</strong>. इथली प्रत्येक तिकीट अमेझॉन DEL-5 ची आहे — <em>EQT टँक लेव्हल जास्त आहे (90% गाठले)</em>, क्लोरीन कॉन्टॅक्ट टँक लेव्हल जास्त, ब्लोअर आणि रिअ‍ॅक्टर फीड पंप ऑटो मोडबाहेर, ACF आणि MGF इनलेट प्रेशर जास्त.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. तो प्रत्येक अमेझॉन साइटच्या नकाशावर उघडतो, शेजारी मॅन्युअल तिकिटे — इथे सगळी DEL-5 वर नोंदलेली.",
        },
        {
          label: 'कार्यक्षमता', title: 'प्लांट कार्यक्षमता, साइटनुसार',
          body: "<strong>प्लांट एफिशियन्सी</strong> प्रत्येक साइटला एक गेज देते: अमेझॉन लखनौ <strong>82.88</strong> (<strong>20%</strong> घट), DEL-2 <strong>31.62</strong>, DEL-4 <strong>594.57</strong>; AMD-2 आणि ISK 3 <strong>NA</strong> दाखवतात. या ओळीत <strong>अमेझॉन DEL-5</strong> चा गेज नाही. कोणत्याही कार्डवर होव्हर करा — डाउनलोड, एडिट आणि माहिती.",
          voice: "प्लांट एफिशियन्सी प्रत्येक साइटला एक गेज देते. लखनौ ब्याऐंशी पूर्णांक आठ आठ दाखवतो; या ओळीत DEL-5 चा गेज नाही.",
        },
        {
          label: 'पाणी', title: 'येणारे पाणी, जाणारे पाणी',
          body: "<strong>इनलेट आणि आउटलेट वॉटर</strong> प्रत्येक साइटचे KL आणि मागील कालावधीपासूनचा बदल दाखवते: <strong>अमेझॉन DEL-5</strong> मध्ये <strong>71 KL</strong> आले (<strong>20%</strong> वाढ) आणि <strong>71.2 KL</strong> गेले (<strong>9%</strong> वाढ). लखनौ इनलेट <strong>58.6</strong>, MBOX <strong>43.45</strong> इन आणि <strong>39.68</strong> आउट; ISK 3 आणि AMD-2 <strong>0</strong> दाखवतात.",
          voice: "इनलेट आणि आउटलेट कार्ड प्रत्येक साइटचे प्रमाण आणि त्यातला बदल दाखवतात. DEL-5 मध्ये एकाहत्तर K L आले आणि एकाहत्तर पूर्णांक दोन गेले, दोन्ही आदल्या दिवसापेक्षा जास्त.",
        },
        {
          label: 'टर्बिडिटी', title: 'बँडसमोर टर्बिडिटी',
          body: "<strong>टर्बिडिटी</strong> प्रत्येक साइटची ट्रीटेड-वॉटर टर्बिडिटी (TWT-TUR) दाखवते, स्वीकार्य बँडमध्ये <strong>हिरवी</strong> आणि बाहेर <strong>लाल</strong>. <strong>अमेझॉन DEL-5</strong> हिरव्यातच राहतो आणि <strong>4.6 NTU</strong> वर येतो; DEL-4 लालमध्ये <strong>123.8</strong> वर संपतो. कोणत्याही चार्टवर होव्हर करा — डाउनलोड, एक्सपँड, चार्ट प्रकार, एडिट आणि माहिती.",
          voice: "टर्बिडिटी चार्ट बँडमध्ये हिरवे आणि बाहेर लाल आहेत. DEL-5 हिरव्यातच राहतो, चार पूर्णांक सहा N T U वर संपतो.",
        },
        {
          label: 'DO', title: 'एरेशन DO, प्रत्येक साइट',
          body: "<strong>एरेशन DO</strong> प्रत्येक साइटचा विरघळलेला ऑक्सिजन शेजारी-शेजारी ठेवतो: <strong>अमेझॉन DEL-5</strong> <strong>1.4 ppm</strong>, DEL-4 <strong>1.66</strong>, MBOX <strong>1.47</strong>, AMD-2 <strong>1.45</strong>, लखनौ <strong>0.1</strong> आणि DEL-2 <strong>9.68</strong>; DED आणि ISK 3 <strong>NA</strong> दाखवतात.",
          voice: "एरेशन D O प्रत्येक साइट शेजारी-शेजारी ठेवतो. DEL-5 एक पूर्णांक चार p p m दाखवतो.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, साइटनुसार',
          body: "<strong>टोटल एनर्जी कन्झम्प्शन</strong> प्रत्येक साइटचे kWh आणि बदल देते: लखनौ <strong>278.2</strong>, <strong>अमेझॉन DEL-5</strong> <strong>276 kWh</strong>, <strong>3%</strong> घट, MBOX <strong>137.19</strong>, AMD-2 <strong>70.7</strong>, DEL-4 <strong>32</strong>, DEL-2 <strong>2.54</strong>; ISK 3 NA आणि DED 0 दाखवतात.",
          voice: "टोटल एनर्जी प्रत्येक साइटचा वापर दाखवते. DEL-5 ने दोनशे शहात्तर किलोवॅट तास वापरले, तीन टक्के कमी.",
        },
        {
          label: 'प्रति KL', title: 'प्रति किलोलिटर ऊर्जा',
          body: "<strong>एनर्जी पर (KL)</strong> ऊर्जेला प्रक्रिया केलेल्या पाण्याने भागते: <strong>अमेझॉन DEL-5</strong> <strong>11.78</strong>, MBOX <strong>5.93</strong>, लखनौ <strong>4.75</strong>, DEL-4 <strong>1.2</strong>; DED, ISK 3 आणि AMD-2 <strong>NA</strong> दाखवतात. खाली <strong>टोटल इनलेट आणि आउटलेट वॉटर</strong> प्रत्येक साइटचे एकत्रित इनलेट आणि आउटलेट दाखवते — DEL-5 <strong>71</strong> आणि <strong>71.2 KL</strong> पर्यंत चढतो.",
          voice: "प्रति किलोलिटर ऊर्जा दाखवते की प्रत्येक साइट आपल्या पाण्यासाठी किती मेहनत घेते; DEL-5 अकरा पूर्णांक सात आठ दाखवतो. खाली प्रत्येक साइटचे एकत्रित इनलेट आणि आउटलेट.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'साठा, स्टोअरनुसार',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. टॅबमध्ये <strong>ऑल स्टोअर</strong> आणि प्रत्येक साइटचे स्टोअर आहे, तसेच प्रत्येक साइटचा एक अ‍ॅसेट टॅब. <strong>अमेझॉन DEL-5</strong> वर, अमेझॉन DEL-5 स्टोअरमधील प्रत्येक वस्तू — <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>पॉली</strong> (9.5 Kg), <strong>PAC</strong> (5 Kg), DAP, गूळ (1.9 Kg), HCL (20 Kg), कॉस्टिक, सायट्रिक अ‍ॅसिड आणि इतर — <strong>उपलब्ध साठा</strong>, <strong>मागील वापर</strong>, आणि <strong>अपेक्षित</strong> वापरासमोर <strong>प्रत्यक्ष</strong> वापर दाखवते. प्रत्येकावर इशारा आयकॉन आहे.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. DEL-5 टॅब प्रत्येक केमिकलचा साठा, मागील वापर, आणि अपेक्षितासमोर प्रत्यक्ष वापर दाखवतो.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. ते <strong>48 उघडी</strong> (2 क्रिटिकल, 42 ओव्हरड्यू, 42 एस्केलेटेड) आणि <strong>191 बंद</strong> तिकिटे मोजते, प्रकारानुसार — प्रोसेस, इलेक्ट्रिकल, अ‍ॅडमिन, लॅब आणि इतर. प्रत्येक तिकीट त्याचे टॅग (<em>normal</em>, <em>automatic</em>, <em>overdue</em>, <em>Escalation Level 2</em>), तयार झाल्याची वेळ, प्रकार आणि प्लांट दाखवते — जसे DEL-5 चे <em>रिअ‍ॅक्टर फीड पंप मागील एक तासापासून ऑटो मोडबाहेर आहे</em>. <strong>क्रिएट न्यू तिकीट</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. ते सर्व साइट्सचे उघडे आणि बंद मुद्दे मोजते. प्रत्येक तिकीट त्याचे टॅग, प्लांट आणि एस्केलेशन लेव्हल दाखवते.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची पूर्ण कहाणी',
          body: "तिकिटावर क्लिक करून ते उघडा — इथे लखनौचे एक: त्याचे टॅग, <strong>प्लांट</strong>, <strong>समस्या</strong> (चोक झालेली UF मेम्ब्रेन), <strong>वर्णन</strong>, <strong>उपकरण</strong> आणि <strong>प्रकार</strong>. <strong>हिस्ट्री</strong> प्रत्येक टप्पा नोंदवते, <em>समस्या उद्भवली</em> पासून <em>सिस्टमने आपोआप सोडवले</em> पर्यंत. कमेंट जोडा, किंवा <strong>रिझॉल्व्ह</strong> करा.",
          voice: "कोणतेही तिकीट उघडून समस्या, उपकरण आणि प्रत्येक टप्प्याचा इतिहास पाहा. त्यावर कमेंट करा, किंवा ते सोडवा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'पाच प्लांट, एक लाइव्ह कॅनव्हास',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू - अमेझॉन वर्कस्पेस</strong> उघडा. ते अमेझॉन लखनौ, <strong>DEL-5</strong>, DEL-4, AMD-2 आणि DED एका <strong>लाइव्ह</strong> कॅनव्हासवर दाखवते. वेळ निवडा आणि <strong>प्ले</strong> दाबून पुन्हा पाहा; प्लांटवर क्लिक करून त्याची प्रक्रिया उघडा.",
          voice: "साइडबारमधून स्काडाव्ह्यू, अमेझॉन वर्कस्पेस उघडा. तुमचे अमेझॉन प्लांट एका लाइव्ह कॅनव्हासवर आहेत. DEL-5 वर क्लिक करून त्याची प्रक्रिया उघडा.",
        },
        {
          label: 'प्रक्रिया', title: 'DEL-5, सुरुवातीपासून शेवटपर्यंत',
          body: "<strong>अमेझॉन DEL-5</strong> लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो: बार स्क्रीन चेंबर आणि ऑइल अँड ग्रीस ट्रॅप, इक्वलायझेशन, अ‍ॅनॉक्सिक आणि दोन MBBR टँक, ट्यूब सेटलर, फिल्टर फीड, प्रेशर सँड आणि अ‍ॅक्टिव्हेटेड कार्बन फिल्टर, ट्रीटेड वॉटर टँक, मग MCF, UF मेम्ब्रेन आणि UF फिल्टर आउटलेट टँक — शेजारी स्लज होल्डिंग आणि डोसिंग. <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong>, <strong>सेट अ‍ॅज डिफॉल्ट</strong> आणि खाली उजवीकडील झूम वापरा.",
          voice: "DEL-5 लाइव्ह प्रोसेस डायग्राम म्हणून उघडतो, बार स्क्रीनपासून MBBR टँक आणि फिल्टरमधून U F पर्यंत. कोणतीही लाइन पाहण्यासाठी ड्रॅग आणि झूम करा.",
        },
        {
          label: 'अ‍ॅनालिटिक्स', title: 'DEL-5 चे अ‍ॅनालिटिक्स पेज',
          body: "साइडबारमधून <strong>अमेझॉन DEL-5</strong> → <strong>अमेझॉन DEL-5 अ‍ॅनालिटिक्स</strong> उघडा. ते <strong>वॉटर क्वांटिटी अँड अव्हेलेबिलिटी</strong>वर उघडते — इथे <strong>मागील 7 दिवस</strong>, <strong>दिवसां</strong>नुसार: <strong>टँक लेव्हल (%)</strong> (ट्रीटेड वॉटर 67.4 वर), <strong>100 KLD</strong> क्षमतेसमोर <strong>इनलेट आणि आउटलेट फ्लोमीटर</strong> — शेवटच्या दिवशी <strong>48</strong> इन आणि <strong>51.36</strong> आउट — <strong>इनलेट आणि आउटलेट फ्लो</strong> (1.51 आणि 3.48 KL/hr) आणि <strong>इरिगेशन फ्लो</strong> (3.97).",
          voice: "साइडबारमधून अमेझॉन DEL-5, मग त्याचे अ‍ॅनालिटिक्स पेज उघडा. ते टँक लेव्हल, शंभर K L D क्षमतेसमोर इनलेट आणि आउटलेट, आणि इरिगेशन फ्लोवर उघडते.",
        },
        {
          label: 'टँक लेव्हल', title: 'हव्या त्या रेषा निवडा',
          body: "<strong>टँक लेव्हल</strong> मोठा करा आणि लेजेंडवर क्लिक करून प्रत्येक टँक लपवा किंवा दाखवा. इथे फक्त <strong>इक्वलायझेशन टँक</strong> सुरू आहे: 18 नोव्हेंबरला सुमारे <strong>61%</strong> पर्यंत जातो, 23 नोव्हेंबरला सुमारे <strong>35%</strong> पर्यंत उतरतो आणि <strong>53.28%</strong> वर संपतो. ड्रॅग करून झूम करा; <strong>रीसेट झूम</strong>ने परत या.",
          voice: "कोणताही चार्ट मोठा करा आणि लेजेंडवर क्लिक करून टँक लपवा किंवा दाखवा. इथे फक्त इक्वलायझेशन टँक उरला आहे, त्रेपन्न टक्क्यांवर संपतो.",
        },
        {
          label: 'चार्ट प्रकार', title: 'रेषा, बार किंवा टेबल',
          body: "प्रत्येक चार्टचा मेन्यू <strong>चूज चार्ट</strong> उघडतो: तो <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्ये बदला. इथे <strong>टँक लेव्हल</strong> आणि <strong>इनलेट आणि आउटलेट फ्लोमीटर</strong> बारमध्ये आहेत, त्यामुळे प्रत्येक दिवसाचे इनलेट आणि आउटलेट शेजारी-शेजारी दिसतात. चार्टवर होव्हर करा — <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>एडिट</strong> आणि <strong>माहिती</strong>.",
          voice: "प्रत्येक चार्टचा मेन्यू तो टेबल किंवा बार ग्राफमध्ये बदलतो. इथे टँक लेव्हल आणि फ्लोमीटर रोजच्या बारमध्ये दिसत आहेत.",
        },
        {
          label: 'आकारमान', title: 'प्रत्येक टँकमध्ये किती',
          body: "<strong>वॉटर व्हॉल्यूम इन टँक्स (KL)</strong> प्रत्येक टँक त्याच्या आकारासमोर दाखवते: इक्वलायझेशन टँक (30 KL) <strong>15.95</strong>, स्लज होल्डिंग टँक (14.7 KL) <strong>3.72</strong>, UF TWT (20 KL) <strong>5.15</strong>, ट्रीटेड वॉटर टँक (20 KL) <strong>13.56</strong>, क्लोरीन कॉन्टॅक्ट टँक (10 KL) <strong>3.83</strong>. टाइल्समध्ये <strong>इनलेट फ्लोमीटर</strong> (<strong>539.00 KL</strong>), <strong>आउटलेट फ्लोमीटर</strong> (<strong>510.86</strong>) आणि <strong>इरिगेशन आणि UF फ्लो</strong> — UF वॉटर <strong>0.00</strong>, दुसऱ्या स्लाइडवर इरिगेशन <strong>499.50</strong>.",
          voice: "वॉटर व्हॉल्यूम प्रत्येक टँकमध्ये किती पाणी आहे ते त्याच्या आकारासमोर दाखवते. टाइल्स इनलेट आणि आउटलेट फ्लोमीटरची एकूण बेरीज देतात, पाचशे एकोणचाळीस आणि पाचशे दहा K L.",
        },
        {
          label: 'गुणवत्ता', title: 'संदर्भासमोर गुणवत्ता',
          body: "<strong>इनलेट आणि आउटलेट वॉटर क्वालिटी</strong> <strong>ट्रीटेड वॉटर टर्बिडिटी</strong> तिच्या <strong>&lt; 5 NTU</strong> संदर्भासमोर दाखवते: संपूर्ण आठवडा हिरव्यात, <strong>4.73</strong> वर संपते. इक्वलायझेशन टँक pH आणि TDS, आणि ट्रीटेड वॉटर pH आणि TDS च्या टाइल्स <strong>नो डेटा अव्हेलेबल</strong> दाखवतात.",
          voice: "ट्रीटेड वॉटर टर्बिडिटी संपूर्ण आठवडा पाचच्या मर्यादेत राहते, चार पूर्णांक सात तीन वर संपते. p H आणि T D S टाइल्समध्ये डेटा नाही.",
        },
        {
          label: 'जीवशास्त्र', title: 'जीवशास्त्र एका नजरेत',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टँक DO</strong> त्याच्या <strong>2–4 ppm</strong> संदर्भासमोर दाखवते — इथे <strong>1.47</strong>, बँडच्या खाली — शेजारी <strong>ब्लोअरची VFD फ्रिक्वेन्सी</strong> (<strong>45 Hz</strong>), <strong>एरेशन टँक SV30</strong> (रीडिंग नाही) आणि <strong>एअर डिमांड</strong> (<strong>0</strong>). खाली <strong>स्लज जनरेशन</strong> <strong>35,400</strong> वर सपाट आहे आणि <strong>एरेशन टँक pH</strong> टाइलमध्ये डेटा नाही.",
          voice: "जीवशास्त्र एरेशन D O दोन ते चार p p m संदर्भासमोर दाखवते, इथे एक पूर्णांक चार सात, शेजारी ब्लोअर फ्रिक्वेन्सी, S V तीस आणि एअर डिमांड.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL तिचा खर्च',
          body: "<strong>एनर्जी कन्झम्प्शन (KW)</strong> प्रत्येक दिवसाची ऊर्जा दाखवते — बहुतेक दिवस सुमारे <strong>280</strong>, 24 नोव्हेंबरला <strong>190.69</strong>. टाइल्स <strong>एनर्जी पर KL</strong> <strong>4.04</strong> आणि आठवड्याचा एकूण <strong>एनर्जी कन्झम्प्शन</strong> <strong>2176.88</strong> देतात.",
          voice: "एनर्जी कन्झम्प्शन प्रत्येक दिवसाचा वापर दाखवते. टाइल्स प्रति किलोलिटर चार पूर्णांक शून्य चार, आणि आठवड्याची एकूण बेरीज देतात.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप, प्रत्येक तास',
          body: "<strong>इक्विपमेंट परफॉर्मन्स अँड मेंटेनन्स</strong> <strong>इक्विपमेंट रनिंग अवर्स</strong>ने सुरू होते — रिअ‍ॅक्टर फीड पंप-1 <strong>136.15</strong>, पंप-2 <strong>21.07</strong>, ब्लोअर-1 <strong>0.18</strong>, ब्लोअर-2 <strong>160.85</strong>, स्लज रीसर्क्युलेशन पंप 1–3 प्रत्येकी सुमारे <strong>35</strong> — मग <strong>बार स्क्रीन लेव्हल</strong>, <strong>रिअ‍ॅक्टर फीड पंप</strong> आणि <strong>ब्लोअर</strong>चे ऑन/ऑफ चार्ट: ब्लोअर-2 <strong>1</strong> वर, ब्लोअर-1 <strong>0</strong> वर.",
          voice: "उपकरणे प्रत्येक मशीनचे रनिंग अवर्स दाखवतात, मग ऑन ऑफ चार्ट. इथे ब्लोअर दोन संपूर्ण आठवडा चालला आणि ब्लोअर एक बंद राहिला.",
        },
        {
          label: 'प्रेशर', title: 'फिल्टर, प्रेशर आणि UF',
          body: "पुढे खाली, <strong>डेल्टा प्रेशर</strong> त्याच्या <strong>&lt; 0.75 बार</strong> संदर्भात राहतो, <strong>0.3</strong> वर संपतो; <strong>UF प्रेशर</strong> (संदर्भ 1.5–5 बार) मध्ये रीडिंग नाही; <strong>UF फीड पंप</strong> आणि <strong>UF बॅकवॉश पंप</strong> <strong>0</strong> दाखवतात. मग <strong>सोलेनॉइड व्हॉल्व्ह</strong>, <strong>इरिगेशन पंप</strong>, <strong>UV सिस्टम</strong> आणि <strong>सेंट्रिफ्यूज</strong>चे चार्ट.",
          voice: "डेल्टा प्रेशर त्याच्या संदर्भात राहतो. U F प्रेशरमध्ये रीडिंग नाही, आणि U F फीड आणि बॅकवॉश पंप शून्य दाखवतात.",
        },
        {
          label: 'ट्रिप', title: 'ऑटो, मॅन्युअल आणि ट्रिप',
          body: "<strong>सेंट्रिफ्यूज फीड पंप</strong> संपूर्ण वेळ <strong>1</strong> दाखवतो. <strong>ऑटो मॅन्युअल स्टेटस (1 = ऑटो)</strong> प्रत्येक रिअ‍ॅक्टर फीड, फिल्टर फीड, स्लज रीसर्क्युलेशन आणि UF पंप, ब्लोअर आणि अ‍ॅनॉक्सिक मिक्सर दाखवतो, आणि <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> सगळ्यांसाठी <strong>0</strong> आहे — या कालावधीत ट्रिप नाही.",
          voice: "ऑटो मॅन्युअल स्टेटस दाखवतो की कोणते उपकरण ऑटोमध्ये चालले. ट्रिप स्टेटस प्रत्येक पंप आणि ब्लोअरसाठी शून्य आहे, या आठवड्यात ट्रिप नाही.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "रेंज पिकरमध्ये <strong>आज</strong> ते <strong>मागील 6 महिने</strong> किंवा <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> आहेत. <strong>ग्रॅन्युलॅरिटी</strong> कालावधीनुसार बदलते — आठवड्यासाठी तास किंवा दिवस, <strong>मागील 3 महिने</strong> साठी <strong>आठवडे</strong> किंवा <strong>महिने</strong> (इथे 1 ऑगस्ट – 24 नोव्हेंबर). <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते, आणि <strong>सेव्ह करंट व्ह्यू</strong> — <strong>सेव्ह</strong> किंवा <strong>सेव्ह अ‍ॅज</strong> — तो जपतो.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा, ग्रॅन्युलॅरिटी निवडा, आणि अप्लाय करा. सेव्ह करंट व्ह्यू तो पुढच्या वेळेसाठी जपतो.",
        },
        {
          label: 'सारांश', title: 'कोणत्या कामासाठी कोणते पेज',
          body: "प्रत्येक अमेझॉन साइटची तुलना करण्यासाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. DEL-5 च्या केमिकलसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रक्रियेसाठी <strong>स्काडाव्ह्यू</strong>. टँक, गुणवत्ता, जीवशास्त्र, ऊर्जा आणि प्रत्येक पंपसाठी <strong>अमेझॉन DEL-5 अ‍ॅनालिटिक्स</strong>. प्रत्येक पेज साइडबारमध्ये एका क्लिकवर आहे — वर डावीकडील <strong>मेन्यू आयकॉन</strong>ने उघडा.",
          voice: "साइट्सची तुलना करण्यासाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी तिकिटे, साठ्यासाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू, आणि तपशिलासाठी DEL-5 अ‍ॅनालिटिक्स. हे सर्व साइडबारमध्ये आहेत.",
        },
      ],
    },
  },
};

export default lesson;
