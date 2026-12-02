import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-adani-airport-ahmedabad-dashboard`;

/**
 * Demo — Adani Airport Ahmedabad (1400 KLD STP, two MBR trains), platform tour.
 * (hidden module-demos)
 *
 * Built from the 5:40 recording uploaded 2026-11-27 (Content Studio job
 * d4fc5739, demo_style=overview, no notes). New demo — no earlier Adani
 * Ahmedabad demo.
 *
 * The recording: Dashboard scrolled top to bottom — Plant Flow Metrics (plant
 * efficiency, inlet / MBR permeate / backwash flow for both phases), Quality
 * Parameters gauges with the threshold popover, Bio Health Track (sludge
 * settling pattern), Energy and Automation Status (energy chart, expanded
 * view, Choose chart → Table / Bar Graph, Equipment Running Hours for both
 * phases), Tickets History → side menu → Inventory → Tickets → ScadaView –
 * Adani workspace → Adani STP process diagram → Adani Ahmedabad Analytics
 * (Plant Summary with OCEMS outlet table, expanded OCEMS chart with tooltip and
 * legend toggling, Primary, Secondary, Tertiary, Sludge Removal and Chemical
 * dosing, Equipment Performance and Automation with an expanded on/off chart,
 * trip / dosing / disinfection status, granularity and range presets, the
 * range picker with 24 Hour, Smart Hours, Last 3 Months and Weeks / Months,
 * Apply Selection).
 *
 * Style: `overview` — one step per page or dashboard section, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground; cross-frame patches on the expanded chart, the workspace
 * illustration and the process diagram; in-frame clones on the widget gutter,
 * the range-picker border and the sludge-flow series). The trip step uses the
 * frame where the pointer sits in the gutter, not on the table text.
 *
 * Judgement calls:
 *  - Controls and Plant Flow Metrics share one frame (same screen, different
 *    spotlight) — the controls bar is only on screen at the top of the page.
 *  - The expanded-chart step uses a frame without the hover tooltip (in the
 *    tooltip frame the pointer sits on its edge); the copy still describes it
 *    (27 Nov 08:48 am, Outlet COD 21.11, Raw).
 *  - Phase-2 secondary widgets mirror Phase-1, so they are named in the
 *    secondary step rather than given their own; the backwash tank is folded
 *    into the tertiary step.
 *  - Dozens of near-identical on/off status charts are covered in two steps
 *    (equipment, then trip / dosing / disinfection).
 *  - Maintenance appears in the menu only (never opened) — named, not shown.
 *  - Equalization tank parameters (manual input) read "No Data Available"
 *    in the window; the copy says so.
 */
const lesson: Lesson = {
  id: 'demo-adani-airport-ahmedabad-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 14,
  estimatedMinutes: 4,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    flow: `${BASE}/flow.jpg`,
    quality: `${BASE}/quality.jpg`,
    bio: `${BASE}/bio.jpg`,
    energy: `${BASE}/energy.jpg`,
    tickethist: `${BASE}/tickethist.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    summary: `${BASE}/summary.jpg`,
    expand: `${BASE}/expand.jpg`,
    primary: `${BASE}/primary.jpg`,
    secondary: `${BASE}/secondary.jpg`,
    tertiary: `${BASE}/tertiary.jpg`,
    sludge: `${BASE}/sludge.jpg`,
    equipment: `${BASE}/equipment.jpg`,
    trip: `${BASE}/trip.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9.3%', left: '0%', width: '15.8%', height: '57%' },
      cursor: [
        { at: 0, x: 5, y: 13.5 },
        { at: 0.15, x: 5, y: 20.4 },
        { at: 0.3, x: 4, y: 27.2 },
        { at: 0.45, x: 6, y: 35.8 },
        { at: 0.6, x: 6, y: 44.2 },
        { at: 0.75, x: 6, y: 51.1 },
        { at: 0.9, x: 7, y: 59.5 },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'flow', caption: 'The controls that drive every widget',
      spotlight: { top: '10.6%', left: '1.9%', width: '96.2%', height: '21.4%' },
      cursor: [
        { at: 0, x: 10.9, y: 26.1 },
        { at: 0.2, x: 46.7, y: 26.1 },
        { at: 0.33, x: 55.2, y: 26.1 },
        { at: 0.46, x: 68.5, y: 26.1 },
        { at: 0.58, x: 85, y: 26.1 },
        { at: 0.7, x: 75.9, y: 14.7 },
        { at: 0.78, x: 80.9, y: 14.7 },
        { at: 0.86, x: 85.9, y: 14.7 },
        { at: 0.92, x: 90.9, y: 14.7 },
        { at: 0.97, x: 95.9, y: 14.7 },
      ],
    },
    // S3 — Plant Flow Metrics
    {
      mode: 'detail', screenshot: 'flow', caption: 'Both phases, flow by flow',
      spotlight: { top: '35.4%', left: '1.9%', width: '63.8%', height: '64.4%' },
      cursor: [
        { at: 0, x: 9.5, y: 57.3 },
        { at: 0.2, x: 25.6, y: 55.6 },
        { at: 0.38, x: 41.9, y: 55.6 },
        { at: 0.55, x: 58, y: 55.6 },
        { at: 0.72, x: 9.5, y: 90.7 },
        { at: 0.88, x: 41.9, y: 90.7 },
      ],
    },
    // S4 — Quality Parameters gauges
    {
      mode: 'detail', screenshot: 'quality', caption: 'Every quality limit, as a gauge',
      spotlight: { top: '12.6%', left: '1.9%', width: '96.2%', height: '75%' },
      cursor: [
        { at: 0, x: 9.5, y: 37.1 },
        { at: 0.14, x: 25.2, y: 37.1 },
        { at: 0.28, x: 41.9, y: 37.1 },
        { at: 0.42, x: 58, y: 37.1 },
        { at: 0.55, x: 74.2, y: 37.1 },
        { at: 0.68, x: 9.5, y: 72.5 },
        { at: 0.8, x: 58, y: 72.2 },
        { at: 0.92, x: 90.5, y: 72.5 },
      ],
    },
    // S5 — Bio Health Track
    {
      mode: 'detail', screenshot: 'bio', caption: 'How the sludge settles',
      spotlight: { top: '22.6%', left: '1.9%', width: '63.8%', height: '67.6%' },
      cursor: [
        { at: 0, x: 6.3, y: 25 },
        { at: 0.18, x: 33.6, y: 25 },
        { at: 0.36, x: 12.9, y: 43.8 },
        { at: 0.52, x: 22.3, y: 81.8 },
        { at: 0.66, x: 39.8, y: 81.8 },
        { at: 0.8, x: 57.5, y: 81.8 },
        { at: 0.92, x: 60.8, y: 25 },
      ],
    },
    // S6 — Energy and Automation Status
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy and running hours',
      spotlight: { top: '18.9%', left: '1.9%', width: '96.2%', height: '68%' },
      cursor: [
        { at: 0, x: 11.7, y: 32.9 },
        { at: 0.2, x: 45.7, y: 40.6 },
        { at: 0.38, x: 23.4, y: 69.1 },
        { at: 0.55, x: 43.5, y: 21.6 },
        { at: 0.72, x: 54.7, y: 54 },
        { at: 0.88, x: 96.5, y: 54 },
      ],
    },
    // S7 — Tickets History widget
    {
      mode: 'detail', screenshot: 'tickethist', caption: 'Recent tickets, on the dashboard',
      spotlight: { top: '37.1%', left: '1.9%', width: '63.8%', height: '62.9%' },
      cursor: [
        { at: 0, x: 15.6, y: 51.4 },
        { at: 0.25, x: 35.7, y: 51.8 },
        { at: 0.45, x: 39.5, y: 62.4 },
        { at: 0.65, x: 49.6, y: 61.2 },
        { at: 0.85, x: 60.9, y: 39.5 },
      ],
    },
    // S8 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Chemicals, stock and consumption',
      spotlight: { top: '9.3%', left: '1.9%', width: '96.2%', height: '81.8%' },
      cursor: [
        { at: 0, x: 5.9, y: 31.9 },
        { at: 0.2, x: 42.2, y: 63.9 },
        { at: 0.4, x: 54.3, y: 63.9 },
        { at: 0.58, x: 79.1, y: 21.9 },
        { at: 0.75, x: 89.7, y: 30.4 },
        { at: 0.9, x: 89.5, y: 94.4 },
      ],
    },
    // S9 — Tickets page
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Open, overdue, escalated',
      spotlight: { top: '18.5%', left: '1.9%', width: '96.2%', height: '80.1%' },
      cursor: [
        { at: 0, x: 13.7, y: 23.6 },
        { at: 0.12, x: 17.5, y: 29 },
        { at: 0.22, x: 22.1, y: 29 },
        { at: 0.34, x: 42.2, y: 23.6 },
        { at: 0.48, x: 68, y: 23.8 },
        { at: 0.62, x: 45.3, y: 42 },
        { at: 0.76, x: 23.4, y: 63.7 },
        { at: 0.9, x: 93.2, y: 14.7 },
      ],
    },
    // S10 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Your plant in ScadaView',
      spotlight: { top: '10.5%', left: '1.9%', width: '96.2%', height: '87.9%' },
      cursor: [
        { at: 0, x: 6.6, y: 14 },
        { at: 0.2, x: 13, y: 14 },
        { at: 0.45, x: 48, y: 55.6 },
        { at: 0.62, x: 45.1, y: 76.9 },
        { at: 0.78, x: 83, y: 14 },
        { at: 0.9, x: 91, y: 14 },
      ],
    },
    // S11 — Adani STP process diagram
    {
      mode: 'detail', screenshot: 'process', caption: 'The whole STP, live',
      spotlight: { top: '15.5%', left: '1.9%', width: '96.2%', height: '82.8%' },
      cursor: [
        { at: 0, x: 7.8, y: 18.5 },
        { at: 0.15, x: 25.8, y: 38.8 },
        { at: 0.3, x: 42.2, y: 39.8 },
        { at: 0.45, x: 57.1, y: 62.1 },
        { at: 0.6, x: 76.2, y: 70.8 },
        { at: 0.74, x: 70.9, y: 18.5 },
        { at: 0.84, x: 79.7, y: 18.5 },
        { at: 0.94, x: 91, y: 83 },
      ],
    },
    // S12 — Analytics: Plant Summary
    {
      mode: 'detail', screenshot: 'summary', caption: 'The plant in one row',
      spotlight: { top: '34.6%', left: '1.9%', width: '95.8%', height: '57.8%' },
      cursor: [
        { at: 0, x: 14.1, y: 59.4 },
        { at: 0.14, x: 14.1, y: 78.8 },
        { at: 0.28, x: 43.8, y: 59.4 },
        { at: 0.42, x: 55.1, y: 55 },
        { at: 0.56, x: 66.4, y: 57.3 },
        { at: 0.7, x: 77.7, y: 57.3 },
        { at: 0.82, x: 89.5, y: 57.3 },
        { at: 0.93, x: 66.4, y: 80.3 },
      ],
    },
    // S13 — expanded OCEMS chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, read any point',
      spotlight: { top: '14.5%', left: '5.1%', width: '90%', height: '70.7%' },
      cursor: [
        { at: 0, x: 20.3, y: 25.3 },
        { at: 0.18, x: 39.1, y: 25.3 },
        { at: 0.38, x: 44.3, y: 48.4 },
        { at: 0.55, x: 66.3, y: 31.2 },
        { at: 0.7, x: 91.8, y: 35.9 },
        { at: 0.85, x: 88.6, y: 17.2 },
        { at: 0.95, x: 94.1, y: 17.2 },
      ],
    },
    // S14 — Primary
    {
      mode: 'detail', screenshot: 'primary', caption: 'Screens and equalization',
      spotlight: { top: '8.4%', left: '1.9%', width: '95.9%', height: '82%' },
      cursor: [
        { at: 0, x: 22.7, y: 38.8 },
        { at: 0.16, x: 45.9, y: 41.3 },
        { at: 0.32, x: 68.4, y: 34.1 },
        { at: 0.48, x: 94, y: 44.7 },
        { at: 0.64, x: 11.7, y: 71.7 },
        { at: 0.8, x: 80.5, y: 84.3 },
        { at: 0.92, x: 92.2, y: 84.3 },
      ],
    },
    // S15 — Secondary
    {
      mode: 'detail', screenshot: 'secondary', caption: 'Biology and the MBR',
      spotlight: { top: '12.6%', left: '1.9%', width: '95.9%', height: '76%' },
      cursor: [
        { at: 0, x: 22.3, y: 41.3 },
        { at: 0.18, x: 46.1, y: 44.9 },
        { at: 0.36, x: 70.3, y: 38.6 },
        { at: 0.54, x: 94.5, y: 40.5 },
        { at: 0.72, x: 23.8, y: 88.7 },
        { at: 0.88, x: 85.9, y: 74.9 },
      ],
    },
    // S16 — Tertiary
    {
      mode: 'detail', screenshot: 'tertiary', caption: 'Polishing and softening',
      spotlight: { top: '10.1%', left: '1.9%', width: '95.9%', height: '79.3%' },
      cursor: [
        { at: 0, x: 22.3, y: 48.2 },
        { at: 0.18, x: 46.5, y: 33.7 },
        { at: 0.36, x: 70.7, y: 36.6 },
        { at: 0.54, x: 94.5, y: 43.8 },
        { at: 0.72, x: 60.5, y: 72.5 },
        { at: 0.88, x: 85.2, y: 72.5 },
      ],
    },
    // S17 — Sludge Removal and Chemical dosing
    {
      mode: 'detail', screenshot: 'sludge', caption: 'Sludge, tank by tank',
      spotlight: { top: '8.4%', left: '1.9%', width: '95.9%', height: '82.6%' },
      cursor: [
        { at: 0, x: 23, y: 40.5 },
        { at: 0.18, x: 46.1, y: 32.5 },
        { at: 0.36, x: 70.7, y: 40.5 },
        { at: 0.54, x: 94.1, y: 30.4 },
        { at: 0.72, x: 7, y: 86.3 },
        { at: 0.88, x: 18.8, y: 84.3 },
      ],
    },
    // S18 — Equipment Performance and Automation
    {
      mode: 'detail', screenshot: 'equipment', caption: 'On or off, machine by machine',
      spotlight: { top: '8.4%', left: '1.9%', width: '95.9%', height: '82.6%' },
      cursor: [
        { at: 0, x: 12.5, y: 32 },
        { at: 0.18, x: 23.4, y: 45 },
        { at: 0.36, x: 37.9, y: 40.5 },
        { at: 0.54, x: 61.7, y: 40.5 },
        { at: 0.72, x: 85.9, y: 30.4 },
        { at: 0.88, x: 60.5, y: 84.3 },
      ],
    },
    // S19 — trip, dosing and disinfection status
    {
      mode: 'detail', screenshot: 'trip', caption: 'Trips, dosing and disinfection',
      spotlight: { top: '28.7%', left: '2.1%', width: '95.7%', height: '50.9%' },
      cursor: [
        { at: 0, x: 13.7, y: 55.6 },
        { at: 0.22, x: 37.5, y: 54.5 },
        { at: 0.44, x: 54.7, y: 35.2 },
        { at: 0.64, x: 71.9, y: 48.1 },
        { at: 0.84, x: 89.8, y: 41.3 },
      ],
    },
    // S20 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6.4%', left: '14.3%', width: '71.7%', height: '84%' },
      cursor: [
        { at: 0, x: 52.6, y: 16.2 },
        { at: 0.12, x: 49, y: 22.8 },
        { at: 0.24, x: 63.7, y: 22.8 },
        { at: 0.36, x: 31.3, y: 31.2 },
        { at: 0.48, x: 18.4, y: 43.3 },
        { at: 0.6, x: 19.1, y: 61.9 },
        { at: 0.7, x: 19.1, y: 68 },
        { at: 0.8, x: 57.6, y: 45.5 },
        { at: 0.92, x: 77.7, y: 85.5 },
      ],
    },
    // S21 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9.3%', left: '0%', width: '15.8%', height: '57%' },
      cursor: [
        { at: 0, x: 5, y: 13.5 },
        { at: 0.15, x: 7, y: 59.5 },
        { at: 0.3, x: 4, y: 27.2 },
        { at: 0.45, x: 5, y: 20.4 },
        { at: 0.6, x: 6, y: 35.8 },
        { at: 0.78, x: 6, y: 51.1 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Adani Airport Ahmedabad,<br><em>1400 KLD on one screen.</em>',
      subtitle:
        'A quick tour of your platform — the dashboard from flow metrics to tickets, then inventory, tickets, ScadaView and the detailed Adani Ahmedabad Analytics page — and how to move between them.',
      chapter: 'Demo · Adani Airport Ahmedabad',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "The <strong>menu icon</strong> opens the side navigation: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Adani workspace</strong>, and under <strong>Adani Ahmedabad</strong>, <strong>Maintenance</strong> and <strong>Adani Ahmedabad Analytics</strong>. This tour starts on the dashboard, then visits each page. The menu icon sits at the top left of every screen; each step below gives the sidebar path to its page.",
          voice: "The menu opens every page — the dashboard, inventory, tickets, ScadaView, and under Adani Ahmedabad, maintenance and the analytics page. Tap the menu icon at the top left to open the sidebar.",
        },
        {
          label: 'Controls', title: 'The controls that drive every widget',
          body: "<strong>Sidebar → Dashboard</strong>. The <strong>Page</strong> selector, <strong>Granularity</strong> (here <strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>edit layout</strong> and <strong>share</strong>.",
          voice: "Open the sidebar and choose Dashboard. The page selector, granularity and date range drive every widget on the page. Refresh, download, settings, layout and share sit top right.",
        },
        {
          label: 'Flow', title: 'Both phases, flow by flow',
          body: "<strong>Plant Flow Metrics</strong> opens the dashboard: <strong>Plant Efficiency</strong> for Phase-1 (<strong>59.82%</strong>), then inlet, MBR permeate and backwash flow for each phase — Phase-1 <strong>380.74</strong>, <strong>227.74</strong> and <strong>93.35 KL</strong>, Phase-2 <strong>234.78</strong>, <strong>182.58</strong> and <strong>60.67 KL</strong>. Each card shows the window it covers.",
          voice: "Plant flow metrics show efficiency, then inlet, permeate and backwash flow for both phases — each card stamped with the window it covers.",
        },
        {
          label: 'Quality', title: 'Every quality limit, as a gauge',
          body: "<strong>Quality Parameters</strong> puts each limit on a gauge — outlet <strong>pH 8.28</strong>, <strong>COD 27.8</strong>, <strong>BOD 10.42</strong> (just above its 10 ppm reference), <strong>TSS 4.99</strong>, anoxic pH, aeration DO, MBR TMP and flux, and outlet ORP. Green is in range; hover a gauge to see its <strong>threshold configuration</strong>.",
          voice: "Quality parameters put every limit on a gauge — pH, COD, BOD, TSS, dissolved oxygen, MBR pressure and ORP. Green means in range.",
        },
        {
          label: 'Biology', title: 'How the sludge settles',
          body: "<strong>Bio Health Track</strong> plots the <strong>Sludge Settling Pattern</strong> of a sample — here <strong>27 November, 8:04 – 9:44 AM</strong> — over 100 minutes, with markers at <strong>30</strong>, <strong>60</strong> and <strong>90</strong> minutes. Step between samples with the arrows; download, expand or edit the widget top right.",
          voice: "Bio health track plots how a sludge sample settles over a hundred minutes, with markers at thirty, sixty and ninety. Step between samples with the arrows.",
        },
        {
          label: 'Energy', title: 'Energy and running hours',
          body: "<strong>Energy and Automation Status</strong>: <strong>Energy Consumption</strong> per phase (Phase-1 <strong>510.22 kWh</strong> in the window), and <strong>Equipment Running Hours</strong> for every machine — oil skimmer and anoxic agitators at <strong>24</strong>, aeration blowers <strong>9.97</strong> and <strong>14.03</strong>, MBR air blowers, permeate pumps — with a second list for Phase-2. Expand any chart, or switch it to a <strong>Table</strong> or <strong>Bar Graph</strong>.",
          voice: "Energy and automation status shows consumption per phase, and running hours for every machine in both phases. Expand any chart, or switch it to a table or bar graph.",
        },
        {
          label: 'History', title: 'Recent tickets, on the dashboard',
          body: "<strong>Tickets History</strong> lists the latest tickets with their priority, plant and type — <em>ORP data is out of range at outlet</em>, <em>OCEMS sensor BOD showing high value</em>, <em>SHT tank level has reached 50%</em>. Add, download or link straight from the widget.",
          voice: "Tickets history lists the latest tickets with their priority and type — like ORP out of range at the outlet, or a high OCEMS reading.",
        },
        {
          label: 'Inventory', title: 'Chemicals, stock and consumption',
          body: "<strong>Sidebar → Inventory</strong>. <strong>Inventory</strong> lists every chemical at Adani Ahmedabad — <strong>Urea</strong>, <strong>Chlorine Balance</strong>, <strong>DAP</strong>, <strong>Citric Acid</strong> (115 kg), <strong>Hypo</strong> (325 kg), <strong>Poly</strong> (40 kg) — with stock available, last consumption, and <strong>actual</strong> against <strong>expected</strong> consumption. A warning icon flags items to restock or record.",
          voice: "From the sidebar, open Inventory. Inventory lists every chemical with its stock, last consumption, and actual against expected use. A warning icon flags what needs attention.",
        },
        {
          label: 'Tickets', title: 'Open, overdue, escalated',
          body: "<strong>Sidebar → Tickets</strong>. <strong>Tickets</strong> counts <strong>6 open</strong> (<strong>5 overdue</strong>, <strong>4 escalated</strong>) and <strong>39 closed</strong>, split by category — process, electrical, admin, lab, DP system, mechanical. Each ticket carries its tags (<em>automatic</em>, <em>overdue</em>, <em>Escalation Level 3</em>), category and time; raise one with <strong>Create New Ticket</strong>.",
          voice: "From the sidebar, open Tickets. Tickets counts what's open, overdue and escalated, split by category. Each ticket carries its tags and time — or create a new one.",
        },
        {
          label: 'ScadaView', title: 'Your plant in ScadaView',
          body: "<strong>Sidebar → ScadaView – Adani workspace</strong>. <strong>ScadaView – Adani workspace</strong> shows your plant as a <strong>LIVE</strong> card — <strong>Adani STP</strong>. Pick a time and press <strong>play</strong> to replay it, or use <strong>Select Page</strong>. Click the card to open the plant.",
          voice: "From the sidebar, open ScadaView. ScadaView shows your plant as a live card. Click it to open the plant, or pick a time and press play to replay.",
        },
        {
          label: 'Process', title: 'The whole STP, live',
          body: "<strong>Adani STP</strong> draws both trains as one <strong>live</strong> process diagram — screens, equalization, anoxic and aeration tanks, MBR, softeners and the soft water tank, with live values on each. Use <strong>Group Control</strong>, <strong>Unit Processes</strong> and <strong>Set as Default</strong>, and zoom bottom right.",
          voice: "The STP diagram shows both trains live, from the screens through the MBR to the soft water tank. Open group control or unit processes, and zoom in.",
        },
        {
          label: 'Analytics', title: 'The plant in one row',
          body: "<strong>Sidebar → Adani Ahmedabad → Adani Ahmedabad Analytics</strong>. <strong>Adani Ahmedabad Analytics</strong> opens on <strong>Default Analytics Page – 1400 KLD</strong>, with the same controls. <strong>Plant Summary</strong>: the <strong>OCEMS</strong> outlet table (COD <strong>32.52</strong>, BOD <strong>12.14</strong>, pH <strong>8.97</strong>, TSS <strong>5.09</strong>), total energy, and tiles for inlet flow, MBR permeate, <strong>energy per KL</strong> (<strong>1.34</strong>), <strong>hydraulic efficiency</strong> (<strong>84.33%</strong>) and soft water.",
          voice: "From the sidebar, open Adani Ahmedabad, then its analytics page. The analytics page opens on the plant summary — the OCEMS outlet table, total energy, and tiles for flow, energy per kilolitre and hydraulic efficiency.",
        },
        {
          label: 'Charts', title: 'Open a chart, read any point',
          body: "Expand a widget to see it full size. Hover for a reading — <em>27 Nov 08:48 am, Outlet COD 21.11, Aggregation Type: Raw</em> — and click a legend entry to hide or show a series. <strong>Reset Zoom</strong> after zooming; <strong>Save Current View</strong> keeps your changes.",
          voice: "Expand any chart, hover for an exact reading, and click the legend to hide or show a series. Save current view keeps your changes.",
        },
        {
          label: 'Primary', title: 'Screens and equalization',
          body: "<strong>Primary</strong>: <strong>Bar Screen-1 Choking Level</strong> (<strong>50%</strong>, reference under 75%), the inlet flow totaliser for each phase, equalization outlet flow and the <strong>equalization tank level</strong>, plus tiles for EQT level (<strong>150.69 cm</strong>) and volume (<strong>113.41 KL</strong>). The manual EQT parameters read <em>No Data</em> in this window.",
          voice: "Primary treatment tracks screen choking, inlet flow for each phase, and the equalization tank's flow, level and volume.",
        },
        {
          label: 'Secondary', title: 'Biology and the MBR',
          body: "<strong>Secondary</strong>: anoxic tank pH, aeration tank <strong>DO</strong>, process air blower frequency, <strong>MBR tank level</strong> (<strong>95.89%</strong>), permeate and backwash flow, and permeate pump frequency — then the same set for Phase-2, with MBR blower frequency, <strong>TMP</strong> and sludge recirculation flow.",
          voice: "Secondary treatment covers the anoxic and aeration tanks, the blowers, the MBR level, permeate flow and pump frequency — for both phases.",
        },
        {
          label: 'Tertiary', title: 'Polishing and softening',
          body: "<strong>Tertiary</strong>: outlet <strong>ORP</strong> for each phase, <strong>expected chlorine dosing</strong>, inlet and outlet pressure of <strong>Softener-1</strong> and <strong>Softener-2</strong>, softener outlet flow, and the irrigation and soft water tank levels. The backwash tank level and its tiles sit just above.",
          voice: "Tertiary treatment shows outlet ORP, chlorine dosing, softener pressures and flow, and the irrigation and soft water tank levels.",
        },
        {
          label: 'Sludge', title: 'Sludge, tank by tank',
          body: "<strong>Sludge Removal and Chemical dosing system</strong>: volute press feed flow and <strong>Sludge Holding Tank</strong> level for each phase — Phase-1 at <strong>90.81%</strong>, Phase-2 at <strong>93.89%</strong> — with tiles for SHT level (<strong>363 cm</strong> against 450) and volume (<strong>17.94 KL</strong>).",
          voice: "The sludge section shows volute press feed flow and how full each sludge holding tank is, in percent, centimetres and kilolitres.",
        },
        {
          label: 'Equipment', title: 'On or off, machine by machine',
          body: "<strong>Equipment Performance and Automation</strong>: <strong>Equipment Running Hours</strong> (auto fine screen <strong>20.4</strong>, transfer pumps to municipal, agitators, blowers), then an on/off chart (<strong>1 = ON</strong>) for every machine — raw water transfer pumps, EQT bypass pumps, auto fine screen, agitators, aeration and MBR blowers — and blower header pressure. Expand any chart to see each switch.",
          voice: "Equipment performance shows running hours, then an on-off chart for every machine — pumps, screens, agitators and blowers.",
        },
        {
          label: 'Status', title: 'Trips, dosing and disinfection',
          body: "Further down: <strong>Disinfection system status</strong>, the <strong>Hypo dosing level switch</strong>, citric acid and hypo dosing, UV and softener valves, and <strong>Trip Status</strong> (<strong>1 = TRIP</strong>) for each pump and screen — all at <strong>0.00</strong> in this window — plus Phase-2 screens and blowers.",
          voice: "Further down are disinfection and dosing status, level switches, and trip status for every pump and screen — no trips in this window.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "Switch <strong>Granularity</strong> between <strong>Hours</strong> and <strong>Days</strong>, or pick a preset — <strong>Today</strong> to <strong>Last 30 Days</strong>. The range picker adds <strong>Last 3</strong> and <strong>6 Months</strong> and <strong>Custom</strong>, a <strong>12 / 24 Hour</strong> format, <strong>Smart Hours</strong> for a daily time slot, and <strong>Weeks</strong> or <strong>Months</strong> for long windows. <strong>Apply Selection</strong> — here <strong>Aug 1 – Nov 27</strong>.",
          voice: "Pick a preset or open the range picker — up to six months, a custom range, smart hours, and weekly or monthly totals. Then apply.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> for the plant at a glance. <strong>Adani Ahmedabad Analytics</strong> for the trend behind every number. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for chemicals. <strong>ScadaView</strong> for the live process. <strong>Maintenance</strong> sits under the plant in the menu. Every one opens from the sidebar — Maintenance via <strong>Sidebar → Adani Ahmedabad → Maintenance</strong>.",
          voice: "Dashboard for the overview, analytics for the trends, tickets for what needs attention, inventory for chemicals, and ScadaView live. All of them open from the sidebar.",
        },
      ],
    },
    hi: {
      title: 'अदाणी एयरपोर्ट अहमदाबाद,<br><em>1400 KLD, एक स्क्रीन पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा टूर — फ़्लो मेट्रिक्स से टिकट तक डैशबोर्ड, फिर इन्वेंटरी, टिकट, स्काडाव्यू और विस्तृत अदाणी अहमदाबाद एनालिटिक्स पेज — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · अदाणी एयरपोर्ट अहमदाबाद',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेनू की दूरी पर',
          body: "<strong>मेनू आइकन</strong> साइड नेविगेशन खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – अदाणी वर्कस्पेस</strong>, और <strong>अदाणी अहमदाबाद</strong> के अंदर <strong>मेंटेनेंस</strong> और <strong>अदाणी अहमदाबाद एनालिटिक्स</strong>। यह टूर डैशबोर्ड से शुरू होकर हर पेज पर जाता है। मेनू आइकन हर स्क्रीन पर ऊपर बाईं ओर है; आगे हर स्टेप अपने पेज का साइडबार रास्ता बताता है।",
          voice: "मेनू हर पेज खोलता है — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू, और अदाणी अहमदाबाद के अंदर मेंटेनेंस और एनालिटिक्स पेज। साइडबार खोलने के लिए ऊपर बाईं ओर मेनू आइकन दबाएँ।",
        },
        {
          label: 'कंट्रोल', title: 'हर विजेट को चलाने वाले कंट्रोल',
          body: "<strong>साइडबार → डैशबोर्ड</strong>। <strong>पेज</strong> सिलेक्टर, <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें नीचे के हर विजेट को चलाती हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>एडिट लेआउट</strong> और <strong>शेयर</strong> हैं।",
          voice: "साइडबार खोलें और डैशबोर्ड चुनें। पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख़ की रेंज पेज के हर विजेट को चलाते हैं। रिफ़्रेश, डाउनलोड, सेटिंग्स, लेआउट और शेयर ऊपर दाईं ओर हैं।",
        },
        {
          label: 'फ़्लो', title: 'दोनों फ़ेज़, हर फ़्लो',
          body: "<strong>प्लांट फ़्लो मेट्रिक्स</strong> से डैशबोर्ड शुरू होता है: फ़ेज़-1 की <strong>प्लांट एफ़िशिएंसी</strong> (<strong>59.82%</strong>), फिर हर फ़ेज़ का इनलेट, MBR परमिएट और बैकवॉश फ़्लो — फ़ेज़-1 <strong>380.74</strong>, <strong>227.74</strong> और <strong>93.35 KL</strong>, फ़ेज़-2 <strong>234.78</strong>, <strong>182.58</strong> और <strong>60.67 KL</strong>। हर कार्ड अपनी समय-अवधि दिखाता है।",
          voice: "प्लांट फ़्लो मेट्रिक्स एफ़िशिएंसी, और दोनों फ़ेज़ का इनलेट, परमिएट और बैकवॉश फ़्लो दिखाते हैं — हर कार्ड पर उसकी समय-अवधि लिखी है।",
        },
        {
          label: 'गुणवत्ता', title: 'हर गुणवत्ता सीमा, एक गेज पर',
          body: "<strong>क्वालिटी पैरामीटर्स</strong> हर सीमा को गेज पर दिखाते हैं — आउटलेट <strong>pH 8.28</strong>, <strong>COD 27.8</strong>, <strong>BOD 10.42</strong> (अपने 10 ppm संदर्भ से थोड़ा ऊपर), <strong>TSS 4.99</strong>, एनॉक्सिक pH, एरेशन DO, MBR TMP और फ़्लक्स, और आउटलेट ORP। हरा मतलब सीमा में; गेज पर होवर करके उसका <strong>थ्रेशोल्ड कॉन्फ़िगरेशन</strong> देखें।",
          voice: "क्वालिटी पैरामीटर्स हर सीमा को गेज पर दिखाते हैं — pH, COD, BOD, TSS, घुली ऑक्सीजन, MBR प्रेशर और ORP। हरा मतलब सीमा में।",
        },
        {
          label: 'बायोलॉजी', title: 'स्लज कैसे बैठता है',
          body: "<strong>बायो हेल्थ ट्रैक</strong> एक सैंपल का <strong>स्लज सेटलिंग पैटर्न</strong> दिखाता है — यहाँ <strong>27 नवंबर, सुबह 8:04 – 9:44</strong> — 100 मिनट में, <strong>30</strong>, <strong>60</strong> और <strong>90</strong> मिनट पर मार्कर के साथ। तीरों से सैंपल बदलें; ऊपर दाईं ओर डाउनलोड, एक्सपैंड या एडिट करें।",
          voice: "बायो हेल्थ ट्रैक दिखाता है कि स्लज का सैंपल सौ मिनट में कैसे बैठता है, तीस, साठ और नब्बे पर मार्कर के साथ। तीरों से सैंपल बदलें।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा और चलने के घंटे',
          body: "<strong>एनर्जी एंड ऑटोमेशन स्टेटस</strong>: हर फ़ेज़ की <strong>ऊर्जा खपत</strong> (फ़ेज़-1 <strong>510.22 kWh</strong>), और हर मशीन के <strong>चलने के घंटे</strong> — ऑयल स्किमर और एनॉक्सिक एजिटेटर <strong>24</strong>, एरेशन ब्लोअर <strong>9.97</strong> और <strong>14.03</strong>, MBR एयर ब्लोअर, परमिएट पंप — फ़ेज़-2 की अलग सूची के साथ। कोई भी चार्ट एक्सपैंड करें, या उसे <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में बदलें।",
          voice: "एनर्जी एंड ऑटोमेशन स्टेटस हर फ़ेज़ की खपत, और दोनों फ़ेज़ की हर मशीन के चलने के घंटे दिखाता है। चार्ट एक्सपैंड करें, या टेबल या बार ग्राफ़ में बदलें।",
        },
        {
          label: 'इतिहास', title: 'हाल के टिकट, डैशबोर्ड पर',
          body: "<strong>टिकट्स हिस्ट्री</strong> नवीनतम टिकट उनकी प्राथमिकता, प्लांट और प्रकार के साथ दिखाती है — <em>आउटलेट पर ORP डेटा सीमा से बाहर</em>, <em>OCEMS सेंसर BOD ऊँचा दिखा रहा है</em>, <em>SHT टैंक लेवल 50% पहुँचा</em>। विजेट से ही जोड़ें, डाउनलोड करें या लिंक करें।",
          voice: "टिकट्स हिस्ट्री नवीनतम टिकट उनकी प्राथमिकता और प्रकार के साथ दिखाती है — जैसे आउटलेट पर ORP सीमा से बाहर, या OCEMS की ऊँची रीडिंग।",
        },
        {
          label: 'इन्वेंटरी', title: 'केमिकल, स्टॉक और खपत',
          body: "<strong>साइडबार → इन्वेंटरी</strong>। <strong>इन्वेंटरी</strong> अदाणी अहमदाबाद का हर केमिकल दिखाती है — <strong>यूरिया</strong>, <strong>क्लोरीन बैलेंस</strong>, <strong>DAP</strong>, <strong>साइट्रिक एसिड</strong> (115 kg), <strong>हाइपो</strong> (325 kg), <strong>पॉली</strong> (40 kg) — उपलब्ध स्टॉक, पिछली खपत, और <strong>वास्तविक</strong> बनाम <strong>अपेक्षित</strong> खपत के साथ। चेतावनी आइकन बताता है किसे भरना या दर्ज करना है।",
          voice: "साइडबार से इन्वेंटरी खोलें। इन्वेंटरी हर केमिकल का स्टॉक, पिछली खपत, और वास्तविक बनाम अपेक्षित खपत दिखाती है। चेतावनी आइकन बताता है किस पर ध्यान देना है।",
        },
        {
          label: 'टिकट', title: 'ओपन, ओवरड्यू, एस्केलेटेड',
          body: "<strong>साइडबार → टिकट</strong>। <strong>टिकट</strong> पेज <strong>6 ओपन</strong> (<strong>5 ओवरड्यू</strong>, <strong>4 एस्केलेटेड</strong>) और <strong>39 क्लोज़्ड</strong> गिनता है, श्रेणी के अनुसार — प्रोसेस, इलेक्ट्रिकल, एडमिन, लैब, DP सिस्टम, मैकेनिकल। हर टिकट पर टैग (<em>ऑटोमैटिक</em>, <em>ओवरड्यू</em>, <em>एस्केलेशन लेवल 3</em>), श्रेणी और समय है; <strong>क्रिएट न्यू टिकट</strong> से नया बनाएँ।",
          voice: "साइडबार से टिकट खोलें। टिकट पेज ओपन, ओवरड्यू और एस्केलेटेड टिकट श्रेणी के अनुसार गिनता है। हर टिकट पर उसके टैग और समय हैं — या नया टिकट बनाएँ।",
        },
        {
          label: 'स्काडाव्यू', title: 'स्काडाव्यू में आपका प्लांट',
          body: "<strong>साइडबार → स्काडाव्यू – अदाणी वर्कस्पेस</strong>। <strong>स्काडाव्यू – अदाणी वर्कस्पेस</strong> आपके प्लांट को एक <strong>लाइव</strong> कार्ड के रूप में दिखाता है — <strong>अदाणी STP</strong>। समय चुनकर <strong>प्ले</strong> दबाएँ, या <strong>सिलेक्ट पेज</strong> इस्तेमाल करें। प्लांट खोलने के लिए कार्ड पर क्लिक करें।",
          voice: "साइडबार से स्काडाव्यू खोलें। स्काडाव्यू आपके प्लांट को लाइव कार्ड के रूप में दिखाता है। प्लांट खोलने के लिए उस पर क्लिक करें, या समय चुनकर प्ले दबाएँ।",
        },
        {
          label: 'प्रोसेस', title: 'पूरा STP, लाइव',
          body: "<strong>अदाणी STP</strong> दोनों ट्रेनों को एक <strong>लाइव</strong> प्रोसेस डायग्राम में दिखाता है — स्क्रीन, इक्वलाइज़ेशन, एनॉक्सिक और एरेशन टैंक, MBR, सॉफ़्टनर और सॉफ़्ट वॉटर टैंक, हर एक पर लाइव मान के साथ। <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेसेज़</strong> और <strong>सेट ऐज़ डिफ़ॉल्ट</strong> इस्तेमाल करें, और नीचे दाईं ओर ज़ूम करें।",
          voice: "STP डायग्राम दोनों ट्रेनों को लाइव दिखाता है, स्क्रीन से MBR होते हुए सॉफ़्ट वॉटर टैंक तक। ग्रुप कंट्रोल या यूनिट प्रोसेस खोलें, और ज़ूम करें।",
        },
        {
          label: 'एनालिटिक्स', title: 'पूरा प्लांट एक पंक्ति में',
          body: "<strong>साइडबार → अदाणी अहमदाबाद → अदाणी अहमदाबाद एनालिटिक्स</strong>। <strong>अदाणी अहमदाबाद एनालिटिक्स</strong> <strong>डिफ़ॉल्ट एनालिटिक्स पेज – 1400 KLD</strong> पर खुलता है, उन्हीं कंट्रोल के साथ। <strong>प्लांट समरी</strong>: <strong>OCEMS</strong> आउटलेट टेबल (COD <strong>32.52</strong>, BOD <strong>12.14</strong>, pH <strong>8.97</strong>, TSS <strong>5.09</strong>), कुल ऊर्जा, और इनलेट फ़्लो, MBR परमिएट, <strong>प्रति KL ऊर्जा</strong> (<strong>1.34</strong>), <strong>हाइड्रॉलिक एफ़िशिएंसी</strong> (<strong>84.33%</strong>) और सॉफ़्ट वॉटर की टाइलें।",
          voice: "साइडबार में अदाणी अहमदाबाद खोलें, फिर उसका एनालिटिक्स पेज। एनालिटिक्स पेज प्लांट समरी पर खुलता है — OCEMS आउटलेट टेबल, कुल ऊर्जा, और फ़्लो, प्रति किलोलीटर ऊर्जा और हाइड्रॉलिक एफ़िशिएंसी की टाइलें।",
        },
        {
          label: 'चार्ट', title: 'चार्ट खोलें, कोई भी बिंदु पढ़ें',
          body: "विजेट को एक्सपैंड करके पूरे आकार में देखें। रीडिंग के लिए होवर करें — <em>27 नवंबर सुबह 08:48, आउटलेट COD 21.11, एग्रीगेशन टाइप: रॉ</em> — और सीरीज़ छिपाने या दिखाने के लिए लेजेंड पर क्लिक करें। ज़ूम के बाद <strong>रीसेट ज़ूम</strong>; <strong>सेव करंट व्यू</strong> बदलाव सहेजता है।",
          voice: "कोई भी चार्ट एक्सपैंड करें, सटीक रीडिंग के लिए होवर करें, और सीरीज़ छिपाने या दिखाने के लिए लेजेंड पर क्लिक करें। सेव करंट व्यू बदलाव सहेजता है।",
        },
        {
          label: 'प्राइमरी', title: 'स्क्रीन और इक्वलाइज़ेशन',
          body: "<strong>प्राइमरी</strong>: <strong>बार स्क्रीन-1 चोकिंग लेवल</strong> (<strong>50%</strong>, संदर्भ 75% से कम), हर फ़ेज़ का इनलेट फ़्लो टोटलाइज़र, इक्वलाइज़ेशन आउटलेट फ़्लो और <strong>इक्वलाइज़ेशन टैंक लेवल</strong>, साथ में EQT लेवल (<strong>150.69 cm</strong>) और वॉल्यूम (<strong>113.41 KL</strong>) की टाइलें। मैनुअल EQT पैरामीटर इस अवधि में <em>नो डेटा</em> दिखाते हैं।",
          voice: "प्राइमरी ट्रीटमेंट स्क्रीन चोकिंग, हर फ़ेज़ का इनलेट फ़्लो, और इक्वलाइज़ेशन टैंक का फ़्लो, लेवल और वॉल्यूम दिखाता है।",
        },
        {
          label: 'सेकेंडरी', title: 'बायोलॉजी और MBR',
          body: "<strong>सेकेंडरी</strong>: एनॉक्सिक टैंक pH, एरेशन टैंक <strong>DO</strong>, प्रोसेस एयर ब्लोअर फ़्रीक्वेंसी, <strong>MBR टैंक लेवल</strong> (<strong>95.89%</strong>), परमिएट और बैकवॉश फ़्लो, और परमिएट पंप फ़्रीक्वेंसी — फिर फ़ेज़-2 के लिए यही सेट, MBR ब्लोअर फ़्रीक्वेंसी, <strong>TMP</strong> और स्लज रीसर्कुलेशन फ़्लो के साथ।",
          voice: "सेकेंडरी ट्रीटमेंट एनॉक्सिक और एरेशन टैंक, ब्लोअर, MBR लेवल, परमिएट फ़्लो और पंप फ़्रीक्वेंसी दिखाता है — दोनों फ़ेज़ के लिए।",
        },
        {
          label: 'टर्शियरी', title: 'पॉलिशिंग और सॉफ़्टनिंग',
          body: "<strong>टर्शियरी</strong>: हर फ़ेज़ का आउटलेट <strong>ORP</strong>, <strong>अपेक्षित क्लोरीन डोज़िंग</strong>, <strong>सॉफ़्टनर-1</strong> और <strong>सॉफ़्टनर-2</strong> का इनलेट और आउटलेट प्रेशर, सॉफ़्टनर आउटलेट फ़्लो, और सिंचाई व सॉफ़्ट वॉटर टैंक लेवल। बैकवॉश टैंक लेवल और उसकी टाइलें ठीक ऊपर हैं।",
          voice: "टर्शियरी ट्रीटमेंट आउटलेट ORP, क्लोरीन डोज़िंग, सॉफ़्टनर प्रेशर और फ़्लो, और सिंचाई व सॉफ़्ट वॉटर टैंक लेवल दिखाता है।",
        },
        {
          label: 'स्लज', title: 'स्लज, टैंक दर टैंक',
          body: "<strong>स्लज रिमूवल एंड केमिकल डोज़िंग सिस्टम</strong>: हर फ़ेज़ का वॉल्यूट प्रेस फ़ीड फ़्लो और <strong>स्लज होल्डिंग टैंक</strong> लेवल — फ़ेज़-1 <strong>90.81%</strong>, फ़ेज़-2 <strong>93.89%</strong> — साथ में SHT लेवल (<strong>363 cm</strong>, 450 के सामने) और वॉल्यूम (<strong>17.94 KL</strong>) की टाइलें।",
          voice: "स्लज सेक्शन वॉल्यूट प्रेस फ़ीड फ़्लो, और हर स्लज होल्डिंग टैंक कितना भरा है — प्रतिशत, सेंटीमीटर और किलोलीटर में दिखाता है।",
        },
        {
          label: 'उपकरण', title: 'चालू या बंद, मशीन दर मशीन',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस एंड ऑटोमेशन</strong>: <strong>उपकरण के चलने के घंटे</strong> (ऑटो फ़ाइन स्क्रीन <strong>20.4</strong>, म्युनिसिपल को ट्रांसफ़र पंप, एजिटेटर, ब्लोअर), फिर हर मशीन का ऑन/ऑफ़ चार्ट (<strong>1 = ON</strong>) — रॉ वॉटर ट्रांसफ़र पंप, EQT बायपास पंप, ऑटो फ़ाइन स्क्रीन, एजिटेटर, एरेशन और MBR ब्लोअर — और ब्लोअर हेडर प्रेशर। हर स्विच देखने के लिए चार्ट एक्सपैंड करें।",
          voice: "इक्विपमेंट परफ़ॉर्मेंस चलने के घंटे, फिर हर मशीन का ऑन-ऑफ़ चार्ट दिखाता है — पंप, स्क्रीन, एजिटेटर और ब्लोअर।",
        },
        {
          label: 'स्थिति', title: 'ट्रिप, डोज़िंग और डिसइन्फ़ेक्शन',
          body: "और नीचे: <strong>डिसइन्फ़ेक्शन सिस्टम स्टेटस</strong>, <strong>हाइपो डोज़िंग लेवल स्विच</strong>, साइट्रिक एसिड और हाइपो डोज़िंग, UV और सॉफ़्टनर वाल्व, और हर पंप व स्क्रीन का <strong>ट्रिप स्टेटस</strong> (<strong>1 = TRIP</strong>) — इस अवधि में सब <strong>0.00</strong> — साथ में फ़ेज़-2 की स्क्रीन और ब्लोअर।",
          voice: "और नीचे डिसइन्फ़ेक्शन और डोज़िंग स्टेटस, लेवल स्विच, और हर पंप व स्क्रीन का ट्रिप स्टेटस है — इस अवधि में कोई ट्रिप नहीं।",
        },
        {
          label: 'रेंज', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "<strong>ग्रैन्युलैरिटी</strong> को <strong>घंटे</strong> और <strong>दिन</strong> के बीच बदलें, या प्रीसेट चुनें — <strong>आज</strong> से <strong>पिछले 30 दिन</strong> तक। रेंज पिकर में <strong>पिछले 3</strong> और <strong>6 महीने</strong> और <strong>कस्टम</strong>, <strong>12 / 24 घंटे</strong> फ़ॉर्मेट, रोज़ के समय-स्लॉट के लिए <strong>स्मार्ट आवर्स</strong>, और लंबी अवधि के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong> हैं। <strong>अप्लाई सिलेक्शन</strong> — यहाँ <strong>1 अगस्त – 27 नवंबर</strong>।",
          voice: "प्रीसेट चुनें या रेंज पिकर खोलें — छह महीने तक, कस्टम रेंज, स्मार्ट आवर्स, और हफ़्ते या महीने के हिसाब से। फिर अप्लाई करें।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "प्लांट की झलक के लिए <strong>डैशबोर्ड</strong>। हर संख्या के पीछे के ट्रेंड के लिए <strong>अदाणी अहमदाबाद एनालिटिक्स</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। केमिकल के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। <strong>मेंटेनेंस</strong> मेनू में प्लांट के नीचे है। ये सभी साइडबार से खुलते हैं — मेंटेनेंस: <strong>साइडबार → अदाणी अहमदाबाद → मेंटेनेंस</strong>।",
          voice: "झलक के लिए डैशबोर्ड, ट्रेंड के लिए एनालिटिक्स, ध्यान देने वाली बातों के लिए टिकट, केमिकल के लिए इन्वेंटरी, और लाइव स्काडाव्यू। ये सभी साइडबार से खुलते हैं।",
        },
      ],
    },
    ta: {
      title: 'அதானி ஏர்போர்ட் அகமதாபாத்,<br><em>1400 KLD, ஒரே திரையில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சிறு சுற்றுலா — ஃப்ளோ மெட்ரிக்ஸ் முதல் டிக்கெட்டுகள் வரை டாஷ்போர்டு, பின்னர் இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் விரிவான அதானி அகமதாபாத் அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே எப்படி செல்வது.',
      chapter: 'டெமோ · அதானி ஏர்போர்ட் அகமதாபாத்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாம், ஒரு மெனு தூரத்தில்',
          body: "<strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – அதானி வொர்க்ஸ்பேஸ்</strong>, மேலும் <strong>அதானி அகமதாபாத்</strong> கீழ் <strong>மெயின்டெனன்ஸ்</strong> மற்றும் <strong>அதானி அகமதாபாத் அனலிட்டிக்ஸ்</strong>. இந்தச் சுற்றுலா டாஷ்போர்டில் தொடங்கி ஒவ்வொரு பக்கத்துக்கும் செல்கிறது. மெனு ஐகான் ஒவ்வொரு திரையிலும் மேல் இடதுபுறம் உள்ளது; கீழே ஒவ்வொரு படியும் அதன் பக்கத்திற்கான சைட்பார் வழியைக் காட்டுகிறது.",
          voice: "மெனு ஒவ்வொரு பக்கத்தையும் திறக்கிறது — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, மற்றும் அதானி அகமதாபாத் கீழ் மெயின்டெனன்ஸ், அனலிட்டிக்ஸ் பக்கம். சைட்பாரைத் திறக்க மேல் இடதுபுறம் உள்ள மெனு ஐகானைத் தட்டுங்கள்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு விட்ஜெட்டையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "<strong>சைட்பார் → டாஷ்போர்டு</strong>. <strong>பேஜ்</strong> தேர்வி, <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணிநேரம்</strong>), முன்னமைவு <strong>கடந்த 24 மணிநேரம்</strong>, மற்றும் <strong>From</strong> / <strong>To</strong> தேதிகள் கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>எடிட் லேஅவுட்</strong> மற்றும் <strong>ஷேர்</strong>.",
          voice: "சைட்பாரைத் திறந்து டாஷ்போர்டைத் தேர்ந்தெடுங்கள். பேஜ் தேர்வி, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு பக்கத்தின் ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோட், செட்டிங்ஸ், லேஅவுட், ஷேர் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'ஃப்ளோ', title: 'இரு ஃபேஸ்களும், ஒவ்வொரு ஃப்ளோவும்',
          body: "<strong>பிளான்ட் ஃப்ளோ மெட்ரிக்ஸ்</strong> டாஷ்போர்டைத் தொடங்குகிறது: ஃபேஸ்-1 <strong>பிளான்ட் எஃபிஷியன்சி</strong> (<strong>59.82%</strong>), பின் ஒவ்வொரு ஃபேஸின் இன்லெட், MBR பெர்மியேட் மற்றும் பேக்வாஷ் ஃப்ளோ — ஃபேஸ்-1 <strong>380.74</strong>, <strong>227.74</strong>, <strong>93.35 KL</strong>; ஃபேஸ்-2 <strong>234.78</strong>, <strong>182.58</strong>, <strong>60.67 KL</strong>. ஒவ்வொரு கார்டும் தன் கால அளவைக் காட்டுகிறது.",
          voice: "பிளான்ட் ஃப்ளோ மெட்ரிக்ஸ் எஃபிஷியன்சியையும், இரு ஃபேஸ்களின் இன்லெட், பெர்மியேட், பேக்வாஷ் ஃப்ளோவையும் காட்டுகின்றன — ஒவ்வொரு கார்டிலும் அதன் கால அளவு உள்ளது.",
        },
        {
          label: 'தரம்', title: 'ஒவ்வொரு தர வரம்பும், ஒரு கேஜில்',
          body: "<strong>குவாலிட்டி பாராமீட்டர்ஸ்</strong> ஒவ்வொரு வரம்பையும் கேஜில் காட்டுகின்றன — அவுட்லெட் <strong>pH 8.28</strong>, <strong>COD 27.8</strong>, <strong>BOD 10.42</strong> (தன் 10 ppm குறிப்பை விட சற்று அதிகம்), <strong>TSS 4.99</strong>, அனாக்ஸிக் pH, ஏரேஷன் DO, MBR TMP மற்றும் ஃப்ளக்ஸ், அவுட்லெட் ORP. பச்சை என்றால் வரம்பில்; கேஜ் மீது ஹோவர் செய்து அதன் <strong>த்ரெஷோல்ட் கான்ஃபிகரேஷனை</strong> பாருங்கள்.",
          voice: "குவாலிட்டி பாராமீட்டர்ஸ் ஒவ்வொரு வரம்பையும் கேஜில் காட்டுகின்றன — pH, COD, BOD, TSS, கரைந்த ஆக்ஸிஜன், MBR அழுத்தம், ORP. பச்சை என்றால் வரம்பில்.",
        },
        {
          label: 'உயிரியல்', title: 'ஸ்லட்ஜ் எப்படி படிகிறது',
          body: "<strong>பயோ ஹெல்த் ட்ராக்</strong> ஒரு மாதிரியின் <strong>ஸ்லட்ஜ் செட்லிங் பேட்டர்ன்</strong>-ஐ காட்டுகிறது — இங்கே <strong>27 நவம்பர், காலை 8:04 – 9:44</strong> — 100 நிமிடங்களில், <strong>30</strong>, <strong>60</strong>, <strong>90</strong> நிமிடக் குறிகளுடன். அம்புகளால் மாதிரிகளை மாற்றுங்கள்; மேல் வலதுபுறம் டவுன்லோட், எக்ஸ்பாண்ட் அல்லது எடிட்.",
          voice: "பயோ ஹெல்த் ட்ராக் ஒரு ஸ்லட்ஜ் மாதிரி நூறு நிமிடங்களில் எப்படி படிகிறது என்று காட்டுகிறது, முப்பது, அறுபது, தொண்ணூறில் குறிகளுடன். அம்புகளால் மாதிரிகளை மாற்றுங்கள்.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றலும் இயங்கும் நேரமும்',
          body: "<strong>எனர்ஜி அண்ட் ஆட்டோமேஷன் ஸ்டேட்டஸ்</strong>: ஒவ்வொரு ஃபேஸின் <strong>ஆற்றல் நுகர்வு</strong> (ஃபேஸ்-1 <strong>510.22 kWh</strong>), மற்றும் ஒவ்வொரு இயந்திரத்தின் <strong>இயங்கும் நேரம்</strong> — ஆயில் ஸ்கிம்மர், அனாக்ஸிக் அஜிடேட்டர்கள் <strong>24</strong>, ஏரேஷன் ப்ளோயர்கள் <strong>9.97</strong>, <strong>14.03</strong>, MBR ஏர் ப்ளோயர்கள், பெர்மியேட் பம்புகள் — ஃபேஸ்-2-க்கு தனிப் பட்டியலுடன். எந்த சார்ட்டையும் எக்ஸ்பாண்ட் செய்யுங்கள், அல்லது <strong>டேபிள்</strong> / <strong>பார் கிராஃப்</strong> ஆக மாற்றுங்கள்.",
          voice: "எனர்ஜி அண்ட் ஆட்டோமேஷன் ஸ்டேட்டஸ் ஒவ்வொரு ஃபேஸின் நுகர்வையும், இரு ஃபேஸ்களின் ஒவ்வொரு இயந்திரத்தின் இயங்கும் நேரத்தையும் காட்டுகிறது. சார்ட்டை எக்ஸ்பாண்ட் செய்யுங்கள், அல்லது டேபிள் அல்லது பார் கிராஃப் ஆக மாற்றுங்கள்.",
        },
        {
          label: 'வரலாறு', title: 'சமீபத்திய டிக்கெட்டுகள், டாஷ்போர்டில்',
          body: "<strong>டிக்கெட்ஸ் ஹிஸ்டரி</strong> சமீபத்திய டிக்கெட்டுகளை அவற்றின் முன்னுரிமை, பிளான்ட் மற்றும் வகையுடன் பட்டியலிடுகிறது — <em>அவுட்லெட்டில் ORP தரவு வரம்புக்கு வெளியே</em>, <em>OCEMS சென்சார் BOD அதிக மதிப்பு</em>, <em>SHT டேங்க் லெவல் 50% எட்டியது</em>. விட்ஜெட்டிலிருந்தே சேர்க்க, டவுன்லோட் செய்ய அல்லது இணைக்கலாம்.",
          voice: "டிக்கெட்ஸ் ஹிஸ்டரி சமீபத்திய டிக்கெட்டுகளை அவற்றின் முன்னுரிமை, வகையுடன் காட்டுகிறது — அவுட்லெட்டில் ORP வரம்புக்கு வெளியே, அல்லது அதிக OCEMS அளவீடு போல.",
        },
        {
          label: 'இன்வென்டரி', title: 'ரசாயனங்கள், இருப்பு மற்றும் நுகர்வு',
          body: "<strong>சைட்பார் → இன்வென்டரி</strong>. <strong>இன்வென்டரி</strong> அதானி அகமதாபாத்தின் ஒவ்வொரு ரசாயனத்தையும் பட்டியலிடுகிறது — <strong>யூரியா</strong>, <strong>குளோரின் பேலன்ஸ்</strong>, <strong>DAP</strong>, <strong>சிட்ரிக் ஆசிட்</strong> (115 kg), <strong>ஹைப்போ</strong> (325 kg), <strong>பாலி</strong> (40 kg) — கையிருப்பு, கடைசி நுகர்வு, மற்றும் <strong>உண்மையான</strong> vs <strong>எதிர்பார்த்த</strong> நுகர்வுடன். எச்சரிக்கை ஐகான் நிரப்ப அல்லது பதிவு செய்ய வேண்டியதைக் காட்டுகிறது.",
          voice: "சைட்பாரில் இன்வென்டரியைத் திறங்கள். இன்வென்டரி ஒவ்வொரு ரசாயனத்தின் இருப்பு, கடைசி நுகர்வு, உண்மையான மற்றும் எதிர்பார்த்த பயன்பாட்டைக் காட்டுகிறது. எச்சரிக்கை ஐகான் கவனிக்க வேண்டியதைக் குறிக்கிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'திறந்தவை, தாமதமானவை, உயர்த்தப்பட்டவை',
          body: "<strong>சைட்பார் → டிக்கெட்டுகள்</strong>. <strong>டிக்கெட்டுகள்</strong> பக்கம் <strong>6 திறந்தவை</strong> (<strong>5 தாமதம்</strong>, <strong>4 எஸ்கலேட்டட்</strong>) மற்றும் <strong>39 மூடியவை</strong> என எண்ணுகிறது, வகைப்படி — ப்ராசஸ், எலக்ட்ரிகல், அட்மின், லேப், DP சிஸ்டம், மெக்கானிகல். ஒவ்வொரு டிக்கெட்டிலும் குறிச்சொற்கள் (<em>ஆட்டோமேட்டிக்</em>, <em>ஓவர்டியூ</em>, <em>எஸ்கலேஷன் லெவல் 3</em>), வகை மற்றும் நேரம்; <strong>கிரியேட் நியூ டிக்கெட்</strong> மூலம் புதியது உருவாக்கலாம்.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறங்கள். டிக்கெட்டுகள் பக்கம் திறந்த, தாமதமான, உயர்த்தப்பட்ட டிக்கெட்டுகளை வகைப்படி எண்ணுகிறது. ஒவ்வொன்றிலும் குறிச்சொற்களும் நேரமும் உள்ளன — அல்லது புதியது உருவாக்குங்கள்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'ஸ்காடாவியூவில் உங்கள் பிளான்ட்',
          body: "<strong>சைட்பார் → ஸ்காடாவியூ – அதானி வொர்க்ஸ்பேஸ்</strong>. <strong>ஸ்காடாவியூ – அதானி வொர்க்ஸ்பேஸ்</strong> உங்கள் பிளான்டை ஒரு <strong>லைவ்</strong> கார்டாகக் காட்டுகிறது — <strong>அதானி STP</strong>. நேரம் தேர்ந்தெடுத்து <strong>ப்ளே</strong> அழுத்துங்கள், அல்லது <strong>செலக்ட் பேஜ்</strong> பயன்படுத்துங்கள். பிளான்டைத் திறக்க கார்டைக் கிளிக் செய்யுங்கள்.",
          voice: "சைட்பாரில் ஸ்காடாவியூவைத் திறங்கள். ஸ்காடாவியூ உங்கள் பிளான்டை லைவ் கார்டாகக் காட்டுகிறது. பிளான்டைத் திறக்க அதைக் கிளிக் செய்யுங்கள், அல்லது நேரம் தேர்ந்தெடுத்து ப்ளே அழுத்துங்கள்.",
        },
        {
          label: 'செயல்முறை', title: 'முழு STP, நேரலையில்',
          body: "<strong>அதானி STP</strong> இரு ட்ரெயின்களையும் ஒரே <strong>லைவ்</strong> ப்ராசஸ் வரைபடமாகக் காட்டுகிறது — ஸ்கிரீன்கள், ஈக்வலைசேஷன், அனாக்ஸிக் மற்றும் ஏரேஷன் டேங்குகள், MBR, சாஃப்ட்னர்கள் மற்றும் சாஃப்ட் வாட்டர் டேங்க், ஒவ்வொன்றிலும் நேரடி மதிப்புகளுடன். <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong>, <strong>செட் அஸ் டிஃபால்ட்</strong> பயன்படுத்துங்கள், கீழ் வலதுபுறம் ஜூம் செய்யுங்கள்.",
          voice: "STP வரைபடம் இரு ட்ரெயின்களையும் நேரலையில் காட்டுகிறது, ஸ்கிரீன்களிலிருந்து MBR வழியாக சாஃப்ட் வாட்டர் டேங்க் வரை. குரூப் கண்ட்ரோல் அல்லது யூனிட் ப்ராசஸ் திறந்து, ஜூம் செய்யுங்கள்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'முழு பிளான்ட் ஒரே வரிசையில்',
          body: "<strong>சைட்பார் → அதானி அகமதாபாத் → அதானி அகமதாபாத் அனலிட்டிக்ஸ்</strong>. <strong>அதானி அகமதாபாத் அனலிட்டிக்ஸ்</strong> <strong>டிஃபால்ட் அனலிட்டிக்ஸ் பேஜ் – 1400 KLD</strong>-இல் அதே கட்டுப்பாடுகளுடன் திறக்கிறது. <strong>பிளான்ட் சம்மரி</strong>: <strong>OCEMS</strong> அவுட்லெட் டேபிள் (COD <strong>32.52</strong>, BOD <strong>12.14</strong>, pH <strong>8.97</strong>, TSS <strong>5.09</strong>), மொத்த ஆற்றல், மற்றும் இன்லெட் ஃப்ளோ, MBR பெர்மியேட், <strong>KL-க்கு ஆற்றல்</strong> (<strong>1.34</strong>), <strong>ஹைட்ராலிக் எஃபிஷியன்சி</strong> (<strong>84.33%</strong>), சாஃப்ட் வாட்டர் டைல்கள்.",
          voice: "சைட்பாரில் அதானி அகமதாபாத்தைத் திறந்து, அதன் அனலிட்டிக்ஸ் பக்கத்திற்குச் செல்லுங்கள். அனலிட்டிக்ஸ் பக்கம் பிளான்ட் சம்மரியில் திறக்கிறது — OCEMS அவுட்லெட் டேபிள், மொத்த ஆற்றல், மற்றும் ஃப்ளோ, கிலோலிட்டருக்கு ஆற்றல், ஹைட்ராலிக் எஃபிஷியன்சி டைல்கள்.",
        },
        {
          label: 'சார்ட்டுகள்', title: 'சார்ட்டைத் திறந்து, எந்தப் புள்ளியையும் படியுங்கள்',
          body: "விட்ஜெட்டை எக்ஸ்பாண்ட் செய்து முழு அளவில் பாருங்கள். அளவீட்டுக்கு ஹோவர் செய்யுங்கள் — <em>27 நவம்பர் காலை 08:48, அவுட்லெட் COD 21.11, அக்ரிகேஷன் டைப்: ரா</em> — தொடரை மறைக்க அல்லது காட்ட லெஜண்டைக் கிளிக் செய்யுங்கள். ஜூமுக்குப் பின் <strong>ரீசெட் ஜூம்</strong>; <strong>சேவ் கரண்ட் வியூ</strong> மாற்றங்களைச் சேமிக்கிறது.",
          voice: "எந்த சார்ட்டையும் எக்ஸ்பாண்ட் செய்து, சரியான அளவீட்டுக்கு ஹோவர் செய்து, தொடரை மறைக்க அல்லது காட்ட லெஜண்டைக் கிளிக் செய்யுங்கள். சேவ் கரண்ட் வியூ மாற்றங்களைச் சேமிக்கிறது.",
        },
        {
          label: 'ப்ரைமரி', title: 'ஸ்கிரீன்களும் ஈக்வலைசேஷனும்',
          body: "<strong>ப்ரைமரி</strong>: <strong>பார் ஸ்கிரீன்-1 சோக்கிங் லெவல்</strong> (<strong>50%</strong>, குறிப்பு 75%-க்குக் கீழ்), ஒவ்வொரு ஃபேஸின் இன்லெட் ஃப்ளோ டோட்டலைசர், ஈக்வலைசேஷன் அவுட்லெட் ஃப்ளோ மற்றும் <strong>ஈக்வலைசேஷன் டேங்க் லெவல்</strong>, கூடவே EQT லெவல் (<strong>150.69 cm</strong>), வால்யூம் (<strong>113.41 KL</strong>) டைல்கள். மேனுவல் EQT பாராமீட்டர்கள் இந்தக் காலத்தில் <em>தரவு இல்லை</em>.",
          voice: "ப்ரைமரி சிகிச்சை ஸ்கிரீன் அடைப்பு, ஒவ்வொரு ஃபேஸின் இன்லெட் ஃப்ளோ, மற்றும் ஈக்வலைசேஷன் டேங்கின் ஃப்ளோ, லெவல், வால்யூமைக் காட்டுகிறது.",
        },
        {
          label: 'செகண்டரி', title: 'உயிரியலும் MBR-உம்',
          body: "<strong>செகண்டரி</strong>: அனாக்ஸிக் டேங்க் pH, ஏரேஷன் டேங்க் <strong>DO</strong>, ப்ராசஸ் ஏர் ப்ளோயர் ஃப்ரீக்வென்சி, <strong>MBR டேங்க் லெவல்</strong> (<strong>95.89%</strong>), பெர்மியேட் மற்றும் பேக்வாஷ் ஃப்ளோ, பெர்மியேட் பம்ப் ஃப்ரீக்வென்சி — பின் ஃபேஸ்-2-க்கு அதே தொகுப்பு, MBR ப்ளோயர் ஃப்ரீக்வென்சி, <strong>TMP</strong>, ஸ்லட்ஜ் ரீசர்குலேஷன் ஃப்ளோவுடன்.",
          voice: "செகண்டரி சிகிச்சை அனாக்ஸிக், ஏரேஷன் டேங்குகள், ப்ளோயர்கள், MBR லெவல், பெர்மியேட் ஃப்ளோ, பம்ப் ஃப்ரீக்வென்சியைக் காட்டுகிறது — இரு ஃபேஸ்களுக்கும்.",
        },
        {
          label: 'டெர்ஷியரி', title: 'பாலிஷிங் மற்றும் சாஃப்ட்னிங்',
          body: "<strong>டெர்ஷியரி</strong>: ஒவ்வொரு ஃபேஸின் அவுட்லெட் <strong>ORP</strong>, <strong>எதிர்பார்த்த குளோரின் டோசிங்</strong>, <strong>சாஃப்ட்னர்-1</strong>, <strong>சாஃப்ட்னர்-2</strong> இன்லெட் மற்றும் அவுட்லெட் அழுத்தம், சாஃப்ட்னர் அவுட்லெட் ஃப்ளோ, பாசன மற்றும் சாஃப்ட் வாட்டர் டேங்க் லெவல்கள். பேக்வாஷ் டேங்க் லெவலும் அதன் டைல்களும் சற்று மேலே உள்ளன.",
          voice: "டெர்ஷியரி சிகிச்சை அவுட்லெட் ORP, குளோரின் டோசிங், சாஃப்ட்னர் அழுத்தம் மற்றும் ஃப்ளோ, பாசன மற்றும் சாஃப்ட் வாட்டர் டேங்க் லெவல்களைக் காட்டுகிறது.",
        },
        {
          label: 'ஸ்லட்ஜ்', title: 'ஸ்லட்ஜ், டேங்க் வாரியாக',
          body: "<strong>ஸ்லட்ஜ் ரிமூவல் அண்ட் கெமிக்கல் டோசிங் சிஸ்டம்</strong>: ஒவ்வொரு ஃபேஸின் வால்யூட் பிரஸ் ஃபீட் ஃப்ளோ மற்றும் <strong>ஸ்லட்ஜ் ஹோல்டிங் டேங்க்</strong> லெவல் — ஃபேஸ்-1 <strong>90.81%</strong>, ஃபேஸ்-2 <strong>93.89%</strong> — கூடவே SHT லெவல் (<strong>363 cm</strong>, 450-க்கு எதிராக), வால்யூம் (<strong>17.94 KL</strong>) டைல்கள்.",
          voice: "ஸ்லட்ஜ் பகுதி வால்யூட் பிரஸ் ஃபீட் ஃப்ளோவையும், ஒவ்வொரு ஸ்லட்ஜ் ஹோல்டிங் டேங்க் எவ்வளவு நிரம்பியுள்ளது என்பதையும் சதவீதம், சென்டிமீட்டர், கிலோலிட்டரில் காட்டுகிறது.",
        },
        {
          label: 'உபகரணம்', title: 'ஆன் அல்லது ஆஃப், இயந்திரம் வாரியாக',
          body: "<strong>எக்விப்மென்ட் பெர்ஃபார்மன்ஸ் அண்ட் ஆட்டோமேஷன்</strong>: <strong>உபகரண இயங்கும் நேரம்</strong> (ஆட்டோ ஃபைன் ஸ்கிரீன் <strong>20.4</strong>, முனிசிபலுக்கு டிரான்ஸ்ஃபர் பம்புகள், அஜிடேட்டர்கள், ப்ளோயர்கள்), பின் ஒவ்வொரு இயந்திரத்துக்கும் ஆன்/ஆஃப் சார்ட் (<strong>1 = ON</strong>) — ரா வாட்டர் டிரான்ஸ்ஃபர் பம்புகள், EQT பைபாஸ் பம்புகள், ஆட்டோ ஃபைன் ஸ்கிரீன், அஜிடேட்டர்கள், ஏரேஷன் மற்றும் MBR ப்ளோயர்கள் — மற்றும் ப்ளோயர் ஹெடர் அழுத்தம். ஒவ்வொரு ஸ்விட்சையும் பார்க்க சார்ட்டை எக்ஸ்பாண்ட் செய்யுங்கள்.",
          voice: "எக்விப்மென்ட் பெர்ஃபார்மன்ஸ் இயங்கும் நேரத்தையும், பின் ஒவ்வொரு இயந்திரத்தின் ஆன்-ஆஃப் சார்ட்டையும் காட்டுகிறது — பம்புகள், ஸ்கிரீன்கள், அஜிடேட்டர்கள், ப்ளோயர்கள்.",
        },
        {
          label: 'நிலை', title: 'ட்ரிப்கள், டோசிங், கிருமி நீக்கம்',
          body: "மேலும் கீழே: <strong>டிஸ்இன்ஃபெக்ஷன் சிஸ்டம் ஸ்டேட்டஸ்</strong>, <strong>ஹைப்போ டோசிங் லெவல் ஸ்விட்ச்</strong>, சிட்ரிக் ஆசிட் மற்றும் ஹைப்போ டோசிங், UV மற்றும் சாஃப்ட்னர் வால்வுகள், ஒவ்வொரு பம்ப் மற்றும் ஸ்கிரீனின் <strong>ட்ரிப் ஸ்டேட்டஸ்</strong> (<strong>1 = TRIP</strong>) — இந்தக் காலத்தில் அனைத்தும் <strong>0.00</strong> — கூடவே ஃபேஸ்-2 ஸ்கிரீன்கள், ப்ளோயர்கள்.",
          voice: "மேலும் கீழே கிருமி நீக்கம் மற்றும் டோசிங் நிலை, லெவல் ஸ்விட்சுகள், ஒவ்வொரு பம்ப் மற்றும் ஸ்கிரீனின் ட்ரிப் நிலை உள்ளன — இந்தக் காலத்தில் ட்ரிப் இல்லை.",
        },
        {
          label: 'வரம்பு', title: 'எந்தக் காலமும், எந்த ரெசல்யூஷனும்',
          body: "<strong>கிரானுலாரிட்டி</strong>-ஐ <strong>மணிநேரம்</strong>, <strong>நாட்கள்</strong> இடையே மாற்றுங்கள், அல்லது முன்னமைவைத் தேர்ந்தெடுங்கள் — <strong>இன்று</strong> முதல் <strong>கடந்த 30 நாட்கள்</strong> வரை. ரேஞ்ச் பிக்கரில் <strong>கடந்த 3</strong>, <strong>6 மாதங்கள்</strong>, <strong>கஸ்டம்</strong>, <strong>12 / 24 மணிநேர</strong> வடிவம், தினசரி நேர இடைவெளிக்கு <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>, நீண்ட காலத்துக்கு <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong> உள்ளன. <strong>அப்ளை செலக்ஷன்</strong> — இங்கே <strong>ஆகஸ்ட் 1 – நவம்பர் 27</strong>.",
          voice: "முன்னமைவைத் தேர்ந்தெடுங்கள் அல்லது ரேஞ்ச் பிக்கரைத் திறங்கள் — ஆறு மாதங்கள் வரை, கஸ்டம் வரம்பு, ஸ்மார்ட் ஹவர்ஸ், வார அல்லது மாத மொத்தங்கள். பின் அப்ளை செய்யுங்கள்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்தப் பக்கம் எந்த வேலைக்கு',
          body: "பிளான்டின் ஒரு பார்வைக்கு <strong>டாஷ்போர்டு</strong>. ஒவ்வொரு எண்ணின் பின்னுள்ள போக்குக்கு <strong>அதானி அகமதாபாத் அனலிட்டிக்ஸ்</strong>. கவனிக்க வேண்டியதற்கு <strong>டிக்கெட்டுகள்</strong>. ரசாயனங்களுக்கு <strong>இன்வென்டரி</strong>. நேரடி செயல்முறைக்கு <strong>ஸ்காடாவியூ</strong>. <strong>மெயின்டெனன்ஸ்</strong> மெனுவில் பிளான்டின் கீழ் உள்ளது. இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும் — மெயின்டெனன்ஸ்: <strong>சைட்பார் → அதானி அகமதாபாத் → மெயின்டெனன்ஸ்</strong>.",
          voice: "பார்வைக்கு டாஷ்போர்டு, போக்குகளுக்கு அனலிட்டிக்ஸ், கவனிக்க வேண்டியதற்கு டிக்கெட்டுகள், ரசாயனங்களுக்கு இன்வென்டரி, நேரலைக்கு ஸ்காடாவியூ. இவை அனைத்தும் சைட்பாரிலிருந்து திறக்கும்.",
        },
      ],
    },
    mr: {
      title: 'अदानी एअरपोर्ट अहमदाबाद,<br><em>1400 KLD, एका स्क्रीनवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — फ्लो मेट्रिक्सपासून तिकिटांपर्यंत डॅशबोर्ड, मग इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि सविस्तर अदानी अहमदाबाद ॲनालिटिक्स पेज — आणि त्यांच्यात कसे फिरायचे.',
      chapter: 'डेमो · अदानी एअरपोर्ट अहमदाबाद',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सर्व काही, एका मेनूच्या अंतरावर',
          body: "<strong>मेनू आयकॉन</strong> साइड नेव्हिगेशन उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – अदानी वर्कस्पेस</strong>, आणि <strong>अदानी अहमदाबाद</strong> खाली <strong>मेंटेनन्स</strong> व <strong>अदानी अहमदाबाद ॲनालिटिक्स</strong>. ही सफर डॅशबोर्डपासून सुरू होऊन प्रत्येक पेजवर जाते. मेनू आयकॉन प्रत्येक स्क्रीनवर वर डावीकडे आहे; पुढील प्रत्येक स्टेप त्याच्या पेजचा साइडबार मार्ग दाखवते.",
          voice: "मेनू प्रत्येक पेज उघडतो — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू, आणि अदानी अहमदाबाद खाली मेंटेनन्स व ॲनालिटिक्स पेज. साइडबार उघडण्यासाठी वर डावीकडील मेनू आयकॉन दाबा.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक विजेट चालवणारे कंट्रोल',
          body: "<strong>साइडबार → डॅशबोर्ड</strong>. <strong>पेज</strong> सिलेक्टर, <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा खालील प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>एडिट लेआउट</strong> आणि <strong>शेअर</strong> आहेत.",
          voice: "साइडबार उघडा आणि डॅशबोर्ड निवडा. पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखेची रेंज पेजवरील प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज, लेआउट आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'फ्लो', title: 'दोन्ही फेज, प्रत्येक फ्लो',
          body: "<strong>प्लांट फ्लो मेट्रिक्स</strong>ने डॅशबोर्ड सुरू होतो: फेज-1 ची <strong>प्लांट एफिशिएन्सी</strong> (<strong>59.82%</strong>), मग प्रत्येक फेजचा इनलेट, MBR परमिएट आणि बॅकवॉश फ्लो — फेज-1 <strong>380.74</strong>, <strong>227.74</strong> आणि <strong>93.35 KL</strong>, फेज-2 <strong>234.78</strong>, <strong>182.58</strong> आणि <strong>60.67 KL</strong>. प्रत्येक कार्ड त्याचा कालावधी दाखवतो.",
          voice: "प्लांट फ्लो मेट्रिक्स एफिशिएन्सी, आणि दोन्ही फेजचा इनलेट, परमिएट आणि बॅकवॉश फ्लो दाखवतात — प्रत्येक कार्डवर त्याचा कालावधी आहे.",
        },
        {
          label: 'गुणवत्ता', title: 'प्रत्येक गुणवत्ता मर्यादा, गेजवर',
          body: "<strong>क्वालिटी पॅरामीटर्स</strong> प्रत्येक मर्यादा गेजवर दाखवतात — आउटलेट <strong>pH 8.28</strong>, <strong>COD 27.8</strong>, <strong>BOD 10.42</strong> (आपल्या 10 ppm संदर्भापेक्षा थोडा जास्त), <strong>TSS 4.99</strong>, ॲनॉक्सिक pH, एरेशन DO, MBR TMP आणि फ्लक्स, आणि आउटलेट ORP. हिरवा म्हणजे मर्यादेत; गेजवर होव्हर करून त्याचे <strong>थ्रेशोल्ड कॉन्फिगरेशन</strong> पाहा.",
          voice: "क्वालिटी पॅरामीटर्स प्रत्येक मर्यादा गेजवर दाखवतात — pH, COD, BOD, TSS, विरघळलेला ऑक्सिजन, MBR प्रेशर आणि ORP. हिरवा म्हणजे मर्यादेत.",
        },
        {
          label: 'बायोलॉजी', title: 'स्लज कसा बसतो',
          body: "<strong>बायो हेल्थ ट्रॅक</strong> एका सॅम्पलचा <strong>स्लज सेटलिंग पॅटर्न</strong> दाखवतो — इथे <strong>27 नोव्हेंबर, सकाळी 8:04 – 9:44</strong> — 100 मिनिटांत, <strong>30</strong>, <strong>60</strong> आणि <strong>90</strong> मिनिटांवर मार्करसह. बाणांनी सॅम्पल बदला; वर उजवीकडे डाउनलोड, एक्सपँड किंवा एडिट करा.",
          voice: "बायो हेल्थ ट्रॅक दाखवतो की स्लजचा सॅम्पल शंभर मिनिटांत कसा बसतो, तीस, साठ आणि नव्वदला मार्करसह. बाणांनी सॅम्पल बदला.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा आणि चालण्याचे तास',
          body: "<strong>एनर्जी अँड ऑटोमेशन स्टेटस</strong>: प्रत्येक फेजचा <strong>ऊर्जा वापर</strong> (फेज-1 <strong>510.22 kWh</strong>), आणि प्रत्येक मशीनचे <strong>चालण्याचे तास</strong> — ऑइल स्किमर आणि ॲनॉक्सिक ॲजिटेटर <strong>24</strong>, एरेशन ब्लोअर <strong>9.97</strong> आणि <strong>14.03</strong>, MBR एअर ब्लोअर, परमिएट पंप — फेज-2 च्या वेगळ्या यादीसह. कोणताही चार्ट एक्सपँड करा, किंवा तो <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्ये बदला.",
          voice: "एनर्जी अँड ऑटोमेशन स्टेटस प्रत्येक फेजचा वापर, आणि दोन्ही फेजच्या प्रत्येक मशीनचे चालण्याचे तास दाखवतो. चार्ट एक्सपँड करा, किंवा टेबल किंवा बार ग्राफमध्ये बदला.",
        },
        {
          label: 'इतिहास', title: 'अलीकडील तिकिटे, डॅशबोर्डवर',
          body: "<strong>टिकेट्स हिस्ट्री</strong> नवीनतम तिकिटे त्यांच्या प्राधान्य, प्लांट आणि प्रकारासह दाखवते — <em>आउटलेटवर ORP डेटा मर्यादेबाहेर</em>, <em>OCEMS सेन्सर BOD जास्त दाखवत आहे</em>, <em>SHT टाकी पातळी 50% पोहोचली</em>. विजेटमधूनच जोडा, डाउनलोड करा किंवा लिंक करा.",
          voice: "टिकेट्स हिस्ट्री नवीनतम तिकिटे त्यांच्या प्राधान्य आणि प्रकारासह दाखवते — जसे आउटलेटवर ORP मर्यादेबाहेर, किंवा OCEMS चे जास्त रीडिंग.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'केमिकल, साठा आणि वापर',
          body: "<strong>साइडबार → इन्व्हेंटरी</strong>. <strong>इन्व्हेंटरी</strong> अदानी अहमदाबादचे प्रत्येक केमिकल दाखवते — <strong>युरिया</strong>, <strong>क्लोरीन बॅलन्स</strong>, <strong>DAP</strong>, <strong>सायट्रिक ॲसिड</strong> (115 kg), <strong>हायपो</strong> (325 kg), <strong>पॉली</strong> (40 kg) — उपलब्ध साठा, मागील वापर, आणि <strong>प्रत्यक्ष</strong> विरुद्ध <strong>अपेक्षित</strong> वापरासह. इशारा आयकॉन काय भरायचे किंवा नोंदवायचे ते दाखवतो.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. इन्व्हेंटरी प्रत्येक केमिकलचा साठा, मागील वापर, आणि प्रत्यक्ष विरुद्ध अपेक्षित वापर दाखवते. इशारा आयकॉन कशाकडे लक्ष द्यायचे ते सांगतो.",
        },
        {
          label: 'तिकिटे', title: 'ओपन, ओव्हरड्यू, एस्केलेटेड',
          body: "<strong>साइडबार → तिकिटे</strong>. <strong>तिकिटे</strong> पेज <strong>6 ओपन</strong> (<strong>5 ओव्हरड्यू</strong>, <strong>4 एस्केलेटेड</strong>) आणि <strong>39 क्लोज्ड</strong> मोजते, श्रेणीनुसार — प्रोसेस, इलेक्ट्रिकल, ॲडमिन, लॅब, DP सिस्टम, मेकॅनिकल. प्रत्येक तिकिटावर टॅग (<em>ऑटोमॅटिक</em>, <em>ओव्हरड्यू</em>, <em>एस्केलेशन लेव्हल 3</em>), श्रेणी आणि वेळ आहे; <strong>क्रिएट न्यू टिकेट</strong>ने नवीन तयार करा.",
          voice: "साइडबारमधून तिकिटे उघडा. तिकिटे पेज ओपन, ओव्हरड्यू आणि एस्केलेटेड तिकिटे श्रेणीनुसार मोजते. प्रत्येकावर त्याचे टॅग आणि वेळ आहे — किंवा नवीन तिकीट तयार करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'स्काडाव्ह्यूमध्ये तुमचा प्लांट',
          body: "<strong>साइडबार → स्काडाव्ह्यू – अदानी वर्कस्पेस</strong>. <strong>स्काडाव्ह्यू – अदानी वर्कस्पेस</strong> तुमचा प्लांट एका <strong>लाइव्ह</strong> कार्डच्या रूपात दाखवतो — <strong>अदानी STP</strong>. वेळ निवडा आणि <strong>प्ले</strong> दाबा, किंवा <strong>सिलेक्ट पेज</strong> वापरा. प्लांट उघडण्यासाठी कार्डवर क्लिक करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. स्काडाव्ह्यू तुमचा प्लांट लाइव्ह कार्डच्या रूपात दाखवतो. प्लांट उघडण्यासाठी त्यावर क्लिक करा, किंवा वेळ निवडून प्ले दाबा.",
        },
        {
          label: 'प्रोसेस', title: 'संपूर्ण STP, लाइव्ह',
          body: "<strong>अदानी STP</strong> दोन्ही ट्रेन एका <strong>लाइव्ह</strong> प्रोसेस डायग्राममध्ये दाखवतो — स्क्रीन, इक्वलायझेशन, ॲनॉक्सिक आणि एरेशन टाक्या, MBR, सॉफ्टनर आणि सॉफ्ट वॉटर टाकी, प्रत्येकावर लाइव्ह मूल्यांसह. <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong> आणि <strong>सेट ॲज डिफॉल्ट</strong> वापरा, आणि खाली उजवीकडे झूम करा.",
          voice: "STP डायग्राम दोन्ही ट्रेन लाइव्ह दाखवतो, स्क्रीनपासून MBR मधून सॉफ्ट वॉटर टाकीपर्यंत. ग्रुप कंट्रोल किंवा युनिट प्रोसेस उघडा, आणि झूम करा.",
        },
        {
          label: 'ॲनालिटिक्स', title: 'संपूर्ण प्लांट एका रांगेत',
          body: "<strong>साइडबार → अदानी अहमदाबाद → अदानी अहमदाबाद ॲनालिटिक्स</strong>. <strong>अदानी अहमदाबाद ॲनालिटिक्स</strong> <strong>डिफॉल्ट ॲनालिटिक्स पेज – 1400 KLD</strong> वर त्याच कंट्रोलसह उघडते. <strong>प्लांट समरी</strong>: <strong>OCEMS</strong> आउटलेट टेबल (COD <strong>32.52</strong>, BOD <strong>12.14</strong>, pH <strong>8.97</strong>, TSS <strong>5.09</strong>), एकूण ऊर्जा, आणि इनलेट फ्लो, MBR परमिएट, <strong>प्रति KL ऊर्जा</strong> (<strong>1.34</strong>), <strong>हायड्रॉलिक एफिशिएन्सी</strong> (<strong>84.33%</strong>) आणि सॉफ्ट वॉटरच्या टाइल्स.",
          voice: "साइडबारमध्ये अदानी अहमदाबाद उघडा, मग त्याचे ॲनालिटिक्स पेज. ॲनालिटिक्स पेज प्लांट समरीवर उघडते — OCEMS आउटलेट टेबल, एकूण ऊर्जा, आणि फ्लो, प्रति किलोलिटर ऊर्जा आणि हायड्रॉलिक एफिशिएन्सीच्या टाइल्स.",
        },
        {
          label: 'चार्ट', title: 'चार्ट उघडा, कोणताही बिंदू वाचा',
          body: "विजेट एक्सपँड करून पूर्ण आकारात पाहा. रीडिंगसाठी होव्हर करा — <em>27 नोव्हेंबर सकाळी 08:48, आउटलेट COD 21.11, ॲग्रिगेशन टाइप: रॉ</em> — आणि सीरिज लपवण्यासाठी किंवा दाखवण्यासाठी लेजेंडवर क्लिक करा. झूमनंतर <strong>रीसेट झूम</strong>; <strong>सेव्ह करंट व्ह्यू</strong> बदल जतन करतो.",
          voice: "कोणताही चार्ट एक्सपँड करा, अचूक रीडिंगसाठी होव्हर करा, आणि सीरिज लपवण्यासाठी किंवा दाखवण्यासाठी लेजेंडवर क्लिक करा. सेव्ह करंट व्ह्यू बदल जतन करतो.",
        },
        {
          label: 'प्रायमरी', title: 'स्क्रीन आणि इक्वलायझेशन',
          body: "<strong>प्रायमरी</strong>: <strong>बार स्क्रीन-1 चोकिंग लेव्हल</strong> (<strong>50%</strong>, संदर्भ 75% पेक्षा कमी), प्रत्येक फेजचा इनलेट फ्लो टोटलायझर, इक्वलायझेशन आउटलेट फ्लो आणि <strong>इक्वलायझेशन टाकी पातळी</strong>, तसेच EQT पातळी (<strong>150.69 cm</strong>) आणि व्हॉल्यूम (<strong>113.41 KL</strong>) च्या टाइल्स. मॅन्युअल EQT पॅरामीटर्स या कालावधीत <em>नो डेटा</em> दाखवतात.",
          voice: "प्रायमरी ट्रीटमेंट स्क्रीन चोकिंग, प्रत्येक फेजचा इनलेट फ्लो, आणि इक्वलायझेशन टाकीचा फ्लो, पातळी आणि व्हॉल्यूम दाखवते.",
        },
        {
          label: 'सेकंडरी', title: 'बायोलॉजी आणि MBR',
          body: "<strong>सेकंडरी</strong>: ॲनॉक्सिक टाकी pH, एरेशन टाकी <strong>DO</strong>, प्रोसेस एअर ब्लोअर फ्रिक्वेन्सी, <strong>MBR टाकी पातळी</strong> (<strong>95.89%</strong>), परमिएट आणि बॅकवॉश फ्लो, आणि परमिएट पंप फ्रिक्वेन्सी — मग फेज-2 साठी हाच संच, MBR ब्लोअर फ्रिक्वेन्सी, <strong>TMP</strong> आणि स्लज रीसर्क्युलेशन फ्लोसह.",
          voice: "सेकंडरी ट्रीटमेंट ॲनॉक्सिक आणि एरेशन टाक्या, ब्लोअर, MBR पातळी, परमिएट फ्लो आणि पंप फ्रिक्वेन्सी दाखवते — दोन्ही फेजसाठी.",
        },
        {
          label: 'टर्शियरी', title: 'पॉलिशिंग आणि सॉफ्टनिंग',
          body: "<strong>टर्शियरी</strong>: प्रत्येक फेजचा आउटलेट <strong>ORP</strong>, <strong>अपेक्षित क्लोरीन डोसिंग</strong>, <strong>सॉफ्टनर-1</strong> आणि <strong>सॉफ्टनर-2</strong> चे इनलेट व आउटलेट प्रेशर, सॉफ्टनर आउटलेट फ्लो, आणि सिंचन व सॉफ्ट वॉटर टाकी पातळ्या. बॅकवॉश टाकी पातळी आणि तिच्या टाइल्स अगदी वर आहेत.",
          voice: "टर्शियरी ट्रीटमेंट आउटलेट ORP, क्लोरीन डोसिंग, सॉफ्टनर प्रेशर आणि फ्लो, आणि सिंचन व सॉफ्ट वॉटर टाकी पातळ्या दाखवते.",
        },
        {
          label: 'स्लज', title: 'स्लज, टाकीनिहाय',
          body: "<strong>स्लज रिमूव्हल अँड केमिकल डोसिंग सिस्टम</strong>: प्रत्येक फेजचा व्हॉल्यूट प्रेस फीड फ्लो आणि <strong>स्लज होल्डिंग टाकी</strong> पातळी — फेज-1 <strong>90.81%</strong>, फेज-2 <strong>93.89%</strong> — तसेच SHT पातळी (<strong>363 cm</strong>, 450 च्या तुलनेत) आणि व्हॉल्यूम (<strong>17.94 KL</strong>) च्या टाइल्स.",
          voice: "स्लज विभाग व्हॉल्यूट प्रेस फीड फ्लो, आणि प्रत्येक स्लज होल्डिंग टाकी किती भरली आहे — टक्के, सेंटीमीटर आणि किलोलिटरमध्ये दाखवतो.",
        },
        {
          label: 'उपकरणे', title: 'चालू की बंद, मशीननिहाय',
          body: "<strong>इक्विपमेंट परफॉर्मन्स अँड ऑटोमेशन</strong>: <strong>उपकरणांचे चालण्याचे तास</strong> (ऑटो फाइन स्क्रीन <strong>20.4</strong>, म्युनिसिपलकडे ट्रान्सफर पंप, ॲजिटेटर, ब्लोअर), मग प्रत्येक मशीनचा ऑन/ऑफ चार्ट (<strong>1 = ON</strong>) — रॉ वॉटर ट्रान्सफर पंप, EQT बायपास पंप, ऑटो फाइन स्क्रीन, ॲजिटेटर, एरेशन आणि MBR ब्लोअर — आणि ब्लोअर हेडर प्रेशर. प्रत्येक स्विच पाहण्यासाठी चार्ट एक्सपँड करा.",
          voice: "इक्विपमेंट परफॉर्मन्स चालण्याचे तास, मग प्रत्येक मशीनचा ऑन-ऑफ चार्ट दाखवतो — पंप, स्क्रीन, ॲजिटेटर आणि ब्लोअर.",
        },
        {
          label: 'स्थिती', title: 'ट्रिप, डोसिंग आणि निर्जंतुकीकरण',
          body: "आणखी खाली: <strong>डिसइन्फेक्शन सिस्टम स्टेटस</strong>, <strong>हायपो डोसिंग लेव्हल स्विच</strong>, सायट्रिक ॲसिड आणि हायपो डोसिंग, UV आणि सॉफ्टनर व्हॉल्व्ह, आणि प्रत्येक पंप व स्क्रीनचा <strong>ट्रिप स्टेटस</strong> (<strong>1 = TRIP</strong>) — या कालावधीत सर्व <strong>0.00</strong> — तसेच फेज-2 चे स्क्रीन आणि ब्लोअर.",
          voice: "आणखी खाली निर्जंतुकीकरण आणि डोसिंग स्थिती, लेव्हल स्विच, आणि प्रत्येक पंप व स्क्रीनचा ट्रिप स्टेटस आहे — या कालावधीत एकही ट्रिप नाही.",
        },
        {
          label: 'रेंज', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "<strong>ग्रॅन्युलॅरिटी</strong> <strong>तास</strong> आणि <strong>दिवस</strong> यांमध्ये बदला, किंवा प्रीसेट निवडा — <strong>आज</strong> ते <strong>मागील 30 दिवस</strong>. रेंज पिकरमध्ये <strong>मागील 3</strong> आणि <strong>6 महिने</strong> आणि <strong>कस्टम</strong>, <strong>12 / 24 तास</strong> फॉरमॅट, दैनिक वेळ-स्लॉटसाठी <strong>स्मार्ट अवर्स</strong>, आणि मोठ्या कालावधीसाठी <strong>आठवडे</strong> किंवा <strong>महिने</strong> आहेत. <strong>अप्लाय सिलेक्शन</strong> — इथे <strong>1 ऑगस्ट – 27 नोव्हेंबर</strong>.",
          voice: "प्रीसेट निवडा किंवा रेंज पिकर उघडा — सहा महिन्यांपर्यंत, कस्टम रेंज, स्मार्ट अवर्स, आणि आठवडा किंवा महिन्यानुसार बेरीज. मग अप्लाय करा.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्लांटच्या झलकेसाठी <strong>डॅशबोर्ड</strong>. प्रत्येक संख्येमागील ट्रेंडसाठी <strong>अदानी अहमदाबाद ॲनालिटिक्स</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. केमिकलसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>. <strong>मेंटेनन्स</strong> मेनूमध्ये प्लांटखाली आहे. हे सर्व साइडबारमधून उघडतात — मेंटेनन्स: <strong>साइडबार → अदानी अहमदाबाद → मेंटेनन्स</strong>.",
          voice: "झलकेसाठी डॅशबोर्ड, ट्रेंडसाठी ॲनालिटिक्स, लक्ष देण्याच्या गोष्टींसाठी तिकिटे, केमिकलसाठी इन्व्हेंटरी, आणि लाइव्ह स्काडाव्ह्यू. हे सर्व साइडबारमधून उघडतात.",
        },
      ],
    },
  },
};

export default lesson;
