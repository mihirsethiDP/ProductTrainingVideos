import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-uptown-dashboard`;

/**
 * Demo — Ireo Uptown (Abante Integrated Facility Management Limited
 * workspace), platform tour. (hidden module-demos)
 *
 * Built from the 4:27 recording uploaded 2026-11-28 (Content Studio job
 * 530dfa03, demo_style=overview, no notes). New demo — no earlier Uptown demo.
 *
 * The recording: Dashboard (page STP, Hours / Last 24 Hours) top to bottom —
 * Water Quantity (Plant Efficiency, Total Inlet / Outlet Water), Water Quality
 * (Data Input – Water Quality Parameters, Aeration Tank DO and SV-30), Energy
 * Consumption (chart expanded, Choose chart → Table / Bar Graph), Current
 * Status & Manual Tickets (Tank Level, Inlet & Outlet Flow, Equipment Running
 * Hours, Total Inlet & Outlet Water, the "Treated Water tank drain line
 * damage" ticket widget) → side menu → Inventory (Uptown Store, 12 items) →
 * Tickets (counters, list, one ticket opened with its history) → ScadaView –
 * Abante workspace → Ireo Uptown process diagram → Ireo Uptown Analytics
 * (Detailed View: Water Quantity and Availability, an expanded Tank Levels
 * chart with a series toggled off, Choose chart → Table with the Save Current
 * View bar, Inlet and Outlet Water Quality, Biological Process Health, Process
 * Analytics, Energy Consumption, Equipment Performance and Maintenance, SV-30
 * Data, Auto Manual, Trip Status), then the granularity and preset dropdowns
 * (Days, Last 10 Days) and the range picker (Last 6 Months, Weeks / Months).
 *
 * Style: `overview` — one step per page or feature area, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground; cross-frame patches from neighbouring frames on the menu, the
 * efficiency card header, the gap between status widgets and the ScadaView
 * breadcrumb).
 *
 * Judgement calls:
 *  - The dashboard's Energy chart is the one expanded in the recording, so it
 *    carries the widget-tools step; the analytics Tank Levels chart carries
 *    series toggling and the Table / Save Current View step.
 *  - In the Choose-chart and Last-30-Days frames the pointer sits on the icon
 *    / menu text the narration names; the erase leaves a faint smudge there
 *    rather than hiding the tooltip or menu.
 *  - Inventory's red warning flags are described as flags on each item, not
 *    interpreted (no threshold is visible on screen).
 *  - The manual-ticket widget showed "No Tickets!" for its window; said so.
 *  - Process Analytics' bar-screen card showed "No Data Available"; said so.
 *  - The fifth header icon is not named; refresh, download and settings are.
 */
const lesson: Lesson = {
  id: 'demo-uptown-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 17,
  estimatedMinutes: 4,
  expiresAt: '2026-12-28', // 30 days after the job's upload (2026-11-28) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    quantity: `${BASE}/quantity.jpg`,
    quality: `${BASE}/quality.jpg`,
    energy: `${BASE}/energy.jpg`,
    expand: `${BASE}/expand.jpg`,
    status: `${BASE}/status.jpg`,
    totals: `${BASE}/totals.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    scada: `${BASE}/scada.jpg`,
    process: `${BASE}/process.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    zoom: `${BASE}/zoom.jpg`,
    table: `${BASE}/table.jpg`,
    aquality: `${BASE}/aquality.jpg`,
    bio: `${BASE}/bio.jpg`,
    aenergy: `${BASE}/aenergy.jpg`,
    equip: `${BASE}/equip.jpg`,
    autotrip: `${BASE}/autotrip.jpg`,
    presets: `${BASE}/presets.jpg`,
    range: `${BASE}/range.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Everything, one menu away',
      spotlight: { top: '9%', left: '0%', width: '15.8%', height: '47%' },
      cursor: [
        { at: 0, x: 4, y: 13.6 },
        { at: 0.2, x: 4, y: 20.4 },
        { at: 0.4, x: 4, y: 27.2 },
        { at: 0.6, x: 6, y: 37 },
        { at: 0.8, x: 5, y: 51.2 },
        { at: 0.92, x: 14, y: 51.2 },
      ],
    },
    // S2 — page controls (dashboard bar)
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every page',
      spotlight: { top: '19%', left: '1.5%', width: '97.5%', height: '13.5%' },
      cursor: [
        { at: 0, x: 11, y: 26.2 },
        { at: 0.25, x: 46.5, y: 26.2 },
        { at: 0.4, x: 55, y: 26.2 },
        { at: 0.55, x: 68, y: 26.2 },
        { at: 0.65, x: 85, y: 26.2 },
        { at: 0.8, x: 76, y: 14.6 },
        { at: 0.9, x: 81, y: 14.6 },
        { at: 0.97, x: 86, y: 14.6 },
      ],
    },
    // S3 — Water Quantity
    {
      mode: 'detail', screenshot: 'quantity', caption: 'Water in, water out',
      spotlight: { top: '41%', left: '1.5%', width: '48.5%', height: '35%' },
      cursor: [
        { at: 0, x: 9.5, y: 58 },
        { at: 0.25, x: 25.5, y: 56 },
        { at: 0.5, x: 41.8, y: 56 },
        { at: 0.7, x: 14.5, y: 71.5 },
        { at: 0.82, x: 31, y: 71.5 },
        { at: 0.94, x: 47, y: 71.5 },
      ],
    },
    // S4 — Water Quality
    {
      mode: 'detail', screenshot: 'quality', caption: 'Quality against its reference',
      spotlight: { top: '19%', left: '1.5%', width: '64.5%', height: '70%' },
      cursor: [
        { at: 0, x: 17, y: 22.5 },
        { at: 0.15, x: 17, y: 49 },
        { at: 0.28, x: 17, y: 55 },
        { at: 0.41, x: 17, y: 61 },
        { at: 0.54, x: 17, y: 68 },
        { at: 0.72, x: 42, y: 33 },
        { at: 0.9, x: 58, y: 33 },
      ],
    },
    // S5 — Energy
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, and energy per KL',
      spotlight: { top: '16.5%', left: '1.5%', width: '48.5%', height: '70%' },
      cursor: [
        { at: 0, x: 17, y: 45 },
        { at: 0.2, x: 26.5, y: 37 },
        { at: 0.4, x: 42, y: 31 },
        { at: 0.55, x: 44.5, y: 47 },
        { at: 0.75, x: 42, y: 66 },
        { at: 0.9, x: 45.5, y: 82 },
      ],
    },
    // S6 — expanded chart + widget tools
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart, change its type',
      spotlight: { top: '13.5%', left: '4.8%', width: '90.5%', height: '72.5%' },
      cursor: [
        { at: 0, x: 13, y: 17 },
        { at: 0.3, x: 50, y: 59 },
        { at: 0.55, x: 88.5, y: 32 },
        { at: 0.75, x: 88.5, y: 17 },
        { at: 0.92, x: 94.2, y: 17 },
      ],
    },
    // S7 — Current Status
    {
      mode: 'detail', screenshot: 'status', caption: 'Tanks, flows and running hours',
      spotlight: { top: '17%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 12, y: 34 },
        { at: 0.18, x: 28, y: 49 },
        { at: 0.36, x: 50, y: 47 },
        { at: 0.5, x: 60, y: 24 },
        { at: 0.66, x: 82, y: 34 },
        { at: 0.8, x: 82, y: 46.5 },
        { at: 0.93, x: 96, y: 72.6 },
      ],
    },
    // S8 — Total inlet & outlet + manual ticket widget
    {
      mode: 'detail', screenshot: 'totals', caption: 'Running totals and manual tickets',
      spotlight: { top: '30%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 17, y: 33 },
        { at: 0.25, x: 28, y: 51.5 },
        { at: 0.45, x: 28, y: 60.5 },
        { at: 0.65, x: 66, y: 33 },
        { at: 0.8, x: 66, y: 67.6 },
        { at: 0.93, x: 45, y: 95.6 },
      ],
    },
    // S9 — Inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock and consumption',
      spotlight: { top: '15%', left: '1.8%', width: '96.4%', height: '83%' },
      cursor: [
        { at: 0, x: 4, y: 39 },
        { at: 0.15, x: 5.8, y: 39 },
        { at: 0.3, x: 43, y: 25 },
        { at: 0.45, x: 41, y: 39 },
        { at: 0.6, x: 56, y: 25 },
        { at: 0.72, x: 55, y: 37.6 },
        { at: 0.86, x: 86, y: 20.6 },
        { at: 0.95, x: 78, y: 37.6 },
      ],
    },
    // S10 — Tickets
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '18.5%', left: '1.8%', width: '96.4%', height: '17.5%' },
      cursor: [
        { at: 0, x: 13.5, y: 24 },
        { at: 0.2, x: 42, y: 24 },
        { at: 0.4, x: 66, y: 25 },
        { at: 0.55, x: 89, y: 25 },
        { at: 0.75, x: 17, y: 42.2 },
        { at: 0.92, x: 93, y: 14.6 },
      ],
    },
    // S11 — one ticket
    {
      mode: 'detail', screenshot: 'ticket', caption: 'The full story of a ticket',
      spotlight: { top: '13.5%', left: '9.5%', width: '81%', height: '74%' },
      cursor: [
        { at: 0, x: 27, y: 18.2 },
        { at: 0.15, x: 13, y: 35.5 },
        { at: 0.28, x: 20, y: 47 },
        { at: 0.42, x: 28, y: 59 },
        { at: 0.56, x: 54, y: 31.4 },
        { at: 0.7, x: 64, y: 61.4 },
        { at: 0.82, x: 60, y: 73.4 },
        { at: 0.94, x: 87, y: 82.4 },
      ],
    },
    // S12 — ScadaView workspace
    {
      mode: 'detail', screenshot: 'scada', caption: 'Your plant, live',
      spotlight: { top: '34%', left: '33%', width: '29%', height: '47%' },
      cursor: [
        { at: 0, x: 12, y: 14 },
        { at: 0.2, x: 24.7, y: 14 },
        { at: 0.4, x: 73, y: 14 },
        { at: 0.55, x: 91, y: 14 },
        { at: 0.75, x: 47, y: 55 },
        { at: 0.9, x: 45.5, y: 77 },
      ],
    },
    // S13 — Ireo Uptown process diagram
    {
      mode: 'detail', screenshot: 'process', caption: 'The process, end to end',
      spotlight: { top: '30%', left: '2%', width: '96%', height: '63%' },
      cursor: [
        { at: 0, x: 6.5, y: 18.6 },
        { at: 0.12, x: 16, y: 12.8 },
        { at: 0.26, x: 12, y: 55 },
        { at: 0.4, x: 38, y: 46 },
        { at: 0.54, x: 64, y: 52 },
        { at: 0.68, x: 71.5, y: 18.6 },
        { at: 0.8, x: 79.5, y: 18.6 },
        { at: 0.92, x: 93.5, y: 83 },
      ],
    },
    // S14 — Analytics: Water Quantity and Availability
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Ireo Uptown Analytics',
      spotlight: { top: '40%', left: '1.8%', width: '96%', height: '53%' },
      cursor: [
        { at: 0, x: 11, y: 26.2 },
        { at: 0.18, x: 13, y: 43.4 },
        { at: 0.34, x: 38, y: 43.4 },
        { at: 0.5, x: 62.5, y: 43.4 },
        { at: 0.66, x: 80.5, y: 55 },
        { at: 0.8, x: 92, y: 55 },
        { at: 0.92, x: 80.5, y: 77.6 },
      ],
    },
    // S15 — expanded Tank Levels, series toggled
    {
      mode: 'detail', screenshot: 'zoom', caption: 'Show only the lines you need',
      spotlight: { top: '14%', left: '5%', width: '90%', height: '72%' },
      cursor: [
        { at: 0, x: 10, y: 17.2 },
        { at: 0.2, x: 34.5, y: 25.4 },
        { at: 0.35, x: 48, y: 25.4 },
        { at: 0.5, x: 61, y: 25.4, click: true },
        { at: 0.68, x: 89.5, y: 35 },
        { at: 0.8, x: 89.5, y: 64.6 },
        { at: 0.93, x: 88.5, y: 17.2 },
      ],
    },
    // S16 — Choose chart → Table, Save Current View
    {
      mode: 'detail', screenshot: 'table', caption: 'A table, and a view you can keep',
      spotlight: { top: '40.5%', left: '2%', width: '24%', height: '52%' },
      cursor: [
        { at: 0, x: 21.2, y: 43.4, click: true },
        { at: 0.2, x: 12, y: 62.8 },
        { at: 0.32, x: 12, y: 69.4 },
        { at: 0.44, x: 12, y: 76 },
        { at: 0.62, x: 67.6, y: 94.8 },
        { at: 0.78, x: 77.4, y: 94.8 },
        { at: 0.92, x: 87.2, y: 94.8 },
      ],
    },
    // S17 — Inlet and Outlet Water Quality
    {
      mode: 'detail', screenshot: 'aquality', caption: 'Inlet and outlet quality',
      spotlight: { top: '30%', left: '2%', width: '55%', height: '53%' },
      cursor: [
        { at: 0, x: 6, y: 33.4 },
        { at: 0.15, x: 8, y: 46.2 },
        { at: 0.28, x: 8, y: 52.6 },
        { at: 0.41, x: 8, y: 59.2 },
        { at: 0.54, x: 8, y: 65.8 },
        { at: 0.67, x: 8, y: 72.4 },
        { at: 0.85, x: 51, y: 47.4 },
      ],
    },
    // S18 — Biological Process Health + Process Analytics
    {
      mode: 'detail', screenshot: 'bio', caption: 'Biology and process checks',
      spotlight: { top: '22%', left: '2%', width: '66.5%', height: '68%' },
      cursor: [
        { at: 0, x: 6, y: 37 },
        { at: 0.18, x: 17, y: 37 },
        { at: 0.36, x: 10, y: 58.6 },
        { at: 0.52, x: 25, y: 62 },
        { at: 0.68, x: 51, y: 62 },
        { at: 0.8, x: 62, y: 62 },
        { at: 0.92, x: 51, y: 84.6 },
      ],
    },
    // S19 — analytics Energy Consumption
    {
      mode: 'detail', screenshot: 'aenergy', caption: 'Energy on the analytics page',
      spotlight: { top: '26%', left: '2%', width: '66.5%', height: '54%' },
      cursor: [
        { at: 0, x: 8, y: 29.6 },
        { at: 0.3, x: 38, y: 42.6 },
        { at: 0.55, x: 50, y: 43.6 },
        { at: 0.8, x: 62, y: 43.6 },
      ],
    },
    // S20 — Equipment Performance and Maintenance
    {
      mode: 'detail', screenshot: 'equip', caption: 'Every pump, hour by hour',
      spotlight: { top: '30%', left: '2%', width: '96%', height: '53%' },
      cursor: [
        { at: 0, x: 8, y: 33.6 },
        { at: 0.14, x: 12, y: 40.8 },
        { at: 0.28, x: 12, y: 73.4 },
        { at: 0.42, x: 35, y: 33.6 },
        { at: 0.56, x: 58, y: 33.6 },
        { at: 0.7, x: 83, y: 33.6 },
        { at: 0.82, x: 94.8, y: 57.6 },
        { at: 0.93, x: 8, y: 87.4 },
      ],
    },
    // S21 — SV-30 data, Auto Manual, Trip Status
    {
      mode: 'detail', screenshot: 'autotrip', caption: 'Auto, manual or tripped',
      spotlight: { top: '55.5%', left: '2%', width: '96%', height: '35%' },
      cursor: [
        { at: 0, x: 12, y: 20 },
        { at: 0.12, x: 37, y: 20 },
        { at: 0.24, x: 62, y: 20 },
        { at: 0.36, x: 86, y: 20 },
        { at: 0.52, x: 6, y: 58.8 },
        { at: 0.68, x: 42, y: 58.8 },
        { at: 0.84, x: 72, y: 58.8 },
      ],
    },
    // S22 — granularity + presets
    {
      mode: 'detail', screenshot: 'presets', caption: 'Hours or days, quick presets',
      spotlight: { top: '19.5%', left: '46%', width: '53.5%', height: '47%' },
      cursor: [
        { at: 0, x: 50, y: 26.2 },
        { at: 0.2, x: 58.5, y: 26.2, click: true },
        { at: 0.35, x: 56, y: 33.4 },
        { at: 0.47, x: 57, y: 43 },
        { at: 0.59, x: 57.4, y: 52.4 },
        { at: 0.71, x: 57.6, y: 57.2 },
        { at: 0.83, x: 57.4, y: 62 },
        { at: 0.94, x: 68.5, y: 26.2 },
      ],
    },
    // S23 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '6%', left: '14.3%', width: '71.7%', height: '83.5%' },
      cursor: [
        { at: 0, x: 23, y: 17.6 },
        { at: 0.12, x: 40, y: 16.2 },
        { at: 0.24, x: 56.8, y: 22.8 },
        { at: 0.36, x: 26.5, y: 31.4 },
        { at: 0.46, x: 31.3, y: 31.4 },
        { at: 0.56, x: 18.4, y: 41.6 },
        { at: 0.68, x: 19, y: 62 },
        { at: 0.78, x: 19, y: 68 },
        { at: 0.94, x: 77.8, y: 85.8, click: true },
      ],
    },
    // S24 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9%', left: '0%', width: '15.8%', height: '47%' },
      cursor: [
        { at: 0, x: 4, y: 13.6 },
        { at: 0.2, x: 4, y: 27.2 },
        { at: 0.4, x: 4, y: 20.4 },
        { at: 0.6, x: 6, y: 37 },
        { at: 0.8, x: 5, y: 51.2 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Ireo Uptown,<br><em>the whole plant in one place.</em>',
      subtitle:
        'A quick tour of your platform — dashboard, inventory, tickets, ScadaView and Ireo Uptown Analytics — and how to move between them.',
      chapter: 'Demo · Ireo Uptown',
      steps: [
        {
          label: 'Navigate', title: 'Everything, one menu away',
          body: "The <strong>menu icon</strong> at the top left opens the sidebar: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Abante Integrated Facility Management Limited Workspace</strong>, and <strong>Ireo Uptown</strong>, which opens to the plant's <strong>Analytics</strong>.",
          voice: "Tap the menu icon at the top left to open the sidebar. It opens every page — the dashboard, inventory, tickets, ScadaView, and the analytics for Ireo Uptown.",
        },
        {
          label: 'Controls', title: 'The controls that drive every page',
          body: "Every page shares one bar: the <strong>Page</strong> selector (here <strong>STP</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates — together they drive every widget below. Top right sit <strong>refresh</strong>, <strong>download</strong> and <strong>settings</strong>.",
          voice: "On every page, the page selector, granularity and date range drive all the widgets. Refresh, download and settings sit top right.",
        },
        {
          label: 'Quantity', title: 'Water in, water out',
          body: "From the sidebar, open <strong>Dashboard</strong>. <strong>Water Quantity</strong> opens it: <strong>Plant Efficiency</strong> <strong>68.3%</strong>, <strong>Total Inlet Water</strong> <strong>307.62 KL</strong> and <strong>Total Outlet Water</strong> <strong>210.09 KL</strong> for 26 Nov 23:23 to 27 Nov 23:23. The badge under each card shows the change against the previous window.",
          voice: "From the sidebar, open Dashboard. Water quantity shows plant efficiency, total inlet and total outlet water, each with its change from the last period.",
        },
        {
          label: 'Quality', title: 'Quality against its reference',
          body: "<strong>Water Quality</strong> lists the logged values against their references: equalization pH <strong>7.60</strong> and TDS <strong>325</strong>, treated water pH <strong>7.90</strong> and TDS <strong>225 ppm</strong>. Beside them, <strong>Aeration Tank DO</strong> <strong>3</strong> and <strong>Aeration Tank SV-30</strong> <strong>20.25%</strong>.",
          voice: "Water quality lists pH and TDS for the equalization tank and treated water against their references, next to aeration tank D O and S V 30.",
        },
        {
          label: 'Energy', title: 'Energy, and energy per KL',
          body: "<strong>Energy Consumption</strong> charts the day's energy climbing to <strong>315.9</strong>, with <strong>Total Energy Consumption</strong> <strong>315.9</strong> (down 6%) and <strong>Energy Per KL</strong> <strong>1.5</strong> (down 32.2%) beside it.",
          voice: "Energy consumption charts the day's total, next to energy per kilolitre — down about a third on the previous window.",
        },
        {
          label: 'Tools', title: 'Open a chart, change its type',
          body: "Hover any widget for its tools: <strong>Download CSV</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (switch to a <strong>Table</strong> or <strong>Bar Graph</strong>), <strong>edit</strong> and <strong>info</strong>. Expanded, the energy chart shows every hourly point; drag to zoom and <strong>Reset Zoom</strong> to go back.",
          voice: "Hover any widget to download it, expand it, or switch it to a table or bar graph. Expanded charts zoom, and reset with one click.",
        },
        {
          label: 'Status', title: 'Tanks, flows and running hours',
          body: "<strong>Current Status &amp; Manual Tickets</strong> charts <strong>Tank Level (%)</strong> — treated water <strong>87.16</strong>, equalization tank-1 <strong>61.79</strong>, chlorine contact <strong>30.87</strong> — and <strong>Inlet &amp; Outlet Flow</strong>. <strong>Equipment Running Hours</strong> lists every pump, from reactor feed pump-1 at <strong>10.88</strong> to flushing pump-1 at <strong>24</strong>.",
          voice: "Current status charts every tank level and the inlet and outlet flows, and lists the running hours of each pump.",
        },
        {
          label: 'Totals', title: 'Running totals and manual tickets',
          body: "<strong>Total Inlet &amp; Outlet Water (KL)</strong> builds through the day to <strong>307.62</strong> in and <strong>210.09</strong> out. Beside it, the <strong>Treated Water tank drain line damage</strong> widget tracks that manual ticket — <strong>No Tickets!</strong> in its current window.",
          voice: "Running totals build inlet and outlet volume through the day, and a manual-ticket widget tracks the treated water tank drain line.",
        },
        {
          label: 'Inventory', title: 'Stock and consumption',
          body: "From the sidebar, open <strong>Inventory</strong>. It lists the <strong>Uptown Store</strong>'s 12 items — chemicals like <strong>Urea</strong> (<strong>27 Kg</strong>), <strong>Chlorine Balance</strong> (<strong>236 Kg</strong>), <strong>DAP</strong>, <strong>Jaggery</strong>, <strong>EM</strong> and <strong>Poly</strong>, and consumables like FRC, DO and pH kits — with <strong>Stock Available</strong>, <strong>Last Consumption</strong> and <strong>Actual</strong> vs <strong>Expected</strong> consumption. A red flag marks each item to check.",
          voice: "From the sidebar, open Inventory. It lists every chemical and kit in the Uptown store with its stock, last consumption, and actual against expected use.",
        },
        {
          label: 'Tickets', title: 'Tickets, counted and sorted',
          body: "From the sidebar, open <strong>Tickets</strong>. It counts <strong>5 open</strong> (4 overdue, 3 escalated) and <strong>35 closed</strong>, split by category — Electrical, Process, Mechanical, Lab, Admin, DP System. Each ticket lists its tags and plant, like <em>MGF inlet pressure is more than 2.5 kg/cm2</em>. <strong>Create New Ticket</strong> sits top right.",
          voice: "From the sidebar, open Tickets. It counts what's open, overdue and escalated, split by category, and lists each issue with its tags.",
        },
        {
          label: 'Ticket', title: 'The full story of a ticket',
          body: "Opening a ticket shows its <strong>Plant</strong>, <strong>Problem</strong>, <strong>Description</strong> — <em>Too much pressure difference between MGF inlet and outlet. Do the MGF Backwash.</em> — <strong>Equipment</strong> (MGF) and <strong>Category</strong>. The <strong>History</strong> logs when it arose and when the system marked it overdue; add a comment, or <strong>Resolve</strong> it.",
          voice: "Each ticket shows the problem, what to do about it, and a history of every update — comment on it, or resolve it.",
        },
        {
          label: 'ScadaView', title: 'Your plant, live',
          body: "From the sidebar, open <strong>ScadaView – Abante Integrated Facility Management Limited Workspace</strong>. It opens the <strong>Abante Integrated Facility Management</strong> workspace, marked <strong>LIVE</strong>, with the time, a play button for replay and a <strong>Select Page</strong> list. Click the <strong>Ireo Uptown</strong> tile to open its process.",
          voice: "From the sidebar, open ScadaView. It shows your workspace live. Click the Ireo Uptown tile to open its process diagram.",
        },
        {
          label: 'Process', title: 'The process, end to end',
          body: "The <strong>Ireo Uptown</strong> diagram runs from the inlet and equalization through aeration, the tube settlers and filters to the treated water tank, with the sludge line below — every pump and tank showing its live state. <strong>Group Control</strong>, <strong>Unit Processes</strong> and the zoom buttons sit around it.",
          voice: "The process diagram runs from inlet to treated water, every pump and tank live, with group control and unit processes at the top.",
        },
        {
          label: 'Analytics', title: 'Ireo Uptown Analytics',
          body: "In the sidebar, open <strong>Ireo Uptown</strong>, then <strong>Ireo Uptown Analytics</strong>. It opens on the <strong>Detailed View</strong>. <strong>Water Quantity and Availability</strong> charts <strong>Tank Levels</strong>, <strong>Inlet Flow</strong> and <strong>Outlet Flow</strong>, with tiles for <strong>Total Inlet Water</strong> (<strong>132.03 KL</strong> on flowmeter-1), <strong>Total Outlet Water</strong> (<strong>210.50 KL</strong>) and <strong>Plant Efficiency</strong> (<strong>68.31%</strong>).",
          voice: "In the sidebar, open Ireo Uptown, then its analytics page. It opens on tank levels, inlet and outlet flow, with tiles for total water and plant efficiency.",
        },
        {
          label: 'Series', title: 'Show only the lines you need',
          body: "Expand <strong>Tank Levels</strong> to read it full size, then click a legend entry to hide that line — here <strong>Equalization Tank</strong> is switched off, leaving treated water (<strong>87.25</strong>) and chlorine contact (<strong>31.48</strong>). Hover any point for its exact value.",
          voice: "Expand a chart and click a legend entry to hide that line, so you can compare just the tanks you care about.",
        },
        {
          label: 'Table', title: 'A table, and a view you can keep',
          body: "<strong>Choose chart</strong> turns Tank Levels into a <strong>Table</strong> — treated water <strong>87.25</strong>, chlorine contact <strong>31.48</strong>, equalization <strong>61.96</strong>. Any change you make raises the <strong>Save Current View</strong> bar: <strong>Save</strong>, <strong>Save As</strong> a new view, or <strong>Cancel</strong>.",
          voice: "Switch a chart to a table for exact numbers. Then save the layout, save it as a new view, or cancel.",
        },
        {
          label: 'Quality', title: 'Inlet and outlet quality',
          body: "<strong>Inlet and Outlet Water Quality</strong> lists <strong>Quality Parameters</strong> with their ranges — equalization pH <strong>7.60</strong>, treated pH <strong>7.90</strong>, equalization TDS <strong>325</strong>, treated TDS <strong>225</strong>, aeration tank pH <strong>7.80</strong> — and <strong>Average Treated Water Turbidity</strong> <strong>1.48 NTU</strong> against its 5 NTU reference.",
          voice: "Quality parameters list pH and TDS with their ranges, and treated water turbidity sits well under its reference.",
        },
        {
          label: 'Biology', title: 'Biology and process checks',
          body: "<strong>Biological Process Health</strong> shows <strong>Aeration tank DO</strong> <strong>3.00</strong> and <strong>SV-30</strong> <strong>20.25</strong>. <strong>Process Analytics</strong> charts <strong>Backwash (1 = ON)</strong> with each backwash cycle, beside <strong>Expected sludge wasting</strong>, <strong>Expected air demand</strong> and <strong>Bar Screen Choking Frequency</strong> (no data in this window).",
          voice: "Biological health shows D O and S V 30. Process analytics charts each backwash, with expected sludge wasting and air demand.",
        },
        {
          label: 'Energy', title: 'Energy on the analytics page',
          body: "<strong>Energy Consumption</strong> charts total energy through the window to <strong>315.7</strong>, with tiles for <strong>Energy Consumption (KW)</strong> <strong>315.70</strong> and <strong>Energy Consumption per KL</strong> <strong>1.06</strong>.",
          voice: "Energy consumption charts the total through the window, with tiles for total energy and energy per kilolitre.",
        },
        {
          label: 'Equipment', title: 'Every pump, hour by hour',
          body: "<strong>Equipment Performance and Maintenance</strong> lists <strong>Equipment running hours</strong> — aeration tank-3 <strong>23.95</strong>, sludge recirculation pump-3 <strong>13.48</strong>, filter feed pump-1 <strong>12.93</strong> — and charts <strong>Reactor Feed Pump</strong> and <strong>Sludge Recirculation Pump</strong> on/off states and <strong>Header Pressure</strong> (<strong>0.47</strong> against its 0.5 kg/cm2 reference). Blowers, filter feed pumps, filter pressure and backwash follow.",
          voice: "Equipment performance lists running hours, charts when each pump runs, and tracks header pressure against its reference.",
        },
        {
          label: 'Status', title: 'Auto, manual or tripped',
          body: "Garden, flushing, sump and screw feed pumps each get an on/off chart. Below, <strong>SV-30 Data</strong> tracks SV, SV-30, SV-60 and SV-90, <strong>Auto Manual (1 = Auto)</strong> shows which blowers and pumps run on auto, and <strong>Trip Status (1 = Trip)</strong> flags any that tripped.",
          voice: "Then every remaining pump, the settling data, which equipment runs on auto, and any that have tripped.",
        },
        {
          label: 'Presets', title: 'Hours or days, quick presets',
          body: "<strong>Granularity</strong> switches between <strong>Hours</strong> and <strong>Days</strong>, and the preset list offers <strong>Today</strong>, <strong>Last 24 Hours</strong>, <strong>Yesterday</strong>, and the <strong>Last 3</strong>, <strong>7</strong>, <strong>10</strong> or <strong>30 Days</strong>. On <strong>Days</strong> over the last 10 days, the tiles read <strong>2,136.93 KL</strong> out at <strong>66.54%</strong> efficiency.",
          voice: "Switch granularity to days and pick a preset — the last ten days, say — and every widget redraws for that window.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker adds <strong>Last 3</strong> and <strong>6 Months</strong> and <strong>Custom</strong> dates, a <strong>12</strong> or <strong>24 Hour</strong> clock, and <strong>Smart Hours</strong> to reuse a daily time slot. Granularity follows the period — <strong>Weeks</strong> or <strong>Months</strong> for six months — and <strong>Apply Selection</strong> redraws every chart: since 1 May, efficiency reads <strong>72.49%</strong>.",
          voice: "Pick preset or custom dates. Granularity follows the period, and apply selection redraws every chart.",
        },
        {
          label: 'Wrap', title: 'Which page for which job',
          body: "<strong>Dashboard</strong> for the plant at a glance. <strong>Tickets</strong> for what needs attention. <strong>Inventory</strong> for stock. <strong>ScadaView</strong> for the live process. <strong>Ireo Uptown Analytics</strong> for unit-by-unit trends.",
          voice: "Dashboard for the overview, tickets for what needs attention, inventory for stock, ScadaView live, and analytics for the trends.",
        },
      ],
    },
    hi: {
      title: 'आइरियो अपटाउन,<br><em>पूरा प्लांट एक जगह।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू और आइरियो अपटाउन एनालिटिक्स — और इनके बीच कैसे जाएँ।',
      chapter: 'डेमो · आइरियो अपटाउन',
      steps: [
        {
          label: 'नेविगेशन', title: 'सब कुछ, एक मेन्यू दूर',
          body: "ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइडबार खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट</strong>, <strong>स्काडाव्यू – अबांटे इंटीग्रेटेड फ़ैसिलिटी मैनेजमेंट लिमिटेड वर्कस्पेस</strong>, और <strong>आइरियो अपटाउन</strong>, जो प्लांट का <strong>एनालिटिक्स</strong> खोलता है।",
          voice: "ऊपर बाईं ओर मेन्यू आइकन से साइडबार खोलें। यह हर पेज खोलता है — डैशबोर्ड, इन्वेंटरी, टिकट, स्काडाव्यू, और आइरियो अपटाउन का एनालिटिक्स।",
        },
        {
          label: 'कंट्रोल', title: 'हर पेज चलाने वाले कंट्रोल',
          body: "हर पेज पर एक ही बार है: <strong>पेज</strong> सिलेक्टर (यहाँ <strong>STP</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें — ये मिलकर नीचे के हर विजेट को चलाते हैं। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong> और <strong>सेटिंग्स</strong> हैं।",
          voice: "हर पेज पर पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख सीमा सभी विजेट चलाते हैं। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'मात्रा', title: 'पानी अंदर, पानी बाहर',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। यह <strong>वॉटर क्वांटिटी</strong> से खुलता है: <strong>प्लांट एफ़िशिएंसी</strong> <strong>68.3%</strong>, <strong>कुल इनलेट पानी</strong> <strong>307.62 KL</strong> और <strong>कुल आउटलेट पानी</strong> <strong>210.09 KL</strong>, 26 नवंबर 23:23 से 27 नवंबर 23:23 तक। हर कार्ड के नीचे का बैज पिछली अवधि से बदलाव दिखाता है।",
          voice: "साइडबार से डैशबोर्ड खोलें। वॉटर क्वांटिटी प्लांट एफ़िशिएंसी, कुल इनलेट और कुल आउटलेट पानी दिखाती है, हर एक पिछली अवधि से बदलाव के साथ।",
        },
        {
          label: 'गुणवत्ता', title: 'संदर्भ के मुकाबले गुणवत्ता',
          body: "<strong>वॉटर क्वालिटी</strong> दर्ज मानों को उनके संदर्भ के साथ दिखाती है: इक्वलाइज़ेशन pH <strong>7.60</strong> और TDS <strong>325</strong>, ट्रीटेड वॉटर pH <strong>7.90</strong> और TDS <strong>225 ppm</strong>। साथ में <strong>एरेशन टैंक DO</strong> <strong>3</strong> और <strong>एरेशन टैंक SV-30</strong> <strong>20.25%</strong>।",
          voice: "वॉटर क्वालिटी इक्वलाइज़ेशन टैंक और ट्रीटेड पानी का pH और TDS संदर्भ के साथ दिखाती है, साथ में एरेशन टैंक डी ओ और एस वी 30।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, और प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कंज़म्प्शन</strong> दिन की ऊर्जा को <strong>315.9</strong> तक बढ़ते दिखाता है, साथ में <strong>कुल ऊर्जा खपत</strong> <strong>315.9</strong> (6% कम) और <strong>प्रति KL ऊर्जा</strong> <strong>1.5</strong> (32.2% कम)।",
          voice: "एनर्जी कंज़म्प्शन दिन की कुल ऊर्जा दिखाता है, साथ में प्रति किलोलीटर ऊर्जा — पिछली अवधि से लगभग एक तिहाई कम।",
        },
        {
          label: 'टूल', title: 'चार्ट खोलें, उसका प्रकार बदलें',
          body: "किसी भी विजेट पर होवर करें: <strong>CSV डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong> (<strong>टेबल</strong> या <strong>बार ग्राफ़</strong> में बदलें), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। एक्सपैंड करने पर ऊर्जा चार्ट हर घंटे का बिंदु दिखाता है; ज़ूम के लिए खींचें और वापस जाने के लिए <strong>रीसेट ज़ूम</strong> दबाएँ।",
          voice: "किसी भी विजेट पर होवर करके उसे डाउनलोड, एक्सपैंड, या टेबल या बार ग्राफ़ में बदलें। एक्सपैंड चार्ट ज़ूम होते हैं और एक क्लिक में रीसेट।",
        },
        {
          label: 'स्थिति', title: 'टैंक, फ़्लो और रनिंग घंटे',
          body: "<strong>करंट स्टेटस और मैनुअल टिकट</strong> <strong>टैंक लेवल (%)</strong> दिखाता है — ट्रीटेड वॉटर <strong>87.16</strong>, इक्वलाइज़ेशन टैंक-1 <strong>61.79</strong>, क्लोरीन कॉन्टैक्ट <strong>30.87</strong> — और <strong>इनलेट और आउटलेट फ़्लो</strong>। <strong>इक्विपमेंट रनिंग आवर्स</strong> हर पंप की सूची देता है, रिएक्टर फ़ीड पंप-1 <strong>10.88</strong> से फ़्लशिंग पंप-1 <strong>24</strong> तक।",
          voice: "करंट स्टेटस हर टैंक का लेवल और इनलेट-आउटलेट फ़्लो दिखाता है, और हर पंप के रनिंग घंटे बताता है।",
        },
        {
          label: 'कुल', title: 'चलता कुल और मैनुअल टिकट',
          body: "<strong>कुल इनलेट और आउटलेट पानी (KL)</strong> दिन भर में बढ़कर <strong>307.62</strong> अंदर और <strong>210.09</strong> बाहर पहुँचता है। साथ में <strong>ट्रीटेड वॉटर टैंक ड्रेन लाइन डैमेज</strong> विजेट उस मैनुअल टिकट को ट्रैक करता है — इस अवधि में <strong>कोई टिकट नहीं</strong>।",
          voice: "चलता कुल दिन भर का इनलेट और आउटलेट पानी जोड़ता है, और एक मैनुअल टिकट विजेट ट्रीटेड वॉटर टैंक की ड्रेन लाइन ट्रैक करता है।",
        },
        {
          label: 'इन्वेंटरी', title: 'स्टॉक और खपत',
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। यह <strong>अपटाउन स्टोर</strong> के 12 आइटम दिखाती है — <strong>यूरिया</strong> (<strong>27 Kg</strong>), <strong>क्लोरीन बैलेंस</strong> (<strong>236 Kg</strong>), <strong>DAP</strong>, <strong>गुड़</strong>, <strong>EM</strong> और <strong>पॉली</strong> जैसे केमिकल, और FRC, DO व pH किट जैसी उपभोग्य चीज़ें — <strong>उपलब्ध स्टॉक</strong>, <strong>पिछली खपत</strong> और <strong>वास्तविक</strong> बनाम <strong>अपेक्षित</strong> खपत के साथ। लाल निशान हर जाँचने वाले आइटम को चिह्नित करता है।",
          voice: "साइडबार से इन्वेंटरी खोलें। यह अपटाउन स्टोर के हर केमिकल और किट का स्टॉक, पिछली खपत, और वास्तविक बनाम अपेक्षित उपयोग दिखाती है।",
        },
        {
          label: 'टिकट', title: 'टिकट, गिने और छाँटे हुए',
          body: "साइडबार से <strong>टिकट</strong> खोलें। यह पेज <strong>5 खुले</strong> (4 ओवरड्यू, 3 एस्केलेटेड) और <strong>35 बंद</strong> टिकट गिनता है, श्रेणी के अनुसार बाँटकर — इलेक्ट्रिकल, प्रोसेस, मैकेनिकल, लैब, एडमिन, DP सिस्टम। हर टिकट अपने टैग और प्लांट के साथ दिखता है, जैसे <em>MGF इनलेट प्रेशर 2.5 kg/cm2 से ज़्यादा</em>। <strong>नया टिकट बनाएँ</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। यह पेज खुले, ओवरड्यू और एस्केलेटेड टिकट श्रेणी के अनुसार गिनता है, और हर समस्या को उसके टैग के साथ दिखाता है।",
        },
        {
          label: 'टिकट', title: 'एक टिकट की पूरी कहानी',
          body: "टिकट खोलने पर उसका <strong>प्लांट</strong>, <strong>समस्या</strong>, <strong>विवरण</strong> — <em>MGF इनलेट और आउटलेट के बीच बहुत ज़्यादा प्रेशर अंतर। MGF बैकवॉश करें।</em> — <strong>उपकरण</strong> (MGF) और <strong>श्रेणी</strong> दिखते हैं। <strong>हिस्ट्री</strong> दर्ज करती है कि समस्या कब आई और सिस्टम ने कब इसे ओवरड्यू किया; कमेंट जोड़ें या इसे <strong>रिज़ॉल्व</strong> करें।",
          voice: "हर टिकट समस्या, उसका समाधान, और हर अपडेट का इतिहास दिखाता है — उस पर कमेंट करें या उसे रिज़ॉल्व करें।",
        },
        {
          label: 'स्काडाव्यू', title: 'आपका प्लांट, लाइव',
          body: "साइडबार से <strong>स्काडाव्यू</strong> खोलें। यह <strong>अबांटे इंटीग्रेटेड फ़ैसिलिटी मैनेजमेंट</strong> वर्कस्पेस खोलता है, <strong>लाइव</strong> चिह्न के साथ — समय, रीप्ले के लिए प्ले बटन और <strong>पेज चुनें</strong> सूची। प्रोसेस खोलने के लिए <strong>आइरियो अपटाउन</strong> टाइल पर क्लिक करें।",
          voice: "साइडबार से स्काडाव्यू खोलें। यह आपका वर्कस्पेस लाइव दिखाता है। प्रोसेस डायग्राम खोलने के लिए आइरियो अपटाउन टाइल पर क्लिक करें।",
        },
        {
          label: 'प्रोसेस', title: 'प्रोसेस, शुरू से अंत तक',
          body: "<strong>आइरियो अपटाउन</strong> डायग्राम इनलेट और इक्वलाइज़ेशन से एरेशन, ट्यूब सेटलर और फ़िल्टर होते हुए ट्रीटेड वॉटर टैंक तक जाता है, नीचे स्लज लाइन के साथ — हर पंप और टैंक अपनी लाइव स्थिति दिखाता है। चारों ओर <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong> और ज़ूम बटन हैं।",
          voice: "प्रोसेस डायग्राम इनलेट से ट्रीटेड पानी तक जाता है, हर पंप और टैंक लाइव, ऊपर ग्रुप कंट्रोल और यूनिट प्रोसेस के साथ।",
        },
        {
          label: 'एनालिटिक्स', title: 'आइरियो अपटाउन एनालिटिक्स',
          body: "साइडबार में <strong>आइरियो अपटाउन</strong> खोलें, फिर <strong>आइरियो अपटाउन एनालिटिक्स</strong>। यह <strong>डिटेल्ड व्यू</strong> पर खुलता है। <strong>वॉटर क्वांटिटी एंड अवेलेबिलिटी</strong> <strong>टैंक लेवल</strong>, <strong>इनलेट फ़्लो</strong> और <strong>आउटलेट फ़्लो</strong> दिखाता है, साथ में <strong>कुल इनलेट पानी</strong> (फ़्लोमीटर-1 पर <strong>132.03 KL</strong>), <strong>कुल आउटलेट पानी</strong> (<strong>210.50 KL</strong>) और <strong>प्लांट एफ़िशिएंसी</strong> (<strong>68.31%</strong>) की टाइलें।",
          voice: "साइडबार में आइरियो अपटाउन खोलें, फिर उसका एनालिटिक्स पेज। यह टैंक लेवल, इनलेट और आउटलेट फ़्लो पर खुलता है, कुल पानी और प्लांट एफ़िशिएंसी की टाइलों के साथ।",
        },
        {
          label: 'लाइनें', title: 'सिर्फ़ ज़रूरी लाइनें दिखाएँ',
          body: "<strong>टैंक लेवल</strong> को पूरे आकार में देखने के लिए एक्सपैंड करें, फिर किसी लेजेंड पर क्लिक करके वह लाइन छिपाएँ — यहाँ <strong>इक्वलाइज़ेशन टैंक</strong> बंद है, बचे हैं ट्रीटेड वॉटर (<strong>87.25</strong>) और क्लोरीन कॉन्टैक्ट (<strong>31.48</strong>)। सटीक मान के लिए किसी भी बिंदु पर होवर करें।",
          voice: "चार्ट एक्सपैंड करें और किसी लेजेंड पर क्लिक करके वह लाइन छिपाएँ, ताकि सिर्फ़ ज़रूरी टैंकों की तुलना हो।",
        },
        {
          label: 'टेबल', title: 'एक टेबल, और सहेजने लायक व्यू',
          body: "<strong>चार्ट चुनें</strong> टैंक लेवल को <strong>टेबल</strong> में बदलता है — ट्रीटेड वॉटर <strong>87.25</strong>, क्लोरीन कॉन्टैक्ट <strong>31.48</strong>, इक्वलाइज़ेशन <strong>61.96</strong>। हर बदलाव पर <strong>सेव करंट व्यू</strong> बार आता है: <strong>सेव</strong>, नए व्यू के रूप में <strong>सेव ऐज़</strong>, या <strong>कैंसल</strong>।",
          voice: "सटीक संख्याओं के लिए चार्ट को टेबल में बदलें। फिर लेआउट सेव करें, नए व्यू के रूप में सेव करें, या कैंसल करें।",
        },
        {
          label: 'गुणवत्ता', title: 'इनलेट और आउटलेट गुणवत्ता',
          body: "<strong>इनलेट एंड आउटलेट वॉटर क्वालिटी</strong> <strong>क्वालिटी पैरामीटर</strong> उनकी सीमाओं के साथ दिखाता है — इक्वलाइज़ेशन pH <strong>7.60</strong>, ट्रीटेड pH <strong>7.90</strong>, इक्वलाइज़ेशन TDS <strong>325</strong>, ट्रीटेड TDS <strong>225</strong>, एरेशन टैंक pH <strong>7.80</strong> — और <strong>औसत ट्रीटेड वॉटर टर्बिडिटी</strong> <strong>1.48 NTU</strong>, 5 NTU संदर्भ के मुकाबले।",
          voice: "क्वालिटी पैरामीटर pH और TDS को उनकी सीमाओं के साथ दिखाते हैं, और ट्रीटेड पानी की टर्बिडिटी संदर्भ से काफ़ी नीचे है।",
        },
        {
          label: 'बायोलॉजी', title: 'बायोलॉजी और प्रोसेस जाँच',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टैंक DO</strong> <strong>3.00</strong> और <strong>SV-30</strong> <strong>20.25</strong> दिखाता है। <strong>प्रोसेस एनालिटिक्स</strong> <strong>बैकवॉश (1 = ON)</strong> का हर चक्र दिखाता है, साथ में <strong>अपेक्षित स्लज वेस्टिंग</strong>, <strong>अपेक्षित एयर डिमांड</strong> और <strong>बार स्क्रीन चोकिंग फ़्रीक्वेंसी</strong> (इस अवधि में डेटा नहीं)।",
          voice: "बायोलॉजिकल हेल्थ डी ओ और एस वी 30 दिखाता है। प्रोसेस एनालिटिक्स हर बैकवॉश दिखाता है, अपेक्षित स्लज वेस्टिंग और एयर डिमांड के साथ।",
        },
        {
          label: 'ऊर्जा', title: 'एनालिटिक्स पेज पर ऊर्जा',
          body: "<strong>एनर्जी कंज़म्प्शन</strong> अवधि भर की कुल ऊर्जा को <strong>315.7</strong> तक दिखाता है, साथ में <strong>एनर्जी कंज़म्प्शन (KW)</strong> <strong>315.70</strong> और <strong>प्रति KL एनर्जी कंज़म्प्शन</strong> <strong>1.06</strong> की टाइलें।",
          voice: "एनर्जी कंज़म्प्शन अवधि भर की कुल ऊर्जा दिखाता है, कुल ऊर्जा और प्रति किलोलीटर ऊर्जा की टाइलों के साथ।",
        },
        {
          label: 'उपकरण', title: 'हर पंप, घंटे दर घंटे',
          body: "<strong>इक्विपमेंट परफ़ॉर्मेंस एंड मेंटेनेंस</strong> <strong>उपकरण रनिंग घंटे</strong> दिखाता है — एरेशन टैंक-3 <strong>23.95</strong>, स्लज रीसर्कुलेशन पंप-3 <strong>13.48</strong>, फ़िल्टर फ़ीड पंप-1 <strong>12.93</strong> — और <strong>रिएक्टर फ़ीड पंप</strong> व <strong>स्लज रीसर्कुलेशन पंप</strong> की चालू/बंद स्थिति और <strong>हेडर प्रेशर</strong> (0.5 kg/cm2 संदर्भ के मुकाबले <strong>0.47</strong>) चार्ट करता है। फिर ब्लोअर, फ़िल्टर फ़ीड पंप, फ़िल्टर प्रेशर और बैकवॉश।",
          voice: "इक्विपमेंट परफ़ॉर्मेंस रनिंग घंटे बताता है, हर पंप कब चला यह दिखाता है, और हेडर प्रेशर को संदर्भ के मुकाबले ट्रैक करता है।",
        },
        {
          label: 'स्थिति', title: 'ऑटो, मैनुअल या ट्रिप',
          body: "गार्डन, फ़्लशिंग, संप और स्क्रू फ़ीड पंप — हर एक का चालू/बंद चार्ट है। नीचे <strong>SV-30 डेटा</strong> SV, SV-30, SV-60 और SV-90 ट्रैक करता है, <strong>ऑटो मैनुअल (1 = ऑटो)</strong> दिखाता है कि कौन से ब्लोअर और पंप ऑटो पर चलते हैं, और <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> ट्रिप हुए उपकरण बताता है।",
          voice: "फिर बाकी हर पंप, सेटलिंग डेटा, कौन सा उपकरण ऑटो पर चलता है, और कौन सा ट्रिप हुआ।",
        },
        {
          label: 'प्रीसेट', title: 'घंटे या दिन, तुरंत प्रीसेट',
          body: "<strong>ग्रैन्युलैरिटी</strong> <strong>घंटे</strong> और <strong>दिन</strong> के बीच बदलती है, और प्रीसेट सूची में <strong>आज</strong>, <strong>पिछले 24 घंटे</strong>, <strong>कल</strong>, और <strong>पिछले 3</strong>, <strong>7</strong>, <strong>10</strong> या <strong>30 दिन</strong> हैं। पिछले 10 दिनों पर <strong>दिन</strong> के हिसाब से टाइलें <strong>2,136.93 KL</strong> आउटलेट और <strong>66.54%</strong> एफ़िशिएंसी दिखाती हैं।",
          voice: "ग्रैन्युलैरिटी को दिन पर करें और कोई प्रीसेट चुनें — जैसे पिछले दस दिन — और हर विजेट उस अवधि के लिए फिर से बनता है।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि, कोई भी रिज़ॉल्यूशन',
          body: "रेंज पिकर में <strong>पिछले 3</strong> और <strong>6 महीने</strong> और <strong>कस्टम</strong> तारीखें, <strong>12</strong> या <strong>24 घंटे</strong> की घड़ी, और रोज़ का एक समय-स्लॉट दोहराने के लिए <strong>स्मार्ट आवर्स</strong> हैं। ग्रैन्युलैरिटी अवधि के हिसाब से चलती है — छह महीने के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong> — और <strong>अप्लाई सिलेक्शन</strong> हर चार्ट दोबारा बनाता है: 1 मई से एफ़िशिएंसी <strong>72.49%</strong>।",
          voice: "प्रीसेट या कस्टम तारीखें चुनें। ग्रैन्युलैरिटी अवधि के हिसाब से चलती है, और अप्लाई सिलेक्शन हर चार्ट दोबारा बनाता है।",
        },
        {
          label: 'सारांश', title: 'कौन सा पेज किस काम के लिए',
          body: "प्लांट की झलक के लिए <strong>डैशबोर्ड</strong>। ध्यान देने वाली बातों के लिए <strong>टिकट</strong>। स्टॉक के लिए <strong>इन्वेंटरी</strong>। लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong>। यूनिट-दर-यूनिट रुझानों के लिए <strong>आइरियो अपटाउन एनालिटिक्स</strong>।",
          voice: "झलक के लिए डैशबोर्ड, ज़रूरी बातों के लिए टिकट, स्टॉक के लिए इन्वेंटरी, लाइव स्काडाव्यू, और रुझानों के लिए एनालिटिक्स।",
        },
      ],
    },
    ta: {
      title: 'ஐரியோ அப்டவுன்,<br><em>முழு ஆலையும் ஒரே இடத்தில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சிறு சுற்றுலா — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ மற்றும் ஐரியோ அப்டவுன் அனலிட்டிக்ஸ் — அவற்றுக்கிடையே எப்படி நகர்வது.',
      chapter: 'டெமோ · ஐரியோ அப்டவுன்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'எல்லாம், ஒரு மெனு தூரத்தில்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகான்</strong> பக்கப்பட்டியைத் திறக்கிறது: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ஸ்காடாவியூ – அபான்டே இன்டகிரேட்டட் ஃபெசிலிட்டி மேனேஜ்மென்ட் லிமிடெட் வொர்க்ஸ்பேஸ்</strong>, மற்றும் ஆலையின் <strong>அனலிட்டிக்ஸைத்</strong> திறக்கும் <strong>ஐரியோ அப்டவுன்</strong>.",
          voice: "மேல் இடதுபுறம் உள்ள மெனு ஐகானைத் தட்டி பக்கப்பட்டியைத் திறக்கவும். அது ஒவ்வொரு பக்கத்தையும் திறக்கிறது — டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், ஸ்காடாவியூ, மற்றும் ஐரியோ அப்டவுன் அனலிட்டிக்ஸ்.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "ஒவ்வொரு பக்கத்திலும் ஒரே பட்டை: <strong>பக்கம்</strong> தேர்வி (இங்கே <strong>STP</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), <strong>கடந்த 24 மணிநேரம்</strong> மற்றும் <strong>இருந்து</strong> / <strong>வரை</strong> தேதிகள் — இவை சேர்ந்து கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோடு</strong> மற்றும் <strong>செட்டிங்ஸ்</strong>.",
          voice: "ஒவ்வொரு பக்கத்திலும் பக்கத் தேர்வி, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு அனைத்து விட்ஜெட்டுகளையும் இயக்குகின்றன. ரிஃப்ரெஷ், டவுன்லோடு, செட்டிங்ஸ் மேல் வலதுபுறம்.",
        },
        {
          label: 'அளவு', title: 'நீர் உள்ளே, நீர் வெளியே',
          body: "பக்கப்பட்டியில் <strong>டாஷ்போர்டு</strong> திறக்கவும். அது <strong>வாட்டர் குவான்டிட்டி</strong>யுடன் தொடங்குகிறது: <strong>ஆலை செயல்திறன்</strong> <strong>68.3%</strong>, <strong>மொத்த உள்வரும் நீர்</strong> <strong>307.62 KL</strong>, <strong>மொத்த வெளியேறும் நீர்</strong> <strong>210.09 KL</strong> — 26 நவம்பர் 23:23 முதல் 27 நவம்பர் 23:23 வரை. ஒவ்வொரு கார்டின் கீழ் உள்ள பேட்ஜ் முந்தைய காலத்துடன் மாற்றத்தைக் காட்டுகிறது.",
          voice: "பக்கப்பட்டியில் டாஷ்போர்டு திறக்கவும். வாட்டர் குவான்டிட்டி ஆலை செயல்திறன், மொத்த உள்வரும் மற்றும் வெளியேறும் நீரைக் காட்டுகிறது, ஒவ்வொன்றும் முந்தைய காலத்துடனான மாற்றத்துடன்.",
        },
        {
          label: 'தரம்', title: 'குறிப்பு மதிப்புக்கு எதிராக தரம்',
          body: "<strong>வாட்டர் குவாலிட்டி</strong> பதிவான மதிப்புகளை அவற்றின் குறிப்புடன் காட்டுகிறது: ஈக்வலைசேஷன் pH <strong>7.60</strong>, TDS <strong>325</strong>; சுத்திகரிக்கப்பட்ட நீர் pH <strong>7.90</strong>, TDS <strong>225 ppm</strong>. அருகில் <strong>ஏரேஷன் டேங்க் DO</strong> <strong>3</strong> மற்றும் <strong>ஏரேஷன் டேங்க் SV-30</strong> <strong>20.25%</strong>.",
          voice: "வாட்டர் குவாலிட்டி ஈக்வலைசேஷன் டேங்க் மற்றும் சுத்திகரிக்கப்பட்ட நீரின் pH, TDS ஐ குறிப்புடன் காட்டுகிறது, அருகில் ஏரேஷன் டேங்க் டி ஓ மற்றும் எஸ் வி 30.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றல், மற்றும் ஒரு KL க்கான ஆற்றல்',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன்</strong> அன்றைய ஆற்றல் <strong>315.9</strong> வரை உயர்வதைக் காட்டுகிறது, அருகில் <strong>மொத்த ஆற்றல் நுகர்வு</strong> <strong>315.9</strong> (6% குறைவு) மற்றும் <strong>ஒரு KL க்கான ஆற்றல்</strong> <strong>1.5</strong> (32.2% குறைவு).",
          voice: "எனர்ஜி கன்சம்ப்ஷன் அன்றைய மொத்த ஆற்றலைக் காட்டுகிறது, அருகில் ஒரு கிலோலிட்டருக்கான ஆற்றல் — முந்தைய காலத்தை விட சுமார் மூன்றில் ஒரு பங்கு குறைவு.",
        },
        {
          label: 'கருவிகள்', title: 'சார்ட்டைத் திறந்து, வகையை மாற்றுங்கள்',
          body: "எந்த விட்ஜெட்டின் மீதும் ஹோவர் செய்யுங்கள்: <strong>CSV டவுன்லோடு</strong>, <strong>விரிவாக்கு</strong>, <strong>சார்ட் தேர்வு</strong> (<strong>டேபிள்</strong> அல்லது <strong>பார் கிராஃப்</strong>), <strong>திருத்து</strong> மற்றும் <strong>தகவல்</strong>. விரிவாக்கிய ஆற்றல் சார்ட் ஒவ்வொரு மணிநேரப் புள்ளியையும் காட்டுகிறது; ஜூம் செய்ய இழுக்கவும், திரும்ப <strong>ரீசெட் ஜூம்</strong>.",
          voice: "எந்த விட்ஜெட்டையும் ஹோவர் செய்து டவுன்லோடு, விரிவாக்கம், அல்லது டேபிள் அல்லது பார் கிராஃபாக மாற்றலாம். விரிவாக்கிய சார்ட்கள் ஜூம் ஆகும், ஒரே கிளிக்கில் ரீசெட்.",
        },
        {
          label: 'நிலை', title: 'டேங்குகள், ஓட்டம் மற்றும் இயக்க நேரம்',
          body: "<strong>கரண்ட் ஸ்டேட்டஸ் & மேனுவல் டிக்கெட்ஸ்</strong> <strong>டேங்க் லெவல் (%)</strong> காட்டுகிறது — சுத்திகரிக்கப்பட்ட நீர் <strong>87.16</strong>, ஈக்வலைசேஷன் டேங்க்-1 <strong>61.79</strong>, குளோரின் காண்டாக்ட் <strong>30.87</strong> — மற்றும் <strong>இன்லெட் & அவுட்லெட் ஃப்ளோ</strong>. <strong>எக்விப்மென்ட் ரன்னிங் ஹவர்ஸ்</strong> ஒவ்வொரு பம்பையும் பட்டியலிடுகிறது, ரியாக்டர் ஃபீட் பம்ப்-1 <strong>10.88</strong> முதல் ஃப்ளஷிங் பம்ப்-1 <strong>24</strong> வரை.",
          voice: "கரண்ட் ஸ்டேட்டஸ் ஒவ்வொரு டேங்க் லெவலையும், உள்வரும் வெளியேறும் ஓட்டத்தையும் காட்டி, ஒவ்வொரு பம்பின் இயக்க நேரத்தையும் பட்டியலிடுகிறது.",
        },
        {
          label: 'மொத்தம்', title: 'தொடர் மொத்தமும் மேனுவல் டிக்கெட்டுகளும்',
          body: "<strong>மொத்த உள்வரும் & வெளியேறும் நீர் (KL)</strong> நாள் முழுவதும் உயர்ந்து <strong>307.62</strong> உள்ளே, <strong>210.09</strong> வெளியே அடைகிறது. அருகில் <strong>ட்ரீட்டட் வாட்டர் டேங்க் ட்ரெய்ன் லைன் டேமேஜ்</strong> விட்ஜெட் அந்த மேனுவல் டிக்கெட்டைக் கண்காணிக்கிறது — இந்தக் காலத்தில் <strong>டிக்கெட்டுகள் இல்லை</strong>.",
          voice: "தொடர் மொத்தம் நாள் முழுவதும் உள்வரும் வெளியேறும் நீரைச் சேர்க்கிறது, ஒரு மேனுவல் டிக்கெட் விட்ஜெட் சுத்திகரிக்கப்பட்ட நீர் டேங்க் ட்ரெய்ன் லைனைக் கண்காணிக்கிறது.",
        },
        {
          label: 'இன்வென்டரி', title: 'இருப்பும் நுகர்வும்',
          body: "பக்கப்பட்டியில் <strong>இன்வென்டரி</strong> திறக்கவும். அது <strong>அப்டவுன் ஸ்டோர்</strong>இன் 12 பொருட்களைப் பட்டியலிடுகிறது — <strong>யூரியா</strong> (<strong>27 Kg</strong>), <strong>குளோரின் பேலன்ஸ்</strong> (<strong>236 Kg</strong>), <strong>DAP</strong>, <strong>வெல்லம்</strong>, <strong>EM</strong>, <strong>பாலி</strong> போன்ற ரசாயனங்கள், FRC, DO, pH கிட் போன்ற நுகர்பொருட்கள் — <strong>கிடைக்கும் இருப்பு</strong>, <strong>கடைசி நுகர்வு</strong> மற்றும் <strong>உண்மையான</strong> vs <strong>எதிர்பார்க்கப்பட்ட</strong> நுகர்வுடன். சிவப்புக் குறி சரிபார்க்க வேண்டிய ஒவ்வொரு பொருளையும் குறிக்கிறது.",
          voice: "பக்கப்பட்டியில் இன்வென்டரி திறக்கவும். அது அப்டவுன் ஸ்டோரின் ஒவ்வொரு ரசாயனம் மற்றும் கிட்டின் இருப்பு, கடைசி நுகர்வு, உண்மையான மற்றும் எதிர்பார்க்கப்பட்ட பயன்பாட்டைக் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்டுகள்', title: 'எண்ணி, வகைப்படுத்திய டிக்கெட்டுகள்',
          body: "பக்கப்பட்டியில் <strong>டிக்கெட்டுகள்</strong> திறக்கவும். அது <strong>5 திறந்தவை</strong> (4 தாமதம், 3 எஸ்கலேட்டட்) மற்றும் <strong>35 மூடியவை</strong> என எண்ணி, வகைப்படி பிரிக்கிறது — எலக்ட்ரிக்கல், ப்ராசஸ், மெக்கானிக்கல், லேப், அட்மின், DP சிஸ்டம். ஒவ்வொரு டிக்கெட்டும் அதன் டேக்குகள் மற்றும் ஆலையுடன் காட்டப்படுகிறது, எ.கா. <em>MGF இன்லெட் அழுத்தம் 2.5 kg/cm2 ஐ விட அதிகம்</em>. <strong>புதிய டிக்கெட் உருவாக்கு</strong> மேல் வலதுபுறம்.",
          voice: "பக்கப்பட்டியில் டிக்கெட்டுகள் திறக்கவும். அது திறந்த, தாமதமான மற்றும் எஸ்கலேட் ஆனவற்றை வகைப்படி எண்ணி, ஒவ்வொரு பிரச்சனையையும் அதன் டேக்குகளுடன் காட்டுகிறது.",
        },
        {
          label: 'டிக்கெட்', title: 'ஒரு டிக்கெட்டின் முழுக் கதை',
          body: "டிக்கெட்டைத் திறந்தால் அதன் <strong>ஆலை</strong>, <strong>பிரச்சனை</strong>, <strong>விளக்கம்</strong> — <em>MGF இன்லெட் மற்றும் அவுட்லெட் இடையே அதிக அழுத்த வேறுபாடு. MGF பேக்வாஷ் செய்யவும்.</em> — <strong>உபகரணம்</strong> (MGF) மற்றும் <strong>வகை</strong> தெரிகிறது. <strong>வரலாறு</strong> அது எப்போது எழுந்தது, சிஸ்டம் எப்போது தாமதம் எனக் குறித்தது என்பதைப் பதிவு செய்கிறது; கருத்து சேர்க்கலாம் அல்லது <strong>தீர்க்கலாம்</strong>.",
          voice: "ஒவ்வொரு டிக்கெட்டும் பிரச்சனை, செய்ய வேண்டியது, மற்றும் ஒவ்வொரு புதுப்பிப்பின் வரலாற்றைக் காட்டுகிறது — கருத்து சேர்க்கலாம் அல்லது தீர்க்கலாம்.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'உங்கள் ஆலை, நேரலையில்',
          body: "பக்கப்பட்டியில் <strong>ஸ்காடாவியூ</strong> திறக்கவும். அது <strong>அபான்டே இன்டகிரேட்டட் ஃபெசிலிட்டி மேனேஜ்மென்ட்</strong> வொர்க்ஸ்பேஸை <strong>லைவ்</strong> குறியுடன் திறக்கிறது — நேரம், ரீப்ளேக்கான ப்ளே பட்டன் மற்றும் <strong>பக்கம் தேர்வு</strong> பட்டியல். ப்ராசஸைத் திறக்க <strong>ஐரியோ அப்டவுன்</strong> டைலைக் கிளிக் செய்யுங்கள்.",
          voice: "பக்கப்பட்டியில் ஸ்காடாவியூ திறக்கவும். அது உங்கள் வொர்க்ஸ்பேஸை நேரலையில் காட்டுகிறது. ப்ராசஸ் வரைபடத்தைத் திறக்க ஐரியோ அப்டவுன் டைலைக் கிளிக் செய்யுங்கள்.",
        },
        {
          label: 'ப்ராசஸ்', title: 'ப்ராசஸ், தொடக்கம் முதல் முடிவு வரை',
          body: "<strong>ஐரியோ அப்டவுன்</strong> வரைபடம் இன்லெட் மற்றும் ஈக்வலைசேஷனில் இருந்து ஏரேஷன், ட்யூப் செட்லர்கள், ஃபில்டர்கள் வழியாக சுத்திகரிக்கப்பட்ட நீர் டேங்க் வரை செல்கிறது, கீழே ஸ்லட்ஜ் லைனுடன் — ஒவ்வொரு பம்பும் டேங்கும் தன் நேரலை நிலையைக் காட்டுகிறது. சுற்றிலும் <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் ப்ராசஸஸ்</strong> மற்றும் ஜூம் பட்டன்கள்.",
          voice: "ப்ராசஸ் வரைபடம் இன்லெட்டில் இருந்து சுத்திகரிக்கப்பட்ட நீர் வரை செல்கிறது, ஒவ்வொரு பம்பும் டேங்கும் நேரலையில், மேலே குரூப் கண்ட்ரோல் மற்றும் யூனிட் ப்ராசஸஸ்.",
        },
        {
          label: 'அனலிட்டிக்ஸ்', title: 'ஐரியோ அப்டவுன் அனலிட்டிக்ஸ்',
          body: "பக்கப்பட்டியில் <strong>ஐரியோ அப்டவுன்</strong>, பின்னர் <strong>ஐரியோ அப்டவுன் அனலிட்டிக்ஸ்</strong> திறக்கவும். அது <strong>டீடெய்ல்டு வியூ</strong>வில் திறக்கிறது. <strong>வாட்டர் குவான்டிட்டி அண்ட் அவைலபிலிட்டி</strong> <strong>டேங்க் லெவல்</strong>, <strong>இன்லெட் ஃப்ளோ</strong>, <strong>அவுட்லெட் ஃப்ளோ</strong> காட்டுகிறது, <strong>மொத்த உள்வரும் நீர்</strong> (ஃப்ளோமீட்டர்-1 இல் <strong>132.03 KL</strong>), <strong>மொத்த வெளியேறும் நீர்</strong> (<strong>210.50 KL</strong>) மற்றும் <strong>ஆலை செயல்திறன்</strong> (<strong>68.31%</strong>) டைல்களுடன்.",
          voice: "பக்கப்பட்டியில் ஐரியோ அப்டவுன், பின்னர் அதன் அனலிட்டிக்ஸ் திறக்கவும். அனலிட்டிக்ஸ் பக்கம் டேங்க் லெவல், உள்வரும் மற்றும் வெளியேறும் ஓட்டத்துடன் திறக்கிறது, மொத்த நீர் மற்றும் ஆலை செயல்திறன் டைல்களுடன்.",
        },
        {
          label: 'கோடுகள்', title: 'தேவையான கோடுகளை மட்டும் காட்டுங்கள்',
          body: "<strong>டேங்க் லெவல்</strong>ஐ முழு அளவில் பார்க்க விரிவாக்குங்கள், பின் ஒரு லெஜெண்டைக் கிளிக் செய்து அந்தக் கோட்டை மறைக்கலாம் — இங்கே <strong>ஈக்வலைசேஷன் டேங்க்</strong> அணைக்கப்பட்டுள்ளது, சுத்திகரிக்கப்பட்ட நீர் (<strong>87.25</strong>) மற்றும் குளோரின் காண்டாக்ட் (<strong>31.48</strong>) மீதம். சரியான மதிப்புக்கு எந்தப் புள்ளியையும் ஹோவர் செய்யுங்கள்.",
          voice: "சார்ட்டை விரிவாக்கி ஒரு லெஜெண்டைக் கிளிக் செய்தால் அந்தக் கோடு மறையும், தேவையான டேங்குகளை மட்டும் ஒப்பிடலாம்.",
        },
        {
          label: 'டேபிள்', title: 'ஒரு டேபிள், சேமிக்கக்கூடிய வியூ',
          body: "<strong>சார்ட் தேர்வு</strong> டேங்க் லெவலை <strong>டேபிள்</strong> ஆக மாற்றுகிறது — சுத்திகரிக்கப்பட்ட நீர் <strong>87.25</strong>, குளோரின் காண்டாக்ட் <strong>31.48</strong>, ஈக்வலைசேஷன் <strong>61.96</strong>. எந்த மாற்றமும் <strong>சேவ் கரண்ட் வியூ</strong> பட்டையைக் கொண்டுவருகிறது: <strong>சேவ்</strong>, புதிய வியூவாக <strong>சேவ் அஸ்</strong>, அல்லது <strong>கேன்சல்</strong>.",
          voice: "சரியான எண்களுக்கு சார்ட்டை டேபிளாக மாற்றுங்கள். பின் லேஅவுட்டைச் சேமிக்கலாம், புதிய வியூவாகச் சேமிக்கலாம், அல்லது ரத்து செய்யலாம்.",
        },
        {
          label: 'தரம்', title: 'உள்வரும் மற்றும் வெளியேறும் தரம்',
          body: "<strong>இன்லெட் அண்ட் அவுட்லெட் வாட்டர் குவாலிட்டி</strong> <strong>குவாலிட்டி பாராமீட்டர்ஸ்</strong>ஐ அவற்றின் வரம்புகளுடன் காட்டுகிறது — ஈக்வலைசேஷன் pH <strong>7.60</strong>, சுத்திகரிக்கப்பட்ட pH <strong>7.90</strong>, ஈக்வலைசேஷன் TDS <strong>325</strong>, சுத்திகரிக்கப்பட்ட TDS <strong>225</strong>, ஏரேஷன் டேங்க் pH <strong>7.80</strong> — மற்றும் <strong>சராசரி சுத்திகரிக்கப்பட்ட நீர் கலங்கல்</strong> <strong>1.48 NTU</strong>, 5 NTU குறிப்புக்கு எதிராக.",
          voice: "குவாலிட்டி பாராமீட்டர்ஸ் pH மற்றும் TDS ஐ வரம்புகளுடன் காட்டுகின்றன, சுத்திகரிக்கப்பட்ட நீரின் கலங்கல் குறிப்புக்கு மிகக் கீழே உள்ளது.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியல் மற்றும் ப்ராசஸ் சோதனைகள்',
          body: "<strong>பயலாஜிக்கல் ப்ராசஸ் ஹெல்த்</strong> <strong>ஏரேஷன் டேங்க் DO</strong> <strong>3.00</strong> மற்றும் <strong>SV-30</strong> <strong>20.25</strong> காட்டுகிறது. <strong>ப்ராசஸ் அனலிட்டிக்ஸ்</strong> <strong>பேக்வாஷ் (1 = ON)</strong> இன் ஒவ்வொரு சுழற்சியையும் காட்டுகிறது, அருகில் <strong>எதிர்பார்க்கப்பட்ட ஸ்லட்ஜ் வேஸ்டிங்</strong>, <strong>எதிர்பார்க்கப்பட்ட ஏர் டிமாண்ட்</strong> மற்றும் <strong>பார் ஸ்கிரீன் சோக்கிங் அதிர்வெண்</strong> (இந்தக் காலத்தில் தரவு இல்லை).",
          voice: "பயலாஜிக்கல் ஹெல்த் டி ஓ மற்றும் எஸ் வி 30 காட்டுகிறது. ப்ராசஸ் அனலிட்டிக்ஸ் ஒவ்வொரு பேக்வாஷையும், எதிர்பார்க்கப்பட்ட ஸ்லட்ஜ் வேஸ்டிங் மற்றும் ஏர் டிமாண்டுடன் காட்டுகிறது.",
        },
        {
          label: 'ஆற்றல்', title: 'அனலிட்டிக்ஸ் பக்கத்தில் ஆற்றல்',
          body: "<strong>எனர்ஜி கன்சம்ப்ஷன்</strong> காலம் முழுவதும் மொத்த ஆற்றலை <strong>315.7</strong> வரை காட்டுகிறது, <strong>எனர்ஜி கன்சம்ப்ஷன் (KW)</strong> <strong>315.70</strong> மற்றும் <strong>ஒரு KL க்கான எனர்ஜி கன்சம்ப்ஷன்</strong> <strong>1.06</strong> டைல்களுடன்.",
          voice: "எனர்ஜி கன்சம்ப்ஷன் காலம் முழுவதும் மொத்த ஆற்றலைக் காட்டுகிறது, மொத்த ஆற்றல் மற்றும் ஒரு கிலோலிட்டருக்கான ஆற்றல் டைல்களுடன்.",
        },
        {
          label: 'உபகரணம்', title: 'ஒவ்வொரு பம்பும், மணிநேரம் மணிநேரமாக',
          body: "<strong>எக்விப்மென்ட் பெர்ஃபார்மன்ஸ் அண்ட் மெயின்டனன்ஸ்</strong> <strong>உபகரண இயக்க நேரம்</strong> காட்டுகிறது — ஏரேஷன் டேங்க்-3 <strong>23.95</strong>, ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப்-3 <strong>13.48</strong>, ஃபில்டர் ஃபீட் பம்ப்-1 <strong>12.93</strong> — மேலும் <strong>ரியாக்டர் ஃபீட் பம்ப்</strong>, <strong>ஸ்லட்ஜ் ரீசர்குலேஷன் பம்ப்</strong> ஆன்/ஆஃப் நிலைகள் மற்றும் <strong>ஹெடர் பிரஷர்</strong> (0.5 kg/cm2 குறிப்புக்கு எதிராக <strong>0.47</strong>) சார்ட் செய்கிறது. பின் ப்ளோயர்கள், ஃபில்டர் ஃபீட் பம்புகள், ஃபில்டர் பிரஷர் மற்றும் பேக்வாஷ்.",
          voice: "எக்விப்மென்ட் பெர்ஃபார்மன்ஸ் இயக்க நேரங்களைப் பட்டியலிட்டு, ஒவ்வொரு பம்பும் எப்போது ஓடியது எனக் காட்டி, ஹெடர் பிரஷரை குறிப்புக்கு எதிராகக் கண்காணிக்கிறது.",
        },
        {
          label: 'நிலை', title: 'ஆட்டோ, மேனுவல் அல்லது ட்ரிப்',
          body: "கார்டன், ஃப்ளஷிங், சம்ப் மற்றும் ஸ்க்ரூ ஃபீட் பம்புகள் ஒவ்வொன்றுக்கும் ஆன்/ஆஃப் சார்ட். கீழே <strong>SV-30 டேட்டா</strong> SV, SV-30, SV-60, SV-90 ஐக் கண்காணிக்கிறது, <strong>ஆட்டோ மேனுவல் (1 = ஆட்டோ)</strong> எந்த ப்ளோயர்கள், பம்புகள் ஆட்டோவில் ஓடுகின்றன எனக் காட்டுகிறது, <strong>ட்ரிப் ஸ்டேட்டஸ் (1 = ட்ரிப்)</strong> ட்ரிப் ஆனவற்றைக் குறிக்கிறது.",
          voice: "பின் மீதமுள்ள ஒவ்வொரு பம்பும், செட்லிங் தரவும், எந்த உபகரணம் ஆட்டோவில் ஓடுகிறது, எது ட்ரிப் ஆனது.",
        },
        {
          label: 'ப்ரீசெட்', title: 'மணிநேரம் அல்லது நாள், விரைவு ப்ரீசெட்',
          body: "<strong>கிரானுலாரிட்டி</strong> <strong>மணிநேரம்</strong> மற்றும் <strong>நாள்</strong> இடையே மாறுகிறது, ப்ரீசெட் பட்டியலில் <strong>இன்று</strong>, <strong>கடந்த 24 மணிநேரம்</strong>, <strong>நேற்று</strong>, <strong>கடந்த 3</strong>, <strong>7</strong>, <strong>10</strong> அல்லது <strong>30 நாட்கள்</strong>. கடந்த 10 நாட்களில் <strong>நாள்</strong> வாரியாக, டைல்கள் <strong>2,136.93 KL</strong> வெளியேற்றம், <strong>66.54%</strong> செயல்திறன் காட்டுகின்றன.",
          voice: "கிரானுலாரிட்டியை நாட்களாக மாற்றி ஒரு ப்ரீசெட் தேர்ந்தெடுங்கள் — கடந்த பத்து நாட்கள் போல — ஒவ்வொரு விட்ஜெட்டும் அந்தக் காலத்துக்கு மீண்டும் வரையப்படும்.",
        },
        {
          label: 'காலம்', title: 'எந்தக் காலமும், எந்த ரெசல்யூஷனும்',
          body: "ரேஞ்ச் பிக்கரில் <strong>கடந்த 3</strong> மற்றும் <strong>6 மாதங்கள்</strong>, <strong>கஸ்டம்</strong> தேதிகள், <strong>12</strong> அல்லது <strong>24 மணிநேர</strong> கடிகாரம், தினசரி நேர இடைவெளியை மீண்டும் பயன்படுத்த <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> உள்ளன. கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது — ஆறு மாதங்களுக்கு <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong> — <strong>அப்ளை செலக்ஷன்</strong> ஒவ்வொரு சார்ட்டையும் மீண்டும் வரைகிறது: மே 1 முதல் செயல்திறன் <strong>72.49%</strong>.",
          voice: "ப்ரீசெட் அல்லது கஸ்டம் தேதிகளைத் தேர்ந்தெடுங்கள். கிரானுலாரிட்டி காலத்தைப் பின்பற்றுகிறது, அப்ளை செலக்ஷன் ஒவ்வொரு சார்ட்டையும் மீண்டும் வரைகிறது.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தப் பக்கம்',
          body: "ஆலையின் பார்வைக்கு <strong>டாஷ்போர்டு</strong>. கவனிக்க வேண்டியவற்றுக்கு <strong>டிக்கெட்டுகள்</strong>. இருப்புக்கு <strong>இன்வென்டரி</strong>. நேரலை ப்ராசஸுக்கு <strong>ஸ்காடாவியூ</strong>. யூனிட் வாரியான போக்குகளுக்கு <strong>ஐரியோ அப்டவுன் அனலிட்டிக்ஸ்</strong>.",
          voice: "பார்வைக்கு டாஷ்போர்டு, கவனிக்க வேண்டியவற்றுக்கு டிக்கெட்டுகள், இருப்புக்கு இன்வென்டரி, நேரலை ஸ்காடாவியூ, போக்குகளுக்கு அனலிட்டிக்ஸ்.",
        },
      ],
    },
    mr: {
      title: 'आयरिओ अपटाउन,<br><em>संपूर्ण प्लांट एका ठिकाणी.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मचा एक छोटा दौरा — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू आणि आयरिओ अपटाउन ॲनालिटिक्स — आणि त्यांच्यात कसे जायचे.',
      chapter: 'डेमो · आयरिओ अपटाउन',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'सर्व काही, एका मेन्यूच्या अंतरावर',
          body: "वर डावीकडचा <strong>मेन्यू आयकॉन</strong> साइडबार उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>स्काडाव्ह्यू – अबांटे इंटिग्रेटेड फॅसिलिटी मॅनेजमेंट लिमिटेड वर्कस्पेस</strong>, आणि प्लांटचे <strong>ॲनालिटिक्स</strong> उघडणारे <strong>आयरिओ अपटाउन</strong>.",
          voice: "वर डावीकडच्या मेन्यू आयकॉनने साइडबार उघडा. तो प्रत्येक पेज उघडतो — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, स्काडाव्ह्यू, आणि आयरिओ अपटाउनचे ॲनालिटिक्स.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक पेज चालवणारे कंट्रोल',
          body: "प्रत्येक पेजवर एकच बार: <strong>पेज</strong> सिलेक्टर (इथे <strong>STP</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा — हे मिळून खालचे प्रत्येक विजेट चालवतात. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong> आणि <strong>सेटिंग्ज</strong>.",
          voice: "प्रत्येक पेजवर पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारीख श्रेणी सर्व विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे.",
        },
        {
          label: 'प्रमाण', title: 'पाणी आत, पाणी बाहेर',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. तो <strong>वॉटर क्वांटिटी</strong>ने उघडतो: <strong>प्लांट एफिशियन्सी</strong> <strong>68.3%</strong>, <strong>एकूण इनलेट पाणी</strong> <strong>307.62 KL</strong> आणि <strong>एकूण आउटलेट पाणी</strong> <strong>210.09 KL</strong>, 26 नोव्हेंबर 23:23 ते 27 नोव्हेंबर 23:23. प्रत्येक कार्डखालचा बॅज मागील कालावधीपासूनचा बदल दाखवतो.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. वॉटर क्वांटिटी प्लांट एफिशियन्सी, एकूण इनलेट आणि आउटलेट पाणी दाखवते, प्रत्येक मागील कालावधीपासूनच्या बदलासह.",
        },
        {
          label: 'गुणवत्ता', title: 'संदर्भाच्या तुलनेत गुणवत्ता',
          body: "<strong>वॉटर क्वालिटी</strong> नोंदवलेली मूल्ये त्यांच्या संदर्भासह दाखवते: इक्वलायझेशन pH <strong>7.60</strong> आणि TDS <strong>325</strong>, ट्रीटेड वॉटर pH <strong>7.90</strong> आणि TDS <strong>225 ppm</strong>. शेजारी <strong>एरेशन टँक DO</strong> <strong>3</strong> आणि <strong>एरेशन टँक SV-30</strong> <strong>20.25%</strong>.",
          voice: "वॉटर क्वालिटी इक्वलायझेशन टँक आणि ट्रीटेड पाण्याचे pH आणि TDS संदर्भासह दाखवते, शेजारी एरेशन टँक डी ओ आणि एस व्ही 30.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा, आणि प्रति KL ऊर्जा',
          body: "<strong>एनर्जी कंझम्प्शन</strong> दिवसाची ऊर्जा <strong>315.9</strong> पर्यंत वाढताना दाखवते, शेजारी <strong>एकूण ऊर्जा वापर</strong> <strong>315.9</strong> (6% कमी) आणि <strong>प्रति KL ऊर्जा</strong> <strong>1.5</strong> (32.2% कमी).",
          voice: "एनर्जी कंझम्प्शन दिवसाची एकूण ऊर्जा दाखवते, शेजारी प्रति किलोलीटर ऊर्जा — मागील कालावधीपेक्षा सुमारे एक तृतीयांश कमी.",
        },
        {
          label: 'टूल', title: 'चार्ट उघडा, त्याचा प्रकार बदला',
          body: "कोणत्याही विजेटवर होव्हर करा: <strong>CSV डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong> (<strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>), <strong>एडिट</strong> आणि <strong>माहिती</strong>. एक्सपँड केल्यावर ऊर्जा चार्ट प्रत्येक तासाचा बिंदू दाखवतो; झूमसाठी ड्रॅग करा आणि परत जाण्यासाठी <strong>रीसेट झूम</strong>.",
          voice: "कोणत्याही विजेटवर होव्हर करून ते डाउनलोड, एक्सपँड, किंवा टेबल किंवा बार ग्राफमध्ये बदला. एक्सपँड चार्ट झूम होतात आणि एका क्लिकमध्ये रीसेट.",
        },
        {
          label: 'स्थिती', title: 'टाक्या, फ्लो आणि रनिंग तास',
          body: "<strong>करंट स्टेटस आणि मॅन्युअल तिकिटे</strong> <strong>टँक लेव्हल (%)</strong> दाखवते — ट्रीटेड वॉटर <strong>87.16</strong>, इक्वलायझेशन टँक-1 <strong>61.79</strong>, क्लोरीन कॉन्टॅक्ट <strong>30.87</strong> — आणि <strong>इनलेट आणि आउटलेट फ्लो</strong>. <strong>इक्विपमेंट रनिंग अवर्स</strong> प्रत्येक पंपाची यादी देते, रिॲक्टर फीड पंप-1 <strong>10.88</strong> पासून फ्लशिंग पंप-1 <strong>24</strong> पर्यंत.",
          voice: "करंट स्टेटस प्रत्येक टाकीची पातळी आणि इनलेट-आउटलेट फ्लो दाखवते, आणि प्रत्येक पंपाचे रनिंग तास सांगते.",
        },
        {
          label: 'एकूण', title: 'चालू एकूण आणि मॅन्युअल तिकिटे',
          body: "<strong>एकूण इनलेट आणि आउटलेट पाणी (KL)</strong> दिवसभरात वाढून <strong>307.62</strong> आत आणि <strong>210.09</strong> बाहेर पोहोचते. शेजारी <strong>ट्रीटेड वॉटर टँक ड्रेन लाइन डॅमेज</strong> विजेट ते मॅन्युअल तिकीट ट्रॅक करते — या कालावधीत <strong>तिकिटे नाहीत</strong>.",
          voice: "चालू एकूण दिवसभराचे इनलेट आणि आउटलेट पाणी जोडते, आणि एक मॅन्युअल तिकीट विजेट ट्रीटेड वॉटर टँकची ड्रेन लाइन ट्रॅक करते.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'स्टॉक आणि वापर',
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. ती <strong>अपटाउन स्टोअर</strong>च्या 12 वस्तू दाखवते — <strong>युरिया</strong> (<strong>27 Kg</strong>), <strong>क्लोरीन बॅलन्स</strong> (<strong>236 Kg</strong>), <strong>DAP</strong>, <strong>गूळ</strong>, <strong>EM</strong> आणि <strong>पॉली</strong> सारखी रसायने, आणि FRC, DO व pH किटसारख्या उपभोग्य वस्तू — <strong>उपलब्ध स्टॉक</strong>, <strong>शेवटचा वापर</strong> आणि <strong>प्रत्यक्ष</strong> विरुद्ध <strong>अपेक्षित</strong> वापरासह. लाल खूण तपासण्याजोगी प्रत्येक वस्तू दाखवते.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. ती अपटाउन स्टोअरमधील प्रत्येक रसायन आणि किटचा स्टॉक, शेवटचा वापर, आणि प्रत्यक्ष विरुद्ध अपेक्षित वापर दाखवते.",
        },
        {
          label: 'तिकिटे', title: 'तिकिटे, मोजलेली आणि वर्गीकृत',
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. हे पेज <strong>5 उघडी</strong> (4 ओव्हरड्यू, 3 एस्केलेटेड) आणि <strong>35 बंद</strong> तिकिटे मोजते, श्रेणीनुसार विभागून — इलेक्ट्रिकल, प्रोसेस, मेकॅनिकल, लॅब, ॲडमिन, DP सिस्टम. प्रत्येक तिकीट त्याच्या टॅग आणि प्लांटसह दिसते, उदा. <em>MGF इनलेट प्रेशर 2.5 kg/cm2 पेक्षा जास्त</em>. <strong>नवीन तिकीट तयार करा</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. हे पेज उघडी, ओव्हरड्यू आणि एस्केलेटेड तिकिटे श्रेणीनुसार मोजते, आणि प्रत्येक समस्या तिच्या टॅगसह दाखवते.",
        },
        {
          label: 'तिकीट', title: 'एका तिकिटाची संपूर्ण कहाणी',
          body: "तिकीट उघडल्यावर त्याचा <strong>प्लांट</strong>, <strong>समस्या</strong>, <strong>वर्णन</strong> — <em>MGF इनलेट आणि आउटलेटमध्ये खूप जास्त प्रेशर फरक. MGF बॅकवॉश करा.</em> — <strong>उपकरण</strong> (MGF) आणि <strong>श्रेणी</strong> दिसतात. <strong>हिस्ट्री</strong> समस्या कधी आली आणि सिस्टमने ते कधी ओव्हरड्यू केले ते नोंदवते; कमेंट जोडा किंवा ते <strong>रिझॉल्व्ह</strong> करा.",
          voice: "प्रत्येक तिकीट समस्या, त्यावर काय करायचे, आणि प्रत्येक अपडेटचा इतिहास दाखवते — त्यावर कमेंट करा किंवा ते रिझॉल्व्ह करा.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'तुमचा प्लांट, लाइव्ह',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू</strong> उघडा. तो <strong>अबांटे इंटिग्रेटेड फॅसिलिटी मॅनेजमेंट</strong> वर्कस्पेस <strong>लाइव्ह</strong> खुणेसह उघडते — वेळ, रीप्लेसाठी प्ले बटण आणि <strong>पेज निवडा</strong> यादी. प्रोसेस उघडण्यासाठी <strong>आयरिओ अपटाउन</strong> टाइलवर क्लिक करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. तो तुमचे वर्कस्पेस लाइव्ह दाखवते. प्रोसेस डायग्राम उघडण्यासाठी आयरिओ अपटाउन टाइलवर क्लिक करा.",
        },
        {
          label: 'प्रोसेस', title: 'प्रोसेस, सुरुवातीपासून शेवटपर्यंत',
          body: "<strong>आयरिओ अपटाउन</strong> डायग्राम इनलेट आणि इक्वलायझेशनपासून एरेशन, ट्यूब सेटलर आणि फिल्टरमार्गे ट्रीटेड वॉटर टँकपर्यंत जातो, खाली स्लज लाइनसह — प्रत्येक पंप आणि टाकी तिची लाइव्ह स्थिती दाखवते. भोवती <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेसेस</strong> आणि झूम बटणे.",
          voice: "प्रोसेस डायग्राम इनलेटपासून ट्रीटेड पाण्यापर्यंत जातो, प्रत्येक पंप आणि टाकी लाइव्ह, वर ग्रुप कंट्रोल आणि युनिट प्रोसेसेससह.",
        },
        {
          label: 'ॲनालिटिक्स', title: 'आयरिओ अपटाउन ॲनालिटिक्स',
          body: "साइडबारमध्ये <strong>आयरिओ अपटाउन</strong>, मग <strong>आयरिओ अपटाउन ॲनालिटिक्स</strong> उघडा. ते <strong>डिटेल्ड व्ह्यू</strong>वर उघडते. <strong>वॉटर क्वांटिटी अँड अव्हेलेबिलिटी</strong> <strong>टँक लेव्हल</strong>, <strong>इनलेट फ्लो</strong> आणि <strong>आउटलेट फ्लो</strong> दाखवते, सोबत <strong>एकूण इनलेट पाणी</strong> (फ्लोमीटर-1 वर <strong>132.03 KL</strong>), <strong>एकूण आउटलेट पाणी</strong> (<strong>210.50 KL</strong>) आणि <strong>प्लांट एफिशियन्सी</strong> (<strong>68.31%</strong>) टाइल्स.",
          voice: "साइडबारमध्ये आयरिओ अपटाउन, मग त्याचे ॲनालिटिक्स उघडा. ॲनालिटिक्स पेज टँक लेव्हल, इनलेट आणि आउटलेट फ्लोवर उघडते, एकूण पाणी आणि प्लांट एफिशियन्सीच्या टाइल्ससह.",
        },
        {
          label: 'रेषा', title: 'फक्त हव्या त्या रेषा दाखवा',
          body: "<strong>टँक लेव्हल</strong> पूर्ण आकारात पाहण्यासाठी एक्सपँड करा, मग लेजेंडवर क्लिक करून ती रेषा लपवा — इथे <strong>इक्वलायझेशन टँक</strong> बंद आहे, उरले ट्रीटेड वॉटर (<strong>87.25</strong>) आणि क्लोरीन कॉन्टॅक्ट (<strong>31.48</strong>). अचूक मूल्यासाठी कोणत्याही बिंदूवर होव्हर करा.",
          voice: "चार्ट एक्सपँड करा आणि लेजेंडवर क्लिक करून ती रेषा लपवा, म्हणजे फक्त हव्या त्या टाक्यांची तुलना होईल.",
        },
        {
          label: 'टेबल', title: 'एक टेबल, आणि जपता येणारा व्ह्यू',
          body: "<strong>चार्ट निवडा</strong> टँक लेव्हलला <strong>टेबल</strong>मध्ये बदलते — ट्रीटेड वॉटर <strong>87.25</strong>, क्लोरीन कॉन्टॅक्ट <strong>31.48</strong>, इक्वलायझेशन <strong>61.96</strong>. प्रत्येक बदलावर <strong>सेव्ह करंट व्ह्यू</strong> बार येतो: <strong>सेव्ह</strong>, नवीन व्ह्यू म्हणून <strong>सेव्ह ॲज</strong>, किंवा <strong>कॅन्सल</strong>.",
          voice: "अचूक आकड्यांसाठी चार्ट टेबलमध्ये बदला. मग लेआउट सेव्ह करा, नवीन व्ह्यू म्हणून सेव्ह करा, किंवा कॅन्सल करा.",
        },
        {
          label: 'गुणवत्ता', title: 'इनलेट आणि आउटलेट गुणवत्ता',
          body: "<strong>इनलेट अँड आउटलेट वॉटर क्वालिटी</strong> <strong>क्वालिटी पॅरामीटर्स</strong> त्यांच्या मर्यादांसह दाखवते — इक्वलायझेशन pH <strong>7.60</strong>, ट्रीटेड pH <strong>7.90</strong>, इक्वलायझेशन TDS <strong>325</strong>, ट्रीटेड TDS <strong>225</strong>, एरेशन टँक pH <strong>7.80</strong> — आणि <strong>सरासरी ट्रीटेड वॉटर टर्बिडिटी</strong> <strong>1.48 NTU</strong>, 5 NTU संदर्भाच्या तुलनेत.",
          voice: "क्वालिटी पॅरामीटर्स pH आणि TDS त्यांच्या मर्यादांसह दाखवतात, आणि ट्रीटेड पाण्याची टर्बिडिटी संदर्भापेक्षा बरीच खाली आहे.",
        },
        {
          label: 'बायोलॉजी', title: 'बायोलॉजी आणि प्रोसेस तपासण्या',
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> <strong>एरेशन टँक DO</strong> <strong>3.00</strong> आणि <strong>SV-30</strong> <strong>20.25</strong> दाखवते. <strong>प्रोसेस ॲनालिटिक्स</strong> <strong>बॅकवॉश (1 = ON)</strong> चे प्रत्येक चक्र दाखवते, शेजारी <strong>अपेक्षित स्लज वेस्टिंग</strong>, <strong>अपेक्षित एअर डिमांड</strong> आणि <strong>बार स्क्रीन चोकिंग फ्रिक्वेन्सी</strong> (या कालावधीत डेटा नाही).",
          voice: "बायोलॉजिकल हेल्थ डी ओ आणि एस व्ही 30 दाखवते. प्रोसेस ॲनालिटिक्स प्रत्येक बॅकवॉश दाखवते, अपेक्षित स्लज वेस्टिंग आणि एअर डिमांडसह.",
        },
        {
          label: 'ऊर्जा', title: 'ॲनालिटिक्स पेजवर ऊर्जा',
          body: "<strong>एनर्जी कंझम्प्शन</strong> कालावधीभरची एकूण ऊर्जा <strong>315.7</strong> पर्यंत दाखवते, सोबत <strong>एनर्जी कंझम्प्शन (KW)</strong> <strong>315.70</strong> आणि <strong>प्रति KL एनर्जी कंझम्प्शन</strong> <strong>1.06</strong> च्या टाइल्स.",
          voice: "एनर्जी कंझम्प्शन कालावधीभरची एकूण ऊर्जा दाखवते, एकूण ऊर्जा आणि प्रति किलोलीटर ऊर्जेच्या टाइल्ससह.",
        },
        {
          label: 'उपकरणे', title: 'प्रत्येक पंप, तासागणिक',
          body: "<strong>इक्विपमेंट परफॉर्मन्स अँड मेंटेनन्स</strong> <strong>उपकरण रनिंग तास</strong> दाखवते — एरेशन टँक-3 <strong>23.95</strong>, स्लज रीसर्क्युलेशन पंप-3 <strong>13.48</strong>, फिल्टर फीड पंप-1 <strong>12.93</strong> — आणि <strong>रिॲक्टर फीड पंप</strong> व <strong>स्लज रीसर्क्युलेशन पंप</strong> यांची चालू/बंद स्थिती आणि <strong>हेडर प्रेशर</strong> (0.5 kg/cm2 संदर्भाच्या तुलनेत <strong>0.47</strong>) चार्ट करते. मग ब्लोअर, फिल्टर फीड पंप, फिल्टर प्रेशर आणि बॅकवॉश.",
          voice: "इक्विपमेंट परफॉर्मन्स रनिंग तास सांगते, प्रत्येक पंप कधी चालला ते दाखवते, आणि हेडर प्रेशर संदर्भाच्या तुलनेत ट्रॅक करते.",
        },
        {
          label: 'स्थिती', title: 'ऑटो, मॅन्युअल किंवा ट्रिप',
          body: "गार्डन, फ्लशिंग, संप आणि स्क्रू फीड पंप — प्रत्येकाचा चालू/बंद चार्ट आहे. खाली <strong>SV-30 डेटा</strong> SV, SV-30, SV-60 आणि SV-90 ट्रॅक करतो, <strong>ऑटो मॅन्युअल (1 = ऑटो)</strong> कोणते ब्लोअर आणि पंप ऑटोवर चालतात ते दाखवते, आणि <strong>ट्रिप स्टेटस (1 = ट्रिप)</strong> ट्रिप झालेली उपकरणे दाखवते.",
          voice: "मग उरलेला प्रत्येक पंप, सेटलिंग डेटा, कोणते उपकरण ऑटोवर चालते, आणि कोणते ट्रिप झाले.",
        },
        {
          label: 'प्रीसेट', title: 'तास किंवा दिवस, झटपट प्रीसेट',
          body: "<strong>ग्रॅन्युलॅरिटी</strong> <strong>तास</strong> आणि <strong>दिवस</strong> यांच्यात बदलते, आणि प्रीसेट यादीत <strong>आज</strong>, <strong>मागील 24 तास</strong>, <strong>काल</strong>, आणि <strong>मागील 3</strong>, <strong>7</strong>, <strong>10</strong> किंवा <strong>30 दिवस</strong> आहेत. मागील 10 दिवसांवर <strong>दिवस</strong> निवडल्यावर टाइल्स <strong>2,136.93 KL</strong> आउटलेट आणि <strong>66.54%</strong> एफिशियन्सी दाखवतात.",
          voice: "ग्रॅन्युलॅरिटी दिवसांवर करा आणि एखादा प्रीसेट निवडा — जसे मागील दहा दिवस — आणि प्रत्येक विजेट त्या कालावधीसाठी पुन्हा काढले जाते.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी, कोणतेही रिझोल्यूशन',
          body: "रेंज पिकरमध्ये <strong>मागील 3</strong> आणि <strong>6 महिने</strong> आणि <strong>कस्टम</strong> तारखा, <strong>12</strong> किंवा <strong>24 तासांचे</strong> घड्याळ, आणि रोजचा एक वेळ-स्लॉट पुन्हा वापरण्यासाठी <strong>स्मार्ट अवर्स</strong> आहेत. ग्रॅन्युलॅरिटी कालावधीनुसार चालते — सहा महिन्यांसाठी <strong>आठवडे</strong> किंवा <strong>महिने</strong> — आणि <strong>अप्लाय सिलेक्शन</strong> प्रत्येक चार्ट पुन्हा काढते: 1 मेपासून एफिशियन्सी <strong>72.49%</strong>.",
          voice: "प्रीसेट किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी कालावधीनुसार चालते, आणि अप्लाय सिलेक्शन प्रत्येक चार्ट पुन्हा काढते.",
        },
        {
          label: 'सारांश', title: 'कोणते पेज कोणत्या कामासाठी',
          body: "प्लांटच्या झलकेसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>तिकिटे</strong>. स्टॉकसाठी <strong>इन्व्हेंटरी</strong>. लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong>. युनिटनिहाय ट्रेंडसाठी <strong>आयरिओ अपटाउन ॲनालिटिक्स</strong>.",
          voice: "झलकेसाठी डॅशबोर्ड, महत्त्वाच्या गोष्टींसाठी तिकिटे, स्टॉकसाठी इन्व्हेंटरी, लाइव्ह स्काडाव्ह्यू, आणि ट्रेंडसाठी ॲनालिटिक्स.",
        },
      ],
    },
  },
};

export default lesson;
