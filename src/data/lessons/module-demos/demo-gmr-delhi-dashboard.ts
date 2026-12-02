import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-gmr-delhi-dashboard`;

/**
 * Demo — GMR Delhi, platform tour. (hidden module-demos)
 *
 * Built from the 3:35 recording uploaded 2026-11-27 (Content Studio job
 * b17fe47e, demo_style=overview, no notes). New demo — no earlier GMR demo.
 *
 * The recording: Dashboard → Summary Page, Last 24 Hours, scrolled top to
 * bottom: Bio Health Track (sludge settling pattern, DO, MLSS, OUR, SV-30) →
 * Sewage Water Quality Parameter tiles and banded trend charts (widget tools,
 * expanded pH chart, Choose chart → Table, Save Current View bar) → Centaur
 * Sewage Lifting Station (energy, flow, level, flow in m3, running status,
 * running hours, voltage / current / energy per pump, flow rate) → Sewage Sump
 * at Air Side Gate No. 15 (same set, plus tank volume and STP feed pumps, the
 * level chart expanded) → Intermediate Pump House (energy, flow, sump level and
 * volume, fire-station feed pumps, WTP transfer pumps) → DJB, WTP & STP flow
 * meters → back to the top: granularity dropdown, range presets, the range
 * picker (12/24 hour, Smart Hours, Hours/Days, Last 6 Months → Weeks/Months)
 * → the dashboard over six months → side menu → ScadaView – GMR Delhi (plant
 * tile → live process diagram).
 *
 * Style: `overview` — one step per section, short voices.
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo on
 * flat ground, same-row clones over chart bands and card edges, a cross-frame
 * patch for the menu's search box).
 *
 * Judgement calls:
 *  - The menu has only two entries (Dashboard, ScadaView – GMR Delhi), so the
 *    tour is the dashboard section by section, then ScadaView.
 *  - Bio Health Track had no sludge-settling data in the last 24 hours (SV-30
 *    0); the bio step uses the recording's six-month view, where it is filled
 *    in, and says so.
 *  - The ScadaView step uses the process diagram (the plant tile frame had the
 *    pointer on the plant); the copy mentions clicking the tile.
 *  - Voltage / current / energy rows of each pump station are named in the
 *    station's pump step rather than given steps of their own.
 *  - Several flow meters (Air Side Gate flow, the DJB / horticulture / RWST
 *    lines) showed "No Metric Selected" or no readings in the window; said so.
 */
const lesson: Lesson = {
  id: 'demo-gmr-delhi-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 16,
  estimatedMinutes: 3,
  expiresAt: '2026-12-27', // 30 days after the job's upload (2026-11-27) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    controls: `${BASE}/controls.jpg`,
    range: `${BASE}/range.jpg`,
    bio: `${BASE}/bio.jpg`,
    quality: `${BASE}/quality.jpg`,
    trends: `${BASE}/trends.jpg`,
    expand: `${BASE}/expand.jpg`,
    table: `${BASE}/table.jpg`,
    centaur: `${BASE}/centaur.jpg`,
    centaurpumps: `${BASE}/centaurpumps.jpg`,
    sump: `${BASE}/sump.jpg`,
    airside: `${BASE}/airside.jpg`,
    iph: `${BASE}/iph.jpg`,
    iphpumps: `${BASE}/iphpumps.jpg`,
    djb: `${BASE}/djb.jpg`,
    process: `${BASE}/process.jpg`,
  },
  layouts: [
    // S1 — side menu
    {
      mode: 'detail', screenshot: 'nav', caption: 'Two places to go',
      spotlight: { top: '9.5%', left: '0%', width: '16%', height: '16.5%' },
      cursor: [
        { at: 0, x: 8, y: 4.4 },
        { at: 0.3, x: 5, y: 13.5 },
        { at: 0.65, x: 8, y: 20.5 },
      ],
    },
    // S2 — page controls (granularity open)
    {
      mode: 'detail', screenshot: 'controls', caption: 'The controls that drive every widget',
      spotlight: { top: '9.5%', left: '1.5%', width: '97%', height: '33%' },
      cursor: [
        { at: 0, x: 11.1, y: 26.2 },
        { at: 0.15, x: 46.9, y: 26.2 },
        { at: 0.25, x: 46, y: 33.3 },
        { at: 0.33, x: 45.8, y: 38.2 },
        { at: 0.45, x: 55.1, y: 26.2 },
        { at: 0.57, x: 68.5, y: 26.2 },
        { at: 0.67, x: 85, y: 26.2 },
        { at: 0.78, x: 75.9, y: 14.7 },
        { at: 0.86, x: 80.9, y: 14.7 },
        { at: 0.93, x: 85.9, y: 14.7 },
        { at: 0.98, x: 95.9, y: 14.7 },
      ],
    },
    // S3 — range picker
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window, any resolution',
      spotlight: { top: '9.4%', left: '15.6%', width: '68.8%', height: '81.6%' },
      cursor: [
        { at: 0, x: 40.6, y: 15.8 },
        { at: 0.15, x: 57.5, y: 22.5, click: true },
        { at: 0.32, x: 32, y: 30.7 },
        { at: 0.45, x: 20, y: 41 },
        { at: 0.6, x: 22, y: 61.8 },
        { at: 0.7, x: 22.5, y: 67.6 },
        { at: 0.82, x: 62, y: 50 },
        { at: 0.94, x: 78.5, y: 85.3, click: true },
      ],
    },
    // S4 — Bio Health Track (six-month view)
    {
      mode: 'detail', screenshot: 'bio', caption: 'The biology, at a glance',
      spotlight: { top: '42%', left: '1.5%', width: '97%', height: '58%' },
      cursor: [
        { at: 0, x: 34, y: 44.6 },
        { at: 0.2, x: 20, y: 70 },
        { at: 0.4, x: 58, y: 70 },
        { at: 0.6, x: 74, y: 56 },
        { at: 0.75, x: 90, y: 56 },
        { at: 0.9, x: 74, y: 82 },
      ],
    },
    // S5 — Sewage Water Quality tiles
    {
      mode: 'detail', screenshot: 'quality', caption: 'Six numbers, six references',
      spotlight: { top: '48.5%', left: '1.5%', width: '97%', height: '34.5%' },
      cursor: [
        { at: 0, x: 9.5, y: 63 },
        { at: 0.17, x: 25.6, y: 63 },
        { at: 0.34, x: 41.9, y: 63 },
        { at: 0.51, x: 58, y: 63 },
        { at: 0.68, x: 74.2, y: 63 },
        { at: 0.85, x: 90.4, y: 63 },
      ],
    },
    // S6 — banded trend charts + widget tools
    {
      mode: 'detail', screenshot: 'trends', caption: 'Inside or outside the band',
      spotlight: { top: '21%', left: '1.5%', width: '97%', height: '67.5%' },
      cursor: [
        { at: 0, x: 18, y: 48 },
        { at: 0.2, x: 29, y: 48.4 },
        { at: 0.4, x: 53, y: 43 },
        { at: 0.55, x: 58.1, y: 23.3 },
        { at: 0.63, x: 59.6, y: 23.3 },
        { at: 0.71, x: 61.1, y: 23.3 },
        { at: 0.79, x: 62.6, y: 23.3 },
        { at: 0.92, x: 85, y: 58 },
      ],
    },
    // S7 — expanded chart
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open a chart full size',
      spotlight: { top: '14.7%', left: '5%', width: '90%', height: '71%' },
      cursor: [
        { at: 0, x: 11, y: 17 },
        { at: 0.25, x: 33, y: 41 },
        { at: 0.5, x: 55, y: 49 },
        { at: 0.7, x: 89, y: 42 },
        { at: 0.88, x: 88.6, y: 17, click: true },
      ],
    },
    // S8 — Table view + Save Current View
    {
      mode: 'detail', screenshot: 'table', caption: 'A chart as a table — and keep the view',
      spotlight: { top: '21%', left: '1.8%', width: '31.5%', height: '68%' },
      cursor: [
        { at: 0, x: 28.75, y: 23.3, click: true },
        { at: 0.25, x: 5, y: 58.8 },
        { at: 0.45, x: 31.6, y: 58.8 },
        { at: 0.65, x: 12.6, y: 91.2 },
        { at: 0.82, x: 77.4, y: 91.2 },
        { at: 0.94, x: 87, y: 91.2 },
      ],
    },
    // S9 — Centaur Sewage Lifting Station
    {
      mode: 'detail', screenshot: 'centaur', caption: 'Centaur Sewage Lifting Station',
      spotlight: { top: '15%', left: '1.5%', width: '97%', height: '74%' },
      cursor: [
        { at: 0, x: 12, y: 17 },
        { at: 0.2, x: 26.9, y: 38.2 },
        { at: 0.45, x: 58.1, y: 39.6 },
        { at: 0.7, x: 81, y: 57.8 },
        { at: 0.9, x: 94.4, y: 56.7 },
      ],
    },
    // S10 — Centaur pumps
    {
      mode: 'detail', screenshot: 'centaurpumps', caption: 'Every pump, on or off',
      spotlight: { top: '20%', left: '1.5%', width: '97%', height: '68.5%' },
      cursor: [
        { at: 0, x: 14, y: 45 },
        { at: 0.2, x: 29.6, y: 70 },
        { at: 0.4, x: 50, y: 61 },
        { at: 0.6, x: 71, y: 45.5 },
        { at: 0.75, x: 71, y: 71.4 },
        { at: 0.9, x: 5, y: 92.8 },
      ],
    },
    // S11 — Sewage Sump at Air Side Gate No. 15
    {
      mode: 'detail', screenshot: 'sump', caption: 'The Air Side Gate 15 sump',
      spotlight: { top: '16.5%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 14, y: 13.4 },
        { at: 0.25, x: 27.1, y: 35.3 },
        { at: 0.5, x: 50, y: 68.7 },
        { at: 0.75, x: 81, y: 64.4 },
        { at: 0.9, x: 95, y: 63.6 },
      ],
    },
    // S12 — Air Side Gate 15: volume, feed pumps, running hours
    {
      mode: 'detail', screenshot: 'airside', caption: 'Volume, feed pumps and hours',
      spotlight: { top: '10.5%', left: '1.5%', width: '97%', height: '67.5%' },
      cursor: [
        { at: 0, x: 15.8, y: 28.9 },
        { at: 0.2, x: 29.4, y: 29.4 },
        { at: 0.4, x: 48.8, y: 34.2 },
        { at: 0.6, x: 82.5, y: 55.3 },
        { at: 0.75, x: 96.3, y: 55.3 },
        { at: 0.9, x: 10.6, y: 83.2 },
      ],
    },
    // S13 — Intermediate Pump House
    {
      mode: 'detail', screenshot: 'iph', caption: 'Intermediate Pump House',
      spotlight: { top: '18.5%', left: '1.5%', width: '97%', height: '69%' },
      cursor: [
        { at: 0, x: 11, y: 15.2 },
        { at: 0.25, x: 26.9, y: 40.4 },
        { at: 0.5, x: 50, y: 52.9 },
        { at: 0.75, x: 81.3, y: 44.7 },
        { at: 0.9, x: 95, y: 46 },
      ],
    },
    // S14 — IPH sump volume, fire-station pumps, WTP transfer pumps
    {
      mode: 'detail', screenshot: 'iphpumps', caption: 'Sumps, fire-station and transfer pumps',
      spotlight: { top: '11%', left: '1.5%', width: '97%', height: '68%' },
      cursor: [
        { at: 0, x: 28.75, y: 32.9 },
        { at: 0.25, x: 9.4, y: 59.6 },
        { at: 0.45, x: 50, y: 46 },
        { at: 0.65, x: 72.5, y: 46 },
        { at: 0.8, x: 72.5, y: 52.4 },
        { at: 0.93, x: 12.5, y: 83.4 },
      ],
    },
    // S15 — DJB, WTP & STP flow meters
    {
      mode: 'detail', screenshot: 'djb', caption: 'DJB, WTP & STP flow meters',
      spotlight: { top: '8.5%', left: '1.5%', width: '97%', height: '77.5%' },
      cursor: [
        { at: 0, x: 13, y: 9.9 },
        { at: 0.3, x: 50, y: 58.6 },
        { at: 0.55, x: 75, y: 9.9 },
        { at: 0.75, x: 12, y: 80 },
        { at: 0.9, x: 45, y: 80 },
      ],
    },
    // S16 — ScadaView process diagram
    {
      mode: 'detail', screenshot: 'process', caption: 'The whole network, live',
      spotlight: { top: '22%', left: '1.5%', width: '97%', height: '77%' },
      cursor: [
        { at: 0, x: 4.3, y: 12.6 },
        { at: 0.15, x: 9.4, y: 18.4 },
        { at: 0.3, x: 65.3, y: 18.4 },
        { at: 0.42, x: 18.8, y: 47.9 },
        { at: 0.55, x: 25, y: 76.5 },
        { at: 0.7, x: 67, y: 37.7 },
        { at: 0.82, x: 70, y: 67 },
        { at: 0.93, x: 93, y: 83 },
      ],
    },
    // S17 — wrap
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which view for which job',
      spotlight: { top: '9.5%', left: '0%', width: '16%', height: '16.5%' },
      cursor: [
        { at: 0, x: 5, y: 13.5 },
        { at: 0.5, x: 8, y: 20.5 },
      ],
    },
  ],
  content: {
    en: {
      title: 'GMR Delhi,<br><em>the whole network on one page.</em>',
      subtitle:
        'A quick tour of your platform — the dashboard section by section, from biology and sewage quality to every lifting station, sump and pump house, then the live ScadaView.',
      chapter: 'Demo · GMR Delhi',
      steps: [
        {
          label: 'Navigate', title: 'Two places to go',
          body: "The <strong>menu icon</strong> top left opens the sidebar, with a <strong>Search</strong> box and two entries: <strong>Dashboard</strong>, your Summary Page of every section, and <strong>ScadaView – GMR Delhi</strong>, the live process view.",
          voice: "Tap the menu icon at the top left to open the sidebar. It holds two places: the dashboard, with every section of your network, and ScadaView, the live process view.",
        },
        {
          label: 'Controls', title: 'The controls that drive every widget',
          body: "From the sidebar, open <strong>Dashboard</strong> — every section in this tour, from biology to the flow meters, lives on its one <strong>Summary Page</strong>. The bar under <strong>Dashboard</strong> drives everything below it: the <strong>Page</strong> selector (<strong>Summary Page</strong>), <strong>Granularity</strong> — <strong>Hours</strong> or <strong>Days</strong> — the preset range (<strong>Last 24 Hours</strong>) and the <strong>From</strong> / <strong>To</strong> dates. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>edit layout</strong> and <strong>share</strong>.",
          voice: "From the sidebar, open Dashboard — every section ahead is on this one page. The page selector, granularity and date range drive every widget on it. Refresh, download, settings and share sit top right.",
        },
        {
          label: 'Range', title: 'Any window, any resolution',
          body: "The range picker offers presets from <strong>Today</strong> and <strong>Last 24 Hours</strong> to <strong>Last 30 Days</strong>, <strong>Last 3 Months</strong>, <strong>Last 6 Months</strong> or <strong>Custom</strong>, a <strong>12 / 24 Hour</strong> time format, <strong>Smart Hours</strong> for a fixed daily slot, and a granularity that follows the range — <strong>Hours</strong> or <strong>Days</strong> for short windows, <strong>Weeks</strong> or <strong>Months</strong> for six months. <strong>Apply Selection</strong> redraws the page.",
          voice: "Pick any range, from today to the last six months or a custom window. The granularity follows it — hours for a day, weeks or months for half a year.",
        },
        {
          label: 'Biology', title: 'The biology, at a glance',
          body: "<strong>Bio Health Track</strong> opens the page: the <strong>Sludge Settling Pattern</strong> and <strong>Dissolved Oxygen</strong> curves for each sample (here <strong>27 July 2026</strong>, sample 1 of 2), beside <strong>MLSS</strong> <strong>2,933.72</strong> mg/L (ref. 3,000–4,000), <strong>Oxygen Uptake Rate</strong> <strong>3.68</strong> (ref. 15–20) and <strong>SV-30</strong> <strong>756.4</strong> (ref. 250–350). This is the six-month view — the last 24 hours had no settling sample yet.",
          voice: "Bio health track shows the sludge settling and dissolved oxygen curves, beside M L S S, oxygen uptake rate and S V thirty, each against its reference.",
        },
        {
          label: 'Quality', title: 'Six numbers, six references',
          body: "<strong>Sewage Water Quality Parameter</strong> gives one tile per reading, each with its reference: inlet <strong>pH 9.44</strong> (ref. 7–8), <strong>COD 414.03</strong> (400–500 mg/l), <strong>BOD 183.3</strong> (120–150), <strong>TSS 1,865.68</strong> (&lt; 400), <strong>Temperature 25.83</strong> °C (15–35) and <strong>Aeration Tank-2 pH 7.18</strong> (6.5–8.5). The footer shows the window each value covers.",
          voice: "Six tiles give inlet pH, C O D, B O D, T S S, temperature and aeration tank pH, each with its reference range.",
        },
        {
          label: 'Trends', title: 'Inside or outside the band',
          body: "Under the tiles each reading gets a trend chart with its acceptable band shaded green — inlet pH runs above its band all day, COD spikes past 800 and BOD past 300. The same follows for <strong>TSS</strong>, <strong>Temperature</strong>, <strong>Aeration Tank-2 pH</strong> and <strong>temperature</strong>. Hover a widget for its tools: <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong>, <strong>edit</strong> and <strong>info</strong>.",
          voice: "Each reading gets a trend with its acceptable band shaded green, so a spike stands out at once. Hover any chart to download, expand or change it.",
        },
        {
          label: 'Expand', title: 'Open a chart full size',
          body: "<strong>Expand</strong> opens a chart full size — here <strong>Inlet pH</strong> across the 24 hours, every point labelled by time and ending at <strong>9.44</strong>, above the green 7–8 band. Hover a point for its value, drag to zoom, and <strong>Reset Zoom</strong> returns.",
          voice: "Expand any chart to read it full size. Hover a point for its value, drag to zoom in, and reset zoom to go back.",
        },
        {
          label: 'Table', title: 'A chart as a table — and keep the view',
          body: "<strong>Choose chart</strong> switches a widget to a <strong>Table</strong> or <strong>Bar Graph</strong> — here inlet pH as a single row, <strong>9.44</strong>. Changes like this raise the <strong>Save Current View</strong> bar: <strong>Save</strong> keeps them on this page, <strong>Save As</strong> makes a new view, <strong>Cancel</strong> drops them.",
          voice: "Switch any chart to a table or bar graph. Then save the current view to keep it, or save it as a new one.",
        },
        {
          label: 'Centaur', title: 'Centaur Sewage Lifting Station',
          body: "<strong>Centaur Sewage Lifting Station</strong> starts with three charts: <strong>Total Energy Consumption</strong> climbing to <strong>44.93</strong> kWh for the day, <strong>Flow Rate</strong> to the STP reaching <strong>479.18 KL</strong>, and the <strong>station level</strong> at <strong>2.44 m</strong>, inside its green band.",
          voice: "The Centaur lifting station opens on its energy for the day, the flow it sends to the S T P, and its sump level.",
        },
        {
          label: 'Pumps', title: 'Every pump, on or off',
          body: "Below, <strong>Flow (in m3)</strong> swings with the pumping cycles and ends at <strong>35.2</strong>; <strong>Running Status (1 = ON)</strong> traces each <strong>Centrifugal Pump A / B</strong>, the <strong>Dewatering Pump</strong> and <strong>Submersible Pump A / B</strong>; and <strong>Total Equipment Running hours</strong> lists their hours — all <strong>0</strong> in this window. <strong>Voltage</strong> (about <strong>426 V</strong>), <strong>current</strong>, <strong>energy per pump</strong> and <strong>Flow Rate (KL/hour)</strong> follow.",
          voice: "Then every pump's running status and hours, followed by voltage, current and energy for each pump.",
        },
        {
          label: 'Air Side Gate', title: 'The Air Side Gate 15 sump',
          body: "<strong>Sewage Sump at Air Side Gate No. 15</strong> has the same layout: <strong>Total Energy Consumption</strong> rising to <strong>3.15</strong>, <strong>Flow Rate</strong> (no metric selected in this window), and the <strong>tank level</strong> at <strong>0.94 m</strong> against its <strong>7.5 m</strong> reference — expand it to follow the level hour by hour.",
          voice: "The Air Side Gate fifteen sump shows its energy, flow and tank level — here under one metre of a seven and a half metre tank.",
        },
        {
          label: 'Feed pumps', title: 'Volume, feed pumps and hours',
          body: "<strong>Tank Volume</strong> rises and falls between about 11 and <strong>28.25 m³</strong> as <strong>STP Feed Pumps A, B and C</strong> switch on and off — <strong>Pump C</strong> carried the load, <strong>11.48 hours</strong> in <strong>Total Equipment Running hours</strong>. Voltage (about <strong>412 V</strong>), current and energy per pump come next.",
          voice: "Tank volume rises and falls as the three S T P feed pumps cycle. Pump C did the work today, at eleven and a half hours.",
        },
        {
          label: 'Pump house', title: 'Intermediate Pump House',
          body: "<strong>Intermediate Pump House</strong> shows <strong>Total Energy Consumption</strong> up to <strong>2.61</strong>, <strong>Flow Rate</strong> at <strong>0</strong>, and both sumps' <strong>level</strong> — <strong>2.33</strong> and <strong>2.32 m</strong> against the <strong>2.8 m</strong> reference.",
          voice: "The intermediate pump house shows its energy, its flow, and the level in both sumps against their reference.",
        },
        {
          label: 'Sumps & pumps', title: 'Sumps, fire-station and transfer pumps',
          body: "<strong>Sump Volume</strong> holds near <strong>615.79</strong> and <strong>613.14</strong>, with one dip early on; <strong>Fire Station Feed Pump A / B</strong> status and running hours stay at 0. Then the <strong>WTP Transfer Pumps</strong>: voltage (about <strong>411 V</strong>), current and energy per pump.",
          voice: "Both sump volumes, the fire station feed pumps and their hours, then voltage, current and energy for the W T P transfer pumps.",
        },
        {
          label: 'Flow meters', title: 'DJB, WTP & STP flow meters',
          body: "<strong>DJB, WTP &amp; STP</strong> gathers the line meters in KL/hr and KL: <strong>DJB Water Header to DJB Storage Tank</strong>, <strong>Borewell to horticulture – 100 mm</strong>, <strong>DMF to Horticulture – 300 mm</strong> and <strong>DJB to RWST Line – 300 mm – WTP</strong>. No readings came through in this window, so the charts sit empty or show <em>No Metric Selected</em>.",
          voice: "The last section gathers the line meters — D J B header, borewell, D M F to horticulture and the R W S T line. They had no readings in this window.",
        },
        {
          label: 'ScadaView', title: 'The whole network, live',
          body: "From the sidebar, open <strong>ScadaView – GMR Delhi</strong>. It opens on the <strong>GMR Delhi</strong> plant tile; click it for the <strong>LIVE</strong> process diagram — the <strong>DJB storage tank</strong>, <strong>Intermediate Pump House Sump 1 and 2</strong>, the <strong>Air Side Gate-15 sump</strong> and the <strong>Centaur Sewage Lifting Station</strong>, with every pump and meter in place. Pick a time and press <strong>play</strong> to replay it, open <strong>Group Control</strong> or <strong>Unit Processes</strong>, and zoom bottom right.",
          voice: "From the sidebar, open ScadaView. It shows the whole network live — the D J B tank, the pump house sumps, the Air Side Gate sump and the Centaur station. Press play to replay any moment.",
        },
        {
          label: 'Wrap-up', title: 'Which view for which job',
          body: "The <strong>Dashboard</strong> for numbers and trends — biology and sewage quality first, then each station's energy, levels and pumps, over any range you pick. <strong>ScadaView – GMR Delhi</strong> for the live picture of the whole network.",
          voice: "Use the dashboard for numbers and trends over any range, station by station. Use ScadaView for the live picture of the whole network.",
        },
      ],
    },
    hi: {
      title: 'GMR दिल्ली,<br><em>पूरा नेटवर्क एक पेज पर।</em>',
      subtitle:
        'आपके प्लेटफ़ॉर्म का एक छोटा दौरा — डैशबोर्ड हर सेक्शन के साथ, बायोलॉजी और सीवेज क्वालिटी से लेकर हर लिफ्टिंग स्टेशन, संप और पंप हाउस तक, फिर लाइव स्काडाव्यू।',
      chapter: 'डेमो · GMR दिल्ली',
      steps: [
        {
          label: 'नेविगेशन', title: 'जाने की दो जगहें',
          body: "ऊपर बाईं ओर का <strong>मेनू आइकन</strong> साइड नेविगेशन खोलता है — एक <strong>सर्च</strong> बॉक्स और दो एंट्री: <strong>डैशबोर्ड</strong>, यानी हर सेक्शन वाला आपका समरी पेज, और <strong>स्काडाव्यू – GMR दिल्ली</strong>, लाइव प्रोसेस व्यू।",
          voice: "ऊपर बाईं ओर मेनू आइकन से साइडबार खोलें। इसमें दो जगहें हैं: डैशबोर्ड, जिसमें आपके नेटवर्क का हर सेक्शन है, और स्काडाव्यू, लाइव प्रोसेस व्यू।",
        },
        {
          label: 'कंट्रोल', title: 'हर विजेट को चलाने वाले कंट्रोल',
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें — इस टूर का हर सेक्शन, बायोलॉजी से फ़्लो मीटर तक, इसी एक <strong>समरी पेज</strong> पर है। <strong>डैशबोर्ड</strong> के नीचे की पट्टी नीचे के सब कुछ को चलाती है: <strong>पेज</strong> सिलेक्टर (<strong>समरी पेज</strong>), <strong>ग्रैन्युलैरिटी</strong> — <strong>घंटे</strong> या <strong>दिन</strong> — प्रीसेट रेंज (<strong>पिछले 24 घंटे</strong>) और <strong>से</strong> / <strong>तक</strong> की तारीखें। ऊपर दाईं ओर <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट एडिट</strong> और <strong>शेयर</strong> हैं।",
          voice: "साइडबार से डैशबोर्ड खोलें — आगे का हर सेक्शन इसी पेज पर है। पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की रेंज पेज के हर विजेट को चलाते हैं। रिफ्रेश, डाउनलोड, सेटिंग्स और शेयर ऊपर दाईं ओर हैं।",
        },
        {
          label: 'रेंज', title: 'कोई भी समय, कोई भी बारीकी',
          body: "रेंज पिकर में <strong>आज</strong> और <strong>पिछले 24 घंटे</strong> से लेकर <strong>पिछले 30 दिन</strong>, <strong>पिछले 3 महीने</strong>, <strong>पिछले 6 महीने</strong> या <strong>कस्टम</strong> तक के प्रीसेट हैं, <strong>12 / 24 घंटे</strong> का टाइम फ़ॉर्मेट, रोज़ के तय स्लॉट के लिए <strong>स्मार्ट आवर्स</strong>, और रेंज के साथ बदलती ग्रैन्युलैरिटी — छोटी रेंज के लिए <strong>घंटे</strong> या <strong>दिन</strong>, छह महीने के लिए <strong>हफ़्ते</strong> या <strong>महीने</strong>। <strong>अप्लाई सिलेक्शन</strong> पेज को फिर से बनाता है।",
          voice: "आज से लेकर पिछले छह महीने या कोई कस्टम रेंज चुनें। ग्रैन्युलैरिटी उसके साथ बदलती है — एक दिन के लिए घंटे, आधे साल के लिए हफ़्ते या महीने।",
        },
        {
          label: 'बायोलॉजी', title: 'बायोलॉजी एक नज़र में',
          body: "पेज <strong>बायो हेल्थ ट्रैक</strong> से खुलता है: हर सैंपल के लिए <strong>स्लज सेटलिंग पैटर्न</strong> और <strong>डिज़ॉल्व्ड ऑक्सीजन</strong> के कर्व (यहाँ <strong>27 जुलाई 2026</strong>, सैंपल 2 में से 1), साथ में <strong>MLSS</strong> <strong>2,933.72</strong> mg/L (रेफ़. 3,000–4,000), <strong>ऑक्सीजन अपटेक रेट</strong> <strong>3.68</strong> (रेफ़. 15–20) और <strong>SV-30</strong> <strong>756.4</strong> (रेफ़. 250–350)। यह छह महीने का व्यू है — पिछले 24 घंटों में अभी कोई सेटलिंग सैंपल नहीं था।",
          voice: "बायो हेल्थ ट्रैक स्लज सेटलिंग और डिज़ॉल्व्ड ऑक्सीजन के कर्व दिखाता है, साथ में एम एल एस एस, ऑक्सीजन अपटेक रेट और एस वी थर्टी, हर एक अपने रेफ़रेंस के सामने।",
        },
        {
          label: 'क्वालिटी', title: 'छह आँकड़े, छह रेफ़रेंस',
          body: "<strong>सीवेज वॉटर क्वालिटी पैरामीटर</strong> हर रीडिंग के लिए एक टाइल देता है, उसके रेफ़रेंस के साथ: इनलेट <strong>pH 9.44</strong> (रेफ़. 7–8), <strong>COD 414.03</strong> (400–500 mg/l), <strong>BOD 183.3</strong> (120–150), <strong>TSS 1,865.68</strong> (&lt; 400), <strong>तापमान 25.83</strong> °C (15–35) और <strong>एरेशन टैंक-2 pH 7.18</strong> (6.5–8.5)। नीचे की पट्टी बताती है कि हर मान किस समय का है।",
          voice: "छह टाइलें इनलेट pH, सी ओ डी, बी ओ डी, टी एस एस, तापमान और एरेशन टैंक का pH देती हैं, हर एक अपनी रेफ़रेंस रेंज के साथ।",
        },
        {
          label: 'ट्रेंड', title: 'दायरे के अंदर या बाहर',
          body: "टाइलों के नीचे हर रीडिंग का ट्रेंड चार्ट है, स्वीकार्य दायरा हरे रंग में — इनलेट pH पूरे दिन अपने दायरे से ऊपर रहा, COD 800 के पार और BOD 300 के पार गया। यही <strong>TSS</strong>, <strong>तापमान</strong>, <strong>एरेशन टैंक-2 pH</strong> और <strong>तापमान</strong> के लिए भी है। किसी विजेट पर होवर करें: <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong>।",
          voice: "हर रीडिंग का ट्रेंड हरे स्वीकार्य दायरे के साथ है, इसलिए कोई भी उछाल तुरंत दिखता है। किसी भी चार्ट पर होवर करके उसे डाउनलोड, एक्सपैंड या बदलें।",
        },
        {
          label: 'एक्सपैंड', title: 'चार्ट को पूरे आकार में खोलें',
          body: "<strong>एक्सपैंड</strong> चार्ट को पूरे आकार में खोलता है — यहाँ 24 घंटों का <strong>इनलेट pH</strong>, हर बिंदु पर समय, और आख़िर में <strong>9.44</strong>, हरे 7–8 दायरे से ऊपर। किसी बिंदु पर होवर करें, ज़ूम के लिए ड्रैग करें, और <strong>रीसेट ज़ूम</strong> से वापस आएँ।",
          voice: "किसी भी चार्ट को पूरे आकार में खोलें। किसी बिंदु पर होवर करके उसका मान देखें, ड्रैग करके ज़ूम करें, और रीसेट ज़ूम से वापस आएँ।",
        },
        {
          label: 'टेबल', title: 'चार्ट को टेबल बनाएँ — और व्यू सेव करें',
          body: "<strong>चार्ट चुनें</strong> से विजेट <strong>टेबल</strong> या <strong>बार ग्राफ़</strong> बन जाता है — यहाँ इनलेट pH एक पंक्ति में, <strong>9.44</strong>। ऐसे बदलाव पर <strong>सेव करंट व्यू</strong> पट्टी आती है: <strong>सेव</strong> इसी पेज पर रखता है, <strong>सेव ऐज़</strong> नया व्यू बनाता है, <strong>कैंसल</strong> बदलाव हटा देता है।",
          voice: "किसी भी चार्ट को टेबल या बार ग्राफ़ में बदलें। फिर करंट व्यू सेव करें, या उसे नए व्यू के रूप में सेव करें।",
        },
        {
          label: 'सेंटॉर', title: 'सेंटॉर सीवेज लिफ्टिंग स्टेशन',
          body: "<strong>सेंटॉर सीवेज लिफ्टिंग स्टेशन</strong> तीन चार्ट से शुरू होता है: <strong>कुल ऊर्जा खपत</strong> दिन में <strong>44.93</strong> kWh तक, STP को <strong>फ़्लो रेट</strong> <strong>479.18 KL</strong> तक, और <strong>स्टेशन लेवल</strong> <strong>2.44 m</strong>, अपने हरे दायरे के अंदर।",
          voice: "सेंटॉर लिफ्टिंग स्टेशन दिन की ऊर्जा, एस टी पी को भेजे गए फ़्लो और अपने संप लेवल से शुरू होता है।",
        },
        {
          label: 'पंप', title: 'हर पंप, चालू या बंद',
          body: "नीचे, <strong>फ़्लो (m3 में)</strong> पंपिंग चक्रों के साथ ऊपर-नीचे होता है और <strong>35.2</strong> पर ख़त्म होता है; <strong>रनिंग स्टेटस (1 = चालू)</strong> हर <strong>सेंट्रीफ़्यूगल पंप A / B</strong>, <strong>डीवॉटरिंग पंप</strong> और <strong>सबमर्सिबल पंप A / B</strong> को दिखाता है; और <strong>कुल उपकरण रनिंग घंटे</strong> उनके घंटे बताता है — इस समय में सभी <strong>0</strong>। फिर <strong>वोल्टेज</strong> (लगभग <strong>426 V</strong>), <strong>करंट</strong>, <strong>हर पंप की ऊर्जा</strong> और <strong>फ़्लो रेट (KL/घंटा)</strong>।",
          voice: "फिर हर पंप का रनिंग स्टेटस और घंटे, उसके बाद हर पंप का वोल्टेज, करंट और ऊर्जा।",
        },
        {
          label: 'एयर साइड गेट', title: 'एयर साइड गेट 15 का संप',
          body: "<strong>एयर साइड गेट नंबर 15 का सीवेज संप</strong> उसी लेआउट में है: <strong>कुल ऊर्जा खपत</strong> <strong>3.15</strong> तक, <strong>फ़्लो रेट</strong> (इस समय में कोई मेट्रिक नहीं चुना गया), और <strong>टैंक लेवल</strong> <strong>0.94 m</strong>, <strong>7.5 m</strong> के रेफ़रेंस के सामने — लेवल को घंटे-दर-घंटे देखने के लिए उसे एक्सपैंड करें।",
          voice: "एयर साइड गेट पंद्रह का संप अपनी ऊर्जा, फ़्लो और टैंक लेवल दिखाता है — यहाँ साढ़े सात मीटर के टैंक में एक मीटर से कम।",
        },
        {
          label: 'फ़ीड पंप', title: 'वॉल्यूम, फ़ीड पंप और घंटे',
          body: "<strong>टैंक वॉल्यूम</strong> लगभग 11 से <strong>28.25 m³</strong> के बीच ऊपर-नीचे होता है, जैसे-जैसे <strong>STP फ़ीड पंप A, B और C</strong> चालू-बंद होते हैं — काम <strong>पंप C</strong> ने किया, <strong>कुल उपकरण रनिंग घंटे</strong> में <strong>11.48 घंटे</strong>। फिर हर पंप का वोल्टेज (लगभग <strong>412 V</strong>), करंट और ऊर्जा।",
          voice: "तीनों एस टी पी फ़ीड पंप के चलने-रुकने के साथ टैंक वॉल्यूम ऊपर-नीचे होता है। आज काम पंप सी ने किया, साढ़े ग्यारह घंटे।",
        },
        {
          label: 'पंप हाउस', title: 'इंटरमीडिएट पंप हाउस',
          body: "<strong>इंटरमीडिएट पंप हाउस</strong> में <strong>कुल ऊर्जा खपत</strong> <strong>2.61</strong> तक, <strong>फ़्लो रेट</strong> <strong>0</strong>, और दोनों संप का <strong>लेवल</strong> — <strong>2.33</strong> और <strong>2.32 m</strong>, <strong>2.8 m</strong> के रेफ़रेंस के सामने।",
          voice: "इंटरमीडिएट पंप हाउस अपनी ऊर्जा, अपना फ़्लो, और दोनों संप का लेवल उनके रेफ़रेंस के सामने दिखाता है।",
        },
        {
          label: 'संप और पंप', title: 'संप, फ़ायर स्टेशन और ट्रांसफ़र पंप',
          body: "<strong>संप वॉल्यूम</strong> <strong>615.79</strong> और <strong>613.14</strong> के पास रहता है, शुरुआत में एक गिरावट के साथ; <strong>फ़ायर स्टेशन फ़ीड पंप A / B</strong> का स्टेटस और रनिंग घंटे 0 पर रहते हैं। फिर <strong>WTP ट्रांसफ़र पंप</strong>: हर पंप का वोल्टेज (लगभग <strong>411 V</strong>), करंट और ऊर्जा।",
          voice: "दोनों संप का वॉल्यूम, फ़ायर स्टेशन फ़ीड पंप और उनके घंटे, फिर डब्ल्यू टी पी ट्रांसफ़र पंप का वोल्टेज, करंट और ऊर्जा।",
        },
        {
          label: 'फ़्लो मीटर', title: 'DJB, WTP और STP फ़्लो मीटर',
          body: "<strong>DJB, WTP &amp; STP</strong> लाइन मीटरों को KL/घंटा और KL में साथ लाता है: <strong>DJB वॉटर हेडर से DJB स्टोरेज टैंक</strong>, <strong>बोरवेल से हॉर्टिकल्चर – 100 mm</strong>, <strong>DMF से हॉर्टिकल्चर – 300 mm</strong> और <strong>DJB से RWST लाइन – 300 mm – WTP</strong>। इस समय में कोई रीडिंग नहीं आई, इसलिए चार्ट ख़ाली हैं या <em>No Metric Selected</em> दिखाते हैं।",
          voice: "आख़िरी सेक्शन लाइन मीटरों को साथ लाता है — डी जे बी हेडर, बोरवेल, डी एम एफ से हॉर्टिकल्चर और आर डब्ल्यू एस टी लाइन। इस समय में इनकी कोई रीडिंग नहीं थी।",
        },
        {
          label: 'स्काडाव्यू', title: 'पूरा नेटवर्क, लाइव',
          body: "साइडबार से <strong>स्काडाव्यू – GMR दिल्ली</strong> खोलें। यह <strong>GMR दिल्ली</strong> प्लांट टाइल पर खुलता है; उस पर क्लिक करें तो <strong>लाइव</strong> प्रोसेस डायग्राम आता है — <strong>DJB स्टोरेज टैंक</strong>, <strong>इंटरमीडिएट पंप हाउस संप 1 और 2</strong>, <strong>एयर साइड गेट-15 संप</strong> और <strong>सेंटॉर सीवेज लिफ्टिंग स्टेशन</strong>, हर पंप और मीटर अपनी जगह पर। समय चुनकर <strong>प्ले</strong> दबाएँ, <strong>ग्रुप कंट्रोल</strong> या <strong>यूनिट प्रोसेस</strong> खोलें, और नीचे दाईं ओर ज़ूम करें।",
          voice: "साइडबार से स्काडाव्यू खोलें। यह पूरा नेटवर्क लाइव दिखाता है — डी जे बी टैंक, पंप हाउस के संप, एयर साइड गेट का संप और सेंटॉर स्टेशन। किसी भी पल को दोबारा देखने के लिए प्ले दबाएँ।",
        },
        {
          label: 'सारांश', title: 'कौन सा व्यू किस काम के लिए',
          body: "आँकड़ों और ट्रेंड के लिए <strong>डैशबोर्ड</strong> — पहले बायोलॉजी और सीवेज क्वालिटी, फिर हर स्टेशन की ऊर्जा, लेवल और पंप, आपकी चुनी किसी भी रेंज में। पूरे नेटवर्क की लाइव तस्वीर के लिए <strong>स्काडाव्यू – GMR दिल्ली</strong>।",
          voice: "किसी भी रेंज में, स्टेशन-दर-स्टेशन आँकड़ों और ट्रेंड के लिए डैशबोर्ड। पूरे नेटवर्क की लाइव तस्वीर के लिए स्काडाव्यू।",
        },
      ],
    },
    ta: {
      title: 'GMR டெல்லி,<br><em>முழு நெட்வொர்க் ஒரே பக்கத்தில்.</em>',
      subtitle:
        'உங்கள் தளத்தின் ஒரு சுருக்கமான சுற்றுப்பயணம் — டாஷ்போர்டு பகுதி பகுதியாக, உயிரியல் மற்றும் கழிவுநீர் தரம் முதல் ஒவ்வொரு லிஃப்டிங் ஸ்டேஷன், சம்ப் மற்றும் பம்ப் ஹவுஸ் வரை, பிறகு நேரலை ஸ்காடாவியூ.',
      chapter: 'டெமோ · GMR டெல்லி',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'செல்ல இரண்டு இடங்கள்',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகான்</strong> பக்க வழிசெலுத்தலைத் திறக்கிறது — ஒரு <strong>தேடல்</strong> பெட்டியும் இரண்டு பதிவுகளும்: ஒவ்வொரு பகுதியும் உள்ள உங்கள் சுருக்கப் பக்கமான <strong>டாஷ்போர்டு</strong>, மற்றும் நேரலை செயல்முறைக் காட்சியான <strong>ஸ்காடாவியூ – GMR டெல்லி</strong>.",
          voice: "மேல் இடதுபுறம் உள்ள மெனு ஐகானைத் தட்டி பக்கப்பட்டியைத் திறக்கவும். அதில் இரண்டு இடங்கள் உள்ளன: உங்கள் நெட்வொர்க்கின் ஒவ்வொரு பகுதியும் உள்ள டாஷ்போர்டு, மற்றும் நேரலை செயல்முறைக் காட்சியான ஸ்காடாவியூ.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு விட்ஜெட்டையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "பக்கப்பட்டியில் <strong>டாஷ்போர்டு</strong> திறக்கவும் — உயிரியல் முதல் ஃப்ளோ மீட்டர்கள் வரை இந்தச் சுற்றுலாவின் ஒவ்வொரு பகுதியும் இந்த ஒரே <strong>சுருக்கப் பக்கத்தில்</strong> உள்ளது. <strong>டாஷ்போர்டு</strong> கீழுள்ள பட்டை கீழே உள்ள அனைத்தையும் இயக்குகிறது: <strong>பக்கம்</strong> தேர்வி (<strong>சுருக்கப் பக்கம்</strong>), <strong>கிரானுலாரிட்டி</strong> — <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong> — முன்னமைவு வரம்பு (<strong>கடந்த 24 மணிநேரம்</strong>) மற்றும் <strong>இருந்து</strong> / <strong>வரை</strong> தேதிகள். மேல் வலதுபுறம் <strong>புதுப்பி</strong>, <strong>பதிவிறக்கு</strong>, <strong>அமைப்புகள்</strong>, <strong>லேஅவுட் திருத்து</strong> மற்றும் <strong>பகிர்</strong>.",
          voice: "பக்கப்பட்டியில் டாஷ்போர்டு திறக்கவும் — அடுத்து வரும் ஒவ்வொரு பகுதியும் இந்த ஒரே பக்கத்தில் உள்ளது. பக்கத் தேர்வி, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு பக்கத்தின் ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. புதுப்பி, பதிவிறக்கு, அமைப்புகள் மற்றும் பகிர் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'வரம்பு', title: 'எந்த காலமும், எந்த நுணுக்கமும்',
          body: "வரம்புத் தேர்வியில் <strong>இன்று</strong>, <strong>கடந்த 24 மணிநேரம்</strong> முதல் <strong>கடந்த 30 நாட்கள்</strong>, <strong>கடந்த 3 மாதங்கள்</strong>, <strong>கடந்த 6 மாதங்கள்</strong> அல்லது <strong>தனிப்பயன்</strong> வரை முன்னமைவுகள், <strong>12 / 24 மணிநேர</strong> நேர வடிவம், தினசரி நிலையான நேரத்துக்கு <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>, மற்றும் வரம்பைப் பின்பற்றும் கிரானுலாரிட்டி — குறுகிய வரம்புக்கு <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, ஆறு மாதங்களுக்கு <strong>வாரங்கள்</strong> அல்லது <strong>மாதங்கள்</strong>. <strong>அப்ளை செலக்ஷன்</strong> பக்கத்தை மீண்டும் வரைகிறது.",
          voice: "இன்று முதல் கடந்த ஆறு மாதங்கள் வரை, அல்லது தனிப்பயன் வரம்பைத் தேர்ந்தெடுங்கள். கிரானுலாரிட்டி அதைப் பின்பற்றுகிறது — ஒரு நாளுக்கு மணிநேரம், அரை ஆண்டுக்கு வாரங்கள் அல்லது மாதங்கள்.",
        },
        {
          label: 'உயிரியல்', title: 'உயிரியல் ஒரே பார்வையில்',
          body: "பக்கம் <strong>பயோ ஹெல்த் டிராக்</strong> உடன் தொடங்குகிறது: ஒவ்வொரு மாதிரிக்கும் <strong>ஸ்லட்ஜ் செட்லிங் பேட்டர்ன்</strong> மற்றும் <strong>கரைந்த ஆக்ஸிஜன்</strong> வளைவுகள் (இங்கே <strong>27 ஜூலை 2026</strong>, 2-இல் 1வது மாதிரி), அருகில் <strong>MLSS</strong> <strong>2,933.72</strong> mg/L (குறிப்பு 3,000–4,000), <strong>ஆக்ஸிஜன் அப்டேக் ரேட்</strong> <strong>3.68</strong> (குறிப்பு 15–20) மற்றும் <strong>SV-30</strong> <strong>756.4</strong> (குறிப்பு 250–350). இது ஆறு மாதக் காட்சி — கடந்த 24 மணிநேரத்தில் இன்னும் செட்லிங் மாதிரி இல்லை.",
          voice: "பயோ ஹெல்த் டிராக் ஸ்லட்ஜ் செட்லிங் மற்றும் கரைந்த ஆக்ஸிஜன் வளைவுகளைக் காட்டுகிறது, அருகில் எம் எல் எஸ் எஸ், ஆக்ஸிஜன் அப்டேக் ரேட் மற்றும் எஸ் வி முப்பது, ஒவ்வொன்றும் அதன் குறிப்புடன்.",
        },
        {
          label: 'தரம்', title: 'ஆறு எண்கள், ஆறு குறிப்புகள்',
          body: "<strong>சீவேஜ் வாட்டர் குவாலிட்டி பாராமீட்டர்</strong> ஒவ்வொரு அளவீட்டுக்கும் அதன் குறிப்புடன் ஒரு டைல் தருகிறது: இன்லெட் <strong>pH 9.44</strong> (குறிப்பு 7–8), <strong>COD 414.03</strong> (400–500 mg/l), <strong>BOD 183.3</strong> (120–150), <strong>TSS 1,865.68</strong> (&lt; 400), <strong>வெப்பநிலை 25.83</strong> °C (15–35) மற்றும் <strong>ஏரேஷன் டேங்க்-2 pH 7.18</strong> (6.5–8.5). கீழ்ப்பட்டை ஒவ்வொரு மதிப்பும் எந்த காலத்துக்கு என்பதைக் காட்டுகிறது.",
          voice: "ஆறு டைல்கள் இன்லெட் pH, சி ஓ டி, பி ஓ டி, டி எஸ் எஸ், வெப்பநிலை மற்றும் ஏரேஷன் டேங்க் pH ஆகியவற்றை அவற்றின் குறிப்பு வரம்புடன் தருகின்றன.",
        },
        {
          label: 'போக்குகள்', title: 'வரம்புக்குள்ளா, வெளியிலா',
          body: "டைல்களின் கீழ் ஒவ்வொரு அளவீட்டுக்கும் ஒரு போக்கு வரைபடம், ஏற்கத்தக்க வரம்பு பச்சையில் — இன்லெட் pH நாள் முழுவதும் வரம்புக்கு மேலே, COD 800-ஐத் தாண்டியும் BOD 300-ஐத் தாண்டியும் உயர்ந்தது. <strong>TSS</strong>, <strong>வெப்பநிலை</strong>, <strong>ஏரேஷன் டேங்க்-2 pH</strong> மற்றும் <strong>வெப்பநிலை</strong> ஆகியவற்றுக்கும் இதே. ஒரு விட்ஜெட் மீது ஹோவர் செய்யுங்கள்: <strong>பதிவிறக்கு</strong>, <strong>விரிவாக்கு</strong>, <strong>வரைபடம் தேர்வு</strong>, <strong>திருத்து</strong> மற்றும் <strong>தகவல்</strong>.",
          voice: "ஒவ்வொரு அளவீட்டின் போக்கும் பச்சை ஏற்கத்தக்க வரம்புடன் உள்ளது, அதனால் எந்த உயர்வும் உடனே தெரியும். எந்த வரைபடத்தின் மீதும் ஹோவர் செய்து பதிவிறக்கலாம், விரிவாக்கலாம் அல்லது மாற்றலாம்.",
        },
        {
          label: 'விரிவாக்கு', title: 'வரைபடத்தை முழு அளவில் திறக்கவும்',
          body: "<strong>விரிவாக்கு</strong> வரைபடத்தை முழு அளவில் திறக்கிறது — இங்கே 24 மணிநேர <strong>இன்லெட் pH</strong>, ஒவ்வொரு புள்ளியும் நேரத்துடன், கடைசியில் <strong>9.44</strong>, பச்சை 7–8 வரம்புக்கு மேலே. ஒரு புள்ளி மீது ஹோவர் செய்யுங்கள், ஜூம் செய்ய இழுங்கள், <strong>ரீசெட் ஜூம்</strong> மூலம் திரும்புங்கள்.",
          voice: "எந்த வரைபடத்தையும் முழு அளவில் திறக்கலாம். ஒரு புள்ளியின் மதிப்பைப் பார்க்க ஹோவர் செய்யுங்கள், ஜூம் செய்ய இழுங்கள், ரீசெட் ஜூம் மூலம் திரும்புங்கள்.",
        },
        {
          label: 'அட்டவணை', title: 'வரைபடம் அட்டவணையாக — காட்சியைச் சேமிக்கவும்',
          body: "<strong>வரைபடம் தேர்வு</strong> ஒரு விட்ஜெட்டை <strong>அட்டவணை</strong> அல்லது <strong>பார் கிராஃப்</strong> ஆக மாற்றுகிறது — இங்கே இன்லெட் pH ஒரே வரியாக, <strong>9.44</strong>. இத்தகைய மாற்றங்கள் <strong>சேவ் கரண்ட் வியூ</strong> பட்டையைக் கொண்டுவருகின்றன: <strong>சேவ்</strong> இந்தப் பக்கத்தில் வைக்கிறது, <strong>சேவ் அஸ்</strong> புதிய காட்சியை உருவாக்குகிறது, <strong>கேன்சல்</strong> மாற்றங்களை நீக்குகிறது.",
          voice: "எந்த வரைபடத்தையும் அட்டவணை அல்லது பார் கிராஃப் ஆக மாற்றலாம். பிறகு தற்போதைய காட்சியைச் சேமிக்கவும், அல்லது புதிய காட்சியாகச் சேமிக்கவும்.",
        },
        {
          label: 'சென்டார்', title: 'சென்டார் சீவேஜ் லிஃப்டிங் ஸ்டேஷன்',
          body: "<strong>சென்டார் சீவேஜ் லிஃப்டிங் ஸ்டேஷன்</strong> மூன்று வரைபடங்களுடன் தொடங்குகிறது: <strong>மொத்த ஆற்றல் நுகர்வு</strong> அன்றைக்கு <strong>44.93</strong> kWh வரை, STP-க்கு <strong>ஃப்ளோ ரேட்</strong> <strong>479.18 KL</strong> வரை, மற்றும் <strong>ஸ்டேஷன் லெவல்</strong> <strong>2.44 m</strong>, அதன் பச்சை வரம்புக்குள்.",
          voice: "சென்டார் லிஃப்டிங் ஸ்டேஷன் அன்றைய ஆற்றல், எஸ் டி பி-க்கு அனுப்பிய ஓட்டம் மற்றும் அதன் சம்ப் லெவலுடன் தொடங்குகிறது.",
        },
        {
          label: 'பம்புகள்', title: 'ஒவ்வொரு பம்பும், ஓடுகிறதா நிற்கிறதா',
          body: "கீழே, <strong>ஃப்ளோ (m3-இல்)</strong> பம்பிங் சுழற்சிகளுடன் ஏறி இறங்கி <strong>35.2</strong>-இல் முடிகிறது; <strong>ரன்னிங் ஸ்டேட்டஸ் (1 = ஓடுகிறது)</strong> ஒவ்வொரு <strong>சென்ட்ரிஃப்யூகல் பம்ப் A / B</strong>, <strong>டீவாட்டரிங் பம்ப்</strong> மற்றும் <strong>சப்மெர்சிபிள் பம்ப் A / B</strong>-ஐக் காட்டுகிறது; <strong>மொத்த உபகரண இயக்க நேரம்</strong> அவற்றின் மணிநேரங்களைப் பட்டியலிடுகிறது — இந்தக் காலத்தில் அனைத்தும் <strong>0</strong>. பிறகு <strong>வோல்டேஜ்</strong> (சுமார் <strong>426 V</strong>), <strong>கரண்ட்</strong>, <strong>பம்ப் வாரியான ஆற்றல்</strong> மற்றும் <strong>ஃப்ளோ ரேட் (KL/மணி)</strong>.",
          voice: "பிறகு ஒவ்வொரு பம்பின் இயக்க நிலையும் மணிநேரமும், அதைத் தொடர்ந்து ஒவ்வொரு பம்பின் வோல்டேஜ், கரண்ட் மற்றும் ஆற்றல்.",
        },
        {
          label: 'ஏர் சைடு கேட்', title: 'ஏர் சைடு கேட் 15 சம்ப்',
          body: "<strong>ஏர் சைடு கேட் எண் 15 சீவேஜ் சம்ப்</strong> அதே அமைப்பில் உள்ளது: <strong>மொத்த ஆற்றல் நுகர்வு</strong> <strong>3.15</strong> வரை, <strong>ஃப்ளோ ரேட்</strong> (இந்தக் காலத்தில் மெட்ரிக் தேர்வு செய்யப்படவில்லை), மற்றும் <strong>டேங்க் லெவல்</strong> <strong>0.94 m</strong>, அதன் <strong>7.5 m</strong> குறிப்புக்கு எதிராக — லெவலை மணிநேர வாரியாகப் பார்க்க அதை விரிவாக்குங்கள்.",
          voice: "ஏர் சைடு கேட் பதினைந்து சம்ப் அதன் ஆற்றல், ஓட்டம் மற்றும் டேங்க் லெவலைக் காட்டுகிறது — இங்கே ஏழரை மீட்டர் டேங்கில் ஒரு மீட்டருக்கும் குறைவு.",
        },
        {
          label: 'ஃபீட் பம்புகள்', title: 'கொள்ளளவு, ஃபீட் பம்புகள் மற்றும் மணிநேரம்',
          body: "<strong>STP ஃபீட் பம்புகள் A, B மற்றும் C</strong> ஓடி நிற்கும்போது <strong>டேங்க் வால்யூம்</strong> சுமார் 11 முதல் <strong>28.25 m³</strong> வரை ஏறி இறங்குகிறது — வேலையைச் செய்தது <strong>பம்ப் C</strong>, <strong>மொத்த உபகரண இயக்க நேரத்தில்</strong> <strong>11.48 மணிநேரம்</strong>. பிறகு ஒவ்வொரு பம்பின் வோல்டேஜ் (சுமார் <strong>412 V</strong>), கரண்ட் மற்றும் ஆற்றல்.",
          voice: "மூன்று எஸ் டி பி ஃபீட் பம்புகள் ஓடி நிற்கும்போது டேங்க் கொள்ளளவு ஏறி இறங்குகிறது. இன்று வேலையைச் செய்தது பம்ப் சி, பதினொன்றரை மணிநேரம்.",
        },
        {
          label: 'பம்ப் ஹவுஸ்', title: 'இன்டர்மீடியட் பம்ப் ஹவுஸ்',
          body: "<strong>இன்டர்மீடியட் பம்ப் ஹவுஸ்</strong> <strong>மொத்த ஆற்றல் நுகர்வு</strong> <strong>2.61</strong> வரை, <strong>ஃப்ளோ ரேட்</strong> <strong>0</strong>, மற்றும் இரண்டு சம்ப்களின் <strong>லெவல்</strong> — <strong>2.33</strong> மற்றும் <strong>2.32 m</strong>, <strong>2.8 m</strong> குறிப்புக்கு எதிராக — காட்டுகிறது.",
          voice: "இன்டர்மீடியட் பம்ப் ஹவுஸ் அதன் ஆற்றல், அதன் ஓட்டம், மற்றும் இரண்டு சம்ப்களின் லெவலை அவற்றின் குறிப்புடன் காட்டுகிறது.",
        },
        {
          label: 'சம்ப் & பம்ப்', title: 'சம்ப்கள், தீயணைப்பு மற்றும் டிரான்ஸ்ஃபர் பம்புகள்',
          body: "<strong>சம்ப் வால்யூம்</strong> <strong>615.79</strong> மற்றும் <strong>613.14</strong> அருகில் நிற்கிறது, தொடக்கத்தில் ஒரு சரிவுடன்; <strong>ஃபயர் ஸ்டேஷன் ஃபீட் பம்ப் A / B</strong> நிலையும் இயக்க நேரமும் 0-இல் உள்ளன. பிறகு <strong>WTP டிரான்ஸ்ஃபர் பம்புகள்</strong>: ஒவ்வொரு பம்பின் வோல்டேஜ் (சுமார் <strong>411 V</strong>), கரண்ட் மற்றும் ஆற்றல்.",
          voice: "இரண்டு சம்ப் கொள்ளளவுகள், தீயணைப்பு நிலைய ஃபீட் பம்புகள் மற்றும் அவற்றின் மணிநேரம், பிறகு டபிள்யூ டி பி டிரான்ஸ்ஃபர் பம்புகளின் வோல்டேஜ், கரண்ட் மற்றும் ஆற்றல்.",
        },
        {
          label: 'ஃப்ளோ மீட்டர்கள்', title: 'DJB, WTP & STP ஃப்ளோ மீட்டர்கள்',
          body: "<strong>DJB, WTP &amp; STP</strong> லைன் மீட்டர்களை KL/மணி மற்றும் KL-இல் ஒன்றாகக் காட்டுகிறது: <strong>DJB வாட்டர் ஹெடர் முதல் DJB ஸ்டோரேஜ் டேங்க்</strong>, <strong>போர்வெல் முதல் தோட்டக்கலை – 100 mm</strong>, <strong>DMF முதல் தோட்டக்கலை – 300 mm</strong> மற்றும் <strong>DJB முதல் RWST லைன் – 300 mm – WTP</strong>. இந்தக் காலத்தில் அளவீடுகள் வரவில்லை, அதனால் வரைபடங்கள் காலியாக உள்ளன அல்லது <em>No Metric Selected</em> காட்டுகின்றன.",
          voice: "கடைசிப் பகுதி லைன் மீட்டர்களை ஒன்றாகக் காட்டுகிறது — டி ஜே பி ஹெடர், போர்வெல், டி எம் எஃப் முதல் தோட்டக்கலை மற்றும் ஆர் டபிள்யூ எஸ் டி லைன். இந்தக் காலத்தில் அவற்றுக்கு அளவீடுகள் இல்லை.",
        },
        {
          label: 'ஸ்காடாவியூ', title: 'முழு நெட்வொர்க், நேரலையில்',
          body: "பக்கப்பட்டியில் <strong>ஸ்காடாவியூ – GMR டெல்லி</strong> திறக்கவும். அது <strong>GMR டெல்லி</strong> ஆலை டைலுடன் திறக்கிறது; அதைக் கிளிக் செய்தால் <strong>நேரலை</strong> செயல்முறை வரைபடம் — <strong>DJB ஸ்டோரேஜ் டேங்க்</strong>, <strong>இன்டர்மீடியட் பம்ப் ஹவுஸ் சம்ப் 1 மற்றும் 2</strong>, <strong>ஏர் சைடு கேட்-15 சம்ப்</strong> மற்றும் <strong>சென்டார் சீவேஜ் லிஃப்டிங் ஸ்டேஷன்</strong>, ஒவ்வொரு பம்பும் மீட்டரும் அதன் இடத்தில். ஒரு நேரத்தைத் தேர்ந்தெடுத்து <strong>ப்ளே</strong> அழுத்துங்கள், <strong>குரூப் கண்ட்ரோல்</strong> அல்லது <strong>யூனிட் ப்ராசஸஸ்</strong> திறக்கவும், கீழ் வலதுபுறம் ஜூம் செய்யவும்.",
          voice: "பக்கப்பட்டியில் ஸ்காடாவியூ திறக்கவும். அது முழு நெட்வொர்க்கையும் நேரலையில் காட்டுகிறது — டி ஜே பி டேங்க், பம்ப் ஹவுஸ் சம்ப்கள், ஏர் சைடு கேட் சம்ப் மற்றும் சென்டார் ஸ்டேஷன். எந்தத் தருணத்தையும் மீண்டும் பார்க்க ப்ளே அழுத்துங்கள்.",
        },
        {
          label: 'சுருக்கம்', title: 'எந்த வேலைக்கு எந்தக் காட்சி',
          body: "எண்களுக்கும் போக்குகளுக்கும் <strong>டாஷ்போர்டு</strong> — முதலில் உயிரியல் மற்றும் கழிவுநீர் தரம், பிறகு ஒவ்வொரு ஸ்டேஷனின் ஆற்றல், லெவல்கள் மற்றும் பம்புகள், நீங்கள் தேர்ந்தெடுக்கும் எந்த வரம்பிலும். முழு நெட்வொர்க்கின் நேரலைப் படத்துக்கு <strong>ஸ்காடாவியூ – GMR டெல்லி</strong>.",
          voice: "எந்த வரம்பிலும், ஸ்டேஷன் வாரியாக எண்களுக்கும் போக்குகளுக்கும் டாஷ்போர்டு. முழு நெட்வொர்க்கின் நேரலைப் படத்துக்கு ஸ்காடாவியூ.",
        },
      ],
    },
    mr: {
      title: 'GMR दिल्ली,<br><em>संपूर्ण नेटवर्क एका पेजवर.</em>',
      subtitle:
        'तुमच्या प्लॅटफॉर्मची एक छोटी सफर — डॅशबोर्ड प्रत्येक सेक्शनसह, बायोलॉजी आणि सांडपाणी गुणवत्तेपासून प्रत्येक लिफ्टिंग स्टेशन, संप आणि पंप हाउसपर्यंत, मग लाइव्ह स्काडाव्ह्यू.',
      chapter: 'डेमो · GMR दिल्ली',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'जाण्याच्या दोन जागा',
          body: "वर डावीकडचा <strong>मेनू आयकॉन</strong> साइड नेव्हिगेशन उघडतो — एक <strong>सर्च</strong> बॉक्स आणि दोन एंट्री: <strong>डॅशबोर्ड</strong>, म्हणजे प्रत्येक सेक्शन असलेले तुमचे समरी पेज, आणि <strong>स्काडाव्ह्यू – GMR दिल्ली</strong>, लाइव्ह प्रोसेस व्ह्यू.",
          voice: "वर डावीकडच्या मेनू आयकॉनने साइडबार उघडा. त्यात दोन जागा आहेत: डॅशबोर्ड, ज्यात तुमच्या नेटवर्कचा प्रत्येक सेक्शन आहे, आणि स्काडाव्ह्यू, लाइव्ह प्रोसेस व्ह्यू.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक विजेट चालवणारे कंट्रोल',
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा — या टूरमधला प्रत्येक सेक्शन, बायोलॉजीपासून फ्लो मीटरपर्यंत, याच एका <strong>समरी पेज</strong>वर आहे. <strong>डॅशबोर्ड</strong>खालची पट्टी खालचे सगळे चालवते: <strong>पेज</strong> सिलेक्टर (<strong>समरी पेज</strong>), <strong>ग्रॅन्युलॅरिटी</strong> — <strong>तास</strong> किंवा <strong>दिवस</strong> — प्रीसेट रेंज (<strong>मागील 24 तास</strong>) आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट एडिट</strong> आणि <strong>शेअर</strong> आहेत.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा — पुढचा प्रत्येक सेक्शन याच पेजवर आहे. पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखेची रेंज पेजवरचे प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'रेंज', title: 'कोणताही कालावधी, कोणतीही बारकाई',
          body: "रेंज पिकरमध्ये <strong>आज</strong> आणि <strong>मागील 24 तास</strong> पासून <strong>मागील 30 दिवस</strong>, <strong>मागील 3 महिने</strong>, <strong>मागील 6 महिने</strong> किंवा <strong>कस्टम</strong> पर्यंत प्रीसेट आहेत, <strong>12 / 24 तास</strong> टाइम फॉरमॅट, रोजच्या ठरावीक स्लॉटसाठी <strong>स्मार्ट आवर्स</strong>, आणि रेंजप्रमाणे बदलणारी ग्रॅन्युलॅरिटी — छोट्या रेंजसाठी <strong>तास</strong> किंवा <strong>दिवस</strong>, सहा महिन्यांसाठी <strong>आठवडे</strong> किंवा <strong>महिने</strong>. <strong>अप्लाय सिलेक्शन</strong> पेज पुन्हा तयार करते.",
          voice: "आजपासून मागील सहा महिन्यांपर्यंत, किंवा कोणतीही कस्टम रेंज निवडा. ग्रॅन्युलॅरिटी तिच्याप्रमाणे बदलते — एका दिवसासाठी तास, अर्ध्या वर्षासाठी आठवडे किंवा महिने.",
        },
        {
          label: 'बायोलॉजी', title: 'बायोलॉजी एका नजरेत',
          body: "पेज <strong>बायो हेल्थ ट्रॅक</strong>ने उघडते: प्रत्येक सॅम्पलसाठी <strong>स्लज सेटलिंग पॅटर्न</strong> आणि <strong>डिझॉल्व्ह्ड ऑक्सिजन</strong> कर्व्ह (इथे <strong>27 जुलै 2026</strong>, 2 पैकी 1 सॅम्पल), शेजारी <strong>MLSS</strong> <strong>2,933.72</strong> mg/L (संदर्भ 3,000–4,000), <strong>ऑक्सिजन अपटेक रेट</strong> <strong>3.68</strong> (संदर्भ 15–20) आणि <strong>SV-30</strong> <strong>756.4</strong> (संदर्भ 250–350). हा सहा महिन्यांचा व्ह्यू आहे — मागील 24 तासांत अजून सेटलिंग सॅम्पल नव्हते.",
          voice: "बायो हेल्थ ट्रॅक स्लज सेटलिंग आणि डिझॉल्व्ह्ड ऑक्सिजनचे कर्व्ह दाखवतो, शेजारी एम एल एस एस, ऑक्सिजन अपटेक रेट आणि एस व्ही थर्टी, प्रत्येक आपल्या संदर्भासमोर.",
        },
        {
          label: 'गुणवत्ता', title: 'सहा आकडे, सहा संदर्भ',
          body: "<strong>सीवेज वॉटर क्वालिटी पॅरामीटर</strong> प्रत्येक रीडिंगसाठी त्याच्या संदर्भासह एक टाइल देते: इनलेट <strong>pH 9.44</strong> (संदर्भ 7–8), <strong>COD 414.03</strong> (400–500 mg/l), <strong>BOD 183.3</strong> (120–150), <strong>TSS 1,865.68</strong> (&lt; 400), <strong>तापमान 25.83</strong> °C (15–35) आणि <strong>एरेशन टँक-2 pH 7.18</strong> (6.5–8.5). खालची पट्टी प्रत्येक मूल्य कोणत्या कालावधीचे आहे ते दाखवते.",
          voice: "सहा टाइल इनलेट pH, सी ओ डी, बी ओ डी, टी एस एस, तापमान आणि एरेशन टँकचा pH देतात, प्रत्येक आपल्या संदर्भ रेंजसह.",
        },
        {
          label: 'ट्रेंड', title: 'मर्यादेच्या आत की बाहेर',
          body: "टाइलखाली प्रत्येक रीडिंगचा ट्रेंड चार्ट आहे, स्वीकार्य मर्यादा हिरव्या रंगात — इनलेट pH दिवसभर मर्यादेच्या वर राहिला, COD 800 च्या पुढे आणि BOD 300 च्या पुढे गेला. <strong>TSS</strong>, <strong>तापमान</strong>, <strong>एरेशन टँक-2 pH</strong> आणि <strong>तापमान</strong> यांचेही असेच. कोणत्याही विजेटवर होव्हर करा: <strong>डाउनलोड</strong>, <strong>एक्सपँड</strong>, <strong>चार्ट निवडा</strong>, <strong>एडिट</strong> आणि <strong>माहिती</strong>.",
          voice: "प्रत्येक रीडिंगचा ट्रेंड हिरव्या स्वीकार्य मर्यादेसह आहे, त्यामुळे कोणतीही उसळी लगेच दिसते. कोणत्याही चार्टवर होव्हर करून तो डाउनलोड, एक्सपँड किंवा बदला.",
        },
        {
          label: 'एक्सपँड', title: 'चार्ट पूर्ण आकारात उघडा',
          body: "<strong>एक्सपँड</strong> चार्ट पूर्ण आकारात उघडतो — इथे 24 तासांचा <strong>इनलेट pH</strong>, प्रत्येक बिंदूवर वेळ, आणि शेवटी <strong>9.44</strong>, हिरव्या 7–8 मर्यादेच्या वर. एखाद्या बिंदूवर होव्हर करा, झूमसाठी ड्रॅग करा, आणि <strong>रीसेट झूम</strong>ने परत या.",
          voice: "कोणताही चार्ट पूर्ण आकारात उघडा. एखाद्या बिंदूचे मूल्य पाहण्यासाठी होव्हर करा, झूमसाठी ड्रॅग करा, आणि रीसेट झूमने परत या.",
        },
        {
          label: 'टेबल', title: 'चार्टचे टेबल — आणि व्ह्यू सेव्ह करा',
          body: "<strong>चार्ट निवडा</strong>ने विजेट <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong> होते — इथे इनलेट pH एका ओळीत, <strong>9.44</strong>. अशा बदलांवर <strong>सेव्ह करंट व्ह्यू</strong> पट्टी येते: <strong>सेव्ह</strong> याच पेजवर ठेवते, <strong>सेव्ह ॲज</strong> नवा व्ह्यू बनवते, <strong>कॅन्सल</strong> बदल काढून टाकते.",
          voice: "कोणताही चार्ट टेबल किंवा बार ग्राफमध्ये बदला. मग करंट व्ह्यू सेव्ह करा, किंवा नवा व्ह्यू म्हणून सेव्ह करा.",
        },
        {
          label: 'सेंटॉर', title: 'सेंटॉर सीवेज लिफ्टिंग स्टेशन',
          body: "<strong>सेंटॉर सीवेज लिफ्टिंग स्टेशन</strong> तीन चार्टनी सुरू होते: <strong>एकूण ऊर्जा वापर</strong> दिवसभरात <strong>44.93</strong> kWh पर्यंत, STP कडे <strong>फ्लो रेट</strong> <strong>479.18 KL</strong> पर्यंत, आणि <strong>स्टेशन लेव्हल</strong> <strong>2.44 m</strong>, हिरव्या मर्यादेत.",
          voice: "सेंटॉर लिफ्टिंग स्टेशन दिवसभराची ऊर्जा, एस टी पी कडे पाठवलेला फ्लो आणि आपल्या संपच्या लेव्हलने सुरू होते.",
        },
        {
          label: 'पंप', title: 'प्रत्येक पंप, चालू की बंद',
          body: "खाली, <strong>फ्लो (m3 मध्ये)</strong> पंपिंग चक्रांसोबत वर-खाली होतो आणि <strong>35.2</strong> वर संपतो; <strong>रनिंग स्टेटस (1 = चालू)</strong> प्रत्येक <strong>सेंट्रीफ्युगल पंप A / B</strong>, <strong>डीवॉटरिंग पंप</strong> आणि <strong>सबमर्सिबल पंप A / B</strong> दाखवते; आणि <strong>एकूण उपकरण रनिंग तास</strong> त्यांचे तास सांगते — या कालावधीत सर्व <strong>0</strong>. मग <strong>व्होल्टेज</strong> (सुमारे <strong>426 V</strong>), <strong>करंट</strong>, <strong>प्रत्येक पंपची ऊर्जा</strong> आणि <strong>फ्लो रेट (KL/तास)</strong>.",
          voice: "मग प्रत्येक पंपचे रनिंग स्टेटस आणि तास, त्यानंतर प्रत्येक पंपचे व्होल्टेज, करंट आणि ऊर्जा.",
        },
        {
          label: 'एअर साइड गेट', title: 'एअर साइड गेट 15 चा संप',
          body: "<strong>एअर साइड गेट क्रमांक 15 चा सीवेज संप</strong> त्याच लेआउटमध्ये आहे: <strong>एकूण ऊर्जा वापर</strong> <strong>3.15</strong> पर्यंत, <strong>फ्लो रेट</strong> (या कालावधीत मेट्रिक निवडलेला नाही), आणि <strong>टँक लेव्हल</strong> <strong>0.94 m</strong>, <strong>7.5 m</strong> संदर्भासमोर — लेव्हल तासा-तासाला पाहण्यासाठी तो एक्सपँड करा.",
          voice: "एअर साइड गेट पंधराचा संप आपली ऊर्जा, फ्लो आणि टँक लेव्हल दाखवतो — इथे साडेसात मीटरच्या टँकमध्ये एक मीटरपेक्षा कमी.",
        },
        {
          label: 'फीड पंप', title: 'व्हॉल्यूम, फीड पंप आणि तास',
          body: "<strong>STP फीड पंप A, B आणि C</strong> चालू-बंद होत असताना <strong>टँक व्हॉल्यूम</strong> सुमारे 11 ते <strong>28.25 m³</strong> दरम्यान वर-खाली होतो — काम <strong>पंप C</strong> ने केले, <strong>एकूण उपकरण रनिंग तासां</strong>मध्ये <strong>11.48 तास</strong>. मग प्रत्येक पंपचे व्होल्टेज (सुमारे <strong>412 V</strong>), करंट आणि ऊर्जा.",
          voice: "तीनही एस टी पी फीड पंप चालू-बंद होत असताना टँक व्हॉल्यूम वर-खाली होतो. आज काम पंप सी ने केले, साडेअकरा तास.",
        },
        {
          label: 'पंप हाउस', title: 'इंटरमीडिएट पंप हाउस',
          body: "<strong>इंटरमीडिएट पंप हाउस</strong> मध्ये <strong>एकूण ऊर्जा वापर</strong> <strong>2.61</strong> पर्यंत, <strong>फ्लो रेट</strong> <strong>0</strong>, आणि दोन्ही संपची <strong>लेव्हल</strong> — <strong>2.33</strong> आणि <strong>2.32 m</strong>, <strong>2.8 m</strong> संदर्भासमोर.",
          voice: "इंटरमीडिएट पंप हाउस आपली ऊर्जा, आपला फ्लो, आणि दोन्ही संपची लेव्हल त्यांच्या संदर्भासमोर दाखवते.",
        },
        {
          label: 'संप आणि पंप', title: 'संप, फायर स्टेशन आणि ट्रान्सफर पंप',
          body: "<strong>संप व्हॉल्यूम</strong> <strong>615.79</strong> आणि <strong>613.14</strong> जवळ राहतो, सुरुवातीला एका घसरणीसह; <strong>फायर स्टेशन फीड पंप A / B</strong> चे स्टेटस आणि रनिंग तास 0 वर राहतात. मग <strong>WTP ट्रान्सफर पंप</strong>: प्रत्येक पंपचे व्होल्टेज (सुमारे <strong>411 V</strong>), करंट आणि ऊर्जा.",
          voice: "दोन्ही संपचे व्हॉल्यूम, फायर स्टेशन फीड पंप आणि त्यांचे तास, मग डब्ल्यू टी पी ट्रान्सफर पंपचे व्होल्टेज, करंट आणि ऊर्जा.",
        },
        {
          label: 'फ्लो मीटर', title: 'DJB, WTP आणि STP फ्लो मीटर',
          body: "<strong>DJB, WTP &amp; STP</strong> लाइन मीटर KL/तास आणि KL मध्ये एकत्र आणते: <strong>DJB वॉटर हेडर ते DJB स्टोरेज टँक</strong>, <strong>बोअरवेल ते हॉर्टिकल्चर – 100 mm</strong>, <strong>DMF ते हॉर्टिकल्चर – 300 mm</strong> आणि <strong>DJB ते RWST लाइन – 300 mm – WTP</strong>. या कालावधीत रीडिंग आले नाहीत, म्हणून चार्ट रिकामे आहेत किंवा <em>No Metric Selected</em> दाखवतात.",
          voice: "शेवटचा सेक्शन लाइन मीटर एकत्र आणतो — डी जे बी हेडर, बोअरवेल, डी एम एफ ते हॉर्टिकल्चर आणि आर डब्ल्यू एस टी लाइन. या कालावधीत त्यांचे रीडिंग नव्हते.",
        },
        {
          label: 'स्काडाव्ह्यू', title: 'संपूर्ण नेटवर्क, लाइव्ह',
          body: "साइडबारमधून <strong>स्काडाव्ह्यू – GMR दिल्ली</strong> उघडा. तो <strong>GMR दिल्ली</strong> प्लांट टाइलवर उघडतो; त्यावर क्लिक करा म्हणजे <strong>लाइव्ह</strong> प्रोसेस डायग्राम येतो — <strong>DJB स्टोरेज टँक</strong>, <strong>इंटरमीडिएट पंप हाउस संप 1 आणि 2</strong>, <strong>एअर साइड गेट-15 संप</strong> आणि <strong>सेंटॉर सीवेज लिफ्टिंग स्टेशन</strong>, प्रत्येक पंप आणि मीटर आपल्या जागी. वेळ निवडून <strong>प्ले</strong> दाबा, <strong>ग्रुप कंट्रोल</strong> किंवा <strong>युनिट प्रोसेसेस</strong> उघडा, आणि खाली उजवीकडे झूम करा.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. तो संपूर्ण नेटवर्क लाइव्ह दाखवतो — डी जे बी टँक, पंप हाउसचे संप, एअर साइड गेटचा संप आणि सेंटॉर स्टेशन. कोणताही क्षण पुन्हा पाहण्यासाठी प्ले दाबा.",
        },
        {
          label: 'सारांश', title: 'कोणता व्ह्यू कोणत्या कामासाठी',
          body: "आकडे आणि ट्रेंडसाठी <strong>डॅशबोर्ड</strong> — आधी बायोलॉजी आणि सांडपाणी गुणवत्ता, मग प्रत्येक स्टेशनची ऊर्जा, लेव्हल आणि पंप, तुम्ही निवडलेल्या कोणत्याही रेंजमध्ये. संपूर्ण नेटवर्कच्या लाइव्ह चित्रासाठी <strong>स्काडाव्ह्यू – GMR दिल्ली</strong>.",
          voice: "कोणत्याही रेंजमध्ये, स्टेशननिहाय आकडे आणि ट्रेंडसाठी डॅशबोर्ड. संपूर्ण नेटवर्कच्या लाइव्ह चित्रासाठी स्काडाव्ह्यू.",
        },
      ],
    },
  },
};

export default lesson;
