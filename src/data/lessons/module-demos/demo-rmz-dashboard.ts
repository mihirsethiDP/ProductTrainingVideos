import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-rmz-dashboard`;

/**
 * Demo — RMZ Ariga Eco World 4D (230 KLD), platform tour.  (hidden module-demos)
 *
 * Built from the recording uploaded 2026-12-23 (Content Studio job 6e09b53e,
 * demo_style=overview, no notes). New demo.
 *
 * The recording: Dashboard (Ariga Eco World 4D Summary) — Water Quantity,
 * Treated Water Quality gauges, Energy Consumption, Current Status (tanks,
 * inlet flow, running hours), chart expand / legend toggle / Save Current View
 * → side menu → Inventory (empty) → Insight List → Tickets → one ticket →
 * Task List → ScadaView → the RMZ Ecoworld 230 KLD process diagram → side menu
 * → Ariga Eco World 4D Analytics (water quantity, inlet/outlet quality,
 * biological process health, safety, energy, equipment) → chart menus, the
 * granularity / preset dropdowns and the range picker (Last 6 Months, Weeks).
 *
 * Judgement calls:
 *  - Frames are the recording's native 900px width (not upscaled); the baked
 *    OS cursor is left in place.
 *  - Values are stated as shown, without diagnosing: TSS 11.82 is read against
 *    its < 10 reference; Total Inlet Flow tile reads 0.00 while its chart ends
 *    at 29; Treated Water Tank level reads -35.07; Energy Per KL "Infinity"
 *    on the analytics page; inventory list empty.
 *  - The ScadaView canvas and the process diagram share one step; the
 *    "Last 6 Months / Weeks" picker is the single range step.
 */
const lesson: Lesson = {
  id: 'demo-rmz-dashboard',
  moduleId: 'module-demos',
  lessonNumber: 31,
  estimatedMinutes: 4,
  expiresAt: '2027-01-22', // 30 days after the job's upload (2026-12-23) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    dashboard: `${BASE}/dashboard.jpg`,
    quality: `${BASE}/quality.jpg`,
    energy: `${BASE}/energy.jpg`,
    status: `${BASE}/status.jpg`,
    expand: `${BASE}/expand.jpg`,
    inventory: `${BASE}/inventory.jpg`,
    insights: `${BASE}/insights.jpg`,
    tickets: `${BASE}/tickets.jpg`,
    ticket: `${BASE}/ticket.jpg`,
    tasks: `${BASE}/tasks.jpg`,
    process: `${BASE}/process.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    quantity: `${BASE}/quantity.jpg`,
    wq: `${BASE}/wq.jpg`,
    bio: `${BASE}/bio.jpg`,
    safety: `${BASE}/safety.jpg`,
    range6m: `${BASE}/range6m.jpg`,
  },
  layouts: [
    {
      mode: 'detail', screenshot: 'nav', caption: 'Every page, one menu away',
      spotlight: { top: '9.5%', left: '0%', width: '16.7%', height: '64%' },
    },
    {
      mode: 'detail', screenshot: 'dashboard', caption: 'The controls that drive every page',
      spotlight: { top: '11%', left: '1%', width: '98%', height: '24%' },
    },
    {
      mode: 'detail', screenshot: 'dashboard', caption: 'Water in, last 24 hours',
      spotlight: { top: '44.5%', left: '1.5%', width: '15.5%', height: '34%' },
    },
    {
      mode: 'detail', screenshot: 'quality', caption: 'Treated water against its limits',
      spotlight: { top: '30%', left: '1.5%', width: '64%', height: '34%' },
    },
    {
      mode: 'detail', screenshot: 'energy', caption: 'Energy, in total and per KL',
      spotlight: { top: '21.5%', left: '1.5%', width: '47.5%', height: '69%' },
    },
    {
      mode: 'detail', screenshot: 'status', caption: 'Tanks, flow and running hours',
      spotlight: { top: '17.5%', left: '1.5%', width: '96%', height: '69.5%' },
    },
    {
      mode: 'detail', screenshot: 'expand', caption: 'Any chart, full size',
      spotlight: { top: '11%', left: '4.5%', width: '90.5%', height: '78%' },
    },
    {
      mode: 'detail', screenshot: 'inventory', caption: 'Chemical stock, in one table',
      spotlight: { top: '18.5%', left: '1.5%', width: '96.5%', height: '28%' },
    },
    {
      mode: 'detail', screenshot: 'insights', caption: 'Every alarm, counted',
      spotlight: { top: '42.5%', left: '1.7%', width: '96.5%', height: '13.5%' },
    },
    {
      mode: 'detail', screenshot: 'tickets', caption: 'Tickets, counted and sorted',
      spotlight: { top: '20%', left: '1.5%', width: '96.5%', height: '36%' },
    },
    {
      mode: 'detail', screenshot: 'ticket', caption: 'One ticket, start to finish',
      spotlight: { top: '12%', left: '8.5%', width: '82.5%', height: '76%' },
    },
    {
      mode: 'detail', screenshot: 'tasks', caption: 'Every operator task, filtered',
      spotlight: { top: '19%', left: '1.5%', width: '96%', height: '79%' },
    },
    {
      mode: 'detail', screenshot: 'process', caption: 'The whole plant, live',
      spotlight: { top: '24.5%', left: '1.5%', width: '96%', height: '60%' },
    },
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Analytics: tanks and volumes',
      spotlight: { top: '44%', left: '1.5%', width: '96.5%', height: '56%' },
    },
    {
      mode: 'detail', screenshot: 'quantity', caption: 'Total inlet flow against capacity',
      spotlight: { top: '36.8%', left: '1.8%', width: '58.5%', height: '56%' },
    },
    {
      mode: 'detail', screenshot: 'wq', caption: 'BOD, COD and TSS, charted',
      spotlight: { top: '16.5%', left: '1.8%', width: '96%', height: '56.5%' },
    },
    {
      mode: 'detail', screenshot: 'bio', caption: 'Process health and safety',
      spotlight: { top: '8%', left: '1.5%', width: '46%', height: '92%' },
    },
    {
      mode: 'detail', screenshot: 'safety', caption: 'Energy and equipment',
      spotlight: { top: '8%', left: '1.8%', width: '96%', height: '92%' },
    },
    {
      mode: 'detail', screenshot: 'range6m', caption: 'Any period, any resolution',
      spotlight: { top: '2.5%', left: '11.5%', width: '77%', height: '90%' },
    },
    {
      mode: 'detail', screenshot: 'nav', caption: 'Which page for which job',
      spotlight: { top: '9.5%', left: '0%', width: '16.7%', height: '64%' },
    },
  ],
  content: {
    en:
    {
      title: "RMZ Ariga Eco World 4D,<br><em>your plant, page by page.</em>",
      subtitle:
        "A quick tour of your platform — the dashboard, inventory, insights, tickets, task list, ScadaView and the Ariga Eco World 4D analytics page — and how to move between them.",
      chapter: "Demo · RMZ Ariga Eco World 4D",
      steps: [
        {
          label: "Navigate", title: "Every page, one menu away",
          body: "Everything starts in the <strong>sidebar</strong>. The <strong>menu icon</strong> at the top left opens it: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Insight List</strong>, <strong>Tickets</strong>, <strong>Task List</strong>, <strong>ScadaView – Ariga Eco World 4D</strong> and the site entry <strong>Ariga Eco World 4D</strong>, which opens the plant's analytics. A <strong>search</strong> box sits on top.",
          voice: "Everything starts in the sidebar, behind the menu icon at the top left. It lists the dashboard, inventory, insights, tickets, task list, ScadaView, and your plant, Ariga Eco World 4D, for its analytics.",
        },
        {
          label: "Controls", title: "The controls that drive every page",
          body: "From the sidebar, open <strong>Dashboard</strong>. One bar drives everything: the <strong>Page</strong> selector (here <strong>Ariga Eco World 4D Summary</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> times. Top right: <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>layout</strong> buttons.",
          voice: "From the sidebar, open Dashboard. The page selector, granularity and time range drive every widget. Refresh, download and settings sit top right.",
        },
        {
          label: "Water in", title: "Water in, last 24 hours",
          body: "<strong>Water Quantity</strong> shows <strong>Inlet Water (KL)</strong>: <strong>29.02 KL</strong> came in between 22 Dec 16:04 and 23 Dec 16:04, <strong>down 62%</strong> on the previous window.",
          voice: "Water quantity shows the inlet. Twenty nine point zero two kilolitres came in over the last day, down sixty two percent on the window before.",
        },
        {
          label: "Quality", title: "Treated water against its limits",
          body: "<strong>Treated Water Quality Parameters</strong> are gauges, each against its reference: <strong>COD 36.54</strong> (ref &lt; 50 ppm), <strong>BOD 5.43</strong> (&lt; 10), <strong>TSS 11.82</strong> (&lt; 10) and <strong>pH 8.69</strong> (6.5 – 8.8). Hover a gauge for its tools. COD and BOD sit inside their limits; TSS reads above its limit of 10.",
          voice: "Treated water is shown as gauges against each limit. C O D and B O D are inside their limits, while T S S, at eleven point eight two, is above its limit of ten.",
        },
        {
          label: "Energy", title: "Energy, in total and per KL",
          body: "<strong>Energy Consumption (KW)</strong> charts the climb to <strong>108.27</strong>. Beside it, <strong>Total Energy Consumption</strong> reads <strong>108.27</strong>, <strong>down 7%</strong>, and <strong>Energy Per KL</strong> reads <strong>3.73</strong>.",
          voice: "Energy consumption charts the day's climb to one hundred and eight. Energy per kilolitre reads three point seven three.",
        },
        {
          label: "Status", title: "Tanks, flow and running hours",
          body: "<strong>Current Status</strong>: <strong>Tank Levels (%)</strong> for the <strong>Equalization Tank</strong> (<strong>46.12</strong>), <strong>SBR-1</strong> (<strong>98.42</strong>), <strong>SBR-2</strong> (<strong>29.58</strong>), the <strong>Intermediate Water Tank</strong> (<strong>9.9</strong>) and the <strong>Treated Water Tank</strong> (<strong>−35.07</strong>); <strong>Inlet Flow (KL/hr)</strong>, flat at <strong>0</strong>; and <strong>Equipment Running Hours</strong>, such as <strong>Filter Feed Pump-2</strong> at <strong>5.75</strong>. <strong>Total Inlet Water</strong> and <strong>Tickets History</strong> follow below.",
          voice: "Current status shows every tank level, the inlet flow, and each pump's running hours. Total inlet water and tickets history sit just below.",
        },
        {
          label: "Expand", title: "Any chart, full size",
          body: "Hover a chart for its tools — <strong>download</strong>, <strong>expand</strong>, <strong>Choose chart</strong> (<strong>Table</strong> or <strong>Bar Graph</strong>), <strong>edit</strong> and <strong>info</strong>. Expanded, click a legend entry to hide a line — here only the <strong>Equalization Tank</strong>, ending at <strong>46.12</strong>, is left — and <strong>Reset Zoom</strong> restores the view. Any change brings up <strong>Save Current View</strong>.",
          voice: "Hover any chart to download it, expand it, or switch it to a table or bar graph. Click the legend to hide lines, then save the view.",
        },
        {
          label: "Inventory", title: "Chemical stock, in one table",
          body: "From the sidebar, open <strong>Inventory</strong>. Search items, filter, and read <strong>Name</strong>, <strong>Store Name</strong>, <strong>Category</strong>, <strong>Stock Available</strong> and the <strong>Last</strong>, <strong>Actual</strong> and <strong>Expected Consumption</strong>. In this recording the list shows <strong>0–0 of 0</strong> items.",
          voice: "From the sidebar, open Inventory. It lists each item's stock and its last, actual and expected consumption. In this recording no items are listed yet.",
        },
        {
          label: "Insights", title: "Every alarm, counted",
          body: "From the sidebar, open <strong>Insight List</strong>. <strong>Insights</strong> counts <strong>6821 All Insights</strong>, <strong>05 Open Alarms</strong>, <strong>6816 Closed Alarms</strong> and <strong>00 Achievements</strong>. Filter by type, priority, time or asset, or <strong>Create Insight</strong>. Open items include <em>Any of the Aeration blower is running in manual mode</em> and <em>SBR-2 Feeding or Aeration valve is in Manual mode</em>.",
          voice: "From the sidebar, open Insight List. It counts every insight, open alarms and closed alarms, such as a blower or valve running in manual mode.",
        },
        {
          label: "Tickets", title: "Tickets, counted and sorted",
          body: "From the sidebar, open <strong>Tickets</strong>. <strong>1 Open Ticket</strong> (1 overdue, 1 escalated) and <strong>9 Close Tickets</strong> (5 overdue, 3 escalated), split by Admin, Electrical, Lab, Process, Dp System and Mechanical. The open one: <em>Reactor feed pumps are choking (flow rate below 4m3/hr)</em>. <strong>Create New Ticket</strong> is top right.",
          voice: "From the sidebar, open Tickets. One ticket is open and nine are closed, split by category. The open one reports the reactor feed pumps choking.",
        },
        {
          label: "Ticket", title: "One ticket, start to finish",
          body: "Click a ticket to open it. Tags show <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong> and <strong>Escalation Level 1</strong>; the left shows <strong>Ticket Created</strong> (23/12/2026 11:23 am), <strong>Plant</strong>, <strong>Problem</strong> and <strong>Description</strong>, the right a <strong>History</strong> — the problem arose at 11:23, then the system marked it overdue at 12:23. <strong>Resolve</strong> closes it.",
          voice: "Open a ticket to see its tags, plant, problem and a full history. Here the system marked it overdue an hour after it arose. Resolve closes it.",
        },
        {
          label: "Tasks", title: "Every operator task, filtered",
          body: "From the sidebar, open <strong>Task List</strong>. Search, or filter by <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> and <strong>Completion Status</strong> (here <strong>Pending</strong>). Each row gives the task, plant, <strong>Priority Level</strong> (<strong>High</strong>), skill (<strong>Operator</strong>) and status — like <em>Check SV-30 and DO of SBR tank-1 and SBR tank-2</em> or <em>Remove oil from the top layer of oil and grease chamber</em>. <strong>Add Task</strong> is top right.",
          voice: "From the sidebar, open Task List. Filter by plant, user, skill or status. Each operator task shows its priority, skill and status. Add Task creates a new one.",
        },
        {
          label: "ScadaView", title: "The whole plant, live",
          body: "From the sidebar, open <strong>ScadaView – Ariga Eco World 4D</strong>. A canvas shows the plant tile <strong>RMZ Ecoworld – 230 KLD</strong>; click it for the live process diagram, marked <strong>LIVE</strong>. Pick a date and time and press <strong>Play</strong> to replay, or use <strong>Group Control</strong> and <strong>Unit Processes</strong>. The flow runs through the <strong>Multi Grade Filter</strong>, <strong>Activated Carbon Filter</strong>, <strong>Treated Water Tank</strong>, <strong>Softener</strong> and <strong>UF Water Storage Tank</strong>.",
          voice: "From the sidebar, open ScadaView. Click the plant tile for the live process diagram, from the filters to the treated water tank. Pick a time and press play to replay it.",
        },
        {
          label: "Analytics", title: "Analytics: tanks and volumes",
          body: "From the sidebar, open <strong>Ariga Eco World 4D</strong> → <strong>Ariga Eco World 4D Analytics</strong>. Choose a page in the <strong>Page</strong> selector — until you do, it says no analytics page is configured. <strong>Water Quantity and Availability</strong> shows <strong>Tank Levels (%)</strong>, <strong>Inlet Flow</strong> and <strong>Water Volume in Tanks (KL)</strong>: <strong>Equalization Tank 61.91</strong>, <strong>SBR Tank-1 113.30</strong>, <strong>SBR Tank-2 34.05</strong>.",
          voice: "From the sidebar, open your plant, then its analytics page. Water quantity shows tank levels, inlet flow, and the volume in every tank.",
        },
        {
          label: "Inlet flow", title: "Total inlet flow against capacity",
          body: "<strong>Total Inlet Flow [Plant Capacity – 230 KLD]</strong> climbs from <strong>25</strong> to <strong>29 KL</strong>, while the <strong>Total Inlet Flow (KL)</strong> tile, from the inlet flowmeter, reads <strong>0.00</strong>.",
          voice: "Total inlet flow is charted against the plant's two hundred and thirty K L D capacity, ending at twenty nine kilolitres.",
        },
        {
          label: "Outlet", title: "BOD, COD and TSS, charted",
          body: "<strong>Inlet and Outlet Water Quality</strong> charts <strong>Treated Water BOD</strong> (ref &lt; 10) at <strong>5.38</strong>, <strong>COD</strong> (ref &lt; 50) at <strong>36.97</strong> and <strong>TSS</strong> (ref &lt; 10) at <strong>11.94</strong>. Below, the <strong>Treated Water pH</strong> chart (ref 6.5–8.5) and the <strong>Equalization tank pH</strong> and <strong>TDS</strong> tiles, which show <strong>No Data Available</strong>.",
          voice: "Water quality charts treated BOD, COD and TSS against their references. TSS ends above its limit. The equalization tank tiles have no data.",
        },
        {
          label: "Health", title: "Process health and safety",
          body: "<strong>Biological Process Health</strong> tiles such as <strong>SBR pH</strong> and <strong>Aeration pH</strong> show <strong>No Data Available</strong> here. Under <strong>Safety</strong>, the <strong>Gas Sensor (1 = On)</strong> trace stays flat at <strong>0</strong>.",
          voice: "Biological process health shows no data in this window. Under safety, the gas sensor stays flat at zero.",
        },
        {
          label: "Equipment", title: "Energy and equipment",
          body: "<strong>Energy Consumption (KW)</strong> climbs to <strong>107.89</strong>, and the <strong>Energy Per KL</strong> tile reads <strong>Infinity</strong>. <strong>Equipment Performance and Maintenance</strong> lists <strong>Equipment Running hours (1 = Operating)</strong> — <strong>Reactor Feed Pump-1</strong> <strong>1.05</strong>, <strong>Reactor Feed Pump-2</strong> <strong>0.9</strong> — then one chart per machine group: pumps, blowers, UF feed and backwash, poly dosing, sludge feed pressure, auto-manual and trip status.",
          voice: "Energy climbs to about one hundred and eight. Below, equipment performance shows running hours and a chart for every pump and blower group.",
        },
        {
          label: "Range", title: "Any period, any resolution",
          body: "Click the <strong>time range</strong> to open the picker: <strong>Today</strong>, <strong>Yesterday</strong>, <strong>Last 24 Hours</strong>, <strong>Last 3 / 7 / 10 / 30 Days</strong>, <strong>Last 3 / 6 Months</strong> or <strong>Custom</strong>, a <strong>12 / 24 Hour</strong> clock and <strong>Smart Hours</strong>. Granularity follows the span — <strong>Hours</strong> or <strong>Days</strong>, and <strong>Weeks</strong> or <strong>Months</strong> for <strong>Last 6 Months</strong> (1 Jun – 23 Dec) — then <strong>Apply Selection</strong>.",
          voice: "Open the range picker for a preset or custom dates. Pick hours, days, weeks or months as the granularity, then apply it.",
        },
        {
          label: "Summary", title: "Which page for which job",
          body: "<strong>Dashboard</strong> for the plant at a glance. <strong>Insight List</strong> and <strong>Tickets</strong> for what needs attention. <strong>Task List</strong> for operator work, <strong>Inventory</strong> for stock, <strong>ScadaView</strong> for the live process and <strong>Ariga Eco World 4D Analytics</strong> for detail. All of them start from the <strong>sidebar</strong>.",
          voice: "Dashboard for the plant at a glance, insights and tickets for what needs attention, task list for operators, inventory for stock, ScadaView for live, and analytics for detail. All start in the sidebar.",
        },
      ],
    },
    hi:
    {
      title: "RMZ अरिगा इको वर्ल्ड 4D,<br><em>आपका प्लांट, पेज दर पेज।</em>",
      subtitle:
        "आपके प्लेटफ़ॉर्म का एक त्वरित टूर — डैशबोर्ड, इन्वेंटरी, इनसाइट्स, टिकट, टास्क लिस्ट, स्काडाव्यू और अरिगा इको वर्ल्ड 4D एनालिटिक्स पेज — और उनके बीच जाने का तरीका।",
      chapter: "डेमो · RMZ अरिगा इको वर्ल्ड 4D",
      steps: [
        {
          label: "नेविगेट", title: "हर पेज, एक मेन्यू दूर",
          body: "सब कुछ <strong>साइडबार</strong> से शुरू होता है। ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> उसे खोलता है: <strong>डैशबोर्ड</strong>, <strong>इन्वेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>टिकट</strong>, <strong>टास्क लिस्ट</strong>, <strong>ScadaView – Ariga Eco World 4D</strong> और साइट की एंट्री <strong>Ariga Eco World 4D</strong>, जो प्लांट की एनालिटिक्स खोलती है। ऊपर एक <strong>सर्च</strong> बॉक्स है।",
          voice: "सब कुछ साइडबार से शुरू होता है, ऊपर बाईं ओर के मेन्यू आइकन के पीछे। इसमें डैशबोर्ड, इन्वेंटरी, इनसाइट्स, टिकट, टास्क लिस्ट, स्काडाव्यू और आपका प्लांट अरिगा इको वर्ल्ड 4D है, एनालिटिक्स के लिए।",
        },
        {
          label: "कंट्रोल", title: "वे कंट्रोल जो हर पेज चलाते हैं",
          body: "साइडबार से <strong>डैशबोर्ड</strong> खोलें। एक ही बार सब कुछ चलाता है: <strong>पेज</strong> सेलेक्टर (यहाँ <strong>Ariga Eco World 4D Summary</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>Hours</strong>), प्रीसेट <strong>Last 24 Hours</strong> और <strong>From</strong> / <strong>To</strong> समय। ऊपर दाईं ओर: <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट</strong> बटन।",
          voice: "साइडबार से डैशबोर्ड खोलें। पेज सेलेक्टर, ग्रैन्युलैरिटी और टाइम रेंज हर विजेट को चलाते हैं। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: "पानी अंदर", title: "पिछले 24 घंटे का इनलेट",
          body: "<strong>वॉटर क्वांटिटी</strong> में <strong>इनलेट वॉटर (KL)</strong> दिखता है: 22 दिसंबर 16:04 से 23 दिसंबर 16:04 के बीच <strong>29.02 KL</strong> आया, पिछली विंडो से <strong>62% कम</strong>।",
          voice: "वॉटर क्वांटिटी इनलेट दिखाती है। पिछले एक दिन में उनतीस दशमलव शून्य दो किलोलीटर पानी आया, पिछली विंडो से बासठ प्रतिशत कम।",
        },
        {
          label: "गुणवत्ता", title: "ट्रीटेड वॉटर, सीमा के सामने",
          body: "<strong>ट्रीटेड वॉटर क्वालिटी पैरामीटर</strong> गेज के रूप में हैं, हर एक अपने रेफ़रेंस के सामने: <strong>COD 36.54</strong> (रेफ़ &lt; 50 ppm), <strong>BOD 5.43</strong> (&lt; 10), <strong>TSS 11.82</strong> (&lt; 10) और <strong>pH 8.69</strong> (6.5 – 8.8)। COD और BOD सीमा के अंदर हैं; TSS अपनी सीमा 10 से ऊपर है।",
          voice: "ट्रीटेड वॉटर गेज के रूप में हर सीमा के सामने दिखता है। C O D और B O D सीमा के अंदर हैं, जबकि T S S, ग्यारह दशमलव आठ दो, दस की सीमा से ऊपर है।",
        },
        {
          label: "ऊर्जा", title: "ऊर्जा, कुल और प्रति KL",
          body: "<strong>एनर्जी कंज़म्पशन (KW)</strong> <strong>108.27</strong> तक की चढ़ाई दिखाता है। उसके पास <strong>टोटल एनर्जी कंज़म्पशन</strong> <strong>108.27</strong> है, <strong>7% कम</strong>, और <strong>एनर्जी प्रति KL</strong> <strong>3.73</strong> है।",
          voice: "एनर्जी कंज़म्पशन दिन की एक सौ आठ तक की चढ़ाई दिखाता है। प्रति किलोलीटर ऊर्जा तीन दशमलव सात तीन है।",
        },
        {
          label: "स्थिति", title: "टैंक, फ़्लो और रनिंग आवर्स",
          body: "<strong>करंट स्टेटस</strong>: <strong>टैंक लेवल (%)</strong> — <strong>इक्वलाइज़ेशन टैंक</strong> (<strong>46.12</strong>), <strong>SBR-1</strong> (<strong>98.42</strong>), <strong>SBR-2</strong> (<strong>29.58</strong>), <strong>इंटरमीडिएट वॉटर टैंक</strong> (<strong>9.9</strong>) और <strong>ट्रीटेड वॉटर टैंक</strong> (<strong>−35.07</strong>); <strong>इनलेट फ़्लो (KL/hr)</strong>, <strong>0</strong> पर सपाट; और <strong>इक्विपमेंट रनिंग आवर्स</strong>, जैसे <strong>Filter Feed Pump-2</strong> <strong>5.75</strong> पर। नीचे <strong>टोटल इनलेट वॉटर</strong> और <strong>टिकट हिस्ट्री</strong> हैं।",
          voice: "करंट स्टेटस हर टैंक का लेवल, इनलेट फ़्लो और हर पंप के रनिंग आवर्स दिखाता है। टोटल इनलेट वॉटर और टिकट हिस्ट्री ठीक नीचे हैं।",
        },
        {
          label: "बड़ा करें", title: "कोई भी चार्ट, पूरे आकार में",
          body: "चार्ट पर होवर करें, उसके टूल के लिए — <strong>डाउनलोड</strong>, <strong>एक्सपैंड</strong>, <strong>चार्ट चुनें</strong> (<strong>टेबल</strong> या <strong>बार ग्राफ़</strong>), <strong>एडिट</strong> और <strong>इन्फ़ो</strong>। बड़ा करने पर लेजेंड की एंट्री क्लिक कर लाइन छिपाएँ — यहाँ सिर्फ़ <strong>इक्वलाइज़ेशन टैंक</strong>, <strong>46.12</strong> पर, बचा है — और <strong>Reset Zoom</strong> व्यू लौटाता है। कोई भी बदलाव <strong>Save Current View</strong> लाता है।",
          voice: "किसी भी चार्ट पर होवर कर उसे डाउनलोड करें, बड़ा करें, या टेबल या बार ग्राफ़ में बदलें। लेजेंड क्लिक कर लाइनें छिपाएँ, फिर व्यू सेव करें।",
        },
        {
          label: "इन्वेंटरी", title: "केमिकल स्टॉक, एक टेबल में",
          body: "साइडबार से <strong>इन्वेंटरी</strong> खोलें। आइटम खोजें, फ़िल्टर करें, और <strong>नाम</strong>, <strong>स्टोर नाम</strong>, <strong>कैटेगरी</strong>, <strong>उपलब्ध स्टॉक</strong> तथा <strong>पिछली</strong>, <strong>वास्तविक</strong> और <strong>अपेक्षित खपत</strong> पढ़ें। इस रिकॉर्डिंग में सूची <strong>0–0 of 0</strong> आइटम दिखाती है।",
          voice: "साइडबार से इन्वेंटरी खोलें। यह हर आइटम का स्टॉक और उसकी पिछली, वास्तविक और अपेक्षित खपत दिखाती है। इस रिकॉर्डिंग में अभी कोई आइटम नहीं है।",
        },
        {
          label: "इनसाइट्स", title: "हर अलार्म, गिना हुआ",
          body: "साइडबार से <strong>इनसाइट लिस्ट</strong> खोलें। <strong>इनसाइट्स</strong> गिनता है <strong>6821 सभी इनसाइट्स</strong>, <strong>05 ओपन अलार्म</strong>, <strong>6816 क्लोज़्ड अलार्म</strong> और <strong>00 अचीवमेंट्स</strong>। टाइप, प्राथमिकता, समय या एसेट से फ़िल्टर करें, या <strong>Create Insight</strong>। खुले आइटम में <em>Any of the Aeration blower is running in manual mode</em> और <em>SBR-2 Feeding or Aeration valve is in Manual mode</em> हैं।",
          voice: "साइडबार से इनसाइट लिस्ट खोलें। यह हर इनसाइट, खुले अलार्म और बंद अलार्म गिनती है, जैसे मैनुअल मोड में चलता ब्लोअर या वाल्व।",
        },
        {
          label: "टिकट", title: "टिकट, गिने और छाँटे हुए",
          body: "साइडबार से <strong>टिकट</strong> खोलें। <strong>1 ओपन टिकट</strong> (1 ओवरड्यू, 1 एस्केलेटेड) और <strong>9 क्लोज़्ड टिकट</strong> (5 ओवरड्यू, 3 एस्केलेटेड), Admin, Electrical, Lab, Process, Dp System और Mechanical में बँटे। खुला टिकट: <em>Reactor feed pumps are choking (flow rate below 4m3/hr)</em>। <strong>Create New Ticket</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टिकट खोलें। एक टिकट खुला है और नौ बंद, श्रेणी के अनुसार बँटे। खुला टिकट रिएक्टर फ़ीड पंप के चोक होने की रिपोर्ट करता है।",
        },
        {
          label: "टिकट", title: "एक टिकट, शुरू से अंत तक",
          body: "टिकट पर क्लिक कर उसे खोलें। टैग हैं <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong> और <strong>Escalation Level 1</strong>; बाईं ओर <strong>टिकट बना</strong> (23/12/2026 11:23 am), <strong>प्लांट</strong>, <strong>समस्या</strong> और <strong>विवरण</strong>, दाईं ओर <strong>हिस्ट्री</strong> — समस्या 11:23 पर शुरू हुई, फिर सिस्टम ने 12:23 पर इसे ओवरड्यू किया। <strong>Resolve</strong> उसे बंद करता है।",
          voice: "टिकट खोलें तो उसके टैग, प्लांट, समस्या और पूरी हिस्ट्री दिखती है। यहाँ सिस्टम ने शुरू होने के एक घंटे बाद इसे ओवरड्यू किया। रिज़ॉल्व उसे बंद करता है।",
        },
        {
          label: "टास्क", title: "हर ऑपरेटर टास्क, छना हुआ",
          body: "साइडबार से <strong>टास्क लिस्ट</strong> खोलें। खोजें, या <strong>प्लांट</strong>, <strong>यूज़र</strong>, <strong>स्किल</strong> और <strong>कंप्लीशन स्टेटस</strong> (यहाँ <strong>Pending</strong>) से फ़िल्टर करें। हर पंक्ति में टास्क, प्लांट, <strong>प्रायोरिटी लेवल</strong> (<strong>High</strong>), स्किल (<strong>Operator</strong>) और स्टेटस है — जैसे <em>Check SV-30 and DO of SBR tank-1 and SBR tank-2</em> या <em>Remove oil from the top layer of oil and grease chamber</em>। <strong>Add Task</strong> ऊपर दाईं ओर है।",
          voice: "साइडबार से टास्क लिस्ट खोलें। प्लांट, यूज़र, स्किल या स्टेटस से फ़िल्टर करें। हर ऑपरेटर टास्क अपनी प्राथमिकता, स्किल और स्टेटस दिखाता है। ऐड टास्क नया बनाता है।",
        },
        {
          label: "स्काडाव्यू", title: "पूरा प्लांट, लाइव",
          body: "साइडबार से <strong>ScadaView – Ariga Eco World 4D</strong> खोलें। कैनवास पर प्लांट टाइल <strong>RMZ Ecoworld – 230 KLD</strong> दिखती है; लाइव प्रोसेस डायग्राम के लिए उस पर क्लिक करें, जिस पर <strong>LIVE</strong> लिखा है। तारीख और समय चुनकर <strong>प्ले</strong> दबाएँ, या <strong>Group Control</strong> और <strong>Unit Processes</strong> इस्तेमाल करें। फ़्लो <strong>मल्टी ग्रेड फ़िल्टर</strong>, <strong>एक्टिवेटेड कार्बन फ़िल्टर</strong>, <strong>ट्रीटेड वॉटर टैंक</strong>, <strong>सॉफ़्टनर</strong> और <strong>UF वॉटर स्टोरेज टैंक</strong> से गुज़रता है।",
          voice: "साइडबार से स्काडाव्यू खोलें। लाइव प्रोसेस डायग्राम के लिए प्लांट टाइल पर क्लिक करें, फ़िल्टर से ट्रीटेड वॉटर टैंक तक। समय चुनकर प्ले दबाएँ, दोबारा देखने के लिए।",
        },
        {
          label: "एनालिटिक्स", title: "एनालिटिक्स: टैंक और वॉल्यूम",
          body: "साइडबार से <strong>Ariga Eco World 4D</strong> → <strong>Ariga Eco World 4D Analytics</strong> खोलें। <strong>पेज</strong> सेलेक्टर में एक पेज चुनें — जब तक नहीं चुनते, लिखा आता है कि कोई एनालिटिक्स पेज कॉन्फ़िगर नहीं है। <strong>वॉटर क्वांटिटी एंड अवेलेबिलिटी</strong> में <strong>टैंक लेवल (%)</strong>, <strong>इनलेट फ़्लो</strong> और <strong>वॉटर वॉल्यूम इन टैंक्स (KL)</strong> हैं: <strong>इक्वलाइज़ेशन टैंक 61.91</strong>, <strong>SBR टैंक-1 113.30</strong>, <strong>SBR टैंक-2 34.05</strong>।",
          voice: "साइडबार से अपना प्लांट खोलें, फिर उसका एनालिटिक्स पेज। वॉटर क्वांटिटी टैंक लेवल, इनलेट फ़्लो और हर टैंक का वॉल्यूम दिखाती है।",
        },
        {
          label: "इनलेट फ़्लो", title: "प्लांट क्षमता के सामने कुल इनलेट फ़्लो",
          body: "<strong>टोटल इनलेट फ़्लो [प्लांट कैपेसिटी – 230 KLD]</strong> <strong>25</strong> से <strong>29 KL</strong> तक चढ़ता है, जबकि इनलेट फ़्लोमीटर की <strong>टोटल इनलेट फ़्लो (KL)</strong> टाइल <strong>0.00</strong> दिखाती है।",
          voice: "टोटल इनलेट फ़्लो प्लांट की दो सौ तीस K L D क्षमता के सामने चार्ट है, और उनतीस किलोलीटर पर खत्म होता है।",
        },
        {
          label: "आउटलेट", title: "BOD, COD और TSS, चार्ट में",
          body: "<strong>इनलेट और आउटलेट वॉटर क्वालिटी</strong> में <strong>ट्रीटेड वॉटर BOD</strong> (रेफ़ &lt; 10) <strong>5.38</strong> पर, <strong>COD</strong> (रेफ़ &lt; 50) <strong>36.97</strong> पर और <strong>TSS</strong> (रेफ़ &lt; 10) <strong>11.94</strong> पर है। नीचे <strong>ट्रीटेड वॉटर pH</strong> चार्ट (रेफ़ 6.5–8.5) और <strong>इक्वलाइज़ेशन टैंक pH</strong> व <strong>TDS</strong> टाइलें हैं, जो <strong>No Data Available</strong> दिखाती हैं।",
          voice: "वॉटर क्वालिटी ट्रीटेड BOD, COD और TSS को उनके रेफ़रेंस के सामने चार्ट करती है। TSS अपनी सीमा से ऊपर खत्म होता है। इक्वलाइज़ेशन टैंक की टाइलों में डेटा नहीं है।",
        },
        {
          label: "सेहत", title: "प्रोसेस हेल्थ और सुरक्षा",
          body: "<strong>बायोलॉजिकल प्रोसेस हेल्थ</strong> की टाइलें, जैसे <strong>SBR pH</strong> और <strong>Aeration pH</strong>, यहाँ <strong>No Data Available</strong> दिखाती हैं। <strong>सेफ़्टी</strong> के तहत <strong>गैस सेंसर (1 = On)</strong> की लाइन <strong>0</strong> पर सपाट रहती है।",
          voice: "बायोलॉजिकल प्रोसेस हेल्थ में इस विंडो में डेटा नहीं है। सेफ़्टी में गैस सेंसर शून्य पर सपाट रहता है।",
        },
        {
          label: "इक्विपमेंट", title: "ऊर्जा और इक्विपमेंट",
          body: "<strong>एनर्जी कंज़म्पशन (KW)</strong> <strong>107.89</strong> तक चढ़ता है, और <strong>एनर्जी प्रति KL</strong> टाइल <strong>Infinity</strong> दिखाती है। <strong>इक्विपमेंट परफ़ॉर्मेंस एंड मेंटेनेंस</strong> में <strong>इक्विपमेंट रनिंग आवर्स (1 = Operating)</strong> हैं — <strong>Reactor Feed Pump-1</strong> <strong>1.05</strong>, <strong>Reactor Feed Pump-2</strong> <strong>0.9</strong> — फिर हर मशीन समूह का एक चार्ट: पंप, ब्लोअर, UF फ़ीड और बैकवॉश, पॉली डोज़िंग, स्लज फ़ीड प्रेशर, ऑटो-मैनुअल और ट्रिप स्टेटस।",
          voice: "ऊर्जा लगभग एक सौ आठ तक चढ़ती है। नीचे इक्विपमेंट परफ़ॉर्मेंस रनिंग आवर्स और हर पंप व ब्लोअर समूह का चार्ट दिखाता है।",
        },
        {
          label: "रेंज", title: "कोई भी अवधि, कोई भी रिज़ॉल्यूशन",
          body: "<strong>टाइम रेंज</strong> पर क्लिक कर पिकर खोलें: <strong>Today</strong>, <strong>Yesterday</strong>, <strong>Last 24 Hours</strong>, <strong>Last 3 / 7 / 10 / 30 Days</strong>, <strong>Last 3 / 6 Months</strong> या <strong>Custom</strong>, <strong>12 / 24 Hour</strong> घड़ी और <strong>Smart Hours</strong>। ग्रैन्युलैरिटी अवधि के साथ बदलती है — <strong>Hours</strong> या <strong>Days</strong>, और <strong>Last 6 Months</strong> (1 जून – 23 दिसंबर) के लिए <strong>Weeks</strong> या <strong>Months</strong> — फिर <strong>Apply Selection</strong>।",
          voice: "रेंज पिकर खोलकर प्रीसेट या कस्टम तारीखें चुनें। ग्रैन्युलैरिटी में घंटे, दिन, सप्ताह या महीने चुनें, फिर अप्लाई करें।",
        },
        {
          label: "सारांश", title: "कौन सा पेज किस काम के लिए",
          body: "प्लांट की एक नज़र के लिए <strong>डैशबोर्ड</strong>। ध्यान माँगने वाली चीज़ों के लिए <strong>इनसाइट लिस्ट</strong> और <strong>टिकट</strong>। ऑपरेटर के काम के लिए <strong>टास्क लिस्ट</strong>, स्टॉक के लिए <strong>इन्वेंटरी</strong>, लाइव प्रोसेस के लिए <strong>स्काडाव्यू</strong> और विस्तार के लिए <strong>Ariga Eco World 4D Analytics</strong>। सब कुछ <strong>साइडबार</strong> से शुरू होता है।",
          voice: "प्लांट की एक नज़र के लिए डैशबोर्ड, ध्यान माँगने वाली चीज़ों के लिए इनसाइट्स और टिकट, ऑपरेटर के लिए टास्क लिस्ट, स्टॉक के लिए इन्वेंटरी, लाइव के लिए स्काडाव्यू और विस्तार के लिए एनालिटिक्स। सब साइडबार से शुरू होता है।",
        },
      ],
    },
    ta:
    {
      title: "RMZ அரிகா எகோ வேர்ல்ட் 4D,<br><em>உங்கள் ஆலை, பக்கம் பக்கமாக.</em>",
      subtitle:
        "உங்கள் தளத்தின் விரைவான சுற்றுப்பயணம் — டாஷ்போர்டு, இன்வென்டரி, இன்சைட்ஸ், டிக்கெட்டுகள், டாஸ்க் லிஸ்ட், ScadaView மற்றும் அரிகா எகோ வேர்ல்ட் 4D அனலிட்டிக்ஸ் பக்கம் — அவற்றுக்கிடையே செல்வது எப்படி.",
      chapter: "டெமோ · RMZ அரிகா எகோ வேர்ல்ட் 4D",
      steps: [
        {
          label: "வழிசெலுத்து", title: "ஒவ்வொரு பக்கமும், ஒரு மெனு தூரத்தில்",
          body: "எல்லாம் <strong>சைட்பாரில்</strong> தொடங்குகிறது. மேலே இடதுபுறத்தில் உள்ள <strong>மெனு ஐகான்</strong> அதைத் திறக்கும்: <strong>டாஷ்போர்டு</strong>, <strong>இன்வென்டரி</strong>, <strong>இன்சைட் லிஸ்ட்</strong>, <strong>டிக்கெட்டுகள்</strong>, <strong>டாஸ்க் லிஸ்ட்</strong>, <strong>ScadaView – Ariga Eco World 4D</strong> மற்றும் தள உள்ளீடு <strong>Ariga Eco World 4D</strong>, இது ஆலையின் அனலிட்டிக்ஸைத் திறக்கும். மேலே ஒரு <strong>தேடல்</strong> பெட்டி உள்ளது.",
          voice: "எல்லாம் சைட்பாரில் தொடங்குகிறது, மேலே இடதுபுறத்தில் உள்ள மெனு ஐகானுக்குப் பின்னால். அதில் டாஷ்போர்டு, இன்வென்டரி, இன்சைட்ஸ், டிக்கெட்டுகள், டாஸ்க் லிஸ்ட், ScadaView மற்றும் உங்கள் ஆலை அரிகா எகோ வேர்ல்ட் 4D உள்ளன.",
        },
        {
          label: "கட்டுப்பாடுகள்", title: "ஒவ்வொரு பக்கத்தையும் இயக்கும் கட்டுப்பாடுகள்",
          body: "சைட்பாரில் இருந்து <strong>டாஷ்போர்டு</strong> திறக்கவும். ஒரே பார் எல்லாவற்றையும் இயக்குகிறது: <strong>Page</strong> தேர்வி (இங்கே <strong>Ariga Eco World 4D Summary</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), முன்னமைவு <strong>Last 24 Hours</strong> மற்றும் <strong>From</strong> / <strong>To</strong> நேரங்கள். மேலே வலதுபுறம்: <strong>ரெஃப்ரெஷ்</strong>, <strong>டவுன்லோடு</strong>, <strong>செட்டிங்ஸ்</strong> மற்றும் <strong>லேஅவுட்</strong> பொத்தான்கள்.",
          voice: "சைட்பாரில் இருந்து டாஷ்போர்டு திறக்கவும். பக்கத் தேர்வி, கிரானுலாரிட்டி மற்றும் நேர வரம்பு ஒவ்வொரு விட்ஜெட்டையும் இயக்குகின்றன. ரெஃப்ரெஷ், டவுன்லோடு, செட்டிங்ஸ் மேலே வலதுபுறம் உள்ளன.",
        },
        {
          label: "உள்வரும் நீர்", title: "கடந்த 24 மணி நேரத்தின் உள்வரவு",
          body: "<strong>வாட்டர் குவாண்டிட்டி</strong> <strong>Inlet Water (KL)</strong> காட்டுகிறது: 22 டிசம்பர் 16:04 முதல் 23 டிசம்பர் 16:04 வரை <strong>29.02 KL</strong> வந்தது, முந்தைய சாளரத்தை விட <strong>62% குறைவு</strong>.",
          voice: "வாட்டர் குவாண்டிட்டி உள்வரவைக் காட்டுகிறது. கடந்த ஒரு நாளில் இருபத்தொன்பது புள்ளி பூஜ்யம் இரண்டு கிலோலிட்டர் வந்தது, முந்தையதை விட அறுபத்திரண்டு சதவீதம் குறைவு.",
        },
        {
          label: "தரம்", title: "சுத்திகரிக்கப்பட்ட நீர், வரம்புக்கு எதிராக",
          body: "<strong>Treated Water Quality Parameters</strong> கேஜ்களாக உள்ளன, ஒவ்வொன்றும் அதன் குறிப்புக்கு எதிராக: <strong>COD 36.54</strong> (ref &lt; 50 ppm), <strong>BOD 5.43</strong> (&lt; 10), <strong>TSS 11.82</strong> (&lt; 10) மற்றும் <strong>pH 8.69</strong> (6.5 – 8.8). COD மற்றும் BOD வரம்புக்குள் உள்ளன; TSS அதன் வரம்பு 10 ஐ விட அதிகம்.",
          voice: "சுத்திகரிக்கப்பட்ட நீர் ஒவ்வொரு வரம்புக்கும் எதிராக கேஜ்களாகக் காட்டப்படுகிறது. C O D மற்றும் B O D வரம்புக்குள் உள்ளன, ஆனால் T S S, பதினொன்று புள்ளி எட்டு இரண்டு, பத்து என்ற வரம்பை விட அதிகம்.",
        },
        {
          label: "ஆற்றல்", title: "ஆற்றல், மொத்தமாகவும் ஒரு KL க்கும்",
          body: "<strong>Energy Consumption (KW)</strong> <strong>108.27</strong> வரை ஏறுவதை வரைபடமாகக் காட்டுகிறது. அருகில் <strong>Total Energy Consumption</strong> <strong>108.27</strong>, <strong>7% குறைவு</strong>, மற்றும் <strong>Energy Per KL</strong> <strong>3.73</strong>.",
          voice: "எனர்ஜி கன்சம்ஷன் அன்றைய ஏற்றத்தை நூற்று எட்டு வரை காட்டுகிறது. ஒரு கிலோலிட்டருக்கான ஆற்றல் மூன்று புள்ளி ஏழு மூன்று.",
        },
        {
          label: "நிலை", title: "டேங்குகள், ஓட்டம், இயக்க நேரம்",
          body: "<strong>Current Status</strong>: <strong>Tank Levels (%)</strong> — <strong>Equalization Tank</strong> (<strong>46.12</strong>), <strong>SBR-1</strong> (<strong>98.42</strong>), <strong>SBR-2</strong> (<strong>29.58</strong>), <strong>Intermediate Water Tank</strong> (<strong>9.9</strong>) மற்றும் <strong>Treated Water Tank</strong> (<strong>−35.07</strong>); <strong>Inlet Flow (KL/hr)</strong>, <strong>0</strong> இல் சமமாக; மற்றும் <strong>Equipment Running Hours</strong>, எ.கா. <strong>Filter Feed Pump-2</strong> <strong>5.75</strong>. கீழே <strong>Total Inlet Water</strong> மற்றும் <strong>Tickets History</strong>.",
          voice: "கரண்ட் ஸ்டேட்டஸ் ஒவ்வொரு டேங்கின் அளவு, உள்வரும் ஓட்டம் மற்றும் ஒவ்வொரு பம்பின் இயக்க நேரத்தையும் காட்டுகிறது. டோட்டல் இன்லெட் வாட்டர் மற்றும் டிக்கெட் ஹிஸ்டரி கீழே உள்ளன.",
        },
        {
          label: "பெரிதாக்கு", title: "எந்த வரைபடமும், முழு அளவில்",
          body: "வரைபடத்தின் மேல் வட்டமிட்டு அதன் கருவிகளைப் பாருங்கள் — <strong>டவுன்லோடு</strong>, <strong>எக்ஸ்பாண்ட்</strong>, <strong>Choose chart</strong> (<strong>Table</strong> அல்லது <strong>Bar Graph</strong>), <strong>எடிட்</strong> மற்றும் <strong>இன்ஃபோ</strong>. பெரிதாக்கியபின் லெஜெண்ட் உள்ளீட்டை கிளிக் செய்து கோட்டை மறைக்கலாம் — இங்கே <strong>Equalization Tank</strong> மட்டும், <strong>46.12</strong> இல் முடிகிறது — <strong>Reset Zoom</strong> காட்சியை மீட்கும். எந்த மாற்றமும் <strong>Save Current View</strong> ஐக் கொண்டு வரும்.",
          voice: "எந்த வரைபடத்தின் மேலும் வட்டமிட்டு அதை டவுன்லோடு செய்யலாம், பெரிதாக்கலாம், அல்லது டேபிள் அல்லது பார் வரைபடமாக மாற்றலாம். லெஜெண்டை கிளிக் செய்து கோடுகளை மறைத்து, பின் காட்சியைச் சேமிக்கவும்.",
        },
        {
          label: "இன்வென்டரி", title: "ரசாயன இருப்பு, ஒரே அட்டவணையில்",
          body: "சைட்பாரில் இருந்து <strong>இன்வென்டரி</strong> திறக்கவும். பொருட்களைத் தேடலாம், வடிகட்டலாம், மற்றும் <strong>Name</strong>, <strong>Store Name</strong>, <strong>Category</strong>, <strong>Stock Available</strong> மற்றும் <strong>Last</strong>, <strong>Actual</strong>, <strong>Expected Consumption</strong> படிக்கலாம். இந்தப் பதிவில் பட்டியல் <strong>0–0 of 0</strong> பொருட்களைக் காட்டுகிறது.",
          voice: "சைட்பாரில் இருந்து இன்வென்டரி திறக்கவும். ஒவ்வொரு பொருளின் இருப்பையும் அதன் கடைசி, உண்மையான, எதிர்பார்த்த பயன்பாட்டையும் காட்டுகிறது. இந்தப் பதிவில் இன்னும் பொருட்கள் இல்லை.",
        },
        {
          label: "இன்சைட்ஸ்", title: "ஒவ்வொரு அலாரமும், எண்ணப்பட்டு",
          body: "சைட்பாரில் இருந்து <strong>இன்சைட் லிஸ்ட்</strong> திறக்கவும். <strong>Insights</strong> எண்ணுகிறது <strong>6821 All Insights</strong>, <strong>05 Open Alarms</strong>, <strong>6816 Closed Alarms</strong> மற்றும் <strong>00 Achievements</strong>. வகை, முன்னுரிமை, நேரம் அல்லது சொத்து மூலம் வடிகட்டலாம், அல்லது <strong>Create Insight</strong>. திறந்தவற்றில் <em>Any of the Aeration blower is running in manual mode</em> மற்றும் <em>SBR-2 Feeding or Aeration valve is in Manual mode</em> உள்ளன.",
          voice: "சைட்பாரில் இருந்து இன்சைட் லிஸ்ட் திறக்கவும். ஒவ்வொரு இன்சைட், திறந்த அலாரம், மூடிய அலாரத்தையும் எண்ணுகிறது, எ.கா. மேனுவல் மோடில் ஓடும் ப்ளோயர் அல்லது வால்வு.",
        },
        {
          label: "டிக்கெட்", title: "டிக்கெட்டுகள், எண்ணி வகைப்படுத்தி",
          body: "சைட்பாரில் இருந்து <strong>டிக்கெட்டுகள்</strong> திறக்கவும். <strong>1 Open Ticket</strong> (1 overdue, 1 escalated) மற்றும் <strong>9 Close Tickets</strong> (5 overdue, 3 escalated), Admin, Electrical, Lab, Process, Dp System, Mechanical என பிரிக்கப்பட்டு. திறந்த டிக்கெட்: <em>Reactor feed pumps are choking (flow rate below 4m3/hr)</em>. <strong>Create New Ticket</strong> மேலே வலதுபுறம்.",
          voice: "சைட்பாரில் இருந்து டிக்கெட்டுகள் திறக்கவும். ஒரு டிக்கெட் திறந்துள்ளது, ஒன்பது மூடப்பட்டவை, வகை வாரியாக. திறந்த டிக்கெட் ரியாக்டர் ஃபீட் பம்புகள் அடைபடுவதைப் பற்றியது.",
        },
        {
          label: "டிக்கெட்", title: "ஒரு டிக்கெட், தொடக்கம் முதல் முடிவு வரை",
          body: "டிக்கெட்டை கிளிக் செய்து திறக்கவும். குறிச்சொற்கள் <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong>, <strong>Escalation Level 1</strong>; இடதுபுறம் <strong>Ticket Created</strong> (23/12/2026 11:23 am), <strong>Plant</strong>, <strong>Problem</strong>, <strong>Description</strong>, வலதுபுறம் <strong>History</strong> — பிரச்சினை 11:23 க்கு தொடங்கியது, பின் சிஸ்டம் 12:23 க்கு overdue எனக் குறித்தது. <strong>Resolve</strong> அதை மூடும்.",
          voice: "டிக்கெட்டைத் திறந்தால் அதன் குறிச்சொற்கள், ஆலை, பிரச்சினை மற்றும் முழு வரலாறும் தெரியும். இங்கே தொடங்கி ஒரு மணி நேரத்தில் சிஸ்டம் overdue எனக் குறித்தது. ரிசால்வ் அதை மூடும்.",
        },
        {
          label: "பணிகள்", title: "ஒவ்வொரு ஆபரேட்டர் பணியும், வடிகட்டி",
          body: "சைட்பாரில் இருந்து <strong>டாஸ்க் லிஸ்ட்</strong> திறக்கவும். தேடலாம், அல்லது <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong>, <strong>Completion Status</strong> (இங்கே <strong>Pending</strong>) மூலம் வடிகட்டலாம். ஒவ்வொரு வரியிலும் பணி, ஆலை, <strong>Priority Level</strong> (<strong>High</strong>), திறன் (<strong>Operator</strong>) மற்றும் நிலை — <em>Check SV-30 and DO of SBR tank-1 and SBR tank-2</em> அல்லது <em>Remove oil from the top layer of oil and grease chamber</em> போல. <strong>Add Task</strong> மேலே வலதுபுறம்.",
          voice: "சைட்பாரில் இருந்து டாஸ்க் லிஸ்ட் திறக்கவும். ஆலை, பயனர், திறன் அல்லது நிலை மூலம் வடிகட்டவும். ஒவ்வொரு ஆபரேட்டர் பணியும் அதன் முன்னுரிமை, திறன், நிலையைக் காட்டும். ஆட் டாஸ்க் புதியதை உருவாக்கும்.",
        },
        {
          label: "ScadaView", title: "முழு ஆலையும், நேரலையில்",
          body: "சைட்பாரில் இருந்து <strong>ScadaView – Ariga Eco World 4D</strong> திறக்கவும். கேன்வாஸில் ஆலை டைல் <strong>RMZ Ecoworld – 230 KLD</strong> தெரிகிறது; நேரலை செயல்முறை வரைபடத்திற்கு அதை கிளிக் செய்யவும், அதில் <strong>LIVE</strong> என்று உள்ளது. தேதி, நேரம் தேர்ந்து <strong>Play</strong> அழுத்தி மீண்டும் பார்க்கலாம், அல்லது <strong>Group Control</strong>, <strong>Unit Processes</strong> பயன்படுத்தலாம். ஓட்டம் <strong>Multi Grade Filter</strong>, <strong>Activated Carbon Filter</strong>, <strong>Treated Water Tank</strong>, <strong>Softener</strong>, <strong>UF Water Storage Tank</strong> வழியாகச் செல்கிறது.",
          voice: "சைட்பாரில் இருந்து ScadaView திறக்கவும். நேரலை செயல்முறை வரைபடத்திற்கு ஆலை டைலை கிளிக் செய்யவும், வடிகட்டிகள் முதல் சுத்திகரிக்கப்பட்ட நீர் டேங்க் வரை. நேரம் தேர்ந்து ப்ளே அழுத்தி மீண்டும் பார்க்கலாம்.",
        },
        {
          label: "அனலிட்டிக்ஸ்", title: "அனலிட்டிக்ஸ்: டேங்குகளும் அளவுகளும்",
          body: "சைட்பாரில் இருந்து <strong>Ariga Eco World 4D</strong> → <strong>Ariga Eco World 4D Analytics</strong> திறக்கவும். <strong>Page</strong> தேர்வியில் ஒரு பக்கத்தைத் தேர்ந்தெடுக்கவும் — தேர்வு செய்யும் வரை அனலிட்டிக்ஸ் பக்கம் கட்டமைக்கப்படவில்லை என்று காட்டும். <strong>Water Quantity and Availability</strong> இல் <strong>Tank Levels (%)</strong>, <strong>Inlet Flow</strong> மற்றும் <strong>Water Volume in Tanks (KL)</strong>: <strong>Equalization Tank 61.91</strong>, <strong>SBR Tank-1 113.30</strong>, <strong>SBR Tank-2 34.05</strong>.",
          voice: "சைட்பாரில் இருந்து உங்கள் ஆலையைத் திறந்து, பிறகு அதன் அனலிட்டிக்ஸ் பக்கம். வாட்டர் குவாண்டிட்டி டேங்க் அளவுகள், உள்வரும் ஓட்டம் மற்றும் ஒவ்வொரு டேங்கின் கொள்ளளவையும் காட்டுகிறது.",
        },
        {
          label: "உள்வரும் ஓட்டம்", title: "கொள்ளளவுக்கு எதிராக மொத்த உள்வரவு",
          body: "<strong>Total Inlet Flow [Plant Capacity – 230 KLD]</strong> <strong>25</strong> இலிருந்து <strong>29 KL</strong> வரை ஏறுகிறது, ஆனால் இன்லெட் ஃப்ளோமீட்டரின் <strong>Total Inlet Flow (KL)</strong> டைல் <strong>0.00</strong> எனக் காட்டுகிறது.",
          voice: "டோட்டல் இன்லெட் ஃப்ளோ ஆலையின் இருநூற்று முப்பது K L D கொள்ளளவுக்கு எதிராக வரையப்பட்டு, இருபத்தொன்பது கிலோலிட்டரில் முடிகிறது.",
        },
        {
          label: "வெளியீடு", title: "BOD, COD, TSS, வரைபடமாக",
          body: "<strong>Inlet and Outlet Water Quality</strong> இல் <strong>Treated Water BOD</strong> (ref &lt; 10) <strong>5.38</strong>, <strong>COD</strong> (ref &lt; 50) <strong>36.97</strong>, <strong>TSS</strong> (ref &lt; 10) <strong>11.94</strong>. கீழே <strong>Treated Water pH</strong> வரைபடம் (ref 6.5–8.5) மற்றும் <strong>Equalization tank pH</strong>, <strong>TDS</strong> டைல்கள், அவை <strong>No Data Available</strong> என்று காட்டுகின்றன.",
          voice: "வாட்டர் குவாலிட்டி சுத்திகரிக்கப்பட்ட BOD, COD, TSS ஐ அவற்றின் குறிப்புகளுக்கு எதிராக வரைகிறது. TSS வரம்பை விட அதிகமாக முடிகிறது. ஈக்வலைசேஷன் டேங்க் டைல்களில் தரவு இல்லை.",
        },
        {
          label: "ஆரோக்கியம்", title: "செயல்முறை ஆரோக்கியமும் பாதுகாப்பும்",
          body: "<strong>Biological Process Health</strong> டைல்கள், எ.கா. <strong>SBR pH</strong>, <strong>Aeration pH</strong>, இங்கே <strong>No Data Available</strong> எனக் காட்டுகின்றன. <strong>Safety</strong> இல் <strong>Gas Sensor (1 = On)</strong> கோடு <strong>0</strong> இல் சமமாக உள்ளது.",
          voice: "பயோலாஜிகல் ப்ராசஸ் ஹெல்த்தில் இந்தக் காலத்திற்கு தரவு இல்லை. சேஃப்டியில் கேஸ் சென்சார் பூஜ்யத்தில் சமமாக உள்ளது.",
        },
        {
          label: "உபகரணம்", title: "ஆற்றலும் உபகரணமும்",
          body: "<strong>Energy Consumption (KW)</strong> <strong>107.89</strong> வரை ஏறுகிறது, <strong>Energy Per KL</strong> டைல் <strong>Infinity</strong> எனக் காட்டுகிறது. <strong>Equipment Performance and Maintenance</strong> இல் <strong>Equipment Running hours (1 = Operating)</strong> — <strong>Reactor Feed Pump-1</strong> <strong>1.05</strong>, <strong>Reactor Feed Pump-2</strong> <strong>0.9</strong> — பின் ஒவ்வொரு இயந்திரக் குழுவுக்கும் ஒரு வரைபடம்: பம்புகள், ப்ளோயர்கள், UF ஃபீட், பேக்வாஷ், பாலி டோசிங், ஸ்லட்ஜ் ஃபீட் பிரஷர், ஆட்டோ-மேனுவல், ட்ரிப் நிலை.",
          voice: "ஆற்றல் சுமார் நூற்று எட்டு வரை ஏறுகிறது. கீழே உபகரண செயல்திறன் இயக்க நேரங்களையும் ஒவ்வொரு பம்ப், ப்ளோயர் குழுவின் வரைபடத்தையும் காட்டுகிறது.",
        },
        {
          label: "வரம்பு", title: "எந்தக் காலமும், எந்தத் துல்லியமும்",
          body: "<strong>நேர வரம்பை</strong> கிளிக் செய்து தேர்வியைத் திறக்கவும்: <strong>Today</strong>, <strong>Yesterday</strong>, <strong>Last 24 Hours</strong>, <strong>Last 3 / 7 / 10 / 30 Days</strong>, <strong>Last 3 / 6 Months</strong> அல்லது <strong>Custom</strong>, <strong>12 / 24 Hour</strong> கடிகாரம் மற்றும் <strong>Smart Hours</strong>. கிரானுலாரிட்டி கால அளவுடன் மாறும் — <strong>Hours</strong> அல்லது <strong>Days</strong>, <strong>Last 6 Months</strong> (1 ஜூன் – 23 டிசம்பர்) க்கு <strong>Weeks</strong> அல்லது <strong>Months</strong> — பின் <strong>Apply Selection</strong>.",
          voice: "ரேஞ்ச் தேர்வியைத் திறந்து முன்னமைவு அல்லது தனிப்பயன் தேதிகளைத் தேர்ந்தெடுக்கவும். கிரானுலாரிட்டியாக மணி, நாள், வாரம் அல்லது மாதத்தைத் தேர்ந்து அப்ளை செய்யவும்.",
        },
        {
          label: "சுருக்கம்", title: "எந்த வேலைக்கு எந்தப் பக்கம்",
          body: "ஆலையை ஒரே பார்வையில் காண <strong>டாஷ்போர்டு</strong>. கவனம் தேவைப்படுவதற்கு <strong>இன்சைட் லிஸ்ட்</strong> மற்றும் <strong>டிக்கெட்டுகள்</strong>. ஆபரேட்டர் பணிக்கு <strong>டாஸ்க் லிஸ்ட்</strong>, இருப்புக்கு <strong>இன்வென்டரி</strong>, நேரலை செயல்முறைக்கு <strong>ScadaView</strong>, விவரத்திற்கு <strong>Ariga Eco World 4D Analytics</strong>. எல்லாமே <strong>சைட்பாரில்</strong> தொடங்குகின்றன.",
          voice: "ஆலையை ஒரே பார்வையில் காண டாஷ்போர்டு, கவனம் தேவைப்படுவதற்கு இன்சைட்ஸ் மற்றும் டிக்கெட்டுகள், ஆபரேட்டருக்கு டாஸ்க் லிஸ்ட், இருப்புக்கு இன்வென்டரி, நேரலைக்கு ScadaView, விவரத்திற்கு அனலிட்டிக்ஸ். எல்லாம் சைட்பாரில் தொடங்கும்.",
        },
      ],
    },
    mr:
    {
      title: "RMZ अरिगा इको वर्ल्ड 4D,<br><em>तुमचा प्लांट, पेज by पेज.</em>",
      subtitle:
        "तुमच्या प्लॅटफॉर्मचा एक झटपट दौरा — डॅशबोर्ड, इन्व्हेंटरी, इनसाइट्स, तिकिटे, टास्क लिस्ट, स्काडाव्ह्यू आणि अरिगा इको वर्ल्ड 4D अ‍ॅनालिटिक्स पेज — आणि त्यांच्यात कसे जायचे.",
      chapter: "डेमो · RMZ अरिगा इको वर्ल्ड 4D",
      steps: [
        {
          label: "नेव्हिगेट", title: "प्रत्येक पेज, एका मेनूवर",
          body: "सर्व काही <strong>साइडबार</strong>पासून सुरू होते. वर डावीकडील <strong>मेनू आयकॉन</strong> तो उघडतो: <strong>डॅशबोर्ड</strong>, <strong>इन्व्हेंटरी</strong>, <strong>इनसाइट लिस्ट</strong>, <strong>तिकिटे</strong>, <strong>टास्क लिस्ट</strong>, <strong>ScadaView – Ariga Eco World 4D</strong> आणि साइट एंट्री <strong>Ariga Eco World 4D</strong>, जी प्लांटचे अ‍ॅनालिटिक्स उघडते. वर एक <strong>सर्च</strong> बॉक्स आहे.",
          voice: "सर्व काही साइडबारपासून सुरू होते, वर डावीकडील मेनू आयकॉनमागे. त्यात डॅशबोर्ड, इन्व्हेंटरी, इनसाइट्स, तिकिटे, टास्क लिस्ट, स्काडाव्ह्यू आणि तुमचा प्लांट अरिगा इको वर्ल्ड 4D आहे.",
        },
        {
          label: "कंट्रोल्स", title: "प्रत्येक पेज चालवणारे कंट्रोल्स",
          body: "साइडबारमधून <strong>डॅशबोर्ड</strong> उघडा. एकच बार सर्व काही चालवतो: <strong>Page</strong> सिलेक्टर (येथे <strong>Ariga Eco World 4D Summary</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), प्रीसेट <strong>Last 24 Hours</strong> आणि <strong>From</strong> / <strong>To</strong> वेळा. वर उजवीकडे: <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट</strong> बटणे.",
          voice: "साइडबारमधून डॅशबोर्ड उघडा. पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि टाइम रेंज प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: "पाणी आत", title: "गेल्या 24 तासांचा इनलेट",
          body: "<strong>वॉटर क्वांटिटी</strong> मध्ये <strong>Inlet Water (KL)</strong> दिसते: 22 डिसेंबर 16:04 ते 23 डिसेंबर 16:04 दरम्यान <strong>29.02 KL</strong> आले, मागील कालावधीपेक्षा <strong>62% कमी</strong>.",
          voice: "वॉटर क्वांटिटी इनलेट दाखवते. गेल्या एका दिवसात एकोणतीस पूर्णांक शून्य दोन किलोलिटर पाणी आले, आधीच्या कालावधीपेक्षा बासष्ट टक्के कमी.",
        },
        {
          label: "गुणवत्ता", title: "प्रक्रिया केलेले पाणी, मर्यादेसमोर",
          body: "<strong>Treated Water Quality Parameters</strong> गेज स्वरूपात आहेत, प्रत्येक त्याच्या संदर्भासमोर: <strong>COD 36.54</strong> (ref &lt; 50 ppm), <strong>BOD 5.43</strong> (&lt; 10), <strong>TSS 11.82</strong> (&lt; 10) आणि <strong>pH 8.69</strong> (6.5 – 8.8). COD आणि BOD मर्यादेत आहेत; TSS मर्यादा 10 पेक्षा जास्त आहे.",
          voice: "प्रक्रिया केलेले पाणी प्रत्येक मर्यादेसमोर गेज म्हणून दिसते. C O D आणि B O D मर्यादेत आहेत, पण T S S, अकरा पूर्णांक आठ दोन, दहाच्या मर्यादेपेक्षा जास्त आहे.",
        },
        {
          label: "ऊर्जा", title: "ऊर्जा, एकूण आणि प्रति KL",
          body: "<strong>Energy Consumption (KW)</strong> <strong>108.27</strong> पर्यंतची चढण दाखवते. शेजारी <strong>Total Energy Consumption</strong> <strong>108.27</strong>, <strong>7% कमी</strong>, आणि <strong>Energy Per KL</strong> <strong>3.73</strong> आहे.",
          voice: "एनर्जी कन्झम्पशन दिवसभराची एकशे आठपर्यंतची चढण दाखवते. प्रति किलोलिटर ऊर्जा तीन पूर्णांक सात तीन आहे.",
        },
        {
          label: "स्थिती", title: "टँक, फ्लो आणि रनिंग अवर्स",
          body: "<strong>Current Status</strong>: <strong>Tank Levels (%)</strong> — <strong>Equalization Tank</strong> (<strong>46.12</strong>), <strong>SBR-1</strong> (<strong>98.42</strong>), <strong>SBR-2</strong> (<strong>29.58</strong>), <strong>Intermediate Water Tank</strong> (<strong>9.9</strong>) आणि <strong>Treated Water Tank</strong> (<strong>−35.07</strong>); <strong>Inlet Flow (KL/hr)</strong>, <strong>0</strong> वर सपाट; आणि <strong>Equipment Running Hours</strong>, जसे <strong>Filter Feed Pump-2</strong> <strong>5.75</strong>. खाली <strong>Total Inlet Water</strong> आणि <strong>Tickets History</strong>.",
          voice: "करंट स्टेटस प्रत्येक टँकची पातळी, इनलेट फ्लो आणि प्रत्येक पंपचे रनिंग अवर्स दाखवते. टोटल इनलेट वॉटर आणि तिकिट हिस्ट्री लगेच खाली आहेत.",
        },
        {
          label: "मोठे करा", title: "कोणताही चार्ट, पूर्ण आकारात",
          body: "चार्टवर होव्हर करा, त्याच्या टूल्ससाठी — <strong>डाउनलोड</strong>, <strong>एक्स्पांड</strong>, <strong>Choose chart</strong> (<strong>Table</strong> किंवा <strong>Bar Graph</strong>), <strong>एडिट</strong> आणि <strong>इन्फो</strong>. मोठे केल्यावर लेजेंड एंट्री क्लिक करून रेषा लपवा — येथे फक्त <strong>Equalization Tank</strong>, <strong>46.12</strong> वर संपणारी, उरली आहे — आणि <strong>Reset Zoom</strong> व्ह्यू परत आणतो. कोणताही बदल <strong>Save Current View</strong> आणतो.",
          voice: "कोणत्याही चार्टवर होव्हर करून तो डाउनलोड करा, मोठा करा, किंवा टेबल किंवा बार ग्राफमध्ये बदला. लेजेंड क्लिक करून रेषा लपवा, मग व्ह्यू सेव्ह करा.",
        },
        {
          label: "इन्व्हेंटरी", title: "केमिकल साठा, एका टेबलमध्ये",
          body: "साइडबारमधून <strong>इन्व्हेंटरी</strong> उघडा. आयटम शोधा, फिल्टर करा, आणि <strong>Name</strong>, <strong>Store Name</strong>, <strong>Category</strong>, <strong>Stock Available</strong> तसेच <strong>Last</strong>, <strong>Actual</strong> आणि <strong>Expected Consumption</strong> वाचा. या रेकॉर्डिंगमध्ये यादी <strong>0–0 of 0</strong> आयटम दाखवते.",
          voice: "साइडबारमधून इन्व्हेंटरी उघडा. ती प्रत्येक आयटमचा साठा आणि त्याचा मागील, प्रत्यक्ष आणि अपेक्षित वापर दाखवते. या रेकॉर्डिंगमध्ये अजून आयटम नाहीत.",
        },
        {
          label: "इनसाइट्स", title: "प्रत्येक अलार्म, मोजलेला",
          body: "साइडबारमधून <strong>इनसाइट लिस्ट</strong> उघडा. <strong>Insights</strong> मोजते <strong>6821 All Insights</strong>, <strong>05 Open Alarms</strong>, <strong>6816 Closed Alarms</strong> आणि <strong>00 Achievements</strong>. प्रकार, प्राधान्य, वेळ किंवा अ‍ॅसेटनुसार फिल्टर करा, किंवा <strong>Create Insight</strong>. उघड्यांमध्ये <em>Any of the Aeration blower is running in manual mode</em> आणि <em>SBR-2 Feeding or Aeration valve is in Manual mode</em> आहेत.",
          voice: "साइडबारमधून इनसाइट लिस्ट उघडा. ती प्रत्येक इनसाइट, उघडे आणि बंद अलार्म मोजते, जसे मॅन्युअल मोडमध्ये चालणारा ब्लोअर किंवा व्हॉल्व्ह.",
        },
        {
          label: "तिकिटे", title: "तिकिटे, मोजलेली आणि वर्गीकृत",
          body: "साइडबारमधून <strong>तिकिटे</strong> उघडा. <strong>1 Open Ticket</strong> (1 overdue, 1 escalated) आणि <strong>9 Close Tickets</strong> (5 overdue, 3 escalated), Admin, Electrical, Lab, Process, Dp System, Mechanical मध्ये विभागलेली. उघडे तिकीट: <em>Reactor feed pumps are choking (flow rate below 4m3/hr)</em>. <strong>Create New Ticket</strong> वर उजवीकडे आहे.",
          voice: "साइडबारमधून तिकिटे उघडा. एक तिकीट उघडे आहे आणि नऊ बंद, श्रेणीनुसार विभागलेली. उघडे तिकीट रिअ‍ॅक्टर फीड पंप चोक होण्याबद्दल आहे.",
        },
        {
          label: "तिकीट", title: "एक तिकीट, सुरुवातीपासून शेवटपर्यंत",
          body: "तिकिटावर क्लिक करून ते उघडा. टॅग <strong>normal</strong>, <strong>automatic</strong>, <strong>overdue</strong> आणि <strong>Escalation Level 1</strong>; डावीकडे <strong>Ticket Created</strong> (23/12/2026 11:23 am), <strong>Plant</strong>, <strong>Problem</strong> आणि <strong>Description</strong>, उजवीकडे <strong>History</strong> — समस्या 11:23 ला सुरू झाली, मग सिस्टमने 12:23 ला ती overdue केली. <strong>Resolve</strong> ते बंद करते.",
          voice: "तिकीट उघडले की त्याचे टॅग, प्लांट, समस्या आणि संपूर्ण हिस्ट्री दिसते. येथे सुरू झाल्यानंतर तासाभराने सिस्टमने ते overdue केले. रिझॉल्व्ह ते बंद करते.",
        },
        {
          label: "टास्क", title: "प्रत्येक ऑपरेटर टास्क, फिल्टर केलेला",
          body: "साइडबारमधून <strong>टास्क लिस्ट</strong> उघडा. शोधा, किंवा <strong>Plant</strong>, <strong>User</strong>, <strong>Skill</strong> आणि <strong>Completion Status</strong> (येथे <strong>Pending</strong>) नुसार फिल्टर करा. प्रत्येक ओळीत टास्क, प्लांट, <strong>Priority Level</strong> (<strong>High</strong>), स्किल (<strong>Operator</strong>) आणि स्टेटस — जसे <em>Check SV-30 and DO of SBR tank-1 and SBR tank-2</em> किंवा <em>Remove oil from the top layer of oil and grease chamber</em>. <strong>Add Task</strong> वर उजवीकडे.",
          voice: "साइडबारमधून टास्क लिस्ट उघडा. प्लांट, युजर, स्किल किंवा स्टेटसनुसार फिल्टर करा. प्रत्येक ऑपरेटर टास्क त्याचे प्राधान्य, स्किल आणि स्टेटस दाखवतो. अ‍ॅड टास्क नवीन तयार करतो.",
        },
        {
          label: "स्काडाव्ह्यू", title: "संपूर्ण प्लांट, लाइव्ह",
          body: "साइडबारमधून <strong>ScadaView – Ariga Eco World 4D</strong> उघडा. कॅनव्हासवर प्लांट टाइल <strong>RMZ Ecoworld – 230 KLD</strong> दिसते; लाइव्ह प्रोसेस डायग्रामसाठी तिच्यावर क्लिक करा, त्यावर <strong>LIVE</strong> लिहिलेले आहे. तारीख आणि वेळ निवडून <strong>प्ले</strong> दाबा, किंवा <strong>Group Control</strong> आणि <strong>Unit Processes</strong> वापरा. प्रवाह <strong>Multi Grade Filter</strong>, <strong>Activated Carbon Filter</strong>, <strong>Treated Water Tank</strong>, <strong>Softener</strong> आणि <strong>UF Water Storage Tank</strong> मधून जातो.",
          voice: "साइडबारमधून स्काडाव्ह्यू उघडा. लाइव्ह प्रोसेस डायग्रामसाठी प्लांट टाइलवर क्लिक करा, फिल्टरपासून ट्रीटेड वॉटर टँकपर्यंत. वेळ निवडून प्ले दाबा, पुन्हा पाहण्यासाठी.",
        },
        {
          label: "अ‍ॅनालिटिक्स", title: "अ‍ॅनालिटिक्स: टँक आणि व्हॉल्यूम",
          body: "साइडबारमधून <strong>Ariga Eco World 4D</strong> → <strong>Ariga Eco World 4D Analytics</strong> उघडा. <strong>Page</strong> सिलेक्टरमध्ये एक पेज निवडा — निवडेपर्यंत अ‍ॅनालिटिक्स पेज कॉन्फिगर नसल्याचे दिसते. <strong>Water Quantity and Availability</strong> मध्ये <strong>Tank Levels (%)</strong>, <strong>Inlet Flow</strong> आणि <strong>Water Volume in Tanks (KL)</strong>: <strong>Equalization Tank 61.91</strong>, <strong>SBR Tank-1 113.30</strong>, <strong>SBR Tank-2 34.05</strong>.",
          voice: "साइडबारमधून तुमचा प्लांट उघडा, मग त्याचे अ‍ॅनालिटिक्स पेज. वॉटर क्वांटिटी टँक पातळी, इनलेट फ्लो आणि प्रत्येक टँकचे व्हॉल्यूम दाखवते.",
        },
        {
          label: "इनलेट फ्लो", title: "क्षमतेसमोर एकूण इनलेट फ्लो",
          body: "<strong>Total Inlet Flow [Plant Capacity – 230 KLD]</strong> <strong>25</strong> वरून <strong>29 KL</strong> पर्यंत चढतो, तर इनलेट फ्लोमीटरची <strong>Total Inlet Flow (KL)</strong> टाइल <strong>0.00</strong> दाखवते.",
          voice: "टोटल इनलेट फ्लो प्लांटच्या दोनशे तीस K L D क्षमतेसमोर चार्ट केला आहे, आणि एकोणतीस किलोलिटरवर संपतो.",
        },
        {
          label: "आउटलेट", title: "BOD, COD आणि TSS, चार्टमध्ये",
          body: "<strong>Inlet and Outlet Water Quality</strong> मध्ये <strong>Treated Water BOD</strong> (ref &lt; 10) <strong>5.38</strong>, <strong>COD</strong> (ref &lt; 50) <strong>36.97</strong> आणि <strong>TSS</strong> (ref &lt; 10) <strong>11.94</strong>. खाली <strong>Treated Water pH</strong> चार्ट (ref 6.5–8.5) आणि <strong>Equalization tank pH</strong> व <strong>TDS</strong> टाइल्स, ज्या <strong>No Data Available</strong> दाखवतात.",
          voice: "वॉटर क्वालिटी प्रक्रिया केलेले BOD, COD आणि TSS त्यांच्या संदर्भासमोर चार्ट करते. TSS मर्यादेपेक्षा जास्त संपतो. इक्वलायझेशन टँकच्या टाइल्समध्ये डेटा नाही.",
        },
        {
          label: "आरोग्य", title: "प्रोसेस हेल्थ आणि सुरक्षा",
          body: "<strong>Biological Process Health</strong> टाइल्स, जसे <strong>SBR pH</strong> आणि <strong>Aeration pH</strong>, येथे <strong>No Data Available</strong> दाखवतात. <strong>Safety</strong> मध्ये <strong>Gas Sensor (1 = On)</strong> रेषा <strong>0</strong> वर सपाट राहते.",
          voice: "बायोलॉजिकल प्रोसेस हेल्थमध्ये या कालावधीसाठी डेटा नाही. सेफ्टीमध्ये गॅस सेन्सर शून्यावर सपाट राहतो.",
        },
        {
          label: "इक्विपमेंट", title: "ऊर्जा आणि इक्विपमेंट",
          body: "<strong>Energy Consumption (KW)</strong> <strong>107.89</strong> पर्यंत चढते, आणि <strong>Energy Per KL</strong> टाइल <strong>Infinity</strong> दाखवते. <strong>Equipment Performance and Maintenance</strong> मध्ये <strong>Equipment Running hours (1 = Operating)</strong> — <strong>Reactor Feed Pump-1</strong> <strong>1.05</strong>, <strong>Reactor Feed Pump-2</strong> <strong>0.9</strong> — मग प्रत्येक मशीन गटाचा एक चार्ट: पंप, ब्लोअर, UF फीड आणि बॅकवॉश, पॉली डोझिंग, स्लज फीड प्रेशर, ऑटो-मॅन्युअल आणि ट्रिप स्टेटस.",
          voice: "ऊर्जा सुमारे एकशे आठपर्यंत चढते. खाली इक्विपमेंट परफॉर्मन्स रनिंग अवर्स आणि प्रत्येक पंप व ब्लोअर गटाचा चार्ट दाखवतो.",
        },
        {
          label: "रेंज", title: "कोणताही कालावधी, कोणतेही रिझोल्यूशन",
          body: "<strong>टाइम रेंज</strong>वर क्लिक करून पिकर उघडा: <strong>Today</strong>, <strong>Yesterday</strong>, <strong>Last 24 Hours</strong>, <strong>Last 3 / 7 / 10 / 30 Days</strong>, <strong>Last 3 / 6 Months</strong> किंवा <strong>Custom</strong>, <strong>12 / 24 Hour</strong> घड्याळ आणि <strong>Smart Hours</strong>. ग्रॅन्युलॅरिटी कालावधीनुसार बदलते — <strong>Hours</strong> किंवा <strong>Days</strong>, आणि <strong>Last 6 Months</strong> (1 जून – 23 डिसेंबर) साठी <strong>Weeks</strong> किंवा <strong>Months</strong> — मग <strong>Apply Selection</strong>.",
          voice: "रेंज पिकर उघडून प्रीसेट किंवा कस्टम तारखा निवडा. ग्रॅन्युलॅरिटी म्हणून तास, दिवस, आठवडे किंवा महिने निवडा, मग अप्लाय करा.",
        },
        {
          label: "सारांश", title: "कोणते पेज कोणत्या कामासाठी",
          body: "प्लांटच्या एका नजरेसाठी <strong>डॅशबोर्ड</strong>. लक्ष देण्याच्या गोष्टींसाठी <strong>इनसाइट लिस्ट</strong> आणि <strong>तिकिटे</strong>. ऑपरेटरच्या कामासाठी <strong>टास्क लिस्ट</strong>, साठ्यासाठी <strong>इन्व्हेंटरी</strong>, लाइव्ह प्रोसेससाठी <strong>स्काडाव्ह्यू</strong> आणि तपशिलासाठी <strong>Ariga Eco World 4D Analytics</strong>. सर्व काही <strong>साइडबार</strong>पासून सुरू होते.",
          voice: "प्लांटच्या एका नजरेसाठी डॅशबोर्ड, लक्ष देण्याच्या गोष्टींसाठी इनसाइट्स आणि तिकिटे, ऑपरेटरसाठी टास्क लिस्ट, साठ्यासाठी इन्व्हेंटरी, लाइव्हसाठी स्काडाव्ह्यू आणि तपशिलासाठी अ‍ॅनालिटिक्स. सर्व साइडबारपासून सुरू होते.",
        },
      ],
    },
  },
};

export default lesson;
