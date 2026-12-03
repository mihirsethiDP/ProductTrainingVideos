import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-gitam-borewell`;

/**
 * Demo — Gitam University: pulling borewell data, control by control
 * (hidden module-demos)
 *
 * Reworked 2026-12-03 from Content Studio job 99752857 ("Gitam Borewell Data",
 * demo_style=overview). The upload is the same 1:03 recording as the first
 * version (job 5fddedea, 2026-12-02), now WITH NOTES:
 *   "Focus only on the areas highlighted by my cursor. Explain each feature or
 *    option that my cursor points to, including how to open the expanded
 *    view, how to download the data, and which option to click to open the
 *    time-setting window."
 * Notes mapped on as:
 *  - "only the areas my cursor highlights" → the generic Plant-Summary-for-24h
 *    and page-controls-overview steps are gone; every step now sits on one
 *    control the presenter's pointer touched: Gitam University → Analytics,
 *    Granularity, the calendar button, the presets / Custom, the month arrows
 *    and dates, Time Format + From/To, Days/Weeks + Apply Selection, the
 *    summary tiles, the widget's hover tools, Choose chart → Line Graph,
 *    Download CSV → the downloads bubble → Excel.
 *  - "which option opens the time-setting window" → its own step (S3): the
 *    calendar button at the right end of the date bar, then one step per part
 *    of the window (S4-S7).
 *  - "how to open the expanded view" → S9 names the five hover tools and
 *    points at the two-arrow Expanded View icon; S10 shows the expanded view
 *    itself. This recording never opens it, so both frames come from the same
 *    client's Gitam University Analytics page in the Gitam Dashboard recording
 *    uploaded the same morning (job 2c145314) — same widget, same account.
 *  - "how to download the data" → S12 (Download CSV + the downloads bubble)
 *    and S13 (the file in Excel).
 *
 * Style: `overview` — short voices, ~2.5 minutes, 14 steps.
 * Real 1280px frames; the baked OS cursor is erased (the earlier frames were
 * already clean; the new Choose-chart and Expanded View frames keep a faint
 * remnant under the guide cursor's resting point).
 */
const lesson: Lesson = {
  id: 'demo-gitam-borewell',
  moduleId: 'module-demos',
  lessonNumber: 22,
  estimatedMinutes: 3,
  expiresAt: '2027-01-02', // 30 days after the reworked job's upload (2026-12-03) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    range: `${BASE}/range.jpg`,
    summary: `${BASE}/summary.jpg`,
    expand: `${BASE}/expand.jpg`,
    expanded: `${BASE}/expanded.jpg`,
    choose: `${BASE}/choose.jpg`,
    download: `${BASE}/download.jpg`,
    excel: `${BASE}/excel.jpg`,
  },
  layouts: [
    // S1 — side menu → Gitam University → Gitam University Analytics
    {
      mode: 'detail', screenshot: 'nav', caption: 'Gitam University → Analytics',
      spotlight: { top: '30.4%', left: '0%', width: '15.8%', height: '20.6%' },
      cursor: [
        { at: 0, x: 4, y: 13.3 },
        { at: 0.25, x: 4, y: 27 },
        { at: 0.45, x: 7, y: 33.8, click: true },
        { at: 0.75, x: 8, y: 47.5, click: true },
      ],
    },
    // S2 — Granularity
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Granularity',
      spotlight: { top: '20.9%', left: '44.5%', width: '6.6%', height: '9.5%' },
      cursor: [
        { at: 0, x: 47.5, y: 25.8 },
        { at: 0.35, x: 47.5, y: 25.8, click: true },
        { at: 0.75, x: 56.4, y: 25.8 },
      ],
    },
    // S3 — the calendar button opens the time-setting window
    {
      mode: 'detail', screenshot: 'analytics', caption: 'The calendar button opens the time window',
      spotlight: { top: '21.6%', left: '93.7%', width: '3.6%', height: '8.4%' },
      cursor: [
        { at: 0, x: 69, y: 25.8 },
        { at: 0.3, x: 84.4, y: 25.8 },
        { at: 0.6, x: 95.3, y: 25.8, click: true },
      ],
    },
    // S4 — presets, or Custom
    {
      mode: 'detail', screenshot: 'range', caption: 'Presets — or Custom',
      spotlight: { top: '13.9%', left: '37.5%', width: '47.8%', height: '10.5%' },
      cursor: [
        { at: 0, x: 39.8, y: 15.9 },
        { at: 0.3, x: 56.7, y: 22.3 },
        { at: 0.6, x: 63.4, y: 22.3, click: true },
      ],
    },
    // S5 — month arrows and the two dates
    {
      mode: 'detail', screenshot: 'range', caption: 'Arrows for the month, clicks for the dates',
      spotlight: { top: '30.4%', left: '40.6%', width: '40.3%', height: '41.4%' },
      cursor: [
        { at: 0, x: 41.9, y: 33.4 },
        { at: 0.2, x: 41.9, y: 33.4, click: true },
        { at: 0.5, x: 52.7, y: 45.3, click: true },
        { at: 0.8, x: 65.5, y: 68.2, click: true },
      ],
    },
    // S6 — time format and From / To times
    {
      mode: 'detail', screenshot: 'range', caption: 'Time format and the From / To times',
      spotlight: { top: '14.9%', left: '16%', width: '20.3%', height: '18.9%' },
      cursor: [
        { at: 0, x: 31.1, y: 30.7 },
        { at: 0.25, x: 31.1, y: 30.7, click: true },
        { at: 0.55, x: 20.3, y: 24, click: true },
        { at: 0.8, x: 30.5, y: 24, click: true },
      ],
    },
    // S7 — granularity inside the window, then Apply Selection
    {
      mode: 'detail', screenshot: 'range', caption: 'Days or Weeks — then Apply',
      spotlight: { top: '53.4%', left: '16.6%', width: '18.8%', height: '21.6%' },
      cursor: [
        { at: 0, x: 21.6, y: 67.6 },
        { at: 0.3, x: 21.6, y: 61.8, click: true },
        { at: 0.75, x: 77.7, y: 85.5, click: true },
      ],
    },
    // S8 — the summary for the chosen window
    {
      mode: 'detail', screenshot: 'summary', caption: 'Every tile now covers your window',
      spotlight: { top: '8.8%', left: '1.8%', width: '93.1%', height: '80.4%' },
      cursor: [
        { at: 0, x: 40.2, y: 21.5 },
        { at: 0.3, x: 64.4, y: 19.8 },
        { at: 0.55, x: 40.5, y: 44.3 },
        { at: 0.85, x: 12.5, y: 94.4 },
      ],
    },
    // S9 — hover tools: the Expanded View icon
    {
      mode: 'detail', screenshot: 'expand', caption: 'Hover a widget for its tools',
      spotlight: { top: '18.2%', left: '16.7%', width: '7.7%', height: '8.1%' },
      cursor: [
        { at: 0, x: 17.7, y: 20.4 },
        { at: 0.2, x: 19.1, y: 20.4 },
        { at: 0.35, x: 20.6, y: 20.4 },
        { at: 0.5, x: 22, y: 20.4 },
        { at: 0.62, x: 23.5, y: 20.4 },
        { at: 0.82, x: 19.8, y: 20.6, click: true },
      ],
    },
    // S10 — the expanded view
    {
      mode: 'detail', screenshot: 'expanded', caption: 'The expanded view',
      spotlight: { top: '14.2%', left: '4.7%', width: '90.3%', height: '71%' },
      cursor: [
        { at: 0, x: 30, y: 25 },
        { at: 0.3, x: 30, y: 25, click: true },
        { at: 0.55, x: 45, y: 60 },
        { at: 0.85, x: 88.8, y: 16.9, click: true },
      ],
    },
    // S11 — Choose chart → Line Graph
    {
      mode: 'detail', screenshot: 'choose', caption: 'Choose chart → Line Graph',
      spotlight: { top: '20.3%', left: '19.9%', width: '7.8%', height: '13.2%' },
      cursor: [
        { at: 0, x: 24, y: 19.4 },
        { at: 0.2, x: 24, y: 19.4, click: true },
        { at: 0.45, x: 23.6, y: 24.3 },
        { at: 0.7, x: 23.4, y: 30.9, click: true },
      ],
    },
    // S12 — Download CSV and the downloads bubble
    {
      mode: 'detail', screenshot: 'download', caption: 'Download CSV',
      spotlight: { top: '16.9%', left: '1.9%', width: '23.4%', height: '52%' },
      cursor: [
        { at: 0, x: 17.8, y: 19.6 },
        { at: 0.3, x: 17.8, y: 19.6, click: true },
        { at: 0.75, x: 75.9, y: 3.4, click: true },
      ],
    },
    // S13 — the CSV in Excel
    {
      mode: 'detail', screenshot: 'excel', caption: 'One row per day, one column per borewell',
      spotlight: { top: '23.3%', left: '1.6%', width: '77%', height: '67.9%' },
      cursor: [
        { at: 0, x: 3.9, y: 25.2 },
        { at: 0.25, x: 4.1, y: 28.4 },
        { at: 0.5, x: 25, y: 25.2 },
        { at: 0.8, x: 55.8, y: 47.5 },
      ],
    },
    // S14 — wrap
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Calendar, widget, download',
      spotlight: { top: '19.8%', left: '43.8%', width: '54.5%', height: '12%' },
      cursor: [
        { at: 0, x: 47.5, y: 25.8 },
        { at: 0.5, x: 95.3, y: 25.8 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Gitam University,<br><em>your borewell data, control by control.</em>',
      subtitle:
        'Every control the recording points at: where the page lives, granularity, the calendar button that opens the time window, the expanded view, chart type — and how to download the data to Excel.',
      chapter: 'Demo · Gitam University',
      steps: [
        {
          label: 'Navigate', title: 'Gitam University → Analytics',
          body: "The <strong>menu icon</strong> (top left) opens the sidebar: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>Visualisation</strong> and the <strong>Gitam University</strong> group. Expand it for <strong>sidebar → Gitam University → Maintenance</strong> and <strong>sidebar → Gitam University → Gitam University Analytics</strong> — the page every step below happens on.",
          voice: "Open the sidebar from the menu icon, expand Gitam University, and click Gitam University Analytics. Every step that follows happens on this page.",
        },
        {
          label: 'Granularity', title: 'Granularity',
          body: "On <strong>sidebar → Gitam University → Gitam University Analytics</strong>, the first control in the date bar is <strong>Granularity</strong> — here <strong>Hours</strong>. It sets how finely every chart and table on the page is cut. Its choices follow the window: <strong>Hours</strong> or <strong>Days</strong> for a day, <strong>Days</strong> or <strong>Weeks</strong> for a couple of months. Next to it, the preset (<strong>Last 24 Hours</strong>).",
          voice: "On Gitam University Analytics, the first control is granularity — here hours. It sets how finely every chart is cut, and its choices follow the time window you pick.",
        },
        {
          label: 'Time window', title: 'The calendar button opens the time window',
          body: "To set the time, click the <strong>calendar button</strong> — the round icon at the <strong>right end of the date bar</strong>, after the <strong>From</strong> and <strong>To</strong> dates. That opens the time-setting window, where the whole period is chosen in one place.",
          voice: "To set the time, click the calendar button — the round icon at the right end of the date bar, after the from and to dates. That opens the time-setting window.",
        },
        {
          label: 'Presets', title: 'Presets — or Custom',
          body: "Along the top of the window: one-click presets — <strong>Today</strong>, <strong>Yesterday</strong>, <strong>Last 24 Hours</strong>, <strong>Last 3 / 7 / 10 / 30 Days</strong>, <strong>Last 3 Months</strong>, <strong>Last 6 Months</strong>. For any other period, click <strong>Custom</strong>. <strong>Selected Period</strong> (top left) always shows what you've picked.",
          voice: "Along the top are one-click presets, from today to the last six months. For any other period, click custom. Selected period, top left, shows what you've picked.",
        },
        {
          label: 'Dates', title: 'Arrows for the month, clicks for the dates',
          body: "Two months show side by side. The <strong>‹ ›</strong> arrows step back or forward a month — here back to <strong>October</strong>. Click the start date, then the end date: <strong>1 October</strong> to <strong>30 November 2026</strong>, and the days between are shaded.",
          voice: "The arrows step back or forward a month. Click the start date, then the end date — here the first of October to the thirtieth of November.",
        },
        {
          label: 'Times', title: 'Time format and the From / To times',
          body: "<strong>Time Format</strong> switches the clock between <strong>12 Hour</strong> and <strong>24 Hour</strong>. The <strong>From</strong> and <strong>To</strong> boxes set the time on each date — here <strong>00:00</strong> to <strong>00:00</strong>, so whole days are counted. <strong>Smart Hours</strong>, below, applies one daily time slot across the range.",
          voice: "Time format switches between a twelve- and a twenty-four-hour clock. The from and to boxes set the time on each date — here midnight to midnight, for whole days.",
        },
        {
          label: 'Apply', title: 'Days or Weeks — then Apply',
          body: "<strong>Granularity</strong> inside the window offers what suits the range — for two months, <strong>Days</strong> or <strong>Weeks</strong> (the recording tries Weeks, then settles on <strong>Days</strong>). Click <strong>Apply Selection</strong> (bottom right) to redraw the whole page; <strong>Cancel</strong> leaves it as it was.",
          voice: "Inside the window, pick days or weeks for a two-month range. Then click apply selection, bottom right, and the whole page redraws.",
        },
        {
          label: 'Result', title: 'Every tile now covers your window',
          body: "Back on <strong>Gitam University Analytics</strong>, every <strong>Plant Summary</strong> tile now totals <strong>1 Oct – 30 Nov</strong>: <strong>STP Outlet flow</strong> <strong>8,795.89</strong>, <strong>AB-1 Sump</strong> <strong>19,395.45</strong>, <strong>Staff East tank</strong> <strong>82,057.17</strong>, <strong>NBH Overhead (Tank-1)</strong> <strong>11,656</strong>. <strong>Save Current View</strong> (bottom bar) keeps this window for next time.",
          voice: "Back on the page, every tile now totals October and November. Save current view, in the bottom bar, keeps this window for next time.",
        },
        {
          label: 'Tools', title: 'Hover a widget for its tools',
          body: "Scroll to <strong>Flow at each point</strong> and rest the pointer on a widget's title bar — here <strong>Borewell Flow (KLD)</strong>. Five icons appear: <strong>Download CSV</strong> (down arrow), <strong>Expanded View</strong> (two diagonal arrows), <strong>Choose chart</strong>, <strong>Edit</strong> (pencil) and <strong>Info</strong>. To open the expanded view, click the <strong>two-arrow icon</strong>.",
          voice: "Scroll to flow at each point and hover a widget's title bar. Five icons appear — download, expanded view, choose chart, edit and info. To open the expanded view, click the two-arrow icon.",
        },
        {
          label: 'Expanded', title: 'The expanded view',
          body: "<strong>Expanded View</strong> opens the widget large, over the page — here <strong>Borewell Flow</strong> as one line per borewell. Click a name in the legend to hide or show that borewell, drag across the chart to zoom into a stretch, and <strong>Reset Zoom</strong> (top right) to go back. Close it to return to the page.",
          voice: "The expanded view opens the widget large, over the page. Click a borewell in the legend to hide or show it, drag across the chart to zoom, and reset zoom to go back.",
        },
        {
          label: 'Chart type', title: 'Choose chart → Line Graph',
          body: "<strong>Choose chart</strong> switches how a widget draws its data. On <strong>Borewell Flow</strong> it offers <strong>Bar Graph</strong> and <strong>Line Graph</strong>; the recording picks <strong>Line Graph</strong>, so the table becomes one line per borewell across the two months.",
          voice: "Choose chart switches how a widget draws its data. Here it offers bar graph and line graph — pick line graph, and the table becomes one line per borewell.",
        },
        {
          label: 'Download', title: 'Download CSV',
          body: "To download the data, hover the widget and click <strong>Download CSV</strong> — the down-arrow icon, first in the row. The file saves at once — here <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong> — and appears in your browser's <strong>downloads bubble</strong> (top right). Click it there to open.",
          voice: "To download the data, hover the widget and click download C S V — the down-arrow icon, first in the row. The file appears in your browser's downloads, top right. Click it to open.",
        },
        {
          label: 'Excel', title: 'One row per day, one column per borewell',
          body: "It opens in <strong>Excel</strong>: <strong>Date-Time</strong> down column A — one row per day from <strong>01 Oct</strong>, because granularity was <strong>Days</strong> — and one column per borewell across, through <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong>. Ready to filter, chart or forward.",
          voice: "In Excel, it's one row per day — because granularity was days — and one column per borewell, ready to filter, chart or forward.",
        },
        {
          label: 'Wrap', title: 'Calendar, widget, download',
          body: "The whole routine on <strong>sidebar → Gitam University → Gitam University Analytics</strong>: the <strong>calendar button</strong> at the end of the date bar sets the window and granularity; hover a widget for <strong>Expanded View</strong>, <strong>Choose chart</strong> and <strong>Download CSV</strong>. Change the dates and the same clicks give you any month.",
          voice: "That's the routine — the calendar button sets the window, and hovering a widget gives you the expanded view, the chart type and the download. Change the dates for any month.",
          tip: { type: 'tipLabel', text: 'Save Current View keeps your window and granularity, so next month is one click.' },
        },
      ],
    },
    hi: {
      title: 'गीतम यूनिवर्सिटी,<br><em>बोरवेल डेटा, हर कंट्रोल के साथ।</em>',
      subtitle:
        'रिकॉर्डिंग जिस-जिस कंट्रोल पर जाती है: पेज कहाँ है, ग्रैन्युलैरिटी, टाइम विंडो खोलने वाला कैलेंडर बटन, एक्सपैंडेड व्यू, चार्ट का प्रकार — और डेटा Excel में कैसे डाउनलोड करें।',
      chapter: 'डेमो · गीतम यूनिवर्सिटी',
      steps: [
        {
          label: 'नेविगेशन', title: 'गीतम यूनिवर्सिटी → एनालिटिक्स',
          body: "ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइडबार खोलता है: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>Visualisation</strong> और <strong>Gitam University</strong> ग्रुप। इसे खोलें तो <strong>साइडबार → Gitam University → Maintenance</strong> और <strong>साइडबार → Gitam University → Gitam University Analytics</strong> — आगे के सारे कदम इसी पेज पर हैं।",
          voice: "मेन्यू आइकन से साइडबार खोलें, गीतम यूनिवर्सिटी को खोलें, और गीतम यूनिवर्सिटी एनालिटिक्स पर क्लिक करें। आगे के सारे कदम इसी पेज पर हैं।",
        },
        {
          label: 'ग्रैन्युलैरिटी', title: 'ग्रैन्युलैरिटी',
          body: "<strong>साइडबार → Gitam University → Gitam University Analytics</strong> पर, तारीख वाली पट्टी का पहला कंट्रोल <strong>ग्रैन्युलैरिटी</strong> है — यहाँ <strong>घंटे</strong>। यह तय करता है कि पेज का हर चार्ट और टेबल कितने बारीक हिस्सों में बँटे। इसके विकल्प अवधि के साथ बदलते हैं: एक दिन के लिए <strong>घंटे</strong> या <strong>दिन</strong>, दो महीनों के लिए <strong>दिन</strong> या <strong>हफ़्ते</strong>। बगल में प्रीसेट (<strong>पिछले 24 घंटे</strong>)।",
          voice: "गीतम यूनिवर्सिटी एनालिटिक्स पर पहला कंट्रोल ग्रैन्युलैरिटी है — यहाँ घंटे। यह तय करता है कि हर चार्ट कितना बारीक बँटे, और इसके विकल्प आपकी चुनी अवधि के साथ बदलते हैं।",
        },
        {
          label: 'टाइम विंडो', title: 'कैलेंडर बटन टाइम विंडो खोलता है',
          body: "समय सेट करने के लिए <strong>कैलेंडर बटन</strong> दबाएँ — <strong>तारीख वाली पट्टी के दाएँ सिरे</strong> पर, <strong>से</strong> और <strong>तक</strong> की तारीखों के बाद वाला गोल आइकन। इससे टाइम-सेटिंग विंडो खुलती है, जहाँ पूरी अवधि एक ही जगह चुनी जाती है।",
          voice: "समय सेट करने के लिए कैलेंडर बटन दबाएँ — तारीख वाली पट्टी के दाएँ सिरे पर, से और तक की तारीखों के बाद वाला गोल आइकन। इससे टाइम-सेटिंग विंडो खुलती है।",
        },
        {
          label: 'प्रीसेट', title: 'प्रीसेट — या कस्टम',
          body: "विंडो के ऊपर एक-क्लिक प्रीसेट: <strong>आज</strong>, <strong>कल</strong>, <strong>पिछले 24 घंटे</strong>, <strong>पिछले 3 / 7 / 10 / 30 दिन</strong>, <strong>पिछले 3 महीने</strong>, <strong>पिछले 6 महीने</strong>। किसी और अवधि के लिए <strong>कस्टम</strong> दबाएँ। ऊपर बाईं ओर <strong>सिलेक्टेड पीरियड</strong> हमेशा आपकी चुनी अवधि दिखाता है।",
          voice: "ऊपर एक-क्लिक प्रीसेट हैं, आज से लेकर पिछले छह महीने तक। किसी और अवधि के लिए कस्टम दबाएँ। ऊपर बाईं ओर सिलेक्टेड पीरियड आपकी चुनी अवधि दिखाता है।",
        },
        {
          label: 'तारीखें', title: 'महीने के लिए तीर, तारीखों के लिए क्लिक',
          body: "दो महीने साथ-साथ दिखते हैं। <strong>‹ ›</strong> तीर एक महीना पीछे या आगे ले जाते हैं — यहाँ पीछे <strong>अक्टूबर</strong> तक। पहले शुरू की तारीख, फिर आखिरी तारीख पर क्लिक करें: <strong>1 अक्टूबर</strong> से <strong>30 नवंबर 2026</strong>, बीच के दिन रंग से भर जाते हैं।",
          voice: "तीर एक महीना पीछे या आगे ले जाते हैं। पहले शुरू की तारीख, फिर आखिरी तारीख पर क्लिक करें — यहाँ एक अक्टूबर से तीस नवंबर।",
        },
        {
          label: 'समय', title: 'टाइम फ़ॉर्मेट और से / तक का समय',
          body: "<strong>टाइम फ़ॉर्मेट</strong> घड़ी को <strong>12 घंटे</strong> और <strong>24 घंटे</strong> के बीच बदलता है। <strong>से</strong> और <strong>तक</strong> के बॉक्स हर तारीख का समय तय करते हैं — यहाँ <strong>00:00</strong> से <strong>00:00</strong>, ताकि पूरे दिन गिने जाएँ। नीचे <strong>स्मार्ट आवर्स</strong> पूरी अवधि में रोज़ का एक टाइम-स्लॉट लागू करता है।",
          voice: "टाइम फ़ॉर्मेट बारह और चौबीस घंटे की घड़ी के बीच बदलता है। से और तक के बॉक्स हर तारीख का समय तय करते हैं — यहाँ आधी रात से आधी रात, पूरे दिनों के लिए।",
        },
        {
          label: 'अप्लाई', title: 'दिन या हफ़्ते — फिर अप्लाई',
          body: "विंडो के अंदर <strong>ग्रैन्युलैरिटी</strong> वही विकल्प देती है जो अवधि के अनुकूल हों — दो महीनों के लिए <strong>दिन</strong> या <strong>हफ़्ते</strong> (रिकॉर्डिंग पहले हफ़्ते आज़माती है, फिर <strong>दिन</strong> चुनती है)। <strong>अप्लाई सिलेक्शन</strong> (नीचे दाईं ओर) पूरा पेज फिर से बनाता है; <strong>कैंसल</strong> पेज को जैसा था वैसा छोड़ देता है।",
          voice: "विंडो के अंदर, दो महीनों के लिए दिन या हफ़्ते चुनें। फिर नीचे दाईं ओर अप्लाई सिलेक्शन दबाएँ, और पूरा पेज फिर से बन जाता है।",
        },
        {
          label: 'नतीजा', title: 'अब हर टाइल आपकी अवधि दिखाती है',
          body: "<strong>Gitam University Analytics</strong> पर वापस, अब <strong>प्लांट समरी</strong> की हर टाइल <strong>1 अक्टूबर – 30 नवंबर</strong> का योग है: <strong>STP आउटलेट फ्लो</strong> <strong>8,795.89</strong>, <strong>AB-1 सम्प</strong> <strong>19,395.45</strong>, <strong>स्टाफ़ ईस्ट टैंक</strong> <strong>82,057.17</strong>, <strong>NBH ओवरहेड (टैंक-1)</strong> <strong>11,656</strong>। नीचे की पट्टी में <strong>सेव करंट व्यू</strong> यह अवधि अगली बार के लिए रखता है।",
          voice: "पेज पर वापस, अब हर टाइल अक्टूबर और नवंबर का योग दिखाती है। नीचे की पट्टी में सेव करंट व्यू यह अवधि अगली बार के लिए रखता है।",
        },
        {
          label: 'टूल', title: 'विजेट पर होवर करें, टूल दिखेंगे',
          body: "<strong>फ्लो एट ईच पॉइंट</strong> तक स्क्रॉल करें और किसी विजेट की टाइटल बार पर पॉइंटर रखें — यहाँ <strong>बोरवेल फ्लो (KLD)</strong>। पाँच आइकन दिखते हैं: <strong>डाउनलोड CSV</strong> (नीचे वाला तीर), <strong>एक्सपैंडेड व्यू</strong> (दो तिरछे तीर), <strong>चूज़ चार्ट</strong>, <strong>एडिट</strong> (पेंसिल) और <strong>इन्फ़ो</strong>। एक्सपैंडेड व्यू खोलने के लिए <strong>दो-तीर वाला आइकन</strong> दबाएँ।",
          voice: "फ्लो एट ईच पॉइंट तक स्क्रॉल करें और विजेट की टाइटल बार पर होवर करें। पाँच आइकन दिखते हैं — डाउनलोड, एक्सपैंडेड व्यू, चूज़ चार्ट, एडिट और इन्फ़ो। एक्सपैंडेड व्यू के लिए दो-तीर वाला आइकन दबाएँ।",
        },
        {
          label: 'एक्सपैंडेड', title: 'एक्सपैंडेड व्यू',
          body: "<strong>एक्सपैंडेड व्यू</strong> विजेट को पेज के ऊपर बड़ा खोलता है — यहाँ <strong>बोरवेल फ्लो</strong>, हर बोरवेल की एक लाइन। लेजेंड में किसी नाम पर क्लिक करें तो वह बोरवेल छिपता या दिखता है, चार्ट पर खींचें तो उस हिस्से पर ज़ूम होता है, और <strong>रीसेट ज़ूम</strong> (ऊपर दाईं ओर) से वापस। बंद करें तो पेज पर लौट आते हैं।",
          voice: "एक्सपैंडेड व्यू विजेट को पेज के ऊपर बड़ा खोलता है। लेजेंड में किसी बोरवेल पर क्लिक करके उसे छिपाएँ या दिखाएँ, चार्ट पर खींचकर ज़ूम करें, और रीसेट ज़ूम से वापस आएँ।",
        },
        {
          label: 'चार्ट', title: 'चूज़ चार्ट → लाइन ग्राफ़',
          body: "<strong>चूज़ चार्ट</strong> बदलता है कि विजेट अपना डेटा कैसे दिखाए। <strong>बोरवेल फ्लो</strong> पर इसमें <strong>बार ग्राफ़</strong> और <strong>लाइन ग्राफ़</strong> हैं; रिकॉर्डिंग <strong>लाइन ग्राफ़</strong> चुनती है, तो टेबल दो महीनों में हर बोरवेल की एक लाइन बन जाती है।",
          voice: "चूज़ चार्ट बदलता है कि विजेट डेटा कैसे दिखाए। यहाँ बार ग्राफ़ और लाइन ग्राफ़ हैं — लाइन ग्राफ़ चुनें, और टेबल हर बोरवेल की एक लाइन बन जाती है।",
        },
        {
          label: 'डाउनलोड', title: 'डाउनलोड CSV',
          body: "डेटा डाउनलोड करने के लिए विजेट पर होवर करें और <strong>डाउनलोड CSV</strong> दबाएँ — पंक्ति का पहला, नीचे वाले तीर का आइकन। फ़ाइल तुरंत सेव होती है — यहाँ <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong> — और ब्राउज़र के <strong>डाउनलोड बबल</strong> (ऊपर दाईं ओर) में दिखती है। वहीं क्लिक करके खोलें।",
          voice: "डेटा डाउनलोड करने के लिए विजेट पर होवर करें और डाउनलोड सी एस वी दबाएँ — पंक्ति का पहला, नीचे वाले तीर का आइकन। फ़ाइल ऊपर दाईं ओर ब्राउज़र के डाउनलोड में दिखती है। उसे क्लिक करके खोलें।",
        },
        {
          label: 'Excel', title: 'हर दिन एक पंक्ति, हर बोरवेल एक कॉलम',
          body: "यह <strong>Excel</strong> में खुलती है: कॉलम A में <strong>Date-Time</strong> — <strong>1 अक्टूबर</strong> से हर दिन एक पंक्ति, क्योंकि ग्रैन्युलैरिटी <strong>दिन</strong> थी — और आगे हर बोरवेल का एक कॉलम, <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong> तक। फ़िल्टर, चार्ट या फ़ॉरवर्ड करने के लिए तैयार।",
          voice: "Excel में हर दिन की एक पंक्ति है — क्योंकि ग्रैन्युलैरिटी दिन थी — और हर बोरवेल का एक कॉलम, फ़िल्टर, चार्ट या भेजने के लिए तैयार।",
        },
        {
          label: 'सारांश', title: 'कैलेंडर, विजेट, डाउनलोड',
          body: "<strong>साइडबार → Gitam University → Gitam University Analytics</strong> पर पूरा तरीका: तारीख वाली पट्टी के अंत का <strong>कैलेंडर बटन</strong> अवधि और ग्रैन्युलैरिटी तय करता है; विजेट पर होवर करें तो <strong>एक्सपैंडेड व्यू</strong>, <strong>चूज़ चार्ट</strong> और <strong>डाउनलोड CSV</strong>। तारीखें बदलें, और यही क्लिक आपको कोई भी महीना देंगे।",
          voice: "यही तरीका है — कैलेंडर बटन अवधि तय करता है, और विजेट पर होवर करने से एक्सपैंडेड व्यू, चार्ट का प्रकार और डाउनलोड मिलते हैं। किसी भी महीने के लिए तारीखें बदलें।",
          tip: { type: 'tipLabel', text: 'सेव करंट व्यू आपकी अवधि और ग्रैन्युलैरिटी रखता है, ताकि अगला महीना एक क्लिक में मिले।' },
        },
      ],
    },
    ta: {
      title: 'கீதம் பல்கலைக்கழகம்,<br><em>போர்வெல் தரவு, ஒவ்வொரு கட்டுப்பாடாக.</em>',
      subtitle:
        'பதிவு சுட்டும் ஒவ்வொரு கட்டுப்பாடும்: பக்கம் எங்கே உள்ளது, கிரானுலாரிட்டி, நேரச் சாளரத்தைத் திறக்கும் காலண்டர் பொத்தான், விரிவாக்கக் காட்சி, வரைபட வகை — மற்றும் தரவை Excel-க்குப் பதிவிறக்குவது எப்படி.',
      chapter: 'டெமோ · கீதம் பல்கலைக்கழகம்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'கீதம் யூனிவர்சிட்டி → அனலிட்டிக்ஸ்',
          body: "மேல் இடதுபுற <strong>மெனு ஐகான்</strong> சைட்பாரைத் திறக்கிறது: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>Visualisation</strong> மற்றும் <strong>Gitam University</strong> குழு. அதை விரித்தால் <strong>சைட்பார் → Gitam University → Maintenance</strong>, <strong>சைட்பார் → Gitam University → Gitam University Analytics</strong> — கீழே உள்ள எல்லாப் படிகளும் இந்தப் பக்கத்தில்தான்.",
          voice: "மெனு ஐகானிலிருந்து சைட்பாரைத் திறந்து, கீதம் யூனிவர்சிட்டியை விரித்து, கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸைக் கிளிக் செய்யுங்கள். அடுத்த எல்லாப் படிகளும் இந்தப் பக்கத்தில்தான்.",
        },
        {
          label: 'கிரானுலாரிட்டி', title: 'கிரானுலாரிட்டி',
          body: "<strong>சைட்பார் → Gitam University → Gitam University Analytics</strong>-இல், தேதிப் பட்டையின் முதல் கட்டுப்பாடு <strong>கிரானுலாரிட்டி</strong> — இங்கே <strong>மணிநேரம்</strong>. பக்கத்தின் ஒவ்வொரு வரைபடமும் அட்டவணையும் எவ்வளவு நுணுக்கமாகப் பிரிக்கப்படும் என்பதை இது தீர்மானிக்கிறது. அதன் தேர்வுகள் காலத்தைப் பொறுத்தவை: ஒரு நாளுக்கு <strong>மணிநேரம்</strong> அல்லது <strong>நாட்கள்</strong>, இரண்டு மாதங்களுக்கு <strong>நாட்கள்</strong> அல்லது <strong>வாரங்கள்</strong>. அருகில் முன்னமைவு (<strong>கடந்த 24 மணிநேரம்</strong>).",
          voice: "கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸில் முதல் கட்டுப்பாடு கிரானுலாரிட்டி — இங்கே மணிநேரம். ஒவ்வொரு வரைபடமும் எவ்வளவு நுணுக்கமாகப் பிரிக்கப்படும் என்பதை இது தீர்மானிக்கிறது; அதன் தேர்வுகள் நீங்கள் தேர்ந்தெடுக்கும் காலத்தைப் பொறுத்தவை.",
        },
        {
          label: 'நேரச் சாளரம்', title: 'காலண்டர் பொத்தான் நேரச் சாளரத்தைத் திறக்கிறது',
          body: "நேரத்தை அமைக்க <strong>காலண்டர் பொத்தானை</strong> அழுத்துங்கள் — <strong>தேதிப் பட்டையின் வலது முனையில்</strong>, <strong>From</strong>, <strong>To</strong> தேதிகளுக்குப் பின் உள்ள வட்ட ஐகான். அது நேர அமைப்புச் சாளரத்தைத் திறக்கிறது; முழுக் காலமும் ஒரே இடத்தில் தேர்ந்தெடுக்கப்படுகிறது.",
          voice: "நேரத்தை அமைக்க காலண்டர் பொத்தானை அழுத்துங்கள் — தேதிப் பட்டையின் வலது முனையில், தொடக்க, முடிவுத் தேதிகளுக்குப் பின் உள்ள வட்ட ஐகான். அது நேர அமைப்புச் சாளரத்தைத் திறக்கிறது.",
        },
        {
          label: 'முன்னமைவுகள்', title: 'முன்னமைவுகள் — அல்லது கஸ்டம்',
          body: "சாளரத்தின் மேலே ஒரு-கிளிக் முன்னமைவுகள்: <strong>இன்று</strong>, <strong>நேற்று</strong>, <strong>கடந்த 24 மணிநேரம்</strong>, <strong>கடந்த 3 / 7 / 10 / 30 நாட்கள்</strong>, <strong>கடந்த 3 மாதங்கள்</strong>, <strong>கடந்த 6 மாதங்கள்</strong>. வேறு எந்தக் காலத்துக்கும் <strong>கஸ்டம்</strong> அழுத்துங்கள். மேல் இடதுபுற <strong>செலக்டட் பீரியட்</strong> நீங்கள் தேர்ந்தெடுத்ததை எப்போதும் காட்டும்.",
          voice: "மேலே இன்று முதல் கடந்த ஆறு மாதங்கள் வரை ஒரு-கிளிக் முன்னமைவுகள். வேறு எந்தக் காலத்துக்கும் கஸ்டம் அழுத்துங்கள். மேல் இடதுபுற செலக்டட் பீரியட் நீங்கள் தேர்ந்தெடுத்ததைக் காட்டும்.",
        },
        {
          label: 'தேதிகள்', title: 'மாதத்துக்கு அம்புகள், தேதிகளுக்குக் கிளிக்',
          body: "இரண்டு மாதங்கள் அருகருகே தெரியும். <strong>‹ ›</strong> அம்புகள் ஒரு மாதம் பின்னோ முன்னோ செல்லும் — இங்கே பின்னால் <strong>அக்டோபர்</strong> வரை. தொடக்கத் தேதியையும் பின் முடிவுத் தேதியையும் கிளிக் செய்யுங்கள்: <strong>அக்டோபர் 1</strong> முதல் <strong>நவம்பர் 30, 2026</strong> வரை; இடைப்பட்ட நாட்கள் நிழலிடப்படும்.",
          voice: "அம்புகள் ஒரு மாதம் பின்னோ முன்னோ செல்லும். தொடக்கத் தேதியையும் பின் முடிவுத் தேதியையும் கிளிக் செய்யுங்கள் — இங்கே அக்டோபர் ஒன்று முதல் நவம்பர் முப்பது வரை.",
        },
        {
          label: 'நேரங்கள்', title: 'நேர வடிவம் மற்றும் From / To நேரங்கள்',
          body: "<strong>டைம் ஃபார்மேட்</strong> கடிகாரத்தை <strong>12 மணிநேரம்</strong>, <strong>24 மணிநேரம்</strong> இடையே மாற்றுகிறது. <strong>From</strong>, <strong>To</strong> பெட்டிகள் ஒவ்வொரு தேதியின் நேரத்தையும் அமைக்கின்றன — இங்கே <strong>00:00</strong> முதல் <strong>00:00</strong>, முழு நாட்கள் கணக்கிடப்பட. கீழே <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> முழுக் காலத்துக்கும் தினசரி ஒரு நேரப் பகுதியைப் பயன்படுத்துகிறது.",
          voice: "டைம் ஃபார்மேட் பன்னிரண்டு, இருபத்து நான்கு மணிநேரக் கடிகாரங்களுக்கு இடையே மாற்றுகிறது. தொடக்க, முடிவுப் பெட்டிகள் ஒவ்வொரு தேதியின் நேரத்தையும் அமைக்கின்றன — இங்கே நள்ளிரவு முதல் நள்ளிரவு வரை, முழு நாட்களுக்கு.",
        },
        {
          label: 'அப்ளை', title: 'நாட்கள் அல்லது வாரங்கள் — பின் அப்ளை',
          body: "சாளரத்துக்குள் <strong>கிரானுலாரிட்டி</strong> காலத்துக்கு ஏற்றவற்றைத் தருகிறது — இரண்டு மாதங்களுக்கு <strong>நாட்கள்</strong> அல்லது <strong>வாரங்கள்</strong> (பதிவு முதலில் வாரங்களை முயன்று, பின் <strong>நாட்கள்</strong> தேர்ந்தெடுக்கிறது). <strong>அப்ளை செலக்ஷன்</strong> (கீழ் வலது) முழுப் பக்கத்தையும் மீண்டும் வரைகிறது; <strong>கேன்சல்</strong> பக்கத்தை மாற்றாமல் விடுகிறது.",
          voice: "சாளரத்துக்குள், இரண்டு மாதங்களுக்கு நாட்கள் அல்லது வாரங்களைத் தேர்ந்தெடுங்கள். பின் கீழ் வலதுபுற அப்ளை செலக்ஷனை அழுத்தினால் முழுப் பக்கமும் மீண்டும் வரையப்படும்.",
        },
        {
          label: 'முடிவு', title: 'இப்போது ஒவ்வொரு டைலும் உங்கள் காலத்தைக் காட்டுகிறது',
          body: "மீண்டும் <strong>Gitam University Analytics</strong>-இல், ஒவ்வொரு <strong>பிளான்ட் சம்மரி</strong> டைலும் <strong>அக்டோபர் 1 – நவம்பர் 30</strong> மொத்தம்: <strong>STP அவுட்லெட் ஓட்டம்</strong> <strong>8,795.89</strong>, <strong>AB-1 சம்ப்</strong> <strong>19,395.45</strong>, <strong>ஸ்டாஃப் ஈஸ்ட் டேங்க்</strong> <strong>82,057.17</strong>, <strong>NBH ஓவர்ஹெட் (டேங்க்-1)</strong> <strong>11,656</strong>. கீழ்ப் பட்டையின் <strong>சேவ் கரண்ட் வியூ</strong> இந்தக் காலத்தை அடுத்த முறைக்குச் சேமிக்கிறது.",
          voice: "பக்கத்துக்குத் திரும்பினால், ஒவ்வொரு டைலும் அக்டோபர், நவம்பர் மொத்தத்தைக் காட்டுகிறது. கீழ்ப் பட்டையின் சேவ் கரண்ட் வியூ இந்தக் காலத்தை அடுத்த முறைக்குச் சேமிக்கிறது.",
        },
        {
          label: 'கருவிகள்', title: 'விட்ஜெட்டின் மேல் சுட்டினால் கருவிகள்',
          body: "<strong>ஃப்ளோ அட் ஈச் பாயிண்ட்</strong> வரை உருட்டி, ஒரு விட்ஜெட்டின் தலைப்புப் பட்டையில் சுட்டியை வையுங்கள் — இங்கே <strong>போர்வெல் ஃப்ளோ (KLD)</strong>. ஐந்து ஐகான்கள் தோன்றும்: <strong>டவுன்லோட் CSV</strong> (கீழ் அம்பு), <strong>எக்ஸ்பாண்டட் வியூ</strong> (இரண்டு சாய்ந்த அம்புகள்), <strong>சூஸ் சார்ட்</strong>, <strong>எடிட்</strong> (பென்சில்), <strong>இன்ஃபோ</strong>. விரிவாக்கக் காட்சியைத் திறக்க <strong>இரட்டை-அம்பு ஐகானை</strong> அழுத்துங்கள்.",
          voice: "ஃப்ளோ அட் ஈச் பாயிண்ட் வரை உருட்டி, விட்ஜெட்டின் தலைப்புப் பட்டையின் மேல் சுட்டியை வையுங்கள். ஐந்து ஐகான்கள் தோன்றும் — டவுன்லோட், எக்ஸ்பாண்டட் வியூ, சூஸ் சார்ட், எடிட், இன்ஃபோ. விரிவாக்கக் காட்சிக்கு இரட்டை-அம்பு ஐகானை அழுத்துங்கள்.",
        },
        {
          label: 'விரிவாக்கம்', title: 'விரிவாக்கக் காட்சி',
          body: "<strong>எக்ஸ்பாண்டட் வியூ</strong> விட்ஜெட்டைப் பக்கத்தின் மேல் பெரிதாகத் திறக்கிறது — இங்கே <strong>போர்வெல் ஃப்ளோ</strong>, ஒவ்வொரு போர்வெல்லுக்கும் ஒரு கோடு. லெஜெண்டில் ஒரு பெயரைக் கிளிக் செய்தால் அந்தப் போர்வெல் மறையும் அல்லது தோன்றும்; வரைபடத்தின் குறுக்கே இழுத்தால் அந்தப் பகுதி பெரிதாகும்; <strong>ரீசெட் ஜூம்</strong> (மேல் வலது) மீண்டும் பழையபடி. மூடினால் பக்கத்துக்குத் திரும்புவீர்கள்.",
          voice: "எக்ஸ்பாண்டட் வியூ விட்ஜெட்டைப் பக்கத்தின் மேல் பெரிதாகத் திறக்கிறது. லெஜெண்டில் ஒரு போர்வெல்லைக் கிளிக் செய்து மறைக்கவோ காட்டவோ செய்யுங்கள், இழுத்து ஜூம் செய்யுங்கள், ரீசெட் ஜூமால் திரும்புங்கள்.",
        },
        {
          label: 'வரைபட வகை', title: 'சூஸ் சார்ட் → லைன் கிராஃப்',
          body: "<strong>சூஸ் சார்ட்</strong> விட்ஜெட் தன் தரவை எப்படி வரைகிறது என்பதை மாற்றுகிறது. <strong>போர்வெல் ஃப்ளோ</strong>வில் <strong>பார் கிராஃப்</strong>, <strong>லைன் கிராஃப்</strong> உள்ளன; பதிவு <strong>லைன் கிராஃப்</strong> தேர்ந்தெடுக்கிறது, அதனால் அட்டவணை இரண்டு மாதங்களில் ஒவ்வொரு போர்வெல்லுக்கும் ஒரு கோடாகிறது.",
          voice: "சூஸ் சார்ட் விட்ஜெட் தரவை எப்படி வரைகிறது என்பதை மாற்றுகிறது. இங்கே பார் கிராஃப், லைன் கிராஃப் உள்ளன — லைன் கிராஃப் தேர்ந்தெடுத்தால் அட்டவணை ஒவ்வொரு போர்வெல்லுக்கும் ஒரு கோடாகிறது.",
        },
        {
          label: 'பதிவிறக்கம்', title: 'டவுன்லோட் CSV',
          body: "தரவைப் பதிவிறக்க, விட்ஜெட்டின் மேல் சுட்டி <strong>டவுன்லோட் CSV</strong> அழுத்துங்கள் — வரிசையில் முதல், கீழ்-அம்பு ஐகான். கோப்பு உடனே சேமிக்கப்படும் — இங்கே <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong> — உலாவியின் <strong>பதிவிறக்கக் குமிழியில்</strong> (மேல் வலது) தோன்றும். அங்கே கிளிக் செய்து திறங்கள்.",
          voice: "தரவைப் பதிவிறக்க, விட்ஜெட்டின் மேல் சுட்டி டவுன்லோட் சி எஸ் வி அழுத்துங்கள் — வரிசையில் முதல், கீழ்-அம்பு ஐகான். கோப்பு மேல் வலதுபுற உலாவிப் பதிவிறக்கங்களில் தோன்றும். கிளிக் செய்து திறங்கள்.",
        },
        {
          label: 'Excel', title: 'நாளுக்கு ஒரு வரி, போர்வெல்லுக்கு ஒரு நெடுவரிசை',
          body: "அது <strong>Excel</strong>-இல் திறக்கும்: நெடுவரிசை A-இல் <strong>Date-Time</strong> — கிரானுலாரிட்டி <strong>நாட்கள்</strong> என்பதால் <strong>அக்டோபர் 1</strong> முதல் நாளுக்கு ஒரு வரி — குறுக்கே ஒவ்வொரு போர்வெல்லுக்கும் ஒரு நெடுவரிசை, <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong> வரை. வடிகட்ட, வரைபடமாக்க அல்லது அனுப்பத் தயார்.",
          voice: "Excel-இல் நாளுக்கு ஒரு வரி — கிரானுலாரிட்டி நாட்கள் என்பதால் — போர்வெல்லுக்கு ஒரு நெடுவரிசை; வடிகட்ட, வரைபடமாக்க அல்லது அனுப்பத் தயார்.",
        },
        {
          label: 'நிறைவு', title: 'காலண்டர், விட்ஜெட், பதிவிறக்கம்',
          body: "<strong>சைட்பார் → Gitam University → Gitam University Analytics</strong>-இல் முழு வழிமுறை: தேதிப் பட்டையின் முடிவில் உள்ள <strong>காலண்டர் பொத்தான்</strong> காலத்தையும் கிரானுலாரிட்டியையும் அமைக்கிறது; விட்ஜெட்டின் மேல் சுட்டினால் <strong>எக்ஸ்பாண்டட் வியூ</strong>, <strong>சூஸ் சார்ட்</strong>, <strong>டவுன்லோட் CSV</strong>. தேதிகளை மாற்றினால் இதே கிளிக்குகள் எந்த மாதத்தையும் தரும்.",
          voice: "இதுதான் வழிமுறை — காலண்டர் பொத்தான் காலத்தை அமைக்கிறது, விட்ஜெட்டின் மேல் சுட்டினால் விரிவாக்கக் காட்சி, வரைபட வகை, பதிவிறக்கம் கிடைக்கும். எந்த மாதத்துக்கும் தேதிகளை மாற்றுங்கள்.",
          tip: { type: 'tipLabel', text: 'சேவ் கரண்ட் வியூ உங்கள் காலத்தையும் கிரானுலாரிட்டியையும் சேமிக்கும் — அடுத்த மாதம் ஒரே கிளிக்கில்.' },
        },
      ],
    },
    mr: {
      title: 'गीतम युनिव्हर्सिटी,<br><em>बोअरवेल डेटा, प्रत्येक नियंत्रणासह.</em>',
      subtitle:
        'रेकॉर्डिंग ज्या-ज्या नियंत्रणावर जाते: पेज कुठे आहे, ग्रॅन्युलॅरिटी, टाइम विंडो उघडणारे कॅलेंडर बटण, एक्सपँडेड व्ह्यू, चार्टचा प्रकार — आणि डेटा Excel मध्ये कसा डाउनलोड करायचा.',
      chapter: 'डेमो · गीतम युनिव्हर्सिटी',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'गीतम युनिव्हर्सिटी → ॲनालिटिक्स',
          body: "वर डावीकडचा <strong>मेन्यू आयकॉन</strong> साइडबार उघडतो: <strong>Dashboard</strong>, <strong>Inventory</strong>, <strong>Tickets</strong>, <strong>Visualisation</strong> आणि <strong>Gitam University</strong> गट. तो उघडला की <strong>साइडबार → Gitam University → Maintenance</strong> आणि <strong>साइडबार → Gitam University → Gitam University Analytics</strong> — पुढचे सगळे टप्पे याच पेजवर आहेत.",
          voice: "मेन्यू आयकॉनमधून साइडबार उघडा, गीतम युनिव्हर्सिटी उघडा, आणि गीतम युनिव्हर्सिटी ॲनालिटिक्सवर क्लिक करा. पुढचे सगळे टप्पे याच पेजवर आहेत.",
        },
        {
          label: 'ग्रॅन्युलॅरिटी', title: 'ग्रॅन्युलॅरिटी',
          body: "<strong>साइडबार → Gitam University → Gitam University Analytics</strong> वर, तारखांच्या पट्टीतील पहिले नियंत्रण <strong>ग्रॅन्युलॅरिटी</strong> — इथे <strong>तास</strong>. पेजवरचा प्रत्येक चार्ट आणि टेबल किती बारीक भागांत विभागायचा हे ते ठरवते. त्याचे पर्याय कालावधीनुसार बदलतात: एका दिवसासाठी <strong>तास</strong> किंवा <strong>दिवस</strong>, दोन महिन्यांसाठी <strong>दिवस</strong> किंवा <strong>आठवडे</strong>. शेजारी प्रीसेट (<strong>मागील 24 तास</strong>).",
          voice: "गीतम युनिव्हर्सिटी ॲनालिटिक्सवर पहिले नियंत्रण ग्रॅन्युलॅरिटी — इथे तास. प्रत्येक चार्ट किती बारीक विभागायचा हे ते ठरवते, आणि त्याचे पर्याय तुम्ही निवडलेल्या कालावधीनुसार बदलतात.",
        },
        {
          label: 'टाइम विंडो', title: 'कॅलेंडर बटण टाइम विंडो उघडते',
          body: "वेळ सेट करण्यासाठी <strong>कॅलेंडर बटण</strong> दाबा — <strong>तारखांच्या पट्टीच्या उजव्या टोकाला</strong>, <strong>पासून</strong> आणि <strong>पर्यंत</strong> तारखांनंतरचा गोल आयकॉन. त्यातून टाइम-सेटिंग विंडो उघडते, जिथे संपूर्ण कालावधी एकाच ठिकाणी निवडला जातो.",
          voice: "वेळ सेट करण्यासाठी कॅलेंडर बटण दाबा — तारखांच्या पट्टीच्या उजव्या टोकाला, पासून आणि पर्यंत तारखांनंतरचा गोल आयकॉन. त्यातून टाइम-सेटिंग विंडो उघडते.",
        },
        {
          label: 'प्रीसेट', title: 'प्रीसेट — किंवा कस्टम',
          body: "विंडोच्या वर एका-क्लिकचे प्रीसेट: <strong>आज</strong>, <strong>काल</strong>, <strong>मागील 24 तास</strong>, <strong>मागील 3 / 7 / 10 / 30 दिवस</strong>, <strong>मागील 3 महिने</strong>, <strong>मागील 6 महिने</strong>. इतर कोणत्याही कालावधीसाठी <strong>कस्टम</strong> दाबा. वर डावीकडे <strong>सिलेक्टेड पीरियड</strong> तुम्ही निवडलेले नेहमी दाखवते.",
          voice: "वर आजपासून मागील सहा महिन्यांपर्यंत एका-क्लिकचे प्रीसेट आहेत. इतर कोणत्याही कालावधीसाठी कस्टम दाबा. वर डावीकडे सिलेक्टेड पीरियड तुमची निवड दाखवते.",
        },
        {
          label: 'तारखा', title: 'महिन्यासाठी बाण, तारखांसाठी क्लिक',
          body: "दोन महिने शेजारी दिसतात. <strong>‹ ›</strong> बाण एक महिना मागे किंवा पुढे नेतात — इथे मागे <strong>ऑक्टोबर</strong> पर्यंत. आधी सुरुवातीची, मग शेवटची तारीख क्लिक करा: <strong>1 ऑक्टोबर</strong> ते <strong>30 नोव्हेंबर 2026</strong>, मधले दिवस रंगाने भरतात.",
          voice: "बाण एक महिना मागे किंवा पुढे नेतात. आधी सुरुवातीची, मग शेवटची तारीख क्लिक करा — इथे एक ऑक्टोबर ते तीस नोव्हेंबर.",
        },
        {
          label: 'वेळ', title: 'टाइम फॉरमॅट आणि पासून / पर्यंत वेळ',
          body: "<strong>टाइम फॉरमॅट</strong> घड्याळ <strong>12 तास</strong> आणि <strong>24 तास</strong> यांत बदलतो. <strong>पासून</strong> आणि <strong>पर्यंत</strong> बॉक्स प्रत्येक तारखेची वेळ ठरवतात — इथे <strong>00:00</strong> ते <strong>00:00</strong>, म्हणजे पूर्ण दिवस मोजले जातात. खाली <strong>स्मार्ट अवर्स</strong> संपूर्ण कालावधीत रोजचा एक वेळ-स्लॉट लागू करते.",
          voice: "टाइम फॉरमॅट बारा आणि चोवीस तासांच्या घड्याळात बदलतो. पासून आणि पर्यंत बॉक्स प्रत्येक तारखेची वेळ ठरवतात — इथे मध्यरात्री ते मध्यरात्री, पूर्ण दिवसांसाठी.",
        },
        {
          label: 'अप्लाय', title: 'दिवस किंवा आठवडे — मग अप्लाय',
          body: "विंडोमधली <strong>ग्रॅन्युलॅरिटी</strong> कालावधीला साजेसे पर्याय देते — दोन महिन्यांसाठी <strong>दिवस</strong> किंवा <strong>आठवडे</strong> (रेकॉर्डिंग आधी आठवडे वापरून पाहते, मग <strong>दिवस</strong> निवडते). <strong>अप्लाय सिलेक्शन</strong> (खाली उजवीकडे) संपूर्ण पेज पुन्हा काढते; <strong>कॅन्सल</strong> पेज जसे होते तसे ठेवते.",
          voice: "विंडोमध्ये, दोन महिन्यांसाठी दिवस किंवा आठवडे निवडा. मग खाली उजवीकडे अप्लाय सिलेक्शन दाबा, आणि संपूर्ण पेज पुन्हा काढले जाते.",
        },
        {
          label: 'निकाल', title: 'आता प्रत्येक टाइल तुमचा कालावधी दाखवते',
          body: "पुन्हा <strong>Gitam University Analytics</strong> वर, आता <strong>प्लांट समरी</strong> ची प्रत्येक टाइल <strong>1 ऑक्टोबर – 30 नोव्हेंबर</strong> चे एकूण: <strong>STP आउटलेट फ्लो</strong> <strong>8,795.89</strong>, <strong>AB-1 संप</strong> <strong>19,395.45</strong>, <strong>स्टाफ ईस्ट टाकी</strong> <strong>82,057.17</strong>, <strong>NBH ओव्हरहेड (टाकी-1)</strong> <strong>11,656</strong>. खालच्या पट्टीतील <strong>सेव्ह करंट व्ह्यू</strong> हा कालावधी पुढच्या वेळेसाठी जपतो.",
          voice: "पेजवर परत, आता प्रत्येक टाइल ऑक्टोबर आणि नोव्हेंबरचे एकूण दाखवते. खालच्या पट्टीतील सेव्ह करंट व्ह्यू हा कालावधी पुढच्या वेळेसाठी जपतो.",
        },
        {
          label: 'साधने', title: 'विजेटवर होव्हर करा, साधने दिसतील',
          body: "<strong>फ्लो ॲट ईच पॉइंट</strong> पर्यंत स्क्रोल करा आणि एखाद्या विजेटच्या टायटल बारवर पॉइंटर ठेवा — इथे <strong>बोअरवेल फ्लो (KLD)</strong>. पाच आयकॉन दिसतात: <strong>डाउनलोड CSV</strong> (खाली बाण), <strong>एक्सपँडेड व्ह्यू</strong> (दोन तिरके बाण), <strong>चूज चार्ट</strong>, <strong>एडिट</strong> (पेन्सिल) आणि <strong>इन्फो</strong>. एक्सपँडेड व्ह्यू उघडण्यासाठी <strong>दोन-बाणांचा आयकॉन</strong> दाबा.",
          voice: "फ्लो ॲट ईच पॉइंटपर्यंत स्क्रोल करा आणि विजेटच्या टायटल बारवर होव्हर करा. पाच आयकॉन दिसतात — डाउनलोड, एक्सपँडेड व्ह्यू, चूज चार्ट, एडिट आणि इन्फो. एक्सपँडेड व्ह्यूसाठी दोन-बाणांचा आयकॉन दाबा.",
        },
        {
          label: 'एक्सपँडेड', title: 'एक्सपँडेड व्ह्यू',
          body: "<strong>एक्सपँडेड व्ह्यू</strong> विजेट पेजच्या वर मोठे उघडतो — इथे <strong>बोअरवेल फ्लो</strong>, प्रत्येक बोअरवेलची एक रेषा. लेजेंडमधल्या नावावर क्लिक केल्यास तो बोअरवेल लपतो किंवा दिसतो, चार्टवर ओढल्यास त्या भागावर झूम होते, आणि <strong>रीसेट झूम</strong> (वर उजवीकडे) ने परत. बंद केल्यावर पेजवर परत येता.",
          voice: "एक्सपँडेड व्ह्यू विजेट पेजच्या वर मोठे उघडतो. लेजेंडमधल्या बोअरवेलवर क्लिक करून तो लपवा किंवा दाखवा, ओढून झूम करा, आणि रीसेट झूमने परत या.",
        },
        {
          label: 'चार्ट प्रकार', title: 'चूज चार्ट → लाइन ग्राफ',
          body: "<strong>चूज चार्ट</strong> विजेट आपला डेटा कसा दाखवतो ते बदलतो. <strong>बोअरवेल फ्लो</strong> वर त्यात <strong>बार ग्राफ</strong> आणि <strong>लाइन ग्राफ</strong> आहेत; रेकॉर्डिंग <strong>लाइन ग्राफ</strong> निवडते, म्हणून टेबल दोन महिन्यांत प्रत्येक बोअरवेलची एक रेषा बनते.",
          voice: "चूज चार्ट विजेट डेटा कसा दाखवतो ते बदलतो. इथे बार ग्राफ आणि लाइन ग्राफ आहेत — लाइन ग्राफ निवडा, आणि टेबल प्रत्येक बोअरवेलची एक रेषा बनते.",
        },
        {
          label: 'डाउनलोड', title: 'डाउनलोड CSV',
          body: "डेटा डाउनलोड करण्यासाठी विजेटवर होव्हर करा आणि <strong>डाउनलोड CSV</strong> दाबा — ओळीतला पहिला, खाली-बाणाचा आयकॉन. फाइल लगेच सेव्ह होते — इथे <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong> — आणि ब्राउझरच्या <strong>डाउनलोड बबल</strong> मध्ये (वर उजवीकडे) दिसते. तिथेच क्लिक करून उघडा.",
          voice: "डेटा डाउनलोड करण्यासाठी विजेटवर होव्हर करा आणि डाउनलोड सी एस व्ही दाबा — ओळीतला पहिला, खाली-बाणाचा आयकॉन. फाइल वर उजवीकडे ब्राउझरच्या डाउनलोडमध्ये दिसते. ती क्लिक करून उघडा.",
        },
        {
          label: 'Excel', title: 'दिवसाला एक ओळ, बोअरवेलला एक कॉलम',
          body: "ती <strong>Excel</strong> मध्ये उघडते: कॉलम A मध्ये <strong>Date-Time</strong> — ग्रॅन्युलॅरिटी <strong>दिवस</strong> होती म्हणून <strong>1 ऑक्टोबर</strong> पासून दिवसाला एक ओळ — आणि पुढे प्रत्येक बोअरवेलचा एक कॉलम, <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong> पर्यंत. फिल्टर, चार्ट किंवा फॉरवर्ड करण्यासाठी तयार.",
          voice: "Excel मध्ये दिवसाला एक ओळ — कारण ग्रॅन्युलॅरिटी दिवस होती — आणि बोअरवेलला एक कॉलम, फिल्टर, चार्ट किंवा पाठवण्यासाठी तयार.",
        },
        {
          label: 'सारांश', title: 'कॅलेंडर, विजेट, डाउनलोड',
          body: "<strong>साइडबार → Gitam University → Gitam University Analytics</strong> वर संपूर्ण पद्धत: तारखांच्या पट्टीच्या शेवटचे <strong>कॅलेंडर बटण</strong> कालावधी आणि ग्रॅन्युलॅरिटी ठरवते; विजेटवर होव्हर केल्यास <strong>एक्सपँडेड व्ह्यू</strong>, <strong>चूज चार्ट</strong> आणि <strong>डाउनलोड CSV</strong>. तारखा बदला, आणि हेच क्लिक तुम्हाला कोणताही महिना देतील.",
          voice: "हीच पद्धत — कॅलेंडर बटण कालावधी ठरवते, आणि विजेटवर होव्हर केल्यावर एक्सपँडेड व्ह्यू, चार्टचा प्रकार आणि डाउनलोड मिळतात. कोणत्याही महिन्यासाठी तारखा बदला.",
          tip: { type: 'tipLabel', text: 'सेव्ह करंट व्ह्यू तुमचा कालावधी आणि ग्रॅन्युलॅरिटी जपतो, म्हणजे पुढचा महिना एका क्लिकवर.' },
        },
      ],
    },
  },
};

export default lesson;
