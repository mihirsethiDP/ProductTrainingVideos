import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-mopa-goa-dashboard`;

/**
 * Demo — MOPA Goa (Manohar International Airport, Goa), platform tour.
 * (hidden module-demos)
 *
 * Built from the recording uploaded 2026-12-23 (Content Studio job 6872c9f5,
 * demo_style=overview, no notes). New demo.
 *
 * The recording: Dashboard "Summary Page (STP)" (Water Quality Parameters with
 * a Turbidity threshold tooltip, Hydraulic Summary, Energy Consumption,
 * Equipment Running Hours) → sidebar → Inventory (empty) → Tickets → Scada
 * plant picker (WTP / STP) → WTP and STP live drawings → sidebar Task → Task
 * List → Dashboard again: expanded energy chart, chart menu (Table / Bar
 * Graph), range picker (12/24 Hour, Smart Hours, presets, granularity), the
 * page redrawn Weeks / Last 3 Months.
 *
 * Judgement calls:
 *  - Frames are 900px wide (the upload's extracted size) and still carry the
 *    recording's pointer; they are used as-is.
 *  - Values are stated as shown, without diagnosis (Inventory lists 0 items;
 *    the weekly energy chart's last point is 1162).
 *  - Roster Planning is only named in the sidebar; it was not opened.
 *  - The "No analytics page configured" screen glimpsed in the recording is
 *    not shown (transitional).
 */
const lesson: Lesson = {
  id: 'demo-mopa-goa-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 30,
  estimatedMinutes: 3,
  expiresAt: '2027-01-22', // 30 days after the job's upload (2026-12-23) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    dashboard: `${BASE}/dashboard.jpg`,
    quality: `${BASE}/quality.jpg`,
    hydraulic: `${BASE}/hydraulic.jpg`,
    energy: `${BASE}/energy.jpg`,
    expand: `${BASE}/expand.jpg`,
    equipment: `${BASE}/equipment.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    plants: `${BASE}/plants.jpg`,
    wtp: `${BASE}/wtp.jpg`,
    stp: `${BASE}/stp.jpg`,
    tasks: `${BASE}/tasks.jpg`,
    range: `${BASE}/range.jpg`,
    weekly: `${BASE}/weekly.jpg`,
  },
  layouts: [
    // S1
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '10%', left: '0%', width: '17%', height: '58%' },
      cursor: [
        { at: 0, x: 5, y: 15 },
        { at: 0.3, x: 6, y: 23 },
        { at: 0.5, x: 6, y: 30 },
        { at: 0.7, x: 6, y: 38 },
        { at: 0.9, x: 10, y: 48 },
      ],
    },
    // S2
    {
      mode: 'detail', screenshot: 'dashboard', caption: 'The controls that drive every widget',
      spotlight: { top: '10.7%', left: '1.2%', width: '96.8%', height: '23.9%' },
      cursor: [
        { at: 0, x: 11, y: 28 },
        { at: 0.3, x: 40, y: 28 },
        { at: 0.55, x: 60, y: 28 },
        { at: 0.8, x: 86, y: 15 },
        { at: 0.95, x: 95, y: 15 },
      ],
    },
    // S3
    {
      mode: 'detail', screenshot: 'quality', caption: 'Five quality gauges against their limits',
      spotlight: { top: '37.8%', left: '1.2%', width: '81%', height: '40.7%' },
      cursor: [
        { at: 0, x: 9, y: 60 },
        { at: 0.25, x: 25, y: 60 },
        { at: 0.5, x: 42, y: 60 },
        { at: 0.7, x: 57, y: 60 },
        { at: 0.9, x: 74, y: 62 },
      ],
    },
    // S4
    {
      mode: 'detail', screenshot: 'hydraulic', caption: 'Flows in, and water reused',
      spotlight: { top: '18.3%', left: '1.2%', width: '81.2%', height: '41.5%' },
      cursor: [
        { at: 0, x: 9, y: 40 },
        { at: 0.25, x: 25, y: 40 },
        { at: 0.5, x: 41, y: 40 },
        { at: 0.7, x: 57, y: 40 },
        { at: 0.9, x: 73, y: 40 },
      ],
    },
    // S5
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, hour by hour',
      spotlight: { top: '12.2%', left: '1.2%', width: '48.6%', height: '69.5%' },
      cursor: [
        { at: 0, x: 8, y: 35 },
        { at: 0.4, x: 20, y: 50 },
        { at: 0.7, x: 40, y: 35 },
        { at: 0.9, x: 41, y: 50 },
      ],
    },
    // S6
    {
      mode: 'detail', screenshot: 'expand', caption: 'Open any chart full size',
      spotlight: { top: '11.5%', left: '5%', width: '90%', height: '77%' },
      cursor: [
        { at: 0, x: 28, y: 17 },
        { at: 0.5, x: 50, y: 50 },
        { at: 0.9, x: 94, y: 17 },
      ],
    },
    // S7
    {
      mode: 'detail', screenshot: 'equipment', caption: 'Run hours, machine by machine',
      spotlight: { top: '23.2%', left: '1.2%', width: '48.5%', height: '75.6%' },
      cursor: [
        { at: 0, x: 10, y: 45 },
        { at: 0.3, x: 35, y: 52 },
        { at: 0.6, x: 45, y: 70 },
        { at: 0.9, x: 45, y: 90 },
      ],
    },
    // S8
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Stock, searchable',
      spotlight: { top: '11%', left: '1.2%', width: '96.3%', height: '37.8%' },
      cursor: [
        { at: 0, x: 30, y: 23 },
        { at: 0.5, x: 84, y: 23 },
        { at: 0.8, x: 91, y: 23 },
      ],
    },
    // S9
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '19%', left: '1.2%', width: '95.9%', height: '78%' },
      cursor: [
        { at: 0, x: 8, y: 28 },
        { at: 0.3, x: 28, y: 28 },
        { at: 0.55, x: 60, y: 30 },
        { at: 0.8, x: 35, y: 50 },
        { at: 0.95, x: 35, y: 72 },
      ],
    },
    // S10
    {
      mode: 'detail', screenshot: 'plants', caption: 'One site, two plants',
      spotlight: { top: '36.6%', left: '21.7%', width: '53%', height: '43.4%' },
      cursor: [
        { at: 0, x: 30, y: 50 },
        { at: 0.5, x: 30, y: 60 },
        { at: 0.8, x: 58, y: 60 },
      ],
    },
    // S11
    {
      mode: 'detail', screenshot: 'wtp', caption: 'The WTP, live',
      spotlight: { top: '16.6%', left: '1.2%', width: '96.2%', height: '82%' },
      cursor: [
        { at: 0, x: 30, y: 40 },
        { at: 0.4, x: 48, y: 60 },
        { at: 0.7, x: 60, y: 22 },
        { at: 0.9, x: 70, y: 20 },
      ],
    },
    // S12
    {
      mode: 'detail', screenshot: 'stp', caption: 'The STP, live',
      spotlight: { top: '16.6%', left: '1.2%', width: '96.2%', height: '82%' },
      cursor: [
        { at: 0, x: 20, y: 50 },
        { at: 0.4, x: 45, y: 50 },
        { at: 0.7, x: 70, y: 60 },
        { at: 0.9, x: 95, y: 82 },
      ],
    },
    // S13
    {
      mode: 'detail', screenshot: 'tasks', caption: 'Every pending task, filterable',
      spotlight: { top: '17%', left: '1.2%', width: '96.2%', height: '80%' },
      cursor: [
        { at: 0, x: 12, y: 25 },
        { at: 0.3, x: 40, y: 25 },
        { at: 0.6, x: 86, y: 15 },
        { at: 0.9, x: 95, y: 56 },
      ],
    },
    // S14
    {
      mode: 'detail', screenshot: 'range', caption: 'Any range, any granularity',
      spotlight: { top: '6%', left: '13.3%', width: '73.3%', height: '84%' },
      cursor: [
        { at: 0, x: 26, y: 32 },
        { at: 0.3, x: 26, y: 67 },
        { at: 0.5, x: 60, y: 37 },
        { at: 0.8, x: 40, y: 17 },
        { at: 0.95, x: 80, y: 88 },
      ],
    },
    // S15
    {
      mode: 'detail', screenshot: 'weekly', caption: 'The same page, weekly',
      spotlight: { top: '11.5%', left: '1.2%', width: '48.6%', height: '79%' },
      cursor: [
        { at: 0, x: 12, y: 26 },
        { at: 0.4, x: 25, y: 50 },
        { at: 0.8, x: 42, y: 76 },
      ],
    },
    // S16
    {
      mode: 'detail', screenshot: 'dashboard', caption: 'Which page serves which job',
      spotlight: { top: '10.7%', left: '1.2%', width: '96.8%', height: '23.9%' },
      cursor: [
        { at: 0, x: 11, y: 28 },
        { at: 0.5, x: 60, y: 28 },
        { at: 0.9, x: 95, y: 15 },
      ],
    },
  ],
  content: {
    en: {
      title: "MOPA Goa,<br><em>both plants, one dashboard.</em>",
      subtitle: "A brisk tour of Manohar International Airport, Goa — the dashboard, inventory, tickets, live process views and tasks.",
      chapter: "Demo · MOPA Goa",
      steps: [
        {
          label: "Navigate", title: "Every page, one menu away",
          body: "Tap the <strong>menu icon</strong> (top left) to open the sidebar: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>ScadaView – Manohar International Airport, Goa</strong> and <strong>Task</strong> — which opens <strong>Roster Planning</strong> and <strong>Task List</strong>.",
          voice: "Tap the menu icon at the top left to open the sidebar. It lists Dashboard, Inventory, Tickets, the plant's Scada view, and Task, which opens Roster Planning and Task List.",
        },
        {
          label: "Controls", title: "The controls that drive every widget",
          body: "From the sidebar, open <strong>Dashboard</strong>. The <strong>Page</strong> selector (here <strong>Summary Page (STP)</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset (<strong>Last 24 Hours</strong>) and <strong>From</strong> / <strong>To</strong> drive every widget. <strong>Smart Hours Active</strong> (6:00 AM – 6:00 AM) sets the daily window. Top right: <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>layout</strong> and <strong>share</strong>.",
          voice: "From the sidebar, open Dashboard. The page selector, granularity and date range drive every widget below, and Smart Hours sets the daily window. Refresh, download, settings, layout and share sit at the top right.",
        },
        {
          label: "Quality", title: "Five quality gauges against their limits",
          body: "<strong>Water Quality Parameters</strong> for the STP outlet: <strong>pH</strong> <strong>6.8</strong> (limit 5.5–9.0), <strong>COD</strong> <strong>35.7</strong> (&lt;50 ppm), <strong>BOD</strong> <strong>6.8</strong> (&lt;10), <strong>TSS</strong> <strong>6.9</strong> (&lt;20) and <strong>Turbidity</strong> <strong>1.23</strong> at the UF inlet (&lt;5 NTU). Hover a gauge for its <strong>Safe / Caution / Critical</strong> bands.",
          voice: "Water quality comes first: pH, C O D, B O D, T S S and turbidity, each drawn against its limit. Hover a gauge to see its safe, caution and critical bands, and the current value.",
        },
        {
          label: "Hydraulics", title: "Flows in, and water reused",
          body: "<strong>Hydraulic Summary</strong>: <strong>Sewage Inlet (DAF)</strong> <strong>162 KL</strong>, <strong>Stream-1 [625 KLD]</strong> <strong>60.36</strong>, <strong>Stream-2 [625 KLD]</strong> <strong>59.64</strong>, <strong>Stream-3 [350 KLD]</strong> <strong>51</strong>, and <strong>Irrigation Water Consumption</strong> <strong>65 KL</strong>. The percentage at the foot of each tile is its change, with an arrow up or down.",
          voice: "The hydraulic summary shows sewage inlet at 162 kilolitres, then the three stream inlets, and the irrigation water used. The percentage with an arrow on each tile shows how it has changed.",
        },
        {
          label: "Energy", title: "Energy, hour by hour",
          body: "<strong>Total Energy Consumption (KWh)</strong> climbs through the day to about <strong>530</strong>; the tile beside it reads <strong>529.66</strong>, up <strong>31%</strong>. Each chart has a toolbar: <strong>download</strong>, <strong>expand</strong>, <strong>edit</strong> and <strong>info</strong>.",
          voice: "Energy consumption is charted hour by hour, reaching about 530 kilowatt-hours, with the total in the tile beside it. Every chart has a toolbar to download, expand, edit or read its info.",
        },
        {
          label: "Expand", title: "Open any chart full size",
          body: "Tap <strong>expand</strong> to open a chart full screen, with <strong>Reset Zoom</strong> and hover values. The chart's menu also switches it between <strong>Table</strong> and <strong>Bar Graph</strong>.",
          voice: "Tap expand to open any chart full screen, hover for exact values, and reset the zoom when you are done. The chart menu also switches it to a table or a bar graph.",
        },
        {
          label: "Equipment", title: "Run hours, machine by machine",
          body: "<strong>STP Equipment Running hours</strong> lists every machine with today's hours — <strong>DAF Drive</strong> <strong>0.82</strong>, <strong>High Pressure Pump-2</strong> <strong>7.35</strong>, <strong>Chemical Dosing Pump-2</strong> <strong>7.37</strong>, <strong>DAF Agitators</strong> <strong>9.72</strong> — and scrolls on through the feed pumps and mixers.",
          voice: "Equipment running hours lists each machine with the hours it has run. Scroll the list to see pumps, agitators, feed pumps and mixers, and spot what has not run at all.",
        },
        {
          label: "Inventory", title: "Stock, searchable",
          body: "From the sidebar, open <strong>Inventory</strong>. Search by item, filter, and read <strong>Name</strong>, <strong>Store Name</strong>, <strong>Category</strong>, <strong>Stock Available</strong> and last, actual and expected consumption. This site shows <strong>0–0 of 0</strong> items so far.",
          voice: "From the sidebar, open Inventory. Search or filter items and read stock available against last, actual and expected consumption. No items are listed for this site yet.",
        },
        {
          label: "Tickets", title: "Tickets, counted and sorted",
          body: "Sidebar → <strong>Tickets</strong>. <strong>7</strong> are open (all 7 overdue and escalated) and <strong>79</strong> closed. The panel on the right splits them by category — open: <strong>Electrical 3</strong>; closed: <strong>Electrical 16</strong>. Below, every ticket shows its tags, category, plant and creation time. <strong>Create New Ticket</strong> is top right.",
          voice: "From the sidebar, open Tickets. Seven are open and seventy-nine closed, split by category on the right. Each ticket below shows its status, category and plant, and you can create a new one from the top right.",
        },
        {
          label: "Plants", title: "One site, two plants",
          body: "Sidebar → <strong>ScadaView – Manohar International Airport, Goa</strong>. The site opens with its two plants, <strong>WTP</strong> and <strong>STP</strong>, marked <strong>LIVE</strong>. Tap one to open its live process.",
          voice: "From the sidebar, open the plant's Scada view. The site shows its two plants, the W T P and the S T P. Tap one to open its live process.",
        },
        {
          label: "WTP", title: "The WTP, live",
          body: "The <strong>WTP</strong> process drawing: <strong>Raw Water Tank</strong>, the <strong>MGF</strong>, <strong>ACF</strong> and <strong>Softener</strong> trains A, B and C, chemical dosing and the <strong>Treated Water Tank</strong>. The bar has <strong>Group Control</strong>, <strong>Unit Processes</strong>, <strong>Select Page</strong>, a time <strong>play</strong> button and <strong>Set as Default</strong>.",
          voice: "The water treatment plant is drawn end to end, from the raw water tank through the filters and softeners to the treated water tank. The bar above offers group control, unit processes, a time player and a default view.",
        },
        {
          label: "STP", title: "The STP, live",
          body: "The <strong>STP</strong> is a much larger drawing — drag to pan, use <strong>zoom</strong> and <strong>fit</strong> at the bottom right, and the <strong>mini-map</strong> to jump around. Same controls: <strong>Group Control</strong>, <strong>Unit Processes</strong>, <strong>Set as Default</strong>.",
          voice: "The sewage treatment plant is a much larger drawing. Drag to move, zoom in on any unit, and use the mini-map to jump around. The same controls sit above it.",
        },
        {
          label: "Tasks", title: "Every pending task, filterable",
          body: "Sidebar → <strong>Task</strong> → <strong>Task List</strong>. Search, or filter by <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> and <strong>Completion Status</strong> (here <strong>Pending</strong>). Each row shows priority, assignee, skills and a status badge, such as <strong>Preventive Maintenance of Collection and EQT pumps</strong> and <strong>Bar Screen Cleaning</strong>. <strong>Add Task</strong> is top right.",
          voice: "From the sidebar, open Task, then Task List. Filter by plant, user, skill and status. Each row shows priority, skills and status, and Add Task creates a new one.",
        },
        {
          label: "Range", title: "Any range, any granularity",
          body: "Back on the dashboard, tap the preset to open the picker: <strong>Today</strong> to <strong>Last 6 Months</strong> or <strong>Custom</strong>, <strong>12 / 24 Hour</strong> time, <strong>Smart Hours</strong>, <strong>Granularity</strong> (<strong>Hours</strong> or <strong>Days</strong>) and a calendar. Changes raise a <strong>Save Current View</strong> bar — <strong>Save</strong> or <strong>Save As</strong>.",
          voice: "Back on the dashboard, the picker offers presets from today to six months, a custom range, smart hours and granularity. Once you change the view, a bar offers to save it.",
        },
        {
          label: "Weekly", title: "The same page, weekly",
          body: "With <strong>Weeks</strong> and <strong>Last 3 Months</strong> (23 Sep – 23 Dec), every widget redraws. Energy now plots one point per week — <strong>108452.82 KWh</strong> in the tile, the latest week at <strong>1162</strong>.",
          voice: "Choose weeks over the last three months and every widget redraws. Energy now has one point per week, with the three-month total in the tile.",
        },
        {
          label: "Summary", title: "Which page serves which job",
          body: "<strong>Dashboard</strong> for quality, flow, energy and run hours; <strong>Inventory</strong> for stock; <strong>Tickets</strong> and <strong>Task List</strong> for follow-up; <strong>ScadaView</strong> for the live WTP and STP. The controls at the top set the range for it all.",
          voice: "Use the dashboard for quality, flow, energy and run hours, inventory for stock, tickets and tasks for follow-up, and the Scada view for the live plants.",
        },
      ],
    },
    hi: {
      title: "MOPA गोवा,<br><em>दोनों प्लांट, एक डैशबोर्ड।</em>",
      subtitle: "मनोहर इंटरनेशनल एयरपोर्ट, गोवा का तेज़ टूर — डैशबोर्ड, इन्वेंटरी, टिकट, लाइव प्रोसेस व्यू और टास्क।",
      chapter: "डेमो · MOPA गोवा",
      steps: [
        {
          label: "नेविगेट", title: "हर पेज, एक मेनू दूर",
          body: "ऊपर बाएँ <strong>मेनू आइकन</strong> से साइडबार खोलें: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>टिकट्स</strong>, <strong>ScadaView – Manohar International Airport, Goa</strong> और <strong>टास्क</strong> — जिसमें <strong>रोस्टर प्लानिंग</strong> और <strong>टास्क लिस्ट</strong> हैं।",
          voice: "ऊपर बाएँ मेनू आइकन से साइडबार खोलें। इसमें डैशबोर्ड, इन्वेंटरी, टिकट्स, प्लांट का स्काडा व्यू और टास्क हैं, जिसमें रोस्टर प्लानिंग और टास्क लिस्ट मिलती हैं।",
        },
        {
          label: "कंट्रोल", title: "हर विजेट को चलाने वाले कंट्रोल",
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। <strong>पेज</strong> सिलेक्टर (यहाँ <strong>Summary Page (STP)</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), प्रीसेट (<strong>पिछले 24 घंटे</strong>) और <strong>से</strong> / <strong>तक</strong> हर विजेट चलाते हैं। <strong>स्मार्ट आवर्स</strong> (सुबह 6:00 – सुबह 6:00) रोज़ की विंडो तय करते हैं। ऊपर दाएँ: <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट</strong>, <strong>शेयर</strong>।",
          voice: "साइडबार से डैशबोर्ड खोलें। पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की रेंज नीचे के हर विजेट को चलाते हैं, और स्मार्ट आवर्स रोज़ की विंडो तय करते हैं। रिफ्रेश, डाउनलोड, सेटिंग्स, लेआउट और शेयर ऊपर दाएँ हैं।",
        },
        {
          label: "क्वालिटी", title: "पाँच क्वालिटी गेज, अपनी सीमा के सामने",
          body: "STP आउटलेट के <strong>वॉटर क्वालिटी पैरामीटर</strong>: <strong>pH</strong> <strong>6.8</strong> (सीमा 5.5–9.0), <strong>COD</strong> <strong>35.7</strong> (&lt;50 ppm), <strong>BOD</strong> <strong>6.8</strong> (&lt;10), <strong>TSS</strong> <strong>6.9</strong> (&lt;20) और UF इनलेट की <strong>टर्बिडिटी</strong> <strong>1.23</strong> (&lt;5 NTU)। गेज पर होवर करें तो <strong>सुरक्षित / सावधानी / गंभीर</strong> बैंड दिखते हैं।",
          voice: "सबसे पहले पानी की क्वालिटी: pH, सी ओ डी, बी ओ डी, टी एस एस और टर्बिडिटी, हर एक अपनी सीमा के सामने। गेज पर होवर करें तो सुरक्षित, सावधानी और गंभीर बैंड और मौजूदा मान दिखता है।",
        },
        {
          label: "हाइड्रोलिक", title: "आता पानी, और दोबारा इस्तेमाल",
          body: "<strong>हाइड्रोलिक समरी</strong>: <strong>सीवेज इनलेट (DAF)</strong> <strong>162 KL</strong>, <strong>स्ट्रीम-1 [625 KLD]</strong> <strong>60.36</strong>, <strong>स्ट्रीम-2 [625 KLD]</strong> <strong>59.64</strong>, <strong>स्ट्रीम-3 [350 KLD]</strong> <strong>51</strong> और <strong>सिंचाई पानी की खपत</strong> <strong>65 KL</strong>। हर टाइल के नीचे का प्रतिशत उसका बदलाव है, तीर ऊपर या नीचे के साथ।",
          voice: "हाइड्रोलिक समरी में सीवेज इनलेट 162 किलोलीटर है, फिर तीन स्ट्रीम के इनलेट, और सिंचाई में इस्तेमाल हुआ पानी। हर टाइल का प्रतिशत और तीर बदलाव दिखाता है।",
        },
        {
          label: "एनर्जी", title: "एनर्जी, घंटे दर घंटे",
          body: "<strong>टोटल एनर्जी कंजम्प्शन (KWh)</strong> दिन भर चढ़कर लगभग <strong>530</strong> तक पहुँचता है; साथ का टाइल <strong>529.66</strong> दिखाता है, <strong>31%</strong> ऊपर। हर चार्ट के टूलबार में <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>एडिट</strong> और <strong>जानकारी</strong> हैं।",
          voice: "एनर्जी की खपत घंटे दर घंटे चार्ट में दिखती है, जो लगभग 530 किलोवाट-घंटे तक पहुँचती है, और कुल मान साथ के टाइल में है। हर चार्ट के टूलबार से डाउनलोड, एक्सपैंड, एडिट या जानकारी देख सकते हैं।",
        },
        {
          label: "एक्सपैंड", title: "कोई भी चार्ट पूरे आकार में",
          body: "<strong>एक्सपैंड</strong> दबाकर चार्ट फुल स्क्रीन खोलें — <strong>रीसेट ज़ूम</strong> और होवर मान के साथ। चार्ट मेनू उसे <strong>टेबल</strong> या <strong>बार ग्राफ</strong> में भी बदलता है।",
          voice: "एक्सपैंड दबाकर कोई भी चार्ट फुल स्क्रीन खोलें, सटीक मान के लिए होवर करें, और काम के बाद ज़ूम रीसेट करें। चार्ट मेनू उसे टेबल या बार ग्राफ में भी बदलता है।",
        },
        {
          label: "उपकरण", title: "रन आवर्स, मशीन दर मशीन",
          body: "<strong>STP इक्विपमेंट रनिंग आवर्स</strong> हर मशीन के आज के घंटे बताता है — <strong>DAF ड्राइव</strong> <strong>0.82</strong>, <strong>हाई प्रेशर पंप-2</strong> <strong>7.35</strong>, <strong>केमिकल डोज़िंग पंप-2</strong> <strong>7.37</strong>, <strong>DAF एजिटेटर</strong> <strong>9.72</strong> — और फीड पंप व मिक्सर तक स्क्रॉल होता है।",
          voice: "इक्विपमेंट रनिंग आवर्स हर मशीन के चले हुए घंटे बताता है। सूची स्क्रॉल करके पंप, एजिटेटर, फीड पंप और मिक्सर देखें, और पहचानें कि कौन सी मशीन बिल्कुल नहीं चली।",
        },
        {
          label: "इन्वेंटरी", title: "स्टॉक, खोजने लायक",
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। आइटम खोजें, फ़िल्टर करें, और <strong>नाम</strong>, <strong>स्टोर नाम</strong>, <strong>कैटेगरी</strong>, <strong>उपलब्ध स्टॉक</strong> तथा पिछली, वास्तविक और अपेक्षित खपत पढ़ें। इस साइट पर अभी <strong>0–0 / 0</strong> आइटम हैं।",
          voice: "साइडबार से इन्वेंटरी खोलें। आइटम खोजें या फ़िल्टर करें और उपलब्ध स्टॉक को पिछली, वास्तविक और अपेक्षित खपत के साथ पढ़ें। इस साइट के लिए अभी कोई आइटम सूचीबद्ध नहीं है।",
        },
        {
          label: "टिकट्स", title: "टिकट, गिने और छँटे हुए",
          body: "साइडबार → <strong>टिकट्स</strong>। <strong>7</strong> खुले हैं (सातों ओवरड्यू और एस्केलेटेड) और <strong>79</strong> बंद। दाईं ओर कैटेगरी के हिसाब से बँटवारा है — खुले: <strong>इलेक्ट्रिकल 3</strong>; बंद: <strong>इलेक्ट्रिकल 16</strong>। नीचे हर टिकट के टैग, कैटेगरी, प्लांट और समय हैं। <strong>नया टिकट बनाएँ</strong> ऊपर दाएँ है।",
          voice: "साइडबार से टिकट्स खोलें। सात खुले हैं और उनहत्तर बंद, जिनका कैटेगरी के हिसाब से बँटवारा दाईं ओर है। हर टिकट में स्थिति, कैटेगरी और प्लांट दिखता है, और नया टिकट ऊपर दाएँ से बनता है।",
        },
        {
          label: "प्लांट", title: "एक साइट, दो प्लांट",
          body: "साइडबार → <strong>ScadaView – Manohar International Airport, Goa</strong>। साइट अपने दो प्लांट, <strong>WTP</strong> और <strong>STP</strong>, के साथ खुलती है, <strong>LIVE</strong> चिह्न के साथ। किसी पर दबाकर उसका लाइव प्रोसेस खोलें।",
          voice: "साइडबार से प्लांट का स्काडा व्यू खोलें। साइट अपने दो प्लांट दिखाती है, डब्ल्यू टी पी और एस टी पी। किसी पर दबाकर उसका लाइव प्रोसेस खोलें।",
        },
        {
          label: "WTP", title: "WTP, लाइव",
          body: "<strong>WTP</strong> का प्रोसेस ड्रॉइंग: <strong>रॉ वॉटर टैंक</strong>, <strong>MGF</strong>, <strong>ACF</strong> और <strong>सॉफ़्टनर</strong> ट्रेन A, B, C, केमिकल डोज़िंग और <strong>ट्रीटेड वॉटर टैंक</strong>। बार में <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong>, <strong>पेज चुनें</strong>, समय का <strong>प्ले</strong> बटन और <strong>डिफ़ॉल्ट सेट करें</strong> हैं।",
          voice: "वाटर ट्रीटमेंट प्लांट शुरू से अंत तक बना है — रॉ वॉटर टैंक से फिल्टर और सॉफ़्टनर होकर ट्रीटेड वॉटर टैंक तक। ऊपर की बार में ग्रुप कंट्रोल, यूनिट प्रोसेस, समय प्लेयर और डिफ़ॉल्ट व्यू हैं।",
        },
        {
          label: "STP", title: "STP, लाइव",
          body: "<strong>STP</strong> का ड्रॉइंग कहीं बड़ा है — खींचकर पैन करें, नीचे दाएँ <strong>ज़ूम</strong> और <strong>फ़िट</strong> इस्तेमाल करें, और <strong>मिनी-मैप</strong> से कहीं भी कूदें। वही कंट्रोल: <strong>ग्रुप कंट्रोल</strong>, <strong>यूनिट प्रोसेस</strong>, <strong>डिफ़ॉल्ट सेट करें</strong>।",
          voice: "सीवेज ट्रीटमेंट प्लांट का ड्रॉइंग कहीं बड़ा है। खींचकर हिलाएँ, किसी भी यूनिट पर ज़ूम करें, और मिनी-मैप से कहीं भी पहुँचें। वही कंट्रोल इसके ऊपर भी हैं।",
        },
        {
          label: "टास्क", title: "हर पेंडिंग टास्क, फ़िल्टर के साथ",
          body: "साइडबार → <strong>टास्क</strong> → <strong>टास्क लिस्ट</strong>। खोजें, या <strong>प्लांट</strong>, <strong>यूज़र</strong>, <strong>स्किल</strong> और <strong>कम्प्लीशन स्टेटस</strong> (यहाँ <strong>पेंडिंग</strong>) से फ़िल्टर करें। हर पंक्ति में प्राथमिकता, असाइनी, स्किल और स्टेटस बैज है — जैसे <strong>Preventive Maintenance of Collection and EQT pumps</strong> और <strong>Bar Screen Cleaning</strong>। <strong>टास्क जोड़ें</strong> ऊपर दाएँ है।",
          voice: "साइडबार से टास्क खोलें, फिर टास्क लिस्ट। प्लांट, यूज़र, स्किल और स्टेटस से फ़िल्टर करें। हर पंक्ति में प्राथमिकता, स्किल और स्टेटस है, और टास्क जोड़ें से नया बनता है।",
        },
        {
          label: "रेंज", title: "कोई भी रेंज, कोई भी ग्रैन्युलैरिटी",
          body: "डैशबोर्ड पर लौटकर प्रीसेट दबाएँ: <strong>आज</strong> से <strong>पिछले 6 महीने</strong> या <strong>कस्टम</strong>, <strong>12 / 24 घंटे</strong> फ़ॉर्मैट, <strong>स्मार्ट आवर्स</strong>, <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong> या <strong>दिन</strong>) और कैलेंडर। बदलाव पर <strong>सेव करंट व्यू</strong> बार आता है — <strong>सेव</strong> या <strong>सेव ऐज़</strong>।",
          voice: "डैशबोर्ड पर वापस, पिकर आज से छह महीने तक के प्रीसेट, कस्टम रेंज, स्मार्ट आवर्स और ग्रैन्युलैरिटी देता है। व्यू बदलते ही एक बार उसे सेव करने का विकल्प देती है।",
        },
        {
          label: "साप्ताहिक", title: "वही पेज, साप्ताहिक",
          body: "<strong>हफ़्ते</strong> और <strong>पिछले 3 महीने</strong> (23 सितंबर – 23 दिसंबर) चुनने पर हर विजेट दोबारा बनता है। एनर्जी में अब हर हफ़्ते का एक बिंदु है — टाइल में <strong>108452.82 KWh</strong>, ताज़ा हफ़्ता <strong>1162</strong>।",
          voice: "पिछले तीन महीने के हफ़्ते चुनने पर हर विजेट दोबारा बनता है। एनर्जी में अब हर हफ़्ते का एक बिंदु है, और तीन महीने का कुल मान टाइल में है।",
        },
        {
          label: "सारांश", title: "कौन सा पेज किस काम का",
          body: "क्वालिटी, फ्लो, एनर्जी और रन आवर्स के लिए <strong>डैशबोर्ड</strong>; स्टॉक के लिए <strong>इन्वेंटरी</strong>; फ़ॉलो-अप के लिए <strong>टिकट्स</strong> और <strong>टास्क लिस्ट</strong>; लाइव WTP और STP के लिए <strong>ScadaView</strong>। ऊपर के कंट्रोल सबकी रेंज तय करते हैं।",
          voice: "क्वालिटी, फ्लो, एनर्जी और रन आवर्स के लिए डैशबोर्ड, स्टॉक के लिए इन्वेंटरी, फ़ॉलो-अप के लिए टिकट और टास्क, और लाइव प्लांट के लिए स्काडा व्यू इस्तेमाल करें।",
        },
      ],
    },
    ta: {
      title: "MOPA கோவா,<br><em>இரு ஆலைகள், ஒரே டாஷ்போர்டு.</em>",
      subtitle: "மனோகர் இன்டர்நேஷனல் ஏர்போர்ட், கோவாவின் விரைவுச் சுற்றுப்பயணம் — டாஷ்போர்டு, இன்வென்ட்டரி, டிக்கெட்டுகள், நேரடி செயல்முறை காட்சிகள் மற்றும் பணிகள்.",
      chapter: "டெமோ · MOPA கோவா",
      steps: [
        {
          label: "வழிசெலுத்தல்", title: "ஒவ்வொரு பக்கமும், ஒரே மெனுவில்",
          body: "மேலே இடதுபுறம் <strong>மெனு ஐகானை</strong> அழுத்தி சைட்பாரைத் திறக்கவும்: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்ட்டரி</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>ScadaView – Manohar International Airport, Goa</strong> மற்றும் <strong>பணி</strong> — இதில் <strong>ரோஸ்டர் பிளானிங்</strong>, <strong>பணிப் பட்டியல்</strong> உள்ளன.",
          voice: "மேலே இடதுபுறம் உள்ள மெனு ஐகானை அழுத்தி சைட்பாரைத் திறக்கவும். அதில் டாஷ்போர்டு, இன்வென்ட்டரி, டிக்கெட்டுகள், ஆலையின் ஸ்கேடா காட்சி மற்றும் பணி உள்ளன; பணியில் ரோஸ்டர் பிளானிங்கும் பணிப் பட்டியலும் உள்ளன.",
        },
        {
          label: "கட்டுப்பாடுகள்", title: "ஒவ்வொரு விட்ஜெட்டையும் இயக்கும் கட்டுப்பாடுகள்",
          body: "சைட்பாரில் <strong>டாஷ்போர்டு</strong> என்பதைத் திறக்கவும். <strong>பக்கம்</strong> தேர்வி (இங்கே <strong>Summary Page (STP)</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணி</strong>), முன்னமைவு (<strong>கடந்த 24 மணி</strong>) மற்றும் <strong>From</strong> / <strong>To</strong> ஒவ்வொரு விட்ஜெட்டையும் இயக்கும். <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> (காலை 6:00 – காலை 6:00) தினசரி சாளரத்தை அமைக்கும். மேலே வலது: <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோடு</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>லேஅவுட்</strong>, <strong>ஷேர்</strong>.",
          voice: "சைட்பாரில் டாஷ்போர்டைத் திறக்கவும். பக்கத் தேர்வி, கிரானுலாரிட்டி, தேதி வரம்பு ஒவ்வொரு விட்ஜெட்டையும் இயக்கும்; ஸ்மார்ட் ஹவர்ஸ் தினசரி சாளரத்தை அமைக்கும். ரிஃப்ரெஷ், டவுன்லோடு, செட்டிங்ஸ், லேஅவுட், ஷேர் மேலே வலதுபுறம் உள்ளன.",
        },
        {
          label: "தரம்", title: "ஐந்து தரக் கேஜ்கள், அவற்றின் வரம்புடன்",
          body: "STP அவுட்லெட்டின் <strong>நீர்த் தர அளவுருக்கள்</strong>: <strong>pH</strong> <strong>6.8</strong> (வரம்பு 5.5–9.0), <strong>COD</strong> <strong>35.7</strong> (&lt;50 ppm), <strong>BOD</strong> <strong>6.8</strong> (&lt;10), <strong>TSS</strong> <strong>6.9</strong> (&lt;20), UF இன்லெட்டின் <strong>டர்பிடிட்டி</strong> <strong>1.23</strong> (&lt;5 NTU). கேஜ் மீது நகர்த்தினால் <strong>பாதுகாப்பு / எச்சரிக்கை / ஆபத்து</strong> பட்டைகள் தெரியும்.",
          voice: "முதலில் நீரின் தரம்: pH, சி ஓ டி, பி ஓ டி, டி எஸ் எஸ், டர்பிடிட்டி — ஒவ்வொன்றும் அதன் வரம்புக்கு எதிராக. கேஜ் மீது நகர்த்தினால் பாதுகாப்பு, எச்சரிக்கை, ஆபத்துப் பட்டைகளும் தற்போதைய மதிப்பும் தெரியும்.",
        },
        {
          label: "ஹைட்ராலிக்", title: "உள்வரும் நீர், மறுபயன்பாடு",
          body: "<strong>ஹைட்ராலிக் சுருக்கம்</strong>: <strong>சாக்கடை இன்லெட் (DAF)</strong> <strong>162 KL</strong>, <strong>ஸ்ட்ரீம்-1 [625 KLD]</strong> <strong>60.36</strong>, <strong>ஸ்ட்ரீம்-2 [625 KLD]</strong> <strong>59.64</strong>, <strong>ஸ்ட்ரீம்-3 [350 KLD]</strong> <strong>51</strong>, <strong>பாசன நீர் பயன்பாடு</strong> <strong>65 KL</strong>. ஒவ்வொரு டைலின் கீழும் உள்ள சதவீதம் அதன் மாற்றம், மேல் அல்லது கீழ் அம்புடன்.",
          voice: "ஹைட்ராலிக் சுருக்கத்தில் சாக்கடை இன்லெட் 162 கிலோலிட்டர், பின் மூன்று ஸ்ட்ரீம் இன்லெட்டுகள், பாசனத்துக்குப் பயன்படுத்திய நீர். ஒவ்வொரு டைலிலும் உள்ள சதவீதமும் அம்பும் மாற்றத்தைக் காட்டும்.",
        },
        {
          label: "ஆற்றல்", title: "ஆற்றல், மணிக்கு மணி",
          body: "<strong>மொத்த ஆற்றல் நுகர்வு (KWh)</strong> நாள் முழுவதும் உயர்ந்து சுமார் <strong>530</strong> ஐ எட்டுகிறது; அருகிலுள்ள டைல் <strong>529.66</strong>, <strong>31%</strong> உயர்வு. ஒவ்வொரு விளக்கப்படத்திலும் <strong>டவுன்லோடு</strong>, <strong>விரிவாக்கு</strong>, <strong>திருத்து</strong>, <strong>தகவல்</strong> கருவிப்பட்டி உள்ளது.",
          voice: "ஆற்றல் நுகர்வு மணிக்கு மணி வரையப்பட்டு சுமார் 530 கிலோவாட்-மணியை எட்டுகிறது; மொத்தம் அருகிலுள்ள டைலில் உள்ளது. ஒவ்வொரு விளக்கப்படத்தின் கருவிப்பட்டியில் டவுன்லோடு, விரிவாக்கு, திருத்து, தகவல் உள்ளன.",
        },
        {
          label: "விரிவாக்கு", title: "எந்த விளக்கப்படத்தையும் முழு அளவில்",
          body: "<strong>விரிவாக்கு</strong> அழுத்தினால் விளக்கப்படம் முழுத்திரையில் திறக்கும் — <strong>Reset Zoom</strong> மற்றும் மதிப்புகளுடன். விளக்கப்பட மெனு அதை <strong>அட்டவணை</strong> அல்லது <strong>பார் வரைபடமாக</strong> மாற்றும்.",
          voice: "விரிவாக்கு அழுத்தி எந்த விளக்கப்படத்தையும் முழுத்திரையில் திறக்கலாம்; துல்லிய மதிப்புகளுக்கு நகர்த்தி, முடிந்ததும் ஜூமை மீட்டமைக்கலாம். விளக்கப்பட மெனு அதை அட்டவணை அல்லது பார் வரைபடமாக மாற்றும்.",
        },
        {
          label: "உபகரணம்", title: "இயக்க நேரம், இயந்திரம் வாரியாக",
          body: "<strong>STP உபகரண இயக்க நேரம்</strong> ஒவ்வொரு இயந்திரத்தின் இன்றைய மணிகளைக் காட்டும் — <strong>DAF டிரைவ்</strong> <strong>0.82</strong>, <strong>ஹை பிரஷர் பம்ப்-2</strong> <strong>7.35</strong>, <strong>கெமிக்கல் டோசிங் பம்ப்-2</strong> <strong>7.37</strong>, <strong>DAF அஜிடேட்டர்</strong> <strong>9.72</strong> — ஃபீட் பம்ப்கள், மிக்சர்கள் வரை நகரும்.",
          voice: "உபகரண இயக்க நேரம் ஒவ்வொரு இயந்திரமும் ஓடிய மணிகளைக் காட்டும். பட்டியலை நகர்த்தி பம்ப்கள், அஜிடேட்டர்கள், ஃபீட் பம்ப்கள், மிக்சர்களைப் பாருங்கள்; எது ஓடவே இல்லை என்பதையும் காணலாம்.",
        },
        {
          label: "இன்வென்ட்டரி", title: "இருப்பு, தேடக்கூடியது",
          body: "சைட்பாரில் <strong>இன்வென்ட்டரி</strong> திறக்கவும். பொருளைத் தேடுங்கள், வடிகட்டுங்கள்; <strong>பெயர்</strong>, <strong>ஸ்டோர்</strong>, <strong>வகை</strong>, <strong>கையிருப்பு</strong>, கடைசி / உண்மை / எதிர்பார்த்த நுகர்வைப் படியுங்கள். இந்தத் தளத்தில் இப்போது <strong>0–0 / 0</strong> பொருட்கள்.",
          voice: "சைட்பாரில் இன்வென்ட்டரியைத் திறக்கவும். பொருட்களைத் தேடி வடிகட்டி, கையிருப்பை கடைசி, உண்மை, எதிர்பார்த்த நுகர்வுடன் படிக்கலாம். இந்தத் தளத்துக்கு இப்போது பொருட்கள் எதுவும் பட்டியலிடப்படவில்லை.",
        },
        {
          label: "டிக்கெட்டுகள்", title: "டிக்கெட்டுகள், எண்ணி வகைப்படுத்தி",
          body: "சைட்பாரில் → <strong>டிக்கெட்டுகள்</strong>. <strong>7</strong> திறந்தவை (7-ம் காலதாமதம், எஸ்கலேட்டட்), <strong>79</strong> மூடியவை. வலதுபுறம் வகை வாரியாகப் பிரிப்பு — திறந்தவை: <strong>எலக்ட்ரிகல் 3</strong>; மூடியவை: <strong>எலக்ட்ரிகல் 16</strong>. கீழே ஒவ்வொரு டிக்கெட்டின் குறிச்சொற்கள், வகை, ஆலை, நேரம். <strong>புதிய டிக்கெட்</strong> மேலே வலது.",
          voice: "சைட்பாரில் டிக்கெட்டுகளைத் திறக்கவும். ஏழு திறந்தவை, எழுபத்தொன்பது மூடியவை; வகை வாரியாக வலதுபுறம் பிரிக்கப்பட்டுள்ளன. ஒவ்வொரு டிக்கெட்டிலும் நிலை, வகை, ஆலை தெரியும்; புதிய டிக்கெட்டை மேலே வலதுபுறம் உருவாக்கலாம்.",
        },
        {
          label: "ஆலைகள்", title: "ஒரு தளம், இரு ஆலைகள்",
          body: "சைட்பாரில் → <strong>ScadaView – Manohar International Airport, Goa</strong>. தளம் அதன் இரு ஆலைகளான <strong>WTP</strong>, <strong>STP</strong> உடன் திறக்கும், <strong>LIVE</strong> குறியுடன். ஒன்றை அழுத்தி அதன் நேரடிச் செயல்முறையைத் திறக்கவும்.",
          voice: "சைட்பாரில் ஆலையின் ஸ்கேடா காட்சியைத் திறக்கவும். தளம் தன் இரு ஆலைகளான டபிள்யூ டி பி, எஸ் டி பி ஆகியவற்றைக் காட்டும். ஒன்றை அழுத்தி அதன் நேரடிச் செயல்முறையைத் திறக்கவும்.",
        },
        {
          label: "WTP", title: "WTP, நேரலை",
          body: "<strong>WTP</strong> செயல்முறை வரைபடம்: <strong>மூல நீர்த் தொட்டி</strong>, <strong>MGF</strong>, <strong>ACF</strong>, <strong>சாஃப்டனர்</strong> வரிசைகள் A, B, C, கெமிக்கல் டோசிங், <strong>சுத்திகரித்த நீர்த் தொட்டி</strong>. பட்டியில் <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் புரொசஸ்</strong>, <strong>பக்கம் தேர்வு</strong>, நேர <strong>பிளே</strong>, <strong>இயல்புநிலையாக அமை</strong>.",
          voice: "நீர் சுத்திகரிப்பு ஆலை தொடக்கம் முதல் முடிவு வரை வரையப்பட்டுள்ளது — மூல நீர்த் தொட்டியிலிருந்து வடிகட்டிகள், சாஃப்டனர்கள் வழியாகச் சுத்திகரித்த நீர்த் தொட்டி வரை. மேலுள்ள பட்டியில் குரூப் கண்ட்ரோல், யூனிட் புரொசஸ், நேர பிளேயர், இயல்புநிலைக் காட்சி உள்ளன.",
        },
        {
          label: "STP", title: "STP, நேரலை",
          body: "<strong>STP</strong> வரைபடம் மிகப் பெரியது — இழுத்து நகர்த்துங்கள், கீழ் வலதில் <strong>ஜூம்</strong>, <strong>பொருத்து</strong> பயன்படுத்துங்கள், <strong>மினி-மேப்</strong> மூலம் தாவுங்கள். அதே கட்டுப்பாடுகள்: <strong>குரூப் கண்ட்ரோல்</strong>, <strong>யூனிட் புரொசஸ்</strong>, <strong>இயல்புநிலையாக அமை</strong>.",
          voice: "கழிவுநீர் சுத்திகரிப்பு ஆலையின் வரைபடம் மிகப் பெரியது. இழுத்து நகர்த்துங்கள், எந்த யூனிட்டிலும் ஜூம் செய்யுங்கள், மினி-மேப் மூலம் எங்கும் தாவுங்கள். அதே கட்டுப்பாடுகள் மேலேயும் உள்ளன.",
        },
        {
          label: "பணிகள்", title: "நிலுவைப் பணிகள், வடிகட்டலுடன்",
          body: "சைட்பாரில் → <strong>பணி</strong> → <strong>பணிப் பட்டியல்</strong>. தேடுங்கள் அல்லது <strong>ஆலை</strong>, <strong>பயனர்</strong>, <strong>திறன்</strong>, <strong>நிறைவு நிலை</strong> (இங்கே <strong>நிலுவை</strong>) மூலம் வடிகட்டுங்கள். ஒவ்வொரு வரிசையிலும் முன்னுரிமை, திறன்கள், நிலை — <strong>Preventive Maintenance of Collection and EQT pumps</strong>, <strong>Bar Screen Cleaning</strong> போல. <strong>பணி சேர்</strong> மேலே வலது.",
          voice: "சைட்பாரில் பணி, பின் பணிப் பட்டியலைத் திறக்கவும். ஆலை, பயனர், திறன், நிலை மூலம் வடிகட்டலாம். ஒவ்வொரு வரிசையிலும் முன்னுரிமை, திறன்கள், நிலை உள்ளன; பணி சேர் மூலம் புதிதாக உருவாக்கலாம்.",
        },
        {
          label: "வரம்பு", title: "எந்த வரம்பு, எந்த கிரானுலாரிட்டி",
          body: "டாஷ்போர்டுக்குத் திரும்பி முன்னமைவை அழுத்தினால்: <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதம்</strong> அல்லது <strong>Custom</strong>, <strong>12 / 24 மணி</strong>, <strong>ஸ்மார்ட் ஹவர்ஸ்</strong>, <strong>கிரானுலாரிட்டி</strong> (<strong>மணி</strong> / <strong>நாள்</strong>), காலண்டர். மாற்றினால் <strong>Save Current View</strong> பட்டி — <strong>Save</strong> அல்லது <strong>Save As</strong>.",
          voice: "டாஷ்போர்டில் பிக்கர் இன்று முதல் ஆறு மாதம் வரையிலான முன்னமைவுகள், தனிப்பயன் வரம்பு, ஸ்மார்ட் ஹவர்ஸ், கிரானுலாரிட்டி தருகிறது. காட்சியை மாற்றியதும் அதைச் சேமிக்க ஒரு பட்டி வரும்.",
        },
        {
          label: "வாராந்திரம்", title: "அதே பக்கம், வாரவாரியாக",
          body: "<strong>வாரம்</strong>, <strong>கடந்த 3 மாதம்</strong> (23 செப் – 23 டிச) தேர்ந்தால் ஒவ்வொரு விட்ஜெட்டும் மீண்டும் வரையப்படும். ஆற்றலில் இப்போது வாரத்துக்கு ஒரு புள்ளி — டைலில் <strong>108452.82 KWh</strong>, சமீபத்திய வாரம் <strong>1162</strong>.",
          voice: "கடந்த மூன்று மாதங்களை வாரவாரியாகத் தேர்ந்தால் ஒவ்வொரு விட்ஜெட்டும் மீண்டும் வரையப்படும். ஆற்றலில் வாரத்துக்கு ஒரு புள்ளி; மூன்று மாத மொத்தம் டைலில் உள்ளது.",
        },
        {
          label: "சுருக்கம்", title: "எந்தப் பக்கம் எந்த வேலைக்கு",
          body: "தரம், ஓட்டம், ஆற்றல், இயக்க நேரத்துக்கு <strong>டாஷ்போர்டு</strong>; இருப்புக்கு <strong>இன்வென்ட்டரி</strong>; தொடர் நடவடிக்கைக்கு <strong>டிக்கெட்டுகள்</strong>, <strong>பணிப் பட்டியல்</strong>; நேரடி WTP, STP க்கு <strong>ScadaView</strong>. மேலுள்ள கட்டுப்பாடுகள் எல்லாவற்றுக்கும் வரம்பை அமைக்கும்.",
          voice: "தரம், ஓட்டம், ஆற்றல், இயக்க நேரத்துக்கு டாஷ்போர்டு; இருப்புக்கு இன்வென்ட்டரி; தொடர் நடவடிக்கைக்கு டிக்கெட்டுகளும் பணிகளும்; நேரடி ஆலைகளுக்கு ஸ்கேடா காட்சி.",
        },
      ],
    },
    mr: {
      title: "MOPA गोवा,<br><em>दोन्ही प्लांट, एक डॅशबोर्ड.</em>",
      subtitle: "मनोहर इंटरनॅशनल एअरपोर्ट, गोवाचा झटपट टूर — डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, लाइव्ह प्रोसेस व्ह्यू आणि टास्क.",
      chapter: "डेमो · MOPA गोवा",
      steps: [
        {
          label: "नेव्हिगेट", title: "प्रत्येक पेज, एका मेनूवर",
          body: "वर डावीकडील <strong>मेनू आयकॉन</strong>ने साइडबार उघडा: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>तिकिटे</strong>, <strong>ScadaView – Manohar International Airport, Goa</strong> आणि <strong>टास्क</strong> — ज्यात <strong>रोस्टर प्लॅनिंग</strong> व <strong>टास्क लिस्ट</strong> आहेत.",
          voice: "वर डावीकडील मेनू आयकॉनने साइडबार उघडा. त्यात डॅशबोर्ड, इन्व्हेंटरी, तिकिटे, प्लांटचा स्काडा व्ह्यू आणि टास्क आहेत; टास्कमध्ये रोस्टर प्लॅनिंग आणि टास्क लिस्ट मिळतात.",
        },
        {
          label: "कंट्रोल", title: "प्रत्येक विजेट चालवणारे कंट्रोल",
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. <strong>पेज</strong> सिलेक्टर (इथे <strong>Summary Page (STP)</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), प्रीसेट (<strong>गेले 24 तास</strong>) आणि <strong>From</strong> / <strong>To</strong> प्रत्येक विजेट चालवतात. <strong>स्मार्ट अवर्स</strong> (सकाळी 6:00 – सकाळी 6:00) रोजची विंडो ठरवतात. वर उजवीकडे: <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट</strong>, <strong>शेअर</strong>.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखेची रेंज खालील प्रत्येक विजेट चालवतात, आणि स्मार्ट अवर्स रोजची विंडो ठरवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज, लेआउट आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: "क्वालिटी", title: "पाच क्वालिटी गेज, त्यांच्या मर्यादेसह",
          body: "STP आउटलेटचे <strong>वॉटर क्वालिटी पॅरामीटर्स</strong>: <strong>pH</strong> <strong>6.8</strong> (मर्यादा 5.5–9.0), <strong>COD</strong> <strong>35.7</strong> (&lt;50 ppm), <strong>BOD</strong> <strong>6.8</strong> (&lt;10), <strong>TSS</strong> <strong>6.9</strong> (&lt;20) आणि UF इनलेटची <strong>टर्बिडिटी</strong> <strong>1.23</strong> (&lt;5 NTU). गेजवर फिरवल्यास <strong>सुरक्षित / सावधगिरी / गंभीर</strong> पट्टे दिसतात.",
          voice: "सर्वात आधी पाण्याची क्वालिटी: pH, सी ओ डी, बी ओ डी, टी एस एस आणि टर्बिडिटी, प्रत्येक आपल्या मर्यादेसमोर. गेजवर फिरवल्यास सुरक्षित, सावधगिरी आणि गंभीर पट्टे व सध्याचे मूल्य दिसते.",
        },
        {
          label: "हायड्रॉलिक", title: "येणारे पाणी, आणि पुनर्वापर",
          body: "<strong>हायड्रॉलिक समरी</strong>: <strong>सीवेज इनलेट (DAF)</strong> <strong>162 KL</strong>, <strong>स्ट्रीम-1 [625 KLD]</strong> <strong>60.36</strong>, <strong>स्ट्रीम-2 [625 KLD]</strong> <strong>59.64</strong>, <strong>स्ट्रीम-3 [350 KLD]</strong> <strong>51</strong> आणि <strong>सिंचन पाणी वापर</strong> <strong>65 KL</strong>. प्रत्येक टाइलखालील टक्केवारी म्हणजे बदल, वर किंवा खाली बाणासह.",
          voice: "हायड्रॉलिक समरीत सीवेज इनलेट 162 किलोलिटर आहे, मग तीन स्ट्रीमचे इनलेट आणि सिंचनासाठी वापरलेले पाणी. प्रत्येक टाइलवरील टक्केवारी आणि बाण बदल दाखवतात.",
        },
        {
          label: "एनर्जी", title: "एनर्जी, तासागणिक",
          body: "<strong>टोटल एनर्जी कन्झम्प्शन (KWh)</strong> दिवसभर वाढत सुमारे <strong>530</strong> पर्यंत पोहोचते; शेजारची टाइल <strong>529.66</strong>, <strong>31%</strong> वाढ दाखवते. प्रत्येक चार्टच्या टूलबारमध्ये <strong>डाउनलोड</strong>, <strong>एक्स्पांड</strong>, <strong>एडिट</strong> आणि <strong>माहिती</strong> आहेत.",
          voice: "एनर्जीचा वापर तासागणिक चार्टमध्ये दिसतो आणि सुमारे 530 किलोवॉट-तासांपर्यंत पोहोचतो; एकूण मूल्य शेजारच्या टाइलमध्ये आहे. प्रत्येक चार्टच्या टूलबारमधून डाउनलोड, एक्स्पांड, एडिट किंवा माहिती पाहता येते.",
        },
        {
          label: "एक्स्पांड", title: "कोणताही चार्ट पूर्ण आकारात",
          body: "<strong>एक्स्पांड</strong> दाबून चार्ट फुल स्क्रीन उघडा — <strong>Reset Zoom</strong> आणि होवर मूल्यांसह. चार्ट मेनू त्याला <strong>टेबल</strong> किंवा <strong>बार ग्राफ</strong>मध्येही बदलतो.",
          voice: "एक्स्पांड दाबून कोणताही चार्ट फुल स्क्रीन उघडा, अचूक मूल्यांसाठी होवर करा आणि झाल्यावर झूम रीसेट करा. चार्ट मेनू त्याला टेबल किंवा बार ग्राफमध्येही बदलतो.",
        },
        {
          label: "उपकरणे", title: "रन अवर्स, मशीननुसार",
          body: "<strong>STP इक्विपमेंट रनिंग अवर्स</strong> प्रत्येक मशीनचे आजचे तास दाखवते — <strong>DAF ड्राइव्ह</strong> <strong>0.82</strong>, <strong>हाय प्रेशर पंप-2</strong> <strong>7.35</strong>, <strong>केमिकल डोझिंग पंप-2</strong> <strong>7.37</strong>, <strong>DAF अ‍ॅजिटेटर</strong> <strong>9.72</strong> — आणि फीड पंप व मिक्सरपर्यंत स्क्रोल होते.",
          voice: "इक्विपमेंट रनिंग अवर्स प्रत्येक मशीन किती तास चालले ते सांगते. यादी स्क्रोल करून पंप, अ‍ॅजिटेटर, फीड पंप आणि मिक्सर पाहा, आणि कोणते अजिबात चालले नाही ते ओळखा.",
        },
        {
          label: "इन्व्हेंटरी", title: "स्टॉक, शोधता येण्याजोगा",
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. आयटम शोधा, फिल्टर करा आणि <strong>नाव</strong>, <strong>स्टोअर</strong>, <strong>कॅटेगरी</strong>, <strong>उपलब्ध स्टॉक</strong> तसेच मागील, प्रत्यक्ष व अपेक्षित वापर वाचा. या साइटवर सध्या <strong>0–0 / 0</strong> आयटम आहेत.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. आयटम शोधा किंवा फिल्टर करा आणि उपलब्ध स्टॉक मागील, प्रत्यक्ष व अपेक्षित वापरासह वाचा. या साइटसाठी सध्या कोणतेही आयटम नाहीत.",
        },
        {
          label: "तिकिटे", title: "तिकिटे, मोजलेली आणि वर्गीकृत",
          body: "साइडबार → <strong>तिकिटे</strong>. <strong>7</strong> उघडी (सातही ओव्हरड्यू आणि एस्कलेटेड) आणि <strong>79</strong> बंद. उजवीकडे कॅटेगरीनुसार विभागणी — उघडी: <strong>इलेक्ट्रिकल 3</strong>; बंद: <strong>इलेक्ट्रिकल 16</strong>. खाली प्रत्येक तिकिटाचे टॅग, कॅटेगरी, प्लांट आणि वेळ. <strong>नवीन तिकीट</strong> वर उजवीकडे.",
          voice: "साइडबारमधून तिकिटे उघडा. सात उघडी आणि एकोणऐंशी बंद, कॅटेगरीनुसार उजवीकडे विभागलेली. प्रत्येक तिकिटात स्थिती, कॅटेगरी आणि प्लांट दिसतो, आणि नवीन तिकीट वर उजवीकडून तयार होते.",
        },
        {
          label: "प्लांट", title: "एक साइट, दोन प्लांट",
          body: "साइडबार → <strong>ScadaView – Manohar International Airport, Goa</strong>. साइट आपल्या दोन प्लांटसह, <strong>WTP</strong> आणि <strong>STP</strong>, <strong>LIVE</strong> खुणेसह उघडते. एकावर दाबून त्याची लाइव्ह प्रोसेस उघडा.",
          voice: "साइडबारमधून प्लांटचा स्काडा व्ह्यू उघडा. साइट आपले दोन प्लांट दाखवते, डब्ल्यू टी पी आणि एस टी पी. एकावर दाबून त्याची लाइव्ह प्रोसेस उघडा.",
        },
        {
          label: "WTP", title: "WTP, लाइव्ह",
          body: "<strong>WTP</strong> प्रोसेस ड्रॉइंग: <strong>रॉ वॉटर टँक</strong>, <strong>MGF</strong>, <strong>ACF</strong> आणि <strong>सॉफ्टनर</strong> ट्रेन A, B, C, केमिकल डोझिंग आणि <strong>ट्रीटेड वॉटर टँक</strong>. बारमध्ये <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेस</strong>, <strong>पेज निवडा</strong>, वेळेचे <strong>प्ले</strong> बटण आणि <strong>डीफॉल्ट सेट करा</strong>.",
          voice: "वॉटर ट्रीटमेंट प्लांट सुरुवातीपासून शेवटपर्यंत रेखाटला आहे — रॉ वॉटर टँकपासून फिल्टर आणि सॉफ्टनरमधून ट्रीटेड वॉटर टँकपर्यंत. वरच्या बारमध्ये ग्रुप कंट्रोल, युनिट प्रोसेस, वेळ प्लेयर आणि डीफॉल्ट व्ह्यू आहेत.",
        },
        {
          label: "STP", title: "STP, लाइव्ह",
          body: "<strong>STP</strong> चे ड्रॉइंग खूप मोठे आहे — ओढून हलवा, खाली उजवीकडे <strong>झूम</strong> आणि <strong>फिट</strong> वापरा, आणि <strong>मिनी-मॅप</strong>ने कुठेही जा. तेच कंट्रोल: <strong>ग्रुप कंट्रोल</strong>, <strong>युनिट प्रोसेस</strong>, <strong>डीफॉल्ट सेट करा</strong>.",
          voice: "सीवेज ट्रीटमेंट प्लांटचे ड्रॉइंग खूप मोठे आहे. ओढून हलवा, कोणत्याही युनिटवर झूम करा आणि मिनी-मॅपने कुठेही पोहोचा. तेच कंट्रोल त्याच्या वरही आहेत.",
        },
        {
          label: "टास्क", title: "प्रत्येक प्रलंबित टास्क, फिल्टरसह",
          body: "साइडबार → <strong>टास्क</strong> → <strong>टास्क लिस्ट</strong>. शोधा, किंवा <strong>प्लांट</strong>, <strong>यूजर</strong>, <strong>स्किल</strong> आणि <strong>कम्प्लीशन स्टेटस</strong> (इथे <strong>पेंडिंग</strong>) नुसार फिल्टर करा. प्रत्येक ओळीत प्राधान्य, स्किल आणि स्टेटस बॅज — जसे <strong>Preventive Maintenance of Collection and EQT pumps</strong> आणि <strong>Bar Screen Cleaning</strong>. <strong>टास्क जोडा</strong> वर उजवीकडे.",
          voice: "साइडबारमधून टास्क उघडा, मग टास्क लिस्ट. प्लांट, यूजर, स्किल आणि स्टेटसनुसार फिल्टर करा. प्रत्येक ओळीत प्राधान्य, स्किल आणि स्टेटस आहे, आणि टास्क जोडा ने नवीन तयार होतो.",
        },
        {
          label: "रेंज", title: "कोणतीही रेंज, कोणतीही ग्रॅन्युलॅरिटी",
          body: "डॅशबोर्डवर परत प्रीसेट दाबा: <strong>आज</strong> पासून <strong>गेले 6 महिने</strong> किंवा <strong>Custom</strong>, <strong>12 / 24 तास</strong> फॉरमॅट, <strong>स्मार्ट अवर्स</strong>, <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong> किंवा <strong>दिवस</strong>) आणि कॅलेंडर. बदल केल्यावर <strong>Save Current View</strong> बार येतो — <strong>Save</strong> किंवा <strong>Save As</strong>.",
          voice: "डॅशबोर्डवर परत, पिकर आजपासून सहा महिन्यांपर्यंतचे प्रीसेट, कस्टम रेंज, स्मार्ट अवर्स आणि ग्रॅन्युलॅरिटी देतो. व्ह्यू बदलताच एक बार तो सेव्ह करण्याचा पर्याय देतो.",
        },
        {
          label: "साप्ताहिक", title: "तेच पेज, आठवड्यानुसार",
          body: "<strong>आठवडे</strong> आणि <strong>गेले 3 महिने</strong> (23 सप्टें – 23 डिसें) निवडल्यावर प्रत्येक विजेट पुन्हा तयार होतो. एनर्जीमध्ये आता प्रत्येक आठवड्याचा एक बिंदू — टाइलमध्ये <strong>108452.82 KWh</strong>, ताजा आठवडा <strong>1162</strong>.",
          voice: "गेल्या तीन महिन्यांचे आठवडे निवडल्यावर प्रत्येक विजेट पुन्हा तयार होतो. एनर्जीमध्ये आता प्रत्येक आठवड्याचा एक बिंदू आहे, आणि तीन महिन्यांची एकूण बेरीज टाइलमध्ये आहे.",
        },
        {
          label: "सारांश", title: "कोणते पेज कोणत्या कामाचे",
          body: "क्वालिटी, फ्लो, एनर्जी आणि रन अवर्ससाठी <strong>डॅशबोर्ड</strong>; स्टॉकसाठी <strong>इन्व्हेंटरी</strong>; फॉलो-अपसाठी <strong>तिकिटे</strong> आणि <strong>टास्क लिस्ट</strong>; लाइव्ह WTP आणि STP साठी <strong>ScadaView</strong>. वरचे कंट्रोल सर्वांची रेंज ठरवतात.",
          voice: "क्वालिटी, फ्लो, एनर्जी आणि रन अवर्ससाठी डॅशबोर्ड, स्टॉकसाठी इन्व्हेंटरी, फॉलो-अपसाठी तिकिटे आणि टास्क, आणि लाइव्ह प्लांटसाठी स्काडा व्ह्यू वापरा.",
        },
      ],
    },
  },
};

export default lesson;
