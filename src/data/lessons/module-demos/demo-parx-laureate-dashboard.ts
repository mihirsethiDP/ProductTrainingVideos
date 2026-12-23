import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-parx-laureate-dashboard`;

/**
 * Demo — Parx Laureate: dashboard tour (hidden module-demos)
 *
 * Built from Content Studio job 2f4ca2d6 (demo_style=overview, no notes): one
 * 5:49 screen recording of Parx Laureate (STP + WTP). It covers Dashboard
 * (WTP Summary Page, then STP Detailed Page, with the time window), Insights,
 * Inventory, Task List and ScadaView (campus → STP → WTP).
 *
 * Judgement calls:
 *  - The sidebar lists Data Input, which the recording never opens — it is
 *    named in step 1 only, as "not opened in this recording".
 *  - Frames are real 1280px stills; the baked-in cursor was left where it sits
 *    clear of the highlighted area.
 *  - The WTP Summary and STP Detailed pages are told as two halves of the
 *    Dashboard (page selector switches them).
 */
const lesson: Lesson = {
  id: 'demo-parx-laureate-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 29,
  estimatedMinutes: 3,
  expiresAt: '2027-01-22', // 30 days after the job's upload (2026-12-23) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    dash: `${BASE}/dash.jpg`,
    tools: `${BASE}/tools.jpg`,
    expanded: `${BASE}/expanded.jpg`,
    quality: `${BASE}/quality.jpg`,
    energy: `${BASE}/energy.jpg`,
    stp: `${BASE}/stp.jpg`,
    outlet: `${BASE}/outlet.jpg`,
    process: `${BASE}/process.jpg`,
    equip: `${BASE}/equip.jpg`,
    range: `${BASE}/range.jpg`,
    insights: `${BASE}/insights.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tasks: `${BASE}/tasks.jpg`,
    campus: `${BASE}/campus.jpg`,
    scada: `${BASE}/scada.jpg`,
    wtp: `${BASE}/wtp.jpg`,
  },
  layouts: [
    // S1 — sidebar
    {
      mode: 'detail', screenshot: 'nav', caption: 'The sidebar',
      spotlight: { top: '9.6%', left: '0%', width: '16.8%', height: '46%' },
      cursor: [
        { at: 0, x: 1.4, y: 3.5 },
        { at: 0.4, x: 1.8, y: 3.5, click: true },
        { at: 0.85, x: 6, y: 36, click: false },
      ],
    },
    // S2 — dashboard controls
    {
      mode: 'detail', screenshot: 'dash', caption: 'Page, granularity and time range',
      spotlight: { top: '11.3%', left: '1.6%', width: '96.5%', height: '22.7%' },
      cursor: [
        { at: 0, x: 8, y: 14 },
        { at: 0.35, x: 11.7, y: 27.4, click: true },
        { at: 0.65, x: 50, y: 27.4 },
        { at: 0.9, x: 92, y: 15 },
      ],
    },
    // S3 — widget hover tools
    {
      mode: 'detail', screenshot: 'tools', caption: 'Hover a widget for its tools',
      spotlight: { top: '14.7%', left: '56.4%', width: '8.6%', height: '4.9%' },
      cursor: [
        { at: 0, x: 45, y: 40 },
        { at: 0.4, x: 53, y: 17 },
        { at: 0.8, x: 59.3, y: 17.1, click: true },
      ],
    },
    // S4 — expanded view
    {
      mode: 'detail', screenshot: 'expanded', caption: 'The expanded view',
      spotlight: { top: '10.5%', left: '5.1%', width: '89.8%', height: '78.2%' },
      cursor: [
        { at: 0, x: 40, y: 40 },
        { at: 0.5, x: 55, y: 55 },
        { at: 0.9, x: 88, y: 13.4, click: true },
      ],
    },
    // S5 — water quality tiles
    {
      mode: 'detail', screenshot: 'quality', caption: 'Water quality at a glance',
      spotlight: { top: '45.4%', left: '2%', width: '96%', height: '34%' },
      cursor: [
        { at: 0, x: 10, y: 60 },
        { at: 0.5, x: 50, y: 60 },
        { at: 0.9, x: 90, y: 60 },
      ],
    },
    // S6 — energy and pumps
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy and equipment running',
      spotlight: { top: '30.6%', left: '1.8%', width: '80.4%', height: '59.4%' },
      cursor: [
        { at: 0, x: 20, y: 55 },
        { at: 0.5, x: 45, y: 60 },
        { at: 0.9, x: 70, y: 55 },
      ],
    },
    // S7 — STP plant summary
    {
      mode: 'detail', screenshot: 'stp', caption: 'STP — Plant Summary',
      spotlight: { top: '29.7%', left: '2%', width: '96%', height: '60%' },
      cursor: [
        { at: 0, x: 20, y: 13 },
        { at: 0.3, x: 20, y: 13, click: true },
        { at: 0.6, x: 55, y: 50 },
        { at: 0.9, x: 90, y: 50 },
      ],
    },
    // S8 — STP outlet parameters
    {
      mode: 'detail', screenshot: 'outlet', caption: 'Outlet quality: COD, BOD, TSS, pH',
      spotlight: { top: '14.3%', left: '2%', width: '63.5%', height: '71.5%' },
      cursor: [
        { at: 0, x: 9, y: 28 },
        { at: 0.35, x: 9, y: 28, click: true },
        { at: 0.7, x: 40, y: 55 },
      ],
    },
    // S9 — primary treatment
    {
      mode: 'detail', screenshot: 'process', caption: 'Process stages, one by one',
      spotlight: { top: '23.9%', left: '2%', width: '79.7%', height: '66.9%' },
      cursor: [
        { at: 0, x: 10, y: 33 },
        { at: 0.5, x: 45, y: 45 },
        { at: 0.9, x: 74, y: 40 },
      ],
    },
    // S10 — equipment status
    {
      mode: 'detail', screenshot: 'equip', caption: 'Hours, mode and trips',
      spotlight: { top: '12.7%', left: '2%', width: '96%', height: '69.6%' },
      cursor: [
        { at: 0, x: 12, y: 30 },
        { at: 0.5, x: 50, y: 30 },
        { at: 0.9, x: 85, y: 30 },
      ],
    },
    // S11 — time window
    {
      mode: 'detail', screenshot: 'range', caption: 'Set the time window',
      spotlight: { top: '4.9%', left: '13.3%', width: '73.4%', height: '85.9%' },
      cursor: [
        { at: 0, x: 90, y: 28 },
        { at: 0.3, x: 50, y: 12, click: true },
        { at: 0.6, x: 51, y: 45, click: true },
        { at: 0.9, x: 80, y: 88, click: true },
      ],
    },
    // S12 — insights
    {
      mode: 'detail', screenshot: 'insights', caption: 'Insights and alarms',
      spotlight: { top: '19.2%', left: '2%', width: '96%', height: '34.4%' },
      cursor: [
        { at: 0, x: 30, y: 24 },
        { at: 0.5, x: 12, y: 47 },
        { at: 0.9, x: 40, y: 47 },
      ],
    },
    // S13 — inventory
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Inventory by plant',
      spotlight: { top: '17.5%', left: '2%', width: '96%', height: '81%' },
      cursor: [
        { at: 0, x: 5, y: 21 },
        { at: 0.4, x: 17, y: 21, click: true },
        { at: 0.8, x: 30, y: 21, click: true },
      ],
    },
    // S14 — task list
    {
      mode: 'detail', screenshot: 'tasks', caption: 'Operator tasks',
      spotlight: { top: '18.3%', left: '2%', width: '96%', height: '80.3%' },
      cursor: [
        { at: 0, x: 12, y: 25 },
        { at: 0.5, x: 88, y: 25 },
        { at: 0.9, x: 50, y: 55 },
      ],
    },
    // S15 — scada campus
    {
      mode: 'detail', screenshot: 'campus', caption: 'ScadaView — the campus',
      spotlight: { top: '36.6%', left: '17.2%', width: '61.7%', height: '42.8%' },
      cursor: [
        { at: 0, x: 50, y: 20 },
        { at: 0.5, x: 28, y: 55 },
        { at: 0.85, x: 29, y: 55, click: true },
      ],
    },
    // S16 — STP diagram
    {
      mode: 'detail', screenshot: 'scada', caption: 'Live process diagram',
      spotlight: { top: '10.8%', left: '2%', width: '96%', height: '88%' },
      cursor: [
        { at: 0, x: 60, y: 19 },
        { at: 0.4, x: 68, y: 19, click: true },
        { at: 0.8, x: 40, y: 50 },
      ],
    },
    // S17 — WTP + wrap
    {
      mode: 'detail', screenshot: 'wtp', caption: 'Two plants, one campus',
      spotlight: { top: '10.8%', left: '2%', width: '96%', height: '88%' },
      cursor: [
        { at: 0, x: 5, y: 13 },
        { at: 0.5, x: 30, y: 55 },
        { at: 0.9, x: 70, y: 50 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Parx Laureate,<br><em>your STP and WTP on one platform.</em>',
      subtitle:
        'A brisk tour of the recording: the sidebar, the Dashboard for the WTP and the STP, the time window, Insights, Inventory, the Task List and the live ScadaView.',
      chapter: 'Demo · Parx Laureate',
      steps: [
        {
          label: 'Navigate', title: 'The sidebar',
          body: "The <strong>menu icon</strong> (top left) opens the sidebar: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>Task List</strong> and <strong>ScadaView – Parx Laureate</strong>. (Data Input isn't opened in this recording.)",
          voice: "The menu icon at the top left opens the sidebar. It lists Dashboard, Inventory, Insight List, Data Input, Task List and ScadaView for Parx Laureate.",
        },
        {
          label: 'Controls', title: 'Page, granularity and time range',
          body: "From the sidebar, open <strong>Dashboard</strong>. The <strong>Page</strong> selector picks the view — first <strong>WTP Summary Page</strong>. <strong>Granularity</strong> (<strong>Hours</strong>), the preset (<strong>Last 24 Hours</strong>) and <strong>From</strong> / <strong>To</strong> drive every widget; refresh, download, settings, layout and share sit top right.",
          voice: "From the sidebar, open Dashboard. The page selector picks the view, here the W T P summary. Granularity and the date range drive every widget, and refresh, download, settings and share sit at the top right.",
        },
        {
          label: 'Widget tools', title: 'Hover a widget for its tools',
          body: "On <strong>Tank Level and Pressure</strong>, rest the pointer on a widget's title bar: <strong>Download</strong>, <strong>Expanded View</strong>, <strong>Choose chart</strong>, <strong>Edit</strong> and <strong>Info</strong> appear. Here: <strong>Raw Water Tank and Domestic Tank Level (%)</strong>, ending at <strong>47.5</strong> and <strong>77.1</strong>.",
          voice: "Hover a widget's title bar and five tools appear: download, expanded view, choose chart, edit and info. This one shows the raw water and domestic tank levels.",
        },
        {
          label: 'Expanded', title: 'The expanded view',
          body: "<strong>Expanded View</strong> opens a widget large: <strong>Filter Inlet Pressure</strong> for <strong>MGF</strong>, <strong>ACF</strong> and <strong>Softener</strong>, now at <strong>2.1</strong>, <strong>1.6</strong> and <strong>1.3</strong> kg/cm². Hover for values, drag to zoom, <strong>Reset Zoom</strong> to return.",
          voice: "The expanded view opens a widget large. Filter inlet pressure for the three filters reads two point one, one point six and one point three. Drag to zoom, and reset zoom to go back.",
        },
        {
          label: 'Water quality', title: 'Water quality at a glance',
          body: "<strong>Water Quality Parameters</strong> are tiles: inlet <strong>Hardness 450</strong>, <strong>pH 7.5</strong>, <strong>TDS 871</strong>; <strong>Outlet Turbidity 0.2 NTU</strong>; softener outlet <strong>pH 7.3</strong> and <strong>TDS 751</strong>; plus softener outlet hardness and outlet <strong>FRC</strong> below. A green footer means inside the reference, blue is informational.",
          voice: "Water quality is a row of tiles. Inlet hardness is four fifty, pH seven point five, T D S eight seventy-one, and outlet turbidity is point two. Softener outlet hardness and F R C follow below.",
        },
        {
          label: 'Energy', title: 'Energy and equipment running',
          body: "<strong>Energy Consumption and Equipment Running status</strong>: <strong>WTP Energy Consumption (kWh/day)</strong> climbs to <strong>4.8</strong> across the day, and <strong>Filter Feed Pump (1 = ON)</strong> shows when <strong>Pump-1</strong> and <strong>Pump-2</strong> ran. The <strong>Save Current View</strong> bar keeps your layout.",
          voice: "Energy consumption for the W T P climbs to four point eight through the day. Beside it, the filter feed pump chart shows when each pump was on.",
        },
        {
          label: 'STP summary', title: 'STP — Plant Summary',
          body: "Switch the <strong>Page</strong> selector to <strong>STP Detailed Page</strong>. <strong>Plant Summary</strong>: <strong>STP Energy Consumption</strong> <strong>82,499.7</strong>, <strong>Inlet Flow</strong> stream-1 <strong>22,265.05</strong> and stream-2 <strong>4,031.02</strong> (total <strong>26,296.07</strong> KL), <strong>Total Outlet Flow</strong> <strong>26,273.9</strong>, <strong>Hydraulic Efficiency</strong> <strong>99.92%</strong> and <strong>Energy per KL</strong> <strong>3.14</strong>.",
          voice: "Switch the page selector to S T P detailed page. Plant summary shows inlet flow of twenty-six thousand kilolitres, nearly the same going out, hydraulic efficiency of ninety-nine point nine percent and energy per kilolitre of three point one four.",
        },
        {
          label: 'Outlet quality', title: 'Outlet quality: COD, BOD, TSS, pH',
          body: "<strong>STP Outlet Parameters</strong> gives <strong>Current</strong>, <strong>Average</strong>, <strong>Minimum</strong> and <strong>Maximum</strong> for <strong>Outlet COD</strong> (<strong>21.03</strong>), <strong>BOD</strong> (<strong>5.52</strong>), <strong>TSS</strong> (<strong>9.39</strong>) and <strong>pH</strong> (<strong>7.65</strong>). The <strong>Reference</strong> menu (here <strong>Today</strong>) sets the comparison period.",
          voice: "Outlet parameters show current, average, minimum and maximum for C O D, B O D, T S S and pH. The reference menu sets the period, here today.",
        },
        {
          label: 'Process', title: 'Process stages, one by one',
          body: "Below, the page follows the process: <strong>Primary Treatment</strong> — <strong>Bar Screen Choking %</strong> at <strong>0</strong>, <strong>Equalization tank Level</strong> at <strong>76.19%</strong> and <strong>Volume in EQT</strong> <strong>123.38</strong> against the 162 KL reference — then biological performance, filter delta pressure, flows and tank levels, down to the garden and flushing pumps and the flooding sensor.",
          voice: "Further down, the page follows the process. Primary treatment shows bar screen choking at zero and the equalization tank at seventy-six percent. Biological, filtration and flushing stages follow in the same way.",
        },
        {
          label: 'Equipment', title: 'Hours, mode and trips',
          body: "<strong>Equipment Running and Automation Status</strong>: <strong>Each Equipment Running hours</strong> (<strong>Sludge Recirculation Pump-2</strong> <strong>19.03</strong> h), <strong>Equipment Auto Manual Status</strong> (1 = Auto) and <strong>Equipment Trip Status</strong> (1 = Trip). Running-status charts for the <strong>Reactor Feed</strong>, <strong>Air Blower</strong> and <strong>Sludge Recirculation</strong> pumps sit just below.",
          voice: "Equipment status covers running hours for every pump and blower, whether each is in auto or manual, and whether any has tripped. Running charts for the main pumps follow.",
        },
        {
          label: 'Time window', title: 'Set the time window',
          body: "The <strong>calendar button</strong> at the end of the date bar opens the time window: presets from <strong>Today</strong> to <strong>Last 6 Months</strong>, or <strong>Custom</strong>; two months to pick dates; <strong>12 / 24 Hour</strong> and <strong>From</strong> / <strong>To</strong> times; <strong>Smart Hours</strong>; and <strong>Granularity</strong> (Hours or Days — Weeks or Months for long ranges). Click <strong>Apply Selection</strong>. The preset dropdown in the bar is the quick route.",
          voice: "The calendar button opens the time window. Pick a preset or custom dates, set the clock and granularity, then apply selection. For longer ranges, granularity switches to weeks or months.",
        },
        {
          label: 'Insights', title: 'Insights and alarms',
          body: "From the sidebar, open <strong>Insight List</strong>. Counters: <strong>All Insights 16,266</strong>, <strong>Open Alarms 09</strong>, <strong>Closed Alarms 16,257</strong>, <strong>Achievements 00</strong>. Search, filter by <strong>Workspace</strong>, <strong>Asset</strong>, <strong>Type</strong>, <strong>Priority</strong> and <strong>Relative Time</strong>, or <strong>Create Insight</strong>. Each row explains the issue and the action, e.g. <em>delta pressure across MGF above 0.7 kg/cm²</em>.",
          voice: "From the sidebar, open Insight List. Counters show all insights, open alarms, closed alarms and achievements. Filter by type, priority or time, and each row says what is wrong and what to do.",
        },
        {
          label: 'Inventory', title: 'Inventory by plant',
          body: "From the sidebar, open <strong>Inventory</strong>. Tabs: <strong>All Asset</strong>, <strong>Parx Laureate STP</strong> and <strong>Parx Laureate WTP</strong>. Each chemical — <strong>DAP</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>Urea</strong>, <strong>Bioculture</strong>, <strong>Jaggery</strong> — shows store, <strong>Stock Available</strong>, <strong>Last Consumption</strong> and <strong>Actual</strong> vs <strong>Expected</strong> consumption. Search or filter the list.",
          voice: "From the sidebar, open Inventory. Switch between all assets, the S T P and the W T P. Each chemical shows stock, last consumption, and actual against expected use.",
        },
        {
          label: 'Tasks', title: 'Operator tasks',
          body: "From the sidebar, open <strong>Task List</strong>. Search, or filter by <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> and <strong>Completion Status</strong> (here <strong>Pending</strong>). Each task shows <strong>Plant Name</strong>, <strong>Priority</strong>, <strong>Assignee</strong>, <strong>Task Skills</strong> and status; <strong>Add Task</strong> creates one.",
          voice: "From the sidebar, open Task List. Filter by plant, user, skill and status. Each task shows its plant, priority and skill, and add task creates a new one.",
        },
        {
          label: 'ScadaView', title: 'ScadaView — the campus',
          body: "From the sidebar, open <strong>ScadaView – Parx Laureate</strong>. The campus view shows both plants, <strong>Parx Laureate STP</strong> and <strong>Parx Laureate WTP</strong>, with a <strong>LIVE</strong> badge and the current time. Click a plant to open it; zoom controls and a minimap are bottom right.",
          voice: "From the sidebar, open ScadaView. The campus view shows both plants, live. Click one to open its process diagram.",
        },
        {
          label: 'Process diagram', title: 'Live process diagram',
          body: "The <strong>Parx Laureate STP</strong> diagram is live: tanks, pumps and filters with their readings. The bar adds <strong>Set as Default</strong>, a time picker with <strong>Play</strong> for history, <strong>Group Control</strong>, <strong>Unit Processes</strong> and a <strong>Select Page</strong> menu. The <strong>Parx Laureate</strong> breadcrumb returns to the campus.",
          voice: "The S T P diagram is live, with tanks, pumps and filters and their readings. Play replays history, group control and unit processes open more views, and the breadcrumb returns to the campus.",
        },
        {
          label: 'Wrap', title: 'Two plants, one campus',
          body: "The <strong>WTP</strong> opens the same way, with its raw water, filter and tower tanks. <strong>Dashboard</strong> for numbers, <strong>Insight List</strong> for what needs attention, <strong>Inventory</strong> for chemicals, <strong>Task List</strong> for operator work, <strong>ScadaView</strong> for the live plant.",
          voice: "The W T P opens the same way. Use Dashboard for numbers, Insight List for what needs attention, Inventory for chemicals, Task List for operator work, and ScadaView for the live plant.",
          tip: { type: 'tipLabel', text: 'Save Current View keeps your dashboard layout for next time.' },
        },
      ],
    },
    hi: {
      title: 'पार्क्स लॉरिएट,<br><em>आपका STP और WTP एक ही प्लेटफ़ॉर्म पर।</em>',
      subtitle:
        'रिकॉर्डिंग का तेज़ दौरा: साइडबार, WTP और STP का डैशबोर्ड, टाइम विंडो, इनसाइट्स, इन्वेंटरी, टास्क लिस्ट और लाइव ScadaView।',
      chapter: 'डेमो · पार्क्स लॉरिएट',
      steps: [
        {
          label: 'नेविगेशन', title: 'साइडबार',
          body: "ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइडबार खोलता है: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>Task List</strong> और <strong>ScadaView – Parx Laureate</strong>। (Data Input इस रिकॉर्डिंग में नहीं खुलता।)",
          voice: "ऊपर बाईं ओर का मेन्यू आइकन साइडबार खोलता है। इसमें डैशबोर्ड, इन्वेंटरी, इनसाइट लिस्ट, डेटा इनपुट, टास्क लिस्ट और पार्क्स लॉरिएट का ScadaView है।",
        },
        {
          label: 'कंट्रोल', title: 'पेज, ग्रैन्युलैरिटी और समय अवधि',
          body: "साइडबार से <strong>Dashboard</strong> खोलें। <strong>Page</strong> सेलेक्टर व्यू चुनता है — पहले <strong>WTP Summary Page</strong>। <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), प्रीसेट (<strong>पिछले 24 घंटे</strong>) और <strong>From</strong> / <strong>To</strong> हर विजेट को चलाते हैं; रिफ़्रेश, डाउनलोड, सेटिंग्स, लेआउट और शेयर ऊपर दाईं ओर हैं।",
          voice: "साइडबार से डैशबोर्ड खोलें। पेज सेलेक्टर व्यू चुनता है, यहाँ WTP समरी। ग्रैन्युलैरिटी और तारीख की सीमा हर विजेट को चलाती हैं, और रिफ़्रेश, डाउनलोड, सेटिंग्स व शेयर ऊपर दाईं ओर हैं।",
        },
        {
          label: 'विजेट टूल', title: 'विजेट पर होवर करें, टूल दिखेंगे',
          body: "<strong>Tank Level and Pressure</strong> में विजेट के टाइटल बार पर पॉइंटर रखें: <strong>डाउनलोड</strong>, <strong>एक्सपैंडेड व्यू</strong>, <strong>चार्ट चुनें</strong>, <strong>एडिट</strong> और <strong>इन्फ़ो</strong> दिखते हैं। यहाँ: <strong>Raw Water Tank and Domestic Tank Level (%)</strong>, जो <strong>47.5</strong> और <strong>77.1</strong> पर खत्म होता है।",
          voice: "विजेट के टाइटल बार पर होवर करें तो पाँच टूल दिखते हैं: डाउनलोड, एक्सपैंडेड व्यू, चार्ट चुनें, एडिट और इन्फ़ो। यह विजेट रॉ वॉटर और डोमेस्टिक टैंक का लेवल दिखाता है।",
        },
        {
          label: 'एक्सपैंडेड', title: 'एक्सपैंडेड व्यू',
          body: "<strong>एक्सपैंडेड व्यू</strong> विजेट को बड़ा खोलता है: <strong>MGF</strong>, <strong>ACF</strong> और <strong>Softener</strong> का <strong>Filter Inlet Pressure</strong>, अब <strong>2.1</strong>, <strong>1.6</strong> और <strong>1.3</strong> kg/cm²। मान देखने के लिए होवर करें, ज़ूम के लिए खींचें, वापस जाने के लिए <strong>Reset Zoom</strong>।",
          voice: "एक्सपैंडेड व्यू विजेट को बड़ा खोलता है। तीनों फ़िल्टरों का इनलेट प्रेशर दो दशमलव एक, एक दशमलव छह और एक दशमलव तीन है। ज़ूम के लिए खींचें, और रीसेट ज़ूम से वापस जाएँ।",
        },
        {
          label: 'पानी की गुणवत्ता', title: 'पानी की गुणवत्ता एक नज़र में',
          body: "<strong>Water Quality Parameters</strong> टाइलों में हैं: इनलेट <strong>हार्डनेस 450</strong>, <strong>pH 7.5</strong>, <strong>TDS 871</strong>; <strong>आउटलेट टर्बिडिटी 0.2 NTU</strong>; सॉफ़्टनर आउटलेट <strong>pH 7.3</strong> और <strong>TDS 751</strong>; नीचे सॉफ़्टनर आउटलेट हार्डनेस और आउटलेट <strong>FRC</strong>। हरा फ़ुटर यानी रेफ़रेंस के भीतर, नीला सूचना के लिए।",
          voice: "पानी की गुणवत्ता टाइलों की एक पंक्ति में है। इनलेट हार्डनेस चार सौ पचास, pH साढ़े सात, TDS आठ सौ इकहत्तर, और आउटलेट टर्बिडिटी दशमलव दो। सॉफ़्टनर हार्डनेस और FRC नीचे हैं।",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा और चल रहे उपकरण',
          body: "<strong>Energy Consumption and Equipment Running status</strong>: <strong>WTP Energy Consumption (kWh/day)</strong> दिन भर में <strong>4.8</strong> तक बढ़ता है, और <strong>Filter Feed Pump (1 = ON)</strong> दिखाता है कि <strong>Pump-1</strong> और <strong>Pump-2</strong> कब चले। <strong>Save Current View</strong> बार आपका लेआउट सहेजता है।",
          voice: "WTP की ऊर्जा खपत दिन भर में चार दशमलव आठ तक बढ़ती है। उसके बगल में फ़िल्टर फ़ीड पंप का चार्ट दिखाता है कि हर पंप कब चालू था।",
        },
        {
          label: 'STP समरी', title: 'STP — प्लांट समरी',
          body: "<strong>Page</strong> सेलेक्टर को <strong>STP Detailed Page</strong> पर बदलें। <strong>Plant Summary</strong>: <strong>STP Energy Consumption</strong> <strong>82,499.7</strong>, <strong>Inlet Flow</strong> स्ट्रीम-1 <strong>22,265.05</strong> और स्ट्रीम-2 <strong>4,031.02</strong> (कुल <strong>26,296.07</strong> KL), <strong>Total Outlet Flow</strong> <strong>26,273.9</strong>, <strong>Hydraulic Efficiency</strong> <strong>99.92%</strong> और <strong>Energy per KL</strong> <strong>3.14</strong>।",
          voice: "पेज सेलेक्टर को STP डिटेल्ड पेज पर बदलें। प्लांट समरी में छब्बीस हज़ार किलोलीटर इनलेट फ़्लो, लगभग उतना ही आउटलेट, निन्यानवे दशमलव नौ प्रतिशत हाइड्रोलिक एफ़िशिएंसी और प्रति किलोलीटर तीन दशमलव एक चार ऊर्जा है।",
        },
        {
          label: 'आउटलेट गुणवत्ता', title: 'आउटलेट गुणवत्ता: COD, BOD, TSS, pH',
          body: "<strong>STP Outlet Parameters</strong> में <strong>Outlet COD</strong> (<strong>21.03</strong>), <strong>BOD</strong> (<strong>5.52</strong>), <strong>TSS</strong> (<strong>9.39</strong>) और <strong>pH</strong> (<strong>7.65</strong>) के लिए <strong>वर्तमान</strong>, <strong>औसत</strong>, <strong>न्यूनतम</strong> और <strong>अधिकतम</strong> मान हैं। <strong>Reference</strong> मेन्यू (यहाँ <strong>Today</strong>) तुलना की अवधि तय करता है।",
          voice: "आउटलेट पैरामीटर में COD, BOD, TSS और pH के लिए वर्तमान, औसत, न्यूनतम और अधिकतम मान हैं। रेफ़रेंस मेन्यू अवधि तय करता है, यहाँ आज।",
        },
        {
          label: 'प्रोसेस', title: 'प्रोसेस के चरण, एक-एक करके',
          body: "नीचे पेज प्रोसेस के क्रम में चलता है: <strong>Primary Treatment</strong> — <strong>Bar Screen Choking %</strong> <strong>0</strong>, <strong>Equalization tank Level</strong> <strong>76.19%</strong> और <strong>Volume in EQT</strong> <strong>123.38</strong> (रेफ़रेंस 162 KL) — फिर बायोलॉजिकल परफ़ॉर्मेंस, फ़िल्टर डेल्टा प्रेशर, फ़्लो और टैंक लेवल, गार्डन/फ़्लशिंग पंप और फ़्लडिंग सेंसर तक।",
          voice: "नीचे पेज प्रोसेस के क्रम में चलता है। प्राइमरी ट्रीटमेंट में बार स्क्रीन चोकिंग शून्य है और इक्वलाइज़ेशन टैंक छिहत्तर प्रतिशत। बायोलॉजिकल, फ़िल्टरेशन और फ़्लशिंग चरण इसी तरह आते हैं।",
        },
        {
          label: 'उपकरण', title: 'घंटे, मोड और ट्रिप',
          body: "<strong>Equipment Running and Automation Status</strong>: <strong>Each Equipment Running hours</strong> (<strong>Sludge Recirculation Pump-2</strong> <strong>19.03</strong> घंटे), <strong>Equipment Auto Manual Status</strong> (1 = Auto) और <strong>Equipment Trip Status</strong> (1 = Trip)। <strong>Reactor Feed</strong>, <strong>Air Blower</strong> और <strong>Sludge Recirculation</strong> पंपों के रनिंग चार्ट ठीक नीचे हैं।",
          voice: "उपकरण स्टेटस में हर पंप और ब्लोअर के चलने के घंटे, ऑटो या मैनुअल मोड, और कोई ट्रिप हुआ या नहीं, सब दिखता है। मुख्य पंपों के रनिंग चार्ट आगे हैं।",
        },
        {
          label: 'टाइम विंडो', title: 'टाइम विंडो सेट करें',
          body: "तारीख वाली पट्टी के अंत का <strong>कैलेंडर बटन</strong> टाइम विंडो खोलता है: <strong>Today</strong> से <strong>Last 6 Months</strong> तक प्रीसेट, या <strong>Custom</strong>; तारीख चुनने के लिए दो महीने; <strong>12 / 24 Hour</strong> और <strong>From</strong> / <strong>To</strong> समय; <strong>Smart Hours</strong>; और <strong>ग्रैन्युलैरिटी</strong> (घंटे या दिन — लंबी अवधि के लिए हफ़्ते या महीने)। फिर <strong>Apply Selection</strong> दबाएँ। पट्टी का प्रीसेट ड्रॉपडाउन तेज़ रास्ता है।",
          voice: "कैलेंडर बटन टाइम विंडो खोलता है। प्रीसेट या कस्टम तारीखें चुनें, घड़ी और ग्रैन्युलैरिटी सेट करें, फिर अप्लाई सिलेक्शन दबाएँ। लंबी अवधि में ग्रैन्युलैरिटी हफ़्तों या महीनों में बदल जाती है।",
        },
        {
          label: 'इनसाइट्स', title: 'इनसाइट्स और अलार्म',
          body: "साइडबार से <strong>Insight List</strong> खोलें। काउंटर: <strong>All Insights 16,266</strong>, <strong>Open Alarms 09</strong>, <strong>Closed Alarms 16,257</strong>, <strong>Achievements 00</strong>। खोजें, <strong>Workspace</strong>, <strong>Asset</strong>, <strong>Type</strong>, <strong>Priority</strong> और <strong>Relative Time</strong> से फ़िल्टर करें, या <strong>Create Insight</strong> दबाएँ। हर पंक्ति समस्या और कार्रवाई बताती है, जैसे <em>MGF का डेल्टा प्रेशर 0.7 kg/cm² से ऊपर</em>।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। काउंटर सभी इनसाइट्स, खुले अलार्म, बंद अलार्म और उपलब्धियाँ दिखाते हैं। प्रकार, प्राथमिकता या समय से फ़िल्टर करें, और हर पंक्ति बताती है कि क्या गड़बड़ है और क्या करना है।",
        },
        {
          label: 'इन्वेंटरी', title: 'प्लांट के अनुसार इन्वेंटरी',
          body: "साइडबार से <strong>Inventory</strong> खोलें। टैब: <strong>All Asset</strong>, <strong>Parx Laureate STP</strong> और <strong>Parx Laureate WTP</strong>। हर केमिकल — <strong>DAP</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>Urea</strong>, <strong>Bioculture</strong>, <strong>Jaggery</strong> — का स्टोर, <strong>Stock Available</strong>, <strong>Last Consumption</strong> और <strong>Actual</strong> बनाम <strong>Expected</strong> खपत दिखती है। सूची खोजें या फ़िल्टर करें।",
          voice: "साइडबार से इन्वेंटरी खोलें। सभी एसेट, STP और WTP के बीच बदलें। हर केमिकल का स्टॉक, पिछली खपत, और वास्तविक बनाम अपेक्षित खपत दिखती है।",
        },
        {
          label: 'टास्क', title: 'ऑपरेटर टास्क',
          body: "साइडबार से <strong>Task List</strong> खोलें। खोजें, या <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> और <strong>Completion Status</strong> (यहाँ <strong>Pending</strong>) से फ़िल्टर करें। हर टास्क में <strong>Plant Name</strong>, <strong>Priority</strong>, <strong>Assignee</strong>, <strong>Task Skills</strong> और स्थिति है; <strong>Add Task</strong> नया बनाता है।",
          voice: "साइडबार से टास्क लिस्ट खोलें। प्लांट, यूज़र, स्किल और स्थिति से फ़िल्टर करें। हर टास्क में प्लांट, प्राथमिकता और स्किल दिखती है, और ऐड टास्क नया टास्क बनाता है।",
        },
        {
          label: 'ScadaView', title: 'ScadaView — कैंपस',
          body: "साइडबार से <strong>ScadaView – Parx Laureate</strong> खोलें। कैंपस व्यू में दोनों प्लांट — <strong>Parx Laureate STP</strong> और <strong>Parx Laureate WTP</strong> — <strong>LIVE</strong> बैज और वर्तमान समय के साथ दिखते हैं। प्लांट खोलने के लिए उस पर क्लिक करें; ज़ूम कंट्रोल और मिनीमैप नीचे दाईं ओर हैं।",
          voice: "साइडबार से ScadaView खोलें। कैंपस व्यू में दोनों प्लांट लाइव दिखते हैं। किसी एक पर क्लिक करके उसका प्रोसेस डायग्राम खोलें।",
        },
        {
          label: 'प्रोसेस डायग्राम', title: 'लाइव प्रोसेस डायग्राम',
          body: "<strong>Parx Laureate STP</strong> का डायग्राम लाइव है: टैंक, पंप और फ़िल्टर अपनी रीडिंग के साथ। बार में <strong>Set as Default</strong>, इतिहास के लिए <strong>Play</strong> वाला टाइम पिकर, <strong>Group Control</strong>, <strong>Unit Processes</strong> और <strong>Select Page</strong> मेन्यू हैं। <strong>Parx Laureate</strong> ब्रेडक्रम्ब कैंपस पर लौटाता है।",
          voice: "STP का डायग्राम लाइव है, टैंक, पंप और फ़िल्टर अपनी रीडिंग के साथ। प्ले इतिहास दोहराता है, ग्रुप कंट्रोल और यूनिट प्रोसेस और व्यू खोलते हैं, और ब्रेडक्रम्ब कैंपस पर लौटाता है।",
        },
        {
          label: 'समापन', title: 'दो प्लांट, एक कैंपस',
          body: "<strong>WTP</strong> भी इसी तरह खुलता है, अपने रॉ वॉटर, फ़िल्टर और टावर टैंकों के साथ। आँकड़ों के लिए <strong>Dashboard</strong>, ध्यान देने वाली बातों के लिए <strong>Insight List</strong>, केमिकल के लिए <strong>Inventory</strong>, ऑपरेटर के काम के लिए <strong>Task List</strong>, और लाइव प्लांट के लिए <strong>ScadaView</strong>।",
          voice: "WTP भी इसी तरह खुलता है। आँकड़ों के लिए डैशबोर्ड, ध्यान देने वाली बातों के लिए इनसाइट लिस्ट, केमिकल के लिए इन्वेंटरी, ऑपरेटर के काम के लिए टास्क लिस्ट, और लाइव प्लांट के लिए ScadaView।",
          tip: { type: 'tipLabel', text: 'Save Current View आपका डैशबोर्ड लेआउट अगली बार के लिए सहेज लेता है।' },
        },
      ],
    },
    ta: {
      title: 'பார்க்ஸ் லாரியேட்,<br><em>உங்கள் STP மற்றும் WTP ஒரே தளத்தில்.</em>',
      subtitle:
        'பதிவின் விரைவுச் சுற்று: பக்கப்பட்டி, WTP மற்றும் STP டாஷ்போர்டு, நேர சாளரம், இன்சைட்ஸ், இன்வென்டரி, டாஸ்க் லிஸ்ட் மற்றும் நேரலை ScadaView.',
      chapter: 'டெமோ · பார்க்ஸ் லாரியேட்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'பக்கப்பட்டி',
          body: "மேல் இடதுபுறம் உள்ள <strong>மெனு ஐகான்</strong> பக்கப்பட்டியைத் திறக்கும்: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>Task List</strong>, <strong>ScadaView – Parx Laureate</strong>. (Data Input இந்தப் பதிவில் திறக்கப்படவில்லை.)",
          voice: "மேல் இடதுபுற மெனு ஐகான் பக்கப்பட்டியைத் திறக்கும். அதில் டாஷ்போர்டு, இன்வென்டரி, இன்சைட் லிஸ்ட், டேட்டா இன்புட், டாஸ்க் லிஸ்ட், பார்க்ஸ் லாரியேட் ScadaView உள்ளன.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'பக்கம், கிரானுலாரிட்டி, நேர வரம்பு',
          body: "பக்கப்பட்டியில் இருந்து <strong>Dashboard</strong> திறக்கவும். <strong>Page</strong> தேர்வி காட்சியைத் தேர்ந்தெடுக்கும் — முதலில் <strong>WTP Summary Page</strong>. <strong>கிரானுலாரிட்டி</strong> (<strong>மணி</strong>), முன்னமைவு (<strong>கடந்த 24 மணி</strong>), <strong>From</strong> / <strong>To</strong> ஒவ்வொரு விட்ஜெட்டையும் இயக்கும்; புதுப்பி, பதிவிறக்கம், அமைப்புகள், தளவமைப்பு, பகிர் மேல் வலதுபுறம் உள்ளன.",
          voice: "பக்கப்பட்டியில் இருந்து டாஷ்போர்டைத் திறக்கவும். பக்கத் தேர்வி காட்சியைத் தேர்ந்தெடுக்கும், இங்கே WTP சுருக்கம். கிரானுலாரிட்டியும் தேதி வரம்பும் ஒவ்வொரு விட்ஜெட்டையும் இயக்கும்; புதுப்பி, பதிவிறக்கம், அமைப்புகள், பகிர் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'விட்ஜெட் கருவிகள்', title: 'விட்ஜெட்டின் மேல் நகர்த்தினால் கருவிகள்',
          body: "<strong>Tank Level and Pressure</strong> பகுதியில் விட்ஜெட்டின் தலைப்புப் பட்டியில் சுட்டியை வைக்கவும்: <strong>பதிவிறக்கம்</strong>, <strong>விரிவாக்கப்பட்ட காட்சி</strong>, <strong>வரைபடத்தைத் தேர்ந்தெடு</strong>, <strong>திருத்து</strong>, <strong>தகவல்</strong> தோன்றும். இங்கே: <strong>Raw Water Tank and Domestic Tank Level (%)</strong>, <strong>47.5</strong> மற்றும் <strong>77.1</strong> இல் முடிகிறது.",
          voice: "விட்ஜெட்டின் தலைப்புப் பட்டியின் மேல் நகர்த்தினால் ஐந்து கருவிகள் தோன்றும்: பதிவிறக்கம், விரிவாக்கப்பட்ட காட்சி, வரைபடத் தேர்வு, திருத்து, தகவல். இது மூல நீர் மற்றும் வீட்டு உபயோகத் தொட்டி அளவைக் காட்டுகிறது.",
        },
        {
          label: 'விரிவாக்கம்', title: 'விரிவாக்கப்பட்ட காட்சி',
          body: "<strong>விரிவாக்கப்பட்ட காட்சி</strong> விட்ஜெட்டைப் பெரிதாகத் திறக்கும்: <strong>MGF</strong>, <strong>ACF</strong>, <strong>Softener</strong> ஆகியவற்றின் <strong>Filter Inlet Pressure</strong>, இப்போது <strong>2.1</strong>, <strong>1.6</strong>, <strong>1.3</strong> kg/cm². மதிப்புகளுக்கு நகர்த்தவும், பெரிதாக்க இழுக்கவும், திரும்ப <strong>Reset Zoom</strong>.",
          voice: "விரிவாக்கப்பட்ட காட்சி விட்ஜெட்டைப் பெரிதாகத் திறக்கும். மூன்று வடிகட்டிகளின் உள்ளீட்டு அழுத்தம் இரண்டு புள்ளி ஒன்று, ஒன்று புள்ளி ஆறு, ஒன்று புள்ளி மூன்று. பெரிதாக்க இழுக்கவும், திரும்ப ரீசெட் ஜூம்.",
        },
        {
          label: 'நீரின் தரம்', title: 'நீரின் தரம் ஒரே பார்வையில்',
          body: "<strong>Water Quality Parameters</strong> டைல்களாக உள்ளன: உள்ளீடு <strong>கடினத்தன்மை 450</strong>, <strong>pH 7.5</strong>, <strong>TDS 871</strong>; <strong>வெளியீட்டு டர்பிடிட்டி 0.2 NTU</strong>; சாஃப்டனர் வெளியீடு <strong>pH 7.3</strong>, <strong>TDS 751</strong>; கீழே சாஃப்டனர் வெளியீட்டு கடினத்தன்மை மற்றும் <strong>FRC</strong>. பச்சை அடிப்பகுதி என்றால் வரம்புக்குள், நீலம் தகவலுக்கு.",
          voice: "நீரின் தரம் டைல்களின் வரிசையாக உள்ளது. உள்ளீட்டு கடினத்தன்மை நானூற்று ஐம்பது, pH ஏழு புள்ளி ஐந்து, TDS எண்ணூற்று எழுபத்தொன்று, வெளியீட்டு டர்பிடிட்டி பூஜ்ஜியம் புள்ளி இரண்டு. சாஃப்டனர் கடினத்தன்மையும் FRC யும் கீழே உள்ளன.",
        },
        {
          label: 'ஆற்றல்', title: 'ஆற்றலும் இயங்கும் உபகரணங்களும்',
          body: "<strong>Energy Consumption and Equipment Running status</strong>: <strong>WTP Energy Consumption (kWh/day)</strong> நாள் முழுவதும் <strong>4.8</strong> வரை உயர்கிறது; <strong>Filter Feed Pump (1 = ON)</strong> <strong>Pump-1</strong> மற்றும் <strong>Pump-2</strong> எப்போது இயங்கின என்பதைக் காட்டும். <strong>Save Current View</strong> பட்டி உங்கள் தளவமைப்பைச் சேமிக்கும்.",
          voice: "WTP மின் நுகர்வு நாள் முழுவதும் நான்கு புள்ளி எட்டு வரை உயர்கிறது. அருகில் உள்ள வடிகட்டி ஃபீட் பம்ப் வரைபடம் ஒவ்வொரு பம்பும் எப்போது இயங்கியது எனக் காட்டுகிறது.",
        },
        {
          label: 'STP சுருக்கம்', title: 'STP — ஆலை சுருக்கம்',
          body: "<strong>Page</strong> தேர்வியை <strong>STP Detailed Page</strong> என மாற்றவும். <strong>Plant Summary</strong>: <strong>STP Energy Consumption</strong> <strong>82,499.7</strong>, <strong>Inlet Flow</strong> ஸ்ட்ரீம்-1 <strong>22,265.05</strong>, ஸ்ட்ரீம்-2 <strong>4,031.02</strong> (மொத்தம் <strong>26,296.07</strong> KL), <strong>Total Outlet Flow</strong> <strong>26,273.9</strong>, <strong>Hydraulic Efficiency</strong> <strong>99.92%</strong>, <strong>Energy per KL</strong> <strong>3.14</strong>.",
          voice: "பக்கத் தேர்வியை STP விரிவான பக்கமாக மாற்றவும். ஆலை சுருக்கத்தில் இருபத்தாறாயிரம் கிலோலிட்டர் உள்வரவு, கிட்டத்தட்ட அதே வெளியேற்றம், தொண்ணூற்றொன்பது புள்ளி ஒன்பது சதவீத ஹைட்ராலிக் திறன், ஒரு கிலோலிட்டருக்கு மூன்று புள்ளி ஒன்று நான்கு ஆற்றல் உள்ளன.",
        },
        {
          label: 'வெளியீட்டுத் தரம்', title: 'வெளியீட்டுத் தரம்: COD, BOD, TSS, pH',
          body: "<strong>STP Outlet Parameters</strong> <strong>Outlet COD</strong> (<strong>21.03</strong>), <strong>BOD</strong> (<strong>5.52</strong>), <strong>TSS</strong> (<strong>9.39</strong>), <strong>pH</strong> (<strong>7.65</strong>) ஆகியவற்றுக்கு <strong>தற்போதைய</strong>, <strong>சராசரி</strong>, <strong>குறைந்தபட்ச</strong>, <strong>அதிகபட்ச</strong> மதிப்புகளைத் தரும். <strong>Reference</strong> மெனு (இங்கே <strong>Today</strong>) ஒப்பீட்டு காலத்தை அமைக்கும்.",
          voice: "வெளியீட்டு அளவுருக்கள் COD, BOD, TSS, pH ஆகியவற்றுக்கு தற்போதைய, சராசரி, குறைந்தபட்ச, அதிகபட்ச மதிப்புகளைக் காட்டும். ரெஃபரன்ஸ் மெனு காலத்தை அமைக்கும், இங்கே இன்று.",
        },
        {
          label: 'செயல்முறை', title: 'செயல்முறைக் கட்டங்கள், ஒவ்வொன்றாக',
          body: "கீழே பக்கம் செயல்முறை வரிசையைப் பின்பற்றும்: <strong>Primary Treatment</strong> — <strong>Bar Screen Choking %</strong> <strong>0</strong>, <strong>Equalization tank Level</strong> <strong>76.19%</strong>, <strong>Volume in EQT</strong> <strong>123.38</strong> (குறிப்பு 162 KL) — பின்னர் உயிரியல் செயல்திறன், வடிகட்டி டெல்டா அழுத்தம், ஓட்டம், தொட்டி அளவுகள், தோட்ட/ஃப்ளஷிங் பம்புகள், வெள்ள சென்சார் வரை.",
          voice: "கீழே பக்கம் செயல்முறை வரிசையைப் பின்பற்றும். முதன்மை சுத்திகரிப்பில் பார் ஸ்கிரீன் அடைப்பு பூஜ்ஜியம், சமநிலைத் தொட்டி எழுபத்தாறு சதவீதம். உயிரியல், வடிகட்டல், ஃப்ளஷிங் கட்டங்கள் அதே போல் தொடரும்.",
        },
        {
          label: 'உபகரணங்கள்', title: 'மணிநேரம், பயன்முறை, டிரிப்',
          body: "<strong>Equipment Running and Automation Status</strong>: <strong>Each Equipment Running hours</strong> (<strong>Sludge Recirculation Pump-2</strong> <strong>19.03</strong> மணி), <strong>Equipment Auto Manual Status</strong> (1 = Auto), <strong>Equipment Trip Status</strong> (1 = Trip). <strong>Reactor Feed</strong>, <strong>Air Blower</strong>, <strong>Sludge Recirculation</strong> பம்புகளின் இயங்கு வரைபடங்கள் கீழே உள்ளன.",
          voice: "உபகரண நிலை ஒவ்வொரு பம்ப் மற்றும் ப்ளோவரின் இயங்கு மணிநேரம், ஆட்டோ அல்லது மேனுவல் பயன்முறை, டிரிப் ஆனதா என்பதைக் காட்டும். முக்கிய பம்புகளின் வரைபடங்கள் அடுத்து வரும்.",
        },
        {
          label: 'நேர சாளரம்', title: 'நேர சாளரத்தை அமைக்கவும்',
          body: "தேதிப் பட்டியின் முடிவில் உள்ள <strong>நாட்காட்டி பொத்தான்</strong> நேர சாளரத்தைத் திறக்கும்: <strong>Today</strong> முதல் <strong>Last 6 Months</strong> வரை முன்னமைவுகள் அல்லது <strong>Custom</strong>; தேதிகளுக்கு இரண்டு மாதங்கள்; <strong>12 / 24 Hour</strong>, <strong>From</strong> / <strong>To</strong> நேரங்கள்; <strong>Smart Hours</strong>; <strong>கிரானுலாரிட்டி</strong> (மணி அல்லது நாள் — நீண்ட வரம்புக்கு வாரம் அல்லது மாதம்). பின்னர் <strong>Apply Selection</strong>. பட்டியில் உள்ள முன்னமைவு கீழ்தோன்றல் விரைவு வழி.",
          voice: "நாட்காட்டி பொத்தான் நேர சாளரத்தைத் திறக்கும். முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்தெடுத்து, கடிகாரம் மற்றும் கிரானுலாரிட்டியை அமைத்து, அப்ளை செலக்ஷன் அழுத்தவும். நீண்ட வரம்பில் கிரானுலாரிட்டி வாரம் அல்லது மாதமாக மாறும்.",
        },
        {
          label: 'இன்சைட்ஸ்', title: 'இன்சைட்ஸ் மற்றும் அலாரங்கள்',
          body: "பக்கப்பட்டியில் இருந்து <strong>Insight List</strong> திறக்கவும். கவுண்டர்கள்: <strong>All Insights 16,266</strong>, <strong>Open Alarms 09</strong>, <strong>Closed Alarms 16,257</strong>, <strong>Achievements 00</strong>. தேடவும், <strong>Workspace</strong>, <strong>Asset</strong>, <strong>Type</strong>, <strong>Priority</strong>, <strong>Relative Time</strong> மூலம் வடிகட்டவும், அல்லது <strong>Create Insight</strong>. ஒவ்வொரு வரியும் சிக்கலையும் செயலையும் கூறும், எ.கா. <em>MGF டெல்டா அழுத்தம் 0.7 kg/cm² க்கு மேல்</em>.",
          voice: "பக்கப்பட்டியில் இருந்து இன்சைட் லிஸ்ட் திறக்கவும். கவுண்டர்கள் அனைத்து இன்சைட்ஸ், திறந்த அலாரங்கள், மூடிய அலாரங்கள், சாதனைகளைக் காட்டும். வகை, முன்னுரிமை, நேரம் மூலம் வடிகட்டலாம்; ஒவ்வொரு வரியும் என்ன தவறு, என்ன செய்ய வேண்டும் எனக் கூறும்.",
        },
        {
          label: 'இன்வென்டரி', title: 'ஆலை வாரியாக இன்வென்டரி',
          body: "பக்கப்பட்டியில் இருந்து <strong>Inventory</strong> திறக்கவும். தாவல்கள்: <strong>All Asset</strong>, <strong>Parx Laureate STP</strong>, <strong>Parx Laureate WTP</strong>. ஒவ்வொரு வேதிப்பொருளும் — <strong>DAP</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>Urea</strong>, <strong>Bioculture</strong>, <strong>Jaggery</strong> — கடை, <strong>Stock Available</strong>, <strong>Last Consumption</strong>, <strong>Actual</strong> எதிர் <strong>Expected</strong> நுகர்வு ஆகியவற்றைக் காட்டும். பட்டியலைத் தேடலாம் அல்லது வடிகட்டலாம்.",
          voice: "பக்கப்பட்டியில் இருந்து இன்வென்டரி திறக்கவும். அனைத்து சொத்துகள், STP, WTP இடையே மாறலாம். ஒவ்வொரு வேதிப்பொருளுக்கும் இருப்பு, கடைசி நுகர்வு, உண்மையான மற்றும் எதிர்பார்த்த நுகர்வு தெரியும்.",
        },
        {
          label: 'பணிகள்', title: 'ஆபரேட்டர் பணிகள்',
          body: "பக்கப்பட்டியில் இருந்து <strong>Task List</strong> திறக்கவும். தேடவும், அல்லது <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong>, <strong>Completion Status</strong> (இங்கே <strong>Pending</strong>) மூலம் வடிகட்டவும். ஒவ்வொரு பணியிலும் <strong>Plant Name</strong>, <strong>Priority</strong>, <strong>Assignee</strong>, <strong>Task Skills</strong>, நிலை உள்ளன; <strong>Add Task</strong> புதிய பணியை உருவாக்கும்.",
          voice: "பக்கப்பட்டியில் இருந்து டாஸ்க் லிஸ்ட் திறக்கவும். ஆலை, பயனர், திறன், நிலை மூலம் வடிகட்டலாம். ஒவ்வொரு பணியிலும் ஆலை, முன்னுரிமை, திறன் தெரியும்; ஆட் டாஸ்க் புதிய பணியை உருவாக்கும்.",
        },
        {
          label: 'ScadaView', title: 'ScadaView — வளாகம்',
          body: "பக்கப்பட்டியில் இருந்து <strong>ScadaView – Parx Laureate</strong> திறக்கவும். வளாகக் காட்சியில் இரண்டு ஆலைகளும் — <strong>Parx Laureate STP</strong>, <strong>Parx Laureate WTP</strong> — <strong>LIVE</strong> குறியுடனும் தற்போதைய நேரத்துடனும் தெரியும். ஆலையைத் திறக்க அதைக் கிளிக் செய்யவும்; பெரிதாக்கும் கட்டுப்பாடுகளும் மினிமேப்பும் கீழ் வலதுபுறம்.",
          voice: "பக்கப்பட்டியில் இருந்து ScadaView திறக்கவும். வளாகக் காட்சியில் இரண்டு ஆலைகளும் நேரலையில் தெரியும். ஒன்றைக் கிளிக் செய்து அதன் செயல்முறை வரைபடத்தைத் திறக்கவும்.",
        },
        {
          label: 'செயல்முறை வரைபடம்', title: 'நேரலை செயல்முறை வரைபடம்',
          body: "<strong>Parx Laureate STP</strong> வரைபடம் நேரலை: தொட்டிகள், பம்புகள், வடிகட்டிகள் அவற்றின் அளவீடுகளுடன். பட்டியில் <strong>Set as Default</strong>, வரலாற்றுக்கு <strong>Play</strong> உள்ள நேரத் தேர்வி, <strong>Group Control</strong>, <strong>Unit Processes</strong>, <strong>Select Page</strong> மெனு உள்ளன. <strong>Parx Laureate</strong> பிரட்க்ரம்ப் வளாகத்துக்குத் திரும்பும்.",
          voice: "STP வரைபடம் நேரலையில் உள்ளது; தொட்டிகள், பம்புகள், வடிகட்டிகள் அளவீடுகளுடன். பிளே வரலாற்றை மீண்டும் காட்டும், குரூப் கண்ட்ரோலும் யூனிட் புராசஸும் கூடுதல் காட்சிகளைத் திறக்கும், பிரட்க்ரம்ப் வளாகத்துக்குத் திரும்பும்.",
        },
        {
          label: 'நிறைவு', title: 'இரண்டு ஆலைகள், ஒரு வளாகம்',
          body: "<strong>WTP</strong> அதே வழியில் திறக்கும், மூல நீர், வடிகட்டி, கோபுரத் தொட்டிகளுடன். எண்களுக்கு <strong>Dashboard</strong>, கவனம் தேவைப்படுவதற்கு <strong>Insight List</strong>, வேதிப்பொருட்களுக்கு <strong>Inventory</strong>, ஆபரேட்டர் பணிக்கு <strong>Task List</strong>, நேரலை ஆலைக்கு <strong>ScadaView</strong>.",
          voice: "WTP அதே வழியில் திறக்கும். எண்களுக்கு டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு இன்சைட் லிஸ்ட், வேதிப்பொருட்களுக்கு இன்வென்டரி, ஆபரேட்டர் பணிக்கு டாஸ்க் லிஸ்ட், நேரலை ஆலைக்கு ScadaView.",
          tip: { type: 'tipLabel', text: 'Save Current View உங்கள் டாஷ்போர்டு தளவமைப்பை அடுத்த முறைக்குச் சேமிக்கும்.' },
        },
      ],
    },
    mr: {
      title: 'पार्क्स लॉरिएट,<br><em>तुमचा STP आणि WTP एकाच प्लॅटफॉर्मवर.</em>',
      subtitle:
        'रेकॉर्डिंगचा झटपट दौरा: साइडबार, WTP आणि STP डॅशबोर्ड, टाइम विंडो, इनसाइट्स, इन्व्हेंटरी, टास्क लिस्ट आणि लाइव्ह ScadaView.',
      chapter: 'डेमो · पार्क्स लॉरिएट',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'साइडबार',
          body: "वर डावीकडील <strong>मेनू आयकॉन</strong> साइडबार उघडतो: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Data Input</strong>, <strong>Task List</strong> आणि <strong>ScadaView – Parx Laureate</strong>. (Data Input या रेकॉर्डिंगमध्ये उघडलेले नाही.)",
          voice: "वर डावीकडील मेनू आयकॉन साइडबार उघडतो. त्यात डॅशबोर्ड, इन्व्हेंटरी, इनसाइट लिस्ट, डेटा इनपुट, टास्क लिस्ट आणि पार्क्स लॉरिएटचा ScadaView आहे.",
        },
        {
          label: 'कंट्रोल्स', title: 'पेज, ग्रॅन्युलॅरिटी आणि वेळ मर्यादा',
          body: "साइडबारमधून <strong>Dashboard</strong> उघडा. <strong>Page</strong> सिलेक्टर व्ह्यू निवडतो — आधी <strong>WTP Summary Page</strong>. <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), प्रीसेट (<strong>गेले 24 तास</strong>) आणि <strong>From</strong> / <strong>To</strong> प्रत्येक विजेट चालवतात; रिफ्रेश, डाउनलोड, सेटिंग्ज, लेआउट आणि शेअर वर उजवीकडे आहेत.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. पेज सिलेक्टर व्ह्यू निवडतो, इथे WTP समरी. ग्रॅन्युलॅरिटी आणि तारखेची मर्यादा प्रत्येक विजेट चालवतात, आणि रिफ्रेश, डाउनलोड, सेटिंग्ज, शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'विजेट टूल्स', title: 'विजेटवर होव्हर करा, टूल्स दिसतात',
          body: "<strong>Tank Level and Pressure</strong> मध्ये विजेटच्या टायटल बारवर पॉइंटर ठेवा: <strong>डाउनलोड</strong>, <strong>एक्स्पांडेड व्ह्यू</strong>, <strong>चार्ट निवडा</strong>, <strong>एडिट</strong> आणि <strong>इन्फो</strong> दिसतात. इथे: <strong>Raw Water Tank and Domestic Tank Level (%)</strong>, जे <strong>47.5</strong> आणि <strong>77.1</strong> वर संपते.",
          voice: "विजेटच्या टायटल बारवर होव्हर केल्यावर पाच टूल्स दिसतात: डाउनलोड, एक्स्पांडेड व्ह्यू, चार्ट निवडा, एडिट आणि इन्फो. हे विजेट रॉ वॉटर आणि डोमेस्टिक टँकची पातळी दाखवते.",
        },
        {
          label: 'एक्स्पांडेड', title: 'एक्स्पांडेड व्ह्यू',
          body: "<strong>एक्स्पांडेड व्ह्यू</strong> विजेट मोठे उघडतो: <strong>MGF</strong>, <strong>ACF</strong> आणि <strong>Softener</strong> चा <strong>Filter Inlet Pressure</strong>, आता <strong>2.1</strong>, <strong>1.6</strong> आणि <strong>1.3</strong> kg/cm². किमतींसाठी होव्हर करा, झूमसाठी ओढा, परत जाण्यासाठी <strong>Reset Zoom</strong>.",
          voice: "एक्स्पांडेड व्ह्यू विजेट मोठे उघडतो. तिन्ही फिल्टरचा इनलेट प्रेशर दोन पूर्णांक एक, एक पूर्णांक सहा आणि एक पूर्णांक तीन आहे. झूमसाठी ओढा, आणि रीसेट झूमने परत जा.",
        },
        {
          label: 'पाण्याची गुणवत्ता', title: 'पाण्याची गुणवत्ता एका नजरेत',
          body: "<strong>Water Quality Parameters</strong> टाइल्समध्ये आहेत: इनलेट <strong>हार्डनेस 450</strong>, <strong>pH 7.5</strong>, <strong>TDS 871</strong>; <strong>आउटलेट टर्बिडिटी 0.2 NTU</strong>; सॉफ्टनर आउटलेट <strong>pH 7.3</strong> आणि <strong>TDS 751</strong>; खाली सॉफ्टनर आउटलेट हार्डनेस आणि आउटलेट <strong>FRC</strong>. हिरवा फूटर म्हणजे रेफरन्सच्या आत, निळा माहितीसाठी.",
          voice: "पाण्याची गुणवत्ता टाइल्सच्या एका रांगेत आहे. इनलेट हार्डनेस चारशे पन्नास, pH साडेसात, TDS आठशे एकाहत्तर, आणि आउटलेट टर्बिडिटी शून्य पूर्णांक दोन. सॉफ्टनर हार्डनेस आणि FRC खाली आहेत.",
        },
        {
          label: 'ऊर्जा', title: 'ऊर्जा आणि चालू उपकरणे',
          body: "<strong>Energy Consumption and Equipment Running status</strong>: <strong>WTP Energy Consumption (kWh/day)</strong> दिवसभरात <strong>4.8</strong> पर्यंत वाढतो, आणि <strong>Filter Feed Pump (1 = ON)</strong> <strong>Pump-1</strong> व <strong>Pump-2</strong> केव्हा चालले ते दाखवतो. <strong>Save Current View</strong> बार तुमचा लेआउट जतन करतो.",
          voice: "WTP चा ऊर्जा वापर दिवसभरात चार पूर्णांक आठ पर्यंत वाढतो. त्याच्या शेजारील फिल्टर फीड पंप चार्ट प्रत्येक पंप केव्हा चालू होता ते दाखवतो.",
        },
        {
          label: 'STP समरी', title: 'STP — प्लांट समरी',
          body: "<strong>Page</strong> सिलेक्टर <strong>STP Detailed Page</strong> वर बदला. <strong>Plant Summary</strong>: <strong>STP Energy Consumption</strong> <strong>82,499.7</strong>, <strong>Inlet Flow</strong> स्ट्रीम-1 <strong>22,265.05</strong> आणि स्ट्रीम-2 <strong>4,031.02</strong> (एकूण <strong>26,296.07</strong> KL), <strong>Total Outlet Flow</strong> <strong>26,273.9</strong>, <strong>Hydraulic Efficiency</strong> <strong>99.92%</strong> आणि <strong>Energy per KL</strong> <strong>3.14</strong>.",
          voice: "पेज सिलेक्टर STP डिटेल्ड पेजवर बदला. प्लांट समरीमध्ये सव्वीस हजार किलोलिटर इनलेट फ्लो, जवळपास तितकाच आउटलेट, नव्व्याण्णव पूर्णांक नऊ टक्के हायड्रॉलिक एफिशियन्सी आणि प्रति किलोलिटर तीन पूर्णांक एक चार ऊर्जा आहे.",
        },
        {
          label: 'आउटलेट गुणवत्ता', title: 'आउटलेट गुणवत्ता: COD, BOD, TSS, pH',
          body: "<strong>STP Outlet Parameters</strong> मध्ये <strong>Outlet COD</strong> (<strong>21.03</strong>), <strong>BOD</strong> (<strong>5.52</strong>), <strong>TSS</strong> (<strong>9.39</strong>) आणि <strong>pH</strong> (<strong>7.65</strong>) साठी <strong>सध्याची</strong>, <strong>सरासरी</strong>, <strong>किमान</strong> आणि <strong>कमाल</strong> किंमत आहे. <strong>Reference</strong> मेनू (इथे <strong>Today</strong>) तुलनेचा कालावधी ठरवतो.",
          voice: "आउटलेट पॅरामीटर्समध्ये COD, BOD, TSS आणि pH साठी सध्याची, सरासरी, किमान आणि कमाल किंमत आहे. रेफरन्स मेनू कालावधी ठरवतो, इथे आज.",
        },
        {
          label: 'प्रोसेस', title: 'प्रोसेसचे टप्पे, एकेक करून',
          body: "खाली पेज प्रोसेसच्या क्रमाने जाते: <strong>Primary Treatment</strong> — <strong>Bar Screen Choking %</strong> <strong>0</strong>, <strong>Equalization tank Level</strong> <strong>76.19%</strong> आणि <strong>Volume in EQT</strong> <strong>123.38</strong> (रेफरन्स 162 KL) — मग बायोलॉजिकल परफॉर्मन्स, फिल्टर डेल्टा प्रेशर, फ्लो आणि टँक पातळी, गार्डन/फ्लशिंग पंप आणि फ्लडिंग सेन्सरपर्यंत.",
          voice: "खाली पेज प्रोसेसच्या क्रमाने जाते. प्रायमरी ट्रीटमेंटमध्ये बार स्क्रीन चोकिंग शून्य आहे आणि इक्वलायझेशन टँक शहात्तर टक्के. बायोलॉजिकल, फिल्टरेशन आणि फ्लशिंग टप्पे त्याच प्रकारे येतात.",
        },
        {
          label: 'उपकरणे', title: 'तास, मोड आणि ट्रिप',
          body: "<strong>Equipment Running and Automation Status</strong>: <strong>Each Equipment Running hours</strong> (<strong>Sludge Recirculation Pump-2</strong> <strong>19.03</strong> तास), <strong>Equipment Auto Manual Status</strong> (1 = Auto) आणि <strong>Equipment Trip Status</strong> (1 = Trip). <strong>Reactor Feed</strong>, <strong>Air Blower</strong> आणि <strong>Sludge Recirculation</strong> पंपांचे रनिंग चार्ट लगेच खाली आहेत.",
          voice: "उपकरण स्टेटसमध्ये प्रत्येक पंप आणि ब्लोअरचे चालण्याचे तास, ऑटो की मॅन्युअल मोड, आणि काही ट्रिप झाले का, हे सर्व दिसते. मुख्य पंपांचे रनिंग चार्ट पुढे आहेत.",
        },
        {
          label: 'टाइम विंडो', title: 'टाइम विंडो सेट करा',
          body: "तारीख पट्टीच्या शेवटचे <strong>कॅलेंडर बटण</strong> टाइम विंडो उघडते: <strong>Today</strong> पासून <strong>Last 6 Months</strong> पर्यंत प्रीसेट, किंवा <strong>Custom</strong>; तारखा निवडण्यासाठी दोन महिने; <strong>12 / 24 Hour</strong> आणि <strong>From</strong> / <strong>To</strong> वेळ; <strong>Smart Hours</strong>; आणि <strong>ग्रॅन्युलॅरिटी</strong> (तास किंवा दिवस — मोठ्या कालावधीसाठी आठवडे किंवा महिने). मग <strong>Apply Selection</strong> दाबा. पट्टीतील प्रीसेट ड्रॉपडाउन हा जलद मार्ग आहे.",
          voice: "कॅलेंडर बटण टाइम विंडो उघडते. प्रीसेट किंवा कस्टम तारखा निवडा, घड्याळ आणि ग्रॅन्युलॅरिटी सेट करा, मग अप्लाय सिलेक्शन दाबा. मोठ्या कालावधीत ग्रॅन्युलॅरिटी आठवडे किंवा महिन्यांमध्ये बदलते.",
        },
        {
          label: 'इनसाइट्स', title: 'इनसाइट्स आणि अलार्म',
          body: "साइडबारमधून <strong>Insight List</strong> उघडा. काउंटर: <strong>All Insights 16,266</strong>, <strong>Open Alarms 09</strong>, <strong>Closed Alarms 16,257</strong>, <strong>Achievements 00</strong>. शोधा, <strong>Workspace</strong>, <strong>Asset</strong>, <strong>Type</strong>, <strong>Priority</strong> आणि <strong>Relative Time</strong> ने फिल्टर करा, किंवा <strong>Create Insight</strong> दाबा. प्रत्येक ओळ समस्या आणि कृती सांगते, उदा. <em>MGF चा डेल्टा प्रेशर 0.7 kg/cm² पेक्षा जास्त</em>.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. काउंटर सर्व इनसाइट्स, उघडे अलार्म, बंद अलार्म आणि यश दाखवतात. प्रकार, प्राधान्य किंवा वेळेने फिल्टर करा, आणि प्रत्येक ओळ काय चुकले आणि काय करायचे ते सांगते.",
        },
        {
          label: 'इन्व्हेंटरी', title: 'प्लांटनुसार इन्व्हेंटरी',
          body: "साइडबारमधून <strong>Inventory</strong> उघडा. टॅब: <strong>All Asset</strong>, <strong>Parx Laureate STP</strong> आणि <strong>Parx Laureate WTP</strong>. प्रत्येक रसायन — <strong>DAP</strong>, <strong>Chlorine Balance</strong>, <strong>Poly</strong>, <strong>Urea</strong>, <strong>Bioculture</strong>, <strong>Jaggery</strong> — स्टोअर, <strong>Stock Available</strong>, <strong>Last Consumption</strong> आणि <strong>Actual</strong> विरुद्ध <strong>Expected</strong> वापर दाखवते. यादी शोधा किंवा फिल्टर करा.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. सर्व असेट, STP आणि WTP मध्ये बदला. प्रत्येक रसायनाचा साठा, मागील वापर, आणि प्रत्यक्ष विरुद्ध अपेक्षित वापर दिसतो.",
        },
        {
          label: 'टास्क', title: 'ऑपरेटर टास्क',
          body: "साइडबारमधून <strong>Task List</strong> उघडा. शोधा, किंवा <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> आणि <strong>Completion Status</strong> (इथे <strong>Pending</strong>) ने फिल्टर करा. प्रत्येक टास्कमध्ये <strong>Plant Name</strong>, <strong>Priority</strong>, <strong>Assignee</strong>, <strong>Task Skills</strong> आणि स्थिती आहे; <strong>Add Task</strong> नवीन टास्क बनवतो.",
          voice: "साइडबारमधून टास्क लिस्ट उघडा. प्लांट, यूजर, स्किल आणि स्थितीने फिल्टर करा. प्रत्येक टास्कमध्ये प्लांट, प्राधान्य आणि स्किल दिसते, आणि अॅड टास्क नवीन टास्क बनवतो.",
        },
        {
          label: 'ScadaView', title: 'ScadaView — कॅम्पस',
          body: "साइडबारमधून <strong>ScadaView – Parx Laureate</strong> उघडा. कॅम्पस व्ह्यूमध्ये दोन्ही प्लांट — <strong>Parx Laureate STP</strong> आणि <strong>Parx Laureate WTP</strong> — <strong>LIVE</strong> बॅज आणि सध्याच्या वेळेसह दिसतात. प्लांट उघडण्यासाठी त्यावर क्लिक करा; झूम कंट्रोल्स आणि मिनिमॅप खाली उजवीकडे आहेत.",
          voice: "साइडबारमधून ScadaView उघडा. कॅम्पस व्ह्यूमध्ये दोन्ही प्लांट लाइव्ह दिसतात. एकावर क्लिक करून त्याचा प्रोसेस डायग्राम उघडा.",
        },
        {
          label: 'प्रोसेस डायग्राम', title: 'लाइव्ह प्रोसेस डायग्राम',
          body: "<strong>Parx Laureate STP</strong> चा डायग्राम लाइव्ह आहे: टँक, पंप आणि फिल्टर त्यांच्या रीडिंगसह. बारमध्ये <strong>Set as Default</strong>, इतिहासासाठी <strong>Play</strong> असलेला टाइम पिकर, <strong>Group Control</strong>, <strong>Unit Processes</strong> आणि <strong>Select Page</strong> मेनू आहेत. <strong>Parx Laureate</strong> ब्रेडक्रम्ब कॅम्पसवर परत नेतो.",
          voice: "STP चा डायग्राम लाइव्ह आहे, टँक, पंप आणि फिल्टर त्यांच्या रीडिंगसह. प्ले इतिहास पुन्हा दाखवतो, ग्रुप कंट्रोल आणि युनिट प्रोसेसेस आणखी व्ह्यू उघडतात, आणि ब्रेडक्रम्ब कॅम्पसवर परत नेतो.",
        },
        {
          label: 'समारोप', title: 'दोन प्लांट, एक कॅम्पस',
          body: "<strong>WTP</strong> असाच उघडतो, त्याच्या रॉ वॉटर, फिल्टर आणि टॉवर टँकसह. आकड्यांसाठी <strong>Dashboard</strong>, लक्ष देण्याजोग्या गोष्टींसाठी <strong>Insight List</strong>, रसायनांसाठी <strong>Inventory</strong>, ऑपरेटरच्या कामासाठी <strong>Task List</strong>, आणि लाइव्ह प्लांटसाठी <strong>ScadaView</strong>.",
          voice: "WTP असाच उघडतो. आकड्यांसाठी डॅशबोर्ड, लक्ष देण्याजोग्या गोष्टींसाठी इनसाइट लिस्ट, रसायनांसाठी इन्व्हेंटरी, ऑपरेटरच्या कामासाठी टास्क लिस्ट, आणि लाइव्ह प्लांटसाठी ScadaView.",
          tip: { type: 'tipLabel', text: 'Save Current View तुमचा डॅशबोर्ड लेआउट पुढच्या वेळेसाठी जतन करतो.' },
        },
      ],
    },
  },
};

export default lesson;
