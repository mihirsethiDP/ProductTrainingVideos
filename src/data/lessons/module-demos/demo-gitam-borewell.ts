import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-gitam-borewell`;

/**
 * Demo — Gitam University: pulling a borewell flow report (hidden module-demos)
 *
 * Built from the 1:03 recording uploaded 2026-12-02 (Content Studio job
 * 5fddedea, demo_style=overview, no notes). New lesson — the earlier
 * campus-wide Gitam demo (demo-gitam-dashboard) was purged by retention.
 *
 * The recording is one focused task, not a platform tour: side menu →
 * Gitam University → Gitam University Analytics (Plant Summary for the last
 * 24 hours) → range picker set to Custom, 1 Oct – 30 Nov 2026, 24-hour
 * clock, granularity Days (Weeks tried first) → Apply → Plant Summary for the
 * two months → Flow at each point (Borewell Flow table, Tanker Flow, Pipeline
 * flow, Flow from sump/tank to OHT, STP Outlet, Borewell-1…12 flow-rate
 * charts) → Borewell Flow switched to a Line Graph via Choose chart →
 * Download CSV → widgetData (35).csv opened in Excel (one row per day, one
 * column per borewell).
 *
 * Style: `overview` — one step per screen, short voices, ~2 minutes. Scoped
 * to what the recording shows: "your borewell report in a minute".
 * Real 1280px frames; the baked OS cursor is erased from every one (delogo
 * on flat ground; an in-frame clone at the NBH(N) tile edge; cross-frame
 * patches on the Pipeline axis label and the Excel cell it covered).
 *
 * Judgement calls:
 *  - Plant controls and today's Plant Summary share one frame (two steps,
 *    different spotlights) — the recording only shows the page top once.
 *  - After Apply, Total Water Received / from Borewell / supplied were still
 *    loading when the presenter scrolled on; the copy quotes the tiles that
 *    did load and says the first three were still loading.
 *  - Choose chart and Download CSV share one step on the frame where the
 *    Line Graph and the finished download are both on screen.
 *  - Excel's Document Recovery pane (local files) is skipped — frame chosen
 *    after it was closed.
 *  - Several borewell columns repeat one value day after day (e.g. 65535,
 *    a sensor's ceiling value); the copy doesn't interpret them.
 *  - Maintenance and Visualisation appear in the menu only; named, not shown.
 */
const lesson: Lesson = {
  id: 'demo-gitam-borewell',
  moduleId: 'module-demos',
  lessonNumber: 22,
  estimatedMinutes: 2,
  expiresAt: '2027-01-01', // 30 days after the job's upload (2026-12-02) — purged by cleanup-demos
  screenshots: {
    nav: `${BASE}/nav.jpg`,
    analytics: `${BASE}/analytics.jpg`,
    range: `${BASE}/range.jpg`,
    summary: `${BASE}/summary.jpg`,
    flow: `${BASE}/flow.jpg`,
    download: `${BASE}/download.jpg`,
    excel: `${BASE}/excel.jpg`,
  },
  layouts: [
    // S1 — side menu → Gitam University Analytics
    {
      mode: 'detail', screenshot: 'nav', caption: 'Gitam University → Analytics',
      spotlight: { top: '30.4%', left: '0%', width: '15.8%', height: '20.6%' },
      cursor: [
        { at: 0, x: 4, y: 13.3 },
        { at: 0.2, x: 4, y: 27 },
        { at: 0.4, x: 7, y: 33.8 },
        { at: 0.6, x: 6, y: 40.7 },
        { at: 0.8, x: 8, y: 47.5, click: true },
      ],
    },
    // S2 — page controls
    {
      mode: 'detail', screenshot: 'analytics', caption: 'The controls that drive the page',
      spotlight: { top: '9.8%', left: '1.5%', width: '97%', height: '22.4%' },
      cursor: [
        { at: 0, x: 11, y: 25.8 },
        { at: 0.25, x: 47.5, y: 25.8 },
        { at: 0.4, x: 56.4, y: 25.8 },
        { at: 0.55, x: 69, y: 25.8 },
        { at: 0.68, x: 84.4, y: 25.8 },
        { at: 0.8, x: 80.9, y: 14.4 },
        { at: 0.9, x: 85.9, y: 14.4 },
        { at: 0.97, x: 90.9, y: 14.4 },
      ],
    },
    // S3 — Plant Summary, last 24 hours
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Plant Summary — the last 24 hours',
      spotlight: { top: '39.5%', left: '1.6%', width: '93.4%', height: '49.5%' },
      cursor: [
        { at: 0, x: 7.2, y: 54.5 },
        { at: 0.25, x: 18.8, y: 57.5 },
        { at: 0.45, x: 30.6, y: 55 },
        { at: 0.6, x: 42.2, y: 56.5 },
        { at: 0.8, x: 7.2, y: 79.5 },
        { at: 0.92, x: 18.8, y: 81 },
      ],
    },
    // S4 — range picker: Custom 1 Oct – 30 Nov, Days
    {
      mode: 'detail', screenshot: 'range', caption: 'Any window — here, two whole months',
      spotlight: { top: '6.3%', left: '14.1%', width: '71.7%', height: '87%' },
      cursor: [
        { at: 0, x: 63.6, y: 22.5 },
        { at: 0.18, x: 52.5, y: 45.3 },
        { at: 0.32, x: 65.5, y: 68.4 },
        { at: 0.48, x: 31.3, y: 31.1 },
        { at: 0.6, x: 18.4, y: 43.2 },
        { at: 0.72, x: 19, y: 61.8 },
        { at: 0.8, x: 19, y: 67.7 },
        { at: 0.92, x: 77.7, y: 85.5, click: true },
      ],
    },
    // S5 — Plant Summary for Oct–Nov
    {
      mode: 'detail', screenshot: 'summary', caption: 'Two months of totals',
      spotlight: { top: '8.8%', left: '1.8%', width: '93.1%', height: '80.4%' },
      cursor: [
        { at: 0, x: 40.2, y: 21.5 },
        { at: 0.18, x: 52.8, y: 19.3 },
        { at: 0.32, x: 64.4, y: 19.8 },
        { at: 0.48, x: 4.3, y: 44.3 },
        { at: 0.6, x: 40.5, y: 44.3 },
        { at: 0.7, x: 17.5, y: 71.5 },
        { at: 0.8, x: 7.2, y: 20.3 },
        { at: 0.92, x: 12.5, y: 94.4 },
      ],
    },
    // S6 — Flow at each point
    {
      mode: 'detail', screenshot: 'flow', caption: 'Flow at each point',
      spotlight: { top: '16.9%', left: '1.9%', width: '96%', height: '52%' },
      cursor: [
        { at: 0, x: 7.3, y: 19.4 },
        { at: 0.15, x: 10.3, y: 33.8 },
        { at: 0.28, x: 22.3, y: 40.4 },
        { at: 0.45, x: 31.1, y: 19.4 },
        { at: 0.58, x: 55.5, y: 19.4 },
        { at: 0.7, x: 83.5, y: 19.4 },
        { at: 0.82, x: 6.6, y: 73 },
        { at: 0.92, x: 36.7, y: 73 },
      ],
    },
    // S7 — Choose chart → Line Graph, then Download CSV
    {
      mode: 'detail', screenshot: 'download', caption: 'Chart it, then download it',
      spotlight: { top: '16.9%', left: '1.9%', width: '23.4%', height: '52%' },
      cursor: [
        { at: 0, x: 7.3, y: 19.4 },
        { at: 0.2, x: 24, y: 19.4, click: true },
        { at: 0.4, x: 11.7, y: 50.7 },
        { at: 0.55, x: 21.1, y: 24 },
        { at: 0.75, x: 24, y: 19.4, click: true },
        { at: 0.9, x: 75.9, y: 3.4 },
      ],
    },
    // S8 — the CSV in Excel
    {
      mode: 'detail', screenshot: 'excel', caption: 'One row per day, one column per borewell',
      spotlight: { top: '23.3%', left: '1.6%', width: '77%', height: '67.9%' },
      cursor: [
        { at: 0, x: 3.9, y: 25.2 },
        { at: 0.2, x: 4.1, y: 28.4 },
        { at: 0.4, x: 25, y: 25.2 },
        { at: 0.6, x: 55.8, y: 47.5 },
        { at: 0.72, x: 60.5, y: 50.7 },
        { at: 0.9, x: 12.7, y: 93.6 },
      ],
    },
    // S9 — wrap
    {
      mode: 'detail', screenshot: 'analytics', caption: 'Your borewell report, any month',
      spotlight: { top: '19.8%', left: '43.8%', width: '54.5%', height: '12%' },
      cursor: [
        { at: 0, x: 56.4, y: 25.8 },
        { at: 0.35, x: 69, y: 25.8 },
        { at: 0.6, x: 84.4, y: 25.8 },
        { at: 0.85, x: 95.3, y: 25.8 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Gitam University,<br><em>your borewell report in a minute.</em>',
      subtitle:
        'From the menu to a spreadsheet: open Gitam University Analytics, set a two-month window, read the totals and the flow at each point, then download the borewell figures for Excel.',
      chapter: 'Demo · Gitam University',
      steps: [
        {
          label: 'Navigate', title: 'Gitam University → Analytics',
          body: "The <strong>menu icon</strong> (top left) opens the sidebar. Its entries: <strong>sidebar → Dashboard</strong>, <strong>sidebar → Inventory</strong>, <strong>sidebar → Tickets</strong>, <strong>sidebar → Visualisation</strong>, and the <strong>Gitam University</strong> group — <strong>sidebar → Gitam University → Maintenance</strong> and <strong>sidebar → Gitam University → Gitam University Analytics</strong>, the page this whole report comes from.",
          voice: "Open the sidebar from the menu icon. It lists Dashboard, Inventory, Tickets and Visualisation, plus the Gitam University group — expand it for Maintenance and Gitam University Analytics, the page your borewell report comes from.",
        },
        {
          label: 'Controls', title: 'The controls that drive the page',
          body: "From the sidebar, open <strong>Gitam University → Gitam University Analytics</strong>. One bar drives every widget below: the <strong>Page</strong> selector (<strong>Dashboard page</strong>), <strong>Granularity</strong> (<strong>Hours</strong>), the preset <strong>Last 24 Hours</strong> and the <strong>From</strong> / <strong>To</strong> dates. Top right sit <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong> and <strong>edit layout</strong>.",
          voice: "From the sidebar, open Gitam University, then Gitam University Analytics. One bar drives the whole page — the page selector, granularity, a preset window and the from and to dates. Refresh, download and settings sit top right.",
        },
        {
          label: 'Summary', title: 'Plant Summary — the last 24 hours',
          body: "<strong>Plant Summary</strong> sits at the top of <strong>sidebar → Gitam University → Gitam University Analytics</strong> and opens on the last 24 hours: <strong>Total Water Received</strong> <strong>329.88 KLD</strong>, of which <strong>329.83</strong> from the borewells, <strong>Total water supplied</strong> <strong>370.28</strong> and <strong>STP Outlet flow</strong> <strong>145.20</strong>. Below, the daily intake of each tank and building, plus <strong>tankers</strong> (<strong>0.05</strong>) — and <strong>pipeline</strong>, which shows <em>No Data Available</em>.",
          voice: "Plant summary sits at the top of Gitam University Analytics, and opens on the last twenty-four hours. Almost all of the water received came from your borewells, with the intake of every tank and building below.",
        },
        {
          label: 'Window', title: 'Any window — here, two whole months',
          body: "On <strong>Gitam University Analytics</strong>, click the <strong>calendar button</strong> at the end of the date bar to open the range picker. Presets run from <strong>Today</strong> to <strong>Last 6 Months</strong>, or pick <strong>Custom</strong> dates — here <strong>Oct 1 – Nov 30, 2026</strong>, with the <strong>24 Hour</strong> clock at <strong>00:00</strong>. <strong>Smart Hours</strong> reuses one daily time slot. <strong>Granularity</strong> follows the window — <strong>Days</strong> or <strong>Weeks</strong> — and <strong>Apply Selection</strong> redraws the page.",
          voice: "On Gitam University Analytics, click the calendar button at the end of the date bar. Pick custom dates — here the first of October to the thirtieth of November — choose days or weeks, then apply the selection.",
        },
        {
          label: 'Totals', title: 'Two months of totals',
          body: "Back on <strong>Gitam University Analytics</strong>, every <strong>Plant Summary</strong> tile now totals <strong>October and November</strong>: <strong>STP Outlet flow</strong> <strong>8,795.89</strong>, <strong>AB-1 Sump</strong> intake <strong>19,395.45</strong>, <strong>Staff East tank</strong> <strong>82,057.17</strong>, <strong>NBH(N)</strong> <strong>5,202</strong>, <strong>NBH Overhead (Tank-1)</strong> <strong>11,656</strong> and tankers <strong>5.38</strong>. The first three tiles were still loading in the recording. <strong>Save Current View</strong> (bottom bar) keeps this window for next time.",
          voice: "Back on Gitam University Analytics, every tile now totals the two months — sumps, tanks, buildings and tankers. Save current view, in the bar at the bottom, keeps this window for next time.",
        },
        {
          label: 'Flow', title: 'Flow at each point',
          body: "Scroll down <strong>sidebar → Gitam University → Gitam University Analytics</strong> to <strong>Flow at each point</strong>, which follows the water: <strong>Borewell Flow (KLD)</strong> lists every borewell — <strong>Kempegowda Park</strong>, <strong>AB-1 South West corner</strong>, <strong>Kokila Sadan West Side</strong>, <strong>Vinay Sadan West Side</strong>, <strong>Opposite Staff Quarters</strong> and more — then <strong>Tanker Flow</strong>, <strong>Pipeline flow</strong> and <strong>Flow from sump/tank to OHT</strong>. Below: <strong>STP Outlet</strong> and the <strong>Borewell-1 to Borewell-12</strong> flow-rate charts (KL/Hr).",
          voice: "Scroll down Gitam University Analytics to flow at each point. It follows the water — every borewell, then tankers, pipeline and the sump-to-overhead-tank transfers, with flow rates for all twelve borewells below.",
        },
        {
          label: 'Download', title: 'Chart it, then download it',
          body: "In <strong>Flow at each point</strong> on <strong>Gitam University Analytics</strong>, hover any widget for its tools. <strong>Choose chart</strong> switches <strong>Borewell Flow</strong> from a table to a <strong>Line Graph</strong> — one line per borewell across the two months. <strong>Download CSV</strong> saves the widget's data; here <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong>, done in a second.",
          voice: "In flow at each point, hover a widget for its tools. Choose chart turns the borewell table into a line graph, and download C S V saves its data in a second.",
        },
        {
          label: 'Excel', title: 'One row per day, one column per borewell',
          body: "Open the file from your browser's <strong>downloads</strong> bubble (top right) and it lands in <strong>Excel</strong>: <strong>Date-Time</strong> down column A — one row per day from <strong>01 Oct</strong> — and one column per borewell across, through <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong>. Two borewells only begin reporting on <strong>7–8 Oct</strong>. Ready to filter, chart or forward.",
          voice: "Open the file from your browser's downloads, and in Excel it's one row per day and one column per borewell — ready to filter, chart or forward to your team.",
        },
        {
          label: 'Wrap', title: 'Your borewell report, any month',
          body: "That's the whole report: <strong>sidebar → Gitam University → Gitam University Analytics</strong>, set the <strong>window</strong> and <strong>granularity</strong> from the calendar button, read <strong>Plant Summary</strong> and <strong>Flow at each point</strong>, then <strong>Download CSV</strong> from the widget you need. Change the dates and the same steps give you any month — or any week.",
          voice: "That's it — from the sidebar, open Gitam University Analytics, pick the window, read the summary and flow at each point, and download the borewell widget. Change the dates for any month or week.",
          tip: { type: 'tipLabel', text: 'Save Current View keeps your window and granularity, so next month is one click.' },
        },
      ],
    },
    hi: {
      title: 'गीतम यूनिवर्सिटी,<br><em>आपकी बोरवेल रिपोर्ट एक मिनट में।</em>',
      subtitle:
        'मेन्यू से स्प्रेडशीट तक: गीतम यूनिवर्सिटी एनालिटिक्स खोलें, दो महीने की अवधि चुनें, कुल योग और हर बिंदु का फ्लो पढ़ें, फिर बोरवेल के आँकड़े Excel के लिए डाउनलोड करें।',
      chapter: 'डेमो · गीतम यूनिवर्सिटी',
      steps: [
        {
          label: 'नेविगेशन', title: 'गीतम यूनिवर्सिटी → एनालिटिक्स',
          body: "ऊपर बाईं ओर का <strong>मेन्यू आइकन</strong> साइडबार खोलता है। इसकी एंट्रियाँ: <strong>साइडबार → Dashboard</strong>, <strong>साइडबार → Inventory</strong>, <strong>साइडबार → Tickets</strong>, <strong>साइडबार → Visualisation</strong>, और <strong>Gitam University</strong> ग्रुप — <strong>साइडबार → Gitam University → Maintenance</strong> और <strong>साइडबार → Gitam University → Gitam University Analytics</strong>, वही पेज जहाँ से यह पूरी रिपोर्ट बनती है।",
          voice: "मेन्यू आइकन से साइडबार खोलें। इसमें डैशबोर्ड, इन्वेंटरी, टिकट और विज़ुअलाइज़ेशन हैं, साथ में गीतम यूनिवर्सिटी ग्रुप — उसे खोलें तो मेंटेनेंस और गीतम यूनिवर्सिटी एनालिटिक्स मिलते हैं, जहाँ से आपकी बोरवेल रिपोर्ट आती है।",
        },
        {
          label: 'कंट्रोल', title: 'पेज चलाने वाले कंट्रोल',
          body: "साइडबार से <strong>Gitam University → Gitam University Analytics</strong> खोलें। एक ही बार नीचे के हर विजेट को चलाता है: <strong>पेज</strong> सेलेक्टर (<strong>डैशबोर्ड पेज</strong>), <strong>ग्रैन्युलैरिटी</strong> (<strong>घंटे</strong>), प्रीसेट <strong>पिछले 24 घंटे</strong> और <strong>से</strong> / <strong>तक</strong> की तारीखें। ऊपर दाईं ओर <strong>रिफ़्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong> और <strong>लेआउट एडिट</strong> हैं।",
          voice: "साइडबार से गीतम यूनिवर्सिटी, फिर गीतम यूनिवर्सिटी एनालिटिक्स खोलें। एक ही बार पूरा पेज चलाता है — पेज सेलेक्टर, ग्रैन्युलैरिटी, प्रीसेट अवधि और से और तक की तारीखें। रिफ़्रेश, डाउनलोड और सेटिंग्स ऊपर दाईं ओर हैं।",
        },
        {
          label: 'समरी', title: 'प्लांट समरी — पिछले 24 घंटे',
          body: "<strong>प्लांट समरी</strong> <strong>साइडबार → Gitam University → Gitam University Analytics</strong> में सबसे ऊपर है और पिछले 24 घंटों पर खुलती है: <strong>कुल प्राप्त पानी</strong> <strong>329.88 KLD</strong>, जिसमें से <strong>329.83</strong> बोरवेल से, <strong>कुल सप्लाई</strong> <strong>370.28</strong> और <strong>STP आउटलेट फ्लो</strong> <strong>145.20</strong>। नीचे हर टैंक और बिल्डिंग का दैनिक इनटेक, साथ में <strong>टैंकर</strong> (<strong>0.05</strong>) — और <strong>पाइपलाइन</strong>, जिसमें <em>No Data Available</em> दिखता है।",
          voice: "प्लांट समरी गीतम यूनिवर्सिटी एनालिटिक्स में सबसे ऊपर है, और पिछले चौबीस घंटों पर खुलती है। लगभग सारा पानी आपके बोरवेल से आया, और नीचे हर टैंक और बिल्डिंग का इनटेक है।",
        },
        {
          label: 'अवधि', title: 'कोई भी अवधि — यहाँ पूरे दो महीने',
          body: "<strong>Gitam University Analytics</strong> पर, तारीख वाली पट्टी के अंत में <strong>कैलेंडर बटन</strong> दबाकर रेंज पिकर खोलें। इसमें <strong>आज</strong> से <strong>पिछले 6 महीने</strong> तक के प्रीसेट हैं, या <strong>कस्टम</strong> तारीखें — यहाँ <strong>1 अक्टूबर – 30 नवंबर 2026</strong>, <strong>24 घंटे</strong> की घड़ी पर <strong>00:00</strong>। <strong>स्मार्ट आवर्स</strong> रोज़ का एक टाइम-स्लॉट दोहराता है। <strong>ग्रैन्युलैरिटी</strong> अवधि के अनुसार चलती है — <strong>दिन</strong> या <strong>हफ़्ते</strong> — और <strong>अप्लाई सिलेक्शन</strong> पेज फिर से बनाता है।",
          voice: "गीतम यूनिवर्सिटी एनालिटिक्स पर, तारीख वाली पट्टी के अंत में कैलेंडर बटन दबाएँ। कस्टम तारीखें चुनें — यहाँ एक अक्टूबर से तीस नवंबर — दिन या हफ़्ते चुनें, फिर सिलेक्शन अप्लाई करें।",
        },
        {
          label: 'कुल योग', title: 'दो महीनों का कुल योग',
          body: "<strong>Gitam University Analytics</strong> पर वापस, अब <strong>प्लांट समरी</strong> की हर टाइल <strong>अक्टूबर और नवंबर</strong> का योग दिखाती है: <strong>STP आउटलेट फ्लो</strong> <strong>8,795.89</strong>, <strong>AB-1 सम्प</strong> इनटेक <strong>19,395.45</strong>, <strong>स्टाफ़ ईस्ट टैंक</strong> <strong>82,057.17</strong>, <strong>NBH(N)</strong> <strong>5,202</strong>, <strong>NBH ओवरहेड (टैंक-1)</strong> <strong>11,656</strong> और टैंकर <strong>5.38</strong>। रिकॉर्डिंग में पहली तीन टाइलें अभी लोड हो रही थीं। नीचे की पट्टी में <strong>सेव करंट व्यू</strong> यह अवधि अगली बार के लिए रखता है।",
          voice: "गीतम यूनिवर्सिटी एनालिटिक्स पर वापस, अब हर टाइल दोनों महीनों का योग दिखाती है — सम्प, टैंक, बिल्डिंग और टैंकर। नीचे की पट्टी में सेव करंट व्यू यह अवधि अगली बार के लिए रखता है।",
        },
        {
          label: 'फ्लो', title: 'हर बिंदु पर फ्लो',
          body: "<strong>साइडबार → Gitam University → Gitam University Analytics</strong> में नीचे स्क्रॉल करें, <strong>फ्लो एट ईच पॉइंट</strong> तक — यह पानी के रास्ते पर चलता है: <strong>बोरवेल फ्लो (KLD)</strong> हर बोरवेल दिखाता है — <strong>केम्पेगौड़ा पार्क</strong>, <strong>AB-1 साउथ वेस्ट कॉर्नर</strong>, <strong>कोकिला सदन वेस्ट साइड</strong>, <strong>विनय सदन वेस्ट साइड</strong>, <strong>ऑपोज़िट स्टाफ़ क्वार्टर्स</strong> और अन्य — फिर <strong>टैंकर फ्लो</strong>, <strong>पाइपलाइन फ्लो</strong> और <strong>सम्प/टैंक से OHT तक फ्लो</strong>। नीचे <strong>STP आउटलेट</strong> और <strong>बोरवेल-1 से बोरवेल-12</strong> के फ्लो-रेट चार्ट (KL/Hr)।",
          voice: "गीतम यूनिवर्सिटी एनालिटिक्स में नीचे फ्लो एट ईच पॉइंट तक स्क्रॉल करें। यह पानी के रास्ते पर चलता है — हर बोरवेल, फिर टैंकर, पाइपलाइन और सम्प से ओवरहेड टैंक तक का पानी, और नीचे बारहों बोरवेल का फ्लो रेट।",
        },
        {
          label: 'डाउनलोड', title: 'चार्ट बनाएँ, फिर डाउनलोड करें',
          body: "<strong>Gitam University Analytics</strong> के <strong>फ्लो एट ईच पॉइंट</strong> में किसी भी विजेट पर होवर करें तो उसके टूल दिखते हैं। <strong>चूज़ चार्ट</strong> <strong>बोरवेल फ्लो</strong> को टेबल से <strong>लाइन ग्राफ़</strong> में बदलता है — दो महीनों में हर बोरवेल की एक लाइन। <strong>डाउनलोड CSV</strong> विजेट का डेटा सेव करता है; यहाँ <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong>, एक सेकंड में पूरा।",
          voice: "फ्लो एट ईच पॉइंट में विजेट पर होवर करें तो उसके टूल दिखते हैं। चूज़ चार्ट बोरवेल टेबल को लाइन ग्राफ़ बनाता है, और डाउनलोड सी एस वी उसका डेटा एक सेकंड में सेव करता है।",
        },
        {
          label: 'Excel', title: 'हर दिन एक पंक्ति, हर बोरवेल एक कॉलम',
          body: "ब्राउज़र के <strong>डाउनलोड</strong> बबल (ऊपर दाईं ओर) से फ़ाइल खोलें, वह <strong>Excel</strong> में खुलती है: कॉलम A में <strong>Date-Time</strong> — <strong>1 अक्टूबर</strong> से हर दिन एक पंक्ति — और आगे हर बोरवेल का एक कॉलम, <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong> तक। दो बोरवेल <strong>7–8 अक्टूबर</strong> से रिपोर्ट करना शुरू करते हैं। फ़िल्टर, चार्ट या फ़ॉरवर्ड करने के लिए तैयार।",
          voice: "ब्राउज़र के डाउनलोड से फ़ाइल खोलें — Excel में हर दिन की एक पंक्ति और हर बोरवेल का एक कॉलम है, फ़िल्टर, चार्ट या अपनी टीम को भेजने के लिए तैयार।",
        },
        {
          label: 'सारांश', title: 'आपकी बोरवेल रिपोर्ट, कोई भी महीना',
          body: "पूरी रिपोर्ट इतनी ही है: <strong>साइडबार → Gitam University → Gitam University Analytics</strong>, कैलेंडर बटन से <strong>अवधि</strong> और <strong>ग्रैन्युलैरिटी</strong> चुनें, <strong>प्लांट समरी</strong> और <strong>फ्लो एट ईच पॉइंट</strong> पढ़ें, फिर ज़रूरी विजेट से <strong>डाउनलोड CSV</strong> करें। तारीखें बदलें, और यही कदम आपको कोई भी महीना — या हफ़्ता — देंगे।",
          voice: "बस इतना ही — साइडबार से गीतम यूनिवर्सिटी एनालिटिक्स खोलें, अवधि चुनें, समरी और हर बिंदु का फ्लो पढ़ें, और बोरवेल विजेट डाउनलोड करें। किसी भी महीने या हफ़्ते के लिए तारीखें बदलें।",
          tip: { type: 'tipLabel', text: 'सेव करंट व्यू आपकी अवधि और ग्रैन्युलैरिटी रखता है, ताकि अगला महीना एक क्लिक में मिले।' },
        },
      ],
    },
    ta: {
      title: 'கீதம் பல்கலைக்கழகம்,<br><em>உங்கள் போர்வெல் அறிக்கை ஒரே நிமிடத்தில்.</em>',
      subtitle:
        'மெனுவிலிருந்து ஸ்பிரெட்ஷீட் வரை: கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸைத் திறந்து, இரண்டு மாத காலத்தைத் தேர்ந்தெடுத்து, மொத்தங்களையும் ஒவ்வொரு புள்ளியின் ஓட்டத்தையும் படித்து, போர்வெல் எண்களை Excel-க்குப் பதிவிறக்குங்கள்.',
      chapter: 'டெமோ · கீதம் பல்கலைக்கழகம்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'கீதம் யூனிவர்சிட்டி → அனலிட்டிக்ஸ்',
          body: "மேல் இடதுபுற <strong>மெனு ஐகான்</strong> சைட்பாரைத் திறக்கிறது. அதன் பதிவுகள்: <strong>சைட்பார் → Dashboard</strong>, <strong>சைட்பார் → Inventory</strong>, <strong>சைட்பார் → Tickets</strong>, <strong>சைட்பார் → Visualisation</strong>, மற்றும் <strong>Gitam University</strong> குழு — <strong>சைட்பார் → Gitam University → Maintenance</strong>, <strong>சைட்பார் → Gitam University → Gitam University Analytics</strong> — இந்த முழு அறிக்கையும் வரும் பக்கம்.",
          voice: "மெனு ஐகானிலிருந்து சைட்பாரைத் திறங்கள். அதில் டாஷ்போர்டு, இன்வென்டரி, டிக்கெட்டுகள், விஷுவலைசேஷன், மற்றும் கீதம் யூனிவர்சிட்டி குழு உள்ளன — அதை விரித்தால் மெயின்டனன்ஸ், கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸ்; உங்கள் போர்வெல் அறிக்கை அங்கிருந்துதான் வருகிறது.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'பக்கத்தை இயக்கும் கட்டுப்பாடுகள்',
          body: "சைட்பாரிலிருந்து <strong>Gitam University → Gitam University Analytics</strong> திறங்கள். ஒரே பட்டை கீழே உள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்குகிறது: <strong>பேஜ்</strong> தேர்வி (<strong>டாஷ்போர்டு பேஜ்</strong>), <strong>கிரானுலாரிட்டி</strong> (<strong>மணிநேரம்</strong>), முன்னமைவு <strong>கடந்த 24 மணிநேரம்</strong>, மற்றும் <strong>From</strong> / <strong>To</strong> தேதிகள். மேல் வலதுபுறம் <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோட்</strong>, <strong>செட்டிங்ஸ்</strong> மற்றும் <strong>லேஅவுட் திருத்தம்</strong>.",
          voice: "சைட்பாரிலிருந்து கீதம் யூனிவர்சிட்டி, பின் கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸ் திறங்கள். ஒரே பட்டை முழுப் பக்கத்தையும் இயக்குகிறது — பேஜ் தேர்வி, கிரானுலாரிட்டி, முன்னமைவு காலம், தொடக்க மற்றும் முடிவுத் தேதிகள். ரிஃப்ரெஷ், டவுன்லோட், செட்டிங்ஸ் மேல் வலதுபுறம் உள்ளன.",
        },
        {
          label: 'சுருக்கம்', title: 'பிளான்ட் சம்மரி — கடந்த 24 மணிநேரம்',
          body: "<strong>பிளான்ட் சம்மரி</strong> <strong>சைட்பார் → Gitam University → Gitam University Analytics</strong> பக்கத்தின் மேலே உள்ளது, கடந்த 24 மணிநேரத்தில் திறக்கிறது: <strong>மொத்தம் பெறப்பட்ட நீர்</strong> <strong>329.88 KLD</strong>, அதில் <strong>329.83</strong> போர்வெல்களிலிருந்து, <strong>மொத்த விநியோகம்</strong> <strong>370.28</strong>, <strong>STP அவுட்லெட் ஓட்டம்</strong> <strong>145.20</strong>. கீழே ஒவ்வொரு தொட்டி மற்றும் கட்டடத்தின் தினசரி உள்வரவு, <strong>டேங்கர்கள்</strong> (<strong>0.05</strong>) — மற்றும் <em>No Data Available</em> காட்டும் <strong>பைப்லைன்</strong>.",
          voice: "பிளான்ட் சம்மரி கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸின் மேலே உள்ளது, கடந்த இருபத்து நான்கு மணிநேரத்தில் திறக்கிறது. பெறப்பட்ட நீரில் கிட்டத்தட்ட எல்லாமே உங்கள் போர்வெல்களிலிருந்து வந்தது; கீழே ஒவ்வொரு தொட்டி, கட்டடத்தின் உள்வரவு.",
        },
        {
          label: 'காலம்', title: 'எந்தக் காலமும் — இங்கே முழு இரண்டு மாதங்கள்',
          body: "<strong>Gitam University Analytics</strong>-இல், தேதிப் பட்டையின் முடிவில் உள்ள <strong>காலண்டர் பொத்தானை</strong> அழுத்தி ரேஞ்ச் பிக்கரைத் திறங்கள். <strong>இன்று</strong> முதல் <strong>கடந்த 6 மாதங்கள்</strong> வரை முன்னமைவுகள், அல்லது <strong>கஸ்டம்</strong> தேதிகள் — இங்கே <strong>அக்டோபர் 1 – நவம்பர் 30, 2026</strong>, <strong>24 மணிநேர</strong> கடிகாரத்தில் <strong>00:00</strong>. <strong>ஸ்மார்ட் ஹவர்ஸ்</strong> தினசரி ஒரே நேரப் பகுதியை மீண்டும் பயன்படுத்துகிறது. <strong>கிரானுலாரிட்டி</strong> காலத்தைப் பொறுத்தது — <strong>நாட்கள்</strong> அல்லது <strong>வாரங்கள்</strong> — <strong>அப்ளை செலக்ஷன்</strong> பக்கத்தை மீண்டும் வரைகிறது.",
          voice: "கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸில், தேதிப் பட்டையின் முடிவில் உள்ள காலண்டர் பொத்தானை அழுத்துங்கள். கஸ்டம் தேதிகளைத் தேர்ந்தெடுங்கள் — இங்கே அக்டோபர் ஒன்று முதல் நவம்பர் முப்பது வரை — நாட்கள் அல்லது வாரங்களைத் தேர்ந்தெடுத்து, செலக்ஷனை அப்ளை செய்யுங்கள்.",
        },
        {
          label: 'மொத்தங்கள்', title: 'இரண்டு மாத மொத்தங்கள்',
          body: "மீண்டும் <strong>Gitam University Analytics</strong>-இல், இப்போது ஒவ்வொரு <strong>பிளான்ட் சம்மரி</strong> டைலும் <strong>அக்டோபர், நவம்பர்</strong> மொத்தத்தைக் காட்டுகிறது: <strong>STP அவுட்லெட் ஓட்டம்</strong> <strong>8,795.89</strong>, <strong>AB-1 சம்ப்</strong> உள்வரவு <strong>19,395.45</strong>, <strong>ஸ்டாஃப் ஈஸ்ட் டேங்க்</strong> <strong>82,057.17</strong>, <strong>NBH(N)</strong> <strong>5,202</strong>, <strong>NBH ஓவர்ஹெட் (டேங்க்-1)</strong> <strong>11,656</strong>, டேங்கர்கள் <strong>5.38</strong>. பதிவில் முதல் மூன்று டைல்கள் இன்னும் ஏற்றப்பட்டுக்கொண்டிருந்தன. கீழ்ப் பட்டையில் உள்ள <strong>சேவ் கரண்ட் வியூ</strong> இந்தக் காலத்தை அடுத்த முறைக்குச் சேமிக்கிறது.",
          voice: "மீண்டும் கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸில், ஒவ்வொரு டைலும் இரண்டு மாத மொத்தத்தைக் காட்டுகிறது — சம்ப்கள், தொட்டிகள், கட்டடங்கள், டேங்கர்கள். கீழ்ப் பட்டையில் உள்ள சேவ் கரண்ட் வியூ இந்தக் காலத்தை அடுத்த முறைக்குச் சேமிக்கிறது.",
        },
        {
          label: 'ஓட்டம்', title: 'ஒவ்வொரு புள்ளியிலும் ஓட்டம்',
          body: "<strong>சைட்பார் → Gitam University → Gitam University Analytics</strong>-இல் கீழே <strong>ஃப்ளோ அட் ஈச் பாயிண்ட்</strong> வரை உருட்டுங்கள் — அது நீரின் பாதையைப் பின்தொடர்கிறது: <strong>போர்வெல் ஃப்ளோ (KLD)</strong> ஒவ்வொரு போர்வெல்லையும் பட்டியலிடுகிறது — <strong>கெம்பேகவுடா பார்க்</strong>, <strong>AB-1 சவுத் வெஸ்ட் கார்னர்</strong>, <strong>கோகிலா சதன் வெஸ்ட் சைட்</strong>, <strong>வினய் சதன் வெஸ்ட் சைட்</strong>, <strong>ஆப்போசிட் ஸ்டாஃப் குவார்ட்டர்ஸ்</strong> மற்றும் பல — பின் <strong>டேங்கர் ஃப்ளோ</strong>, <strong>பைப்லைன் ஃப்ளோ</strong>, <strong>சம்ப்/தொட்டியிலிருந்து OHT ஓட்டம்</strong>. கீழே <strong>STP அவுட்லெட்</strong> மற்றும் <strong>போர்வெல்-1 முதல் போர்வெல்-12</strong> வரை ஓட்ட விகித வரைபடங்கள் (KL/Hr).",
          voice: "கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸில் கீழே ஃப்ளோ அட் ஈச் பாயிண்ட் வரை உருட்டுங்கள். அது நீரின் பாதையைப் பின்தொடர்கிறது — ஒவ்வொரு போர்வெல், பின் டேங்கர்கள், பைப்லைன், சம்ப்பிலிருந்து மேல்நிலைத் தொட்டிக்கான நீர்; கீழே பன்னிரண்டு போர்வெல்களின் ஓட்ட விகிதம்.",
        },
        {
          label: 'பதிவிறக்கம்', title: 'வரைபடமாக்குங்கள், பின் பதிவிறக்குங்கள்',
          body: "<strong>Gitam University Analytics</strong>-இன் <strong>ஃப்ளோ அட் ஈச் பாயிண்ட்</strong> பகுதியில், எந்த விட்ஜெட்டின் மேல் சுட்டியை வைத்தாலும் அதன் கருவிகள் தெரியும். <strong>சூஸ் சார்ட்</strong> <strong>போர்வெல் ஃப்ளோ</strong>வை அட்டவணையிலிருந்து <strong>லைன் கிராஃப்</strong> ஆக மாற்றுகிறது — இரண்டு மாதங்களில் ஒவ்வொரு போர்வெல்லுக்கும் ஒரு கோடு. <strong>டவுன்லோட் CSV</strong> விட்ஜெட்டின் தரவைச் சேமிக்கிறது; இங்கே <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong>, ஒரு நொடியில் முடிந்தது.",
          voice: "ஃப்ளோ அட் ஈச் பாயிண்டில், விட்ஜெட்டின் மேல் சுட்டியை வைத்தால் அதன் கருவிகள் தெரியும். சூஸ் சார்ட் போர்வெல் அட்டவணையை லைன் கிராஃப் ஆக்குகிறது, டவுன்லோட் சி எஸ் வி அதன் தரவை ஒரு நொடியில் சேமிக்கிறது.",
        },
        {
          label: 'Excel', title: 'நாளுக்கு ஒரு வரி, போர்வெல்லுக்கு ஒரு நெடுவரிசை',
          body: "உலாவியின் <strong>பதிவிறக்கங்கள்</strong> குமிழியிலிருந்து (மேல் வலது) கோப்பைத் திறந்தால் அது <strong>Excel</strong>-இல் திறக்கும்: நெடுவரிசை A-இல் <strong>Date-Time</strong> — <strong>அக்டோபர் 1</strong> முதல் நாளுக்கு ஒரு வரி — குறுக்கே ஒவ்வொரு போர்வெல்லுக்கும் ஒரு நெடுவரிசை, <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong> வரை. இரண்டு போர்வெல்கள் <strong>அக்டோபர் 7–8</strong> முதல்தான் பதிவாகத் தொடங்குகின்றன. வடிகட்ட, வரைபடமாக்க அல்லது அனுப்பத் தயார்.",
          voice: "உலாவியின் பதிவிறக்கங்களிலிருந்து கோப்பைத் திறங்கள் — Excel-இல் நாளுக்கு ஒரு வரியும் போர்வெல்லுக்கு ஒரு நெடுவரிசையும், வடிகட்ட, வரைபடமாக்க அல்லது உங்கள் குழுவுக்கு அனுப்பத் தயார்.",
        },
        {
          label: 'நிறைவு', title: 'உங்கள் போர்வெல் அறிக்கை, எந்த மாதமும்',
          body: "முழு அறிக்கையும் இவ்வளவுதான்: <strong>சைட்பார் → Gitam University → Gitam University Analytics</strong>, காலண்டர் பொத்தானில் <strong>காலம்</strong> மற்றும் <strong>கிரானுலாரிட்டி</strong> அமைத்து, <strong>பிளான்ட் சம்மரி</strong>, <strong>ஃப்ளோ அட் ஈச் பாயிண்ட்</strong> படித்து, தேவையான விட்ஜெட்டிலிருந்து <strong>டவுன்லோட் CSV</strong>. தேதிகளை மாற்றினால் இதே படிகள் எந்த மாதத்தையும் — அல்லது வாரத்தையும் — தரும்.",
          voice: "அவ்வளவுதான் — சைட்பாரிலிருந்து கீதம் யூனிவர்சிட்டி அனலிட்டிக்ஸைத் திறந்து, காலத்தைத் தேர்ந்தெடுத்து, சம்மரியையும் ஒவ்வொரு புள்ளியின் ஓட்டத்தையும் படித்து, போர்வெல் விட்ஜெட்டைப் பதிவிறக்குங்கள். எந்த மாதத்துக்கும் வாரத்துக்கும் தேதிகளை மாற்றுங்கள்.",
          tip: { type: 'tipLabel', text: 'சேவ் கரண்ட் வியூ உங்கள் காலத்தையும் கிரானுலாரிட்டியையும் சேமிக்கும் — அடுத்த மாதம் ஒரே கிளிக்கில்.' },
        },
      ],
    },
    mr: {
      title: 'गीतम युनिव्हर्सिटी,<br><em>तुमचा बोअरवेल रिपोर्ट एका मिनिटात.</em>',
      subtitle:
        'मेन्यूपासून स्प्रेडशीटपर्यंत: गीतम युनिव्हर्सिटी ॲनालिटिक्स उघडा, दोन महिन्यांचा कालावधी निवडा, एकूण आकडे आणि प्रत्येक बिंदूचा फ्लो वाचा, मग बोअरवेलचे आकडे Excel साठी डाउनलोड करा.',
      chapter: 'डेमो · गीतम युनिव्हर्सिटी',
      steps: [
        {
          label: 'नेव्हिगेशन', title: 'गीतम युनिव्हर्सिटी → ॲनालिटिक्स',
          body: "वर डावीकडचा <strong>मेन्यू आयकॉन</strong> साइडबार उघडतो. त्यातील नोंदी: <strong>साइडबार → Dashboard</strong>, <strong>साइडबार → Inventory</strong>, <strong>साइडबार → Tickets</strong>, <strong>साइडबार → Visualisation</strong>, आणि <strong>Gitam University</strong> गट — <strong>साइडबार → Gitam University → Maintenance</strong> आणि <strong>साइडबार → Gitam University → Gitam University Analytics</strong>, हा संपूर्ण रिपोर्ट याच पेजवरून येतो.",
          voice: "मेन्यू आयकॉनमधून साइडबार उघडा. त्यात डॅशबोर्ड, इन्व्हेंटरी, तिकिटे आणि व्हिज्युअलायझेशन आहेत, आणि गीतम युनिव्हर्सिटी गट — तो उघडला की मेंटेनन्स आणि गीतम युनिव्हर्सिटी ॲनालिटिक्स दिसतात, जिथून तुमचा बोअरवेल रिपोर्ट येतो.",
        },
        {
          label: 'नियंत्रणे', title: 'पेज चालवणारी नियंत्रणे',
          body: "साइडबारमधून <strong>Gitam University → Gitam University Analytics</strong> उघडा. एकच पट्टी खालचा प्रत्येक विजेट चालवते: <strong>पेज</strong> सिलेक्टर (<strong>डॅशबोर्ड पेज</strong>), <strong>ग्रॅन्युलॅरिटी</strong> (<strong>तास</strong>), प्रीसेट <strong>मागील 24 तास</strong> आणि <strong>पासून</strong> / <strong>पर्यंत</strong> तारखा. वर उजवीकडे <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong> आणि <strong>लेआउट एडिट</strong> आहेत.",
          voice: "साइडबारमधून गीतम युनिव्हर्सिटी, मग गीतम युनिव्हर्सिटी ॲनालिटिक्स उघडा. एकच पट्टी संपूर्ण पेज चालवते — पेज सिलेक्टर, ग्रॅन्युलॅरिटी, प्रीसेट कालावधी आणि पासून व पर्यंतच्या तारखा. रिफ्रेश, डाउनलोड आणि सेटिंग्ज वर उजवीकडे आहेत.",
        },
        {
          label: 'समरी', title: 'प्लांट समरी — मागील 24 तास',
          body: "<strong>प्लांट समरी</strong> <strong>साइडबार → Gitam University → Gitam University Analytics</strong> च्या सर्वात वर आहे आणि मागील 24 तासांवर उघडते: <strong>एकूण मिळालेले पाणी</strong> <strong>329.88 KLD</strong>, त्यापैकी <strong>329.83</strong> बोअरवेलमधून, <strong>एकूण पुरवठा</strong> <strong>370.28</strong> आणि <strong>STP आउटलेट फ्लो</strong> <strong>145.20</strong>. खाली प्रत्येक टाकी आणि इमारतीचा दैनिक इनटेक, <strong>टँकर</strong> (<strong>0.05</strong>) — आणि <em>No Data Available</em> दाखवणारी <strong>पाइपलाइन</strong>.",
          voice: "प्लांट समरी गीतम युनिव्हर्सिटी ॲनालिटिक्सच्या सर्वात वर आहे, आणि मागील चोवीस तासांवर उघडते. मिळालेले जवळजवळ सर्व पाणी तुमच्या बोअरवेलमधून आले, आणि खाली प्रत्येक टाकी व इमारतीचा इनटेक आहे.",
        },
        {
          label: 'कालावधी', title: 'कोणताही कालावधी — इथे पूर्ण दोन महिने',
          body: "<strong>Gitam University Analytics</strong> वर, तारखांच्या पट्टीच्या शेवटी असलेले <strong>कॅलेंडर बटण</strong> दाबून रेंज पिकर उघडा. त्यात <strong>आज</strong> पासून <strong>मागील 6 महिने</strong> पर्यंत प्रीसेट, किंवा <strong>कस्टम</strong> तारखा — इथे <strong>1 ऑक्टोबर – 30 नोव्हेंबर 2026</strong>, <strong>24 तासांच्या</strong> घड्याळावर <strong>00:00</strong>. <strong>स्मार्ट अवर्स</strong> रोजचा एक वेळ-स्लॉट पुन्हा वापरते. <strong>ग्रॅन्युलॅरिटी</strong> कालावधीनुसार चालते — <strong>दिवस</strong> किंवा <strong>आठवडे</strong> — आणि <strong>अप्लाय सिलेक्शन</strong> पेज पुन्हा काढते.",
          voice: "गीतम युनिव्हर्सिटी ॲनालिटिक्सवर, तारखांच्या पट्टीच्या शेवटी असलेले कॅलेंडर बटण दाबा. कस्टम तारखा निवडा — इथे एक ऑक्टोबर ते तीस नोव्हेंबर — दिवस किंवा आठवडे निवडा, मग सिलेक्शन अप्लाय करा.",
        },
        {
          label: 'एकूण', title: 'दोन महिन्यांचे एकूण आकडे',
          body: "पुन्हा <strong>Gitam University Analytics</strong> वर, आता <strong>प्लांट समरी</strong> ची प्रत्येक टाइल <strong>ऑक्टोबर आणि नोव्हेंबर</strong> चे एकूण दाखवते: <strong>STP आउटलेट फ्लो</strong> <strong>8,795.89</strong>, <strong>AB-1 संप</strong> इनटेक <strong>19,395.45</strong>, <strong>स्टाफ ईस्ट टाकी</strong> <strong>82,057.17</strong>, <strong>NBH(N)</strong> <strong>5,202</strong>, <strong>NBH ओव्हरहेड (टाकी-1)</strong> <strong>11,656</strong> आणि टँकर <strong>5.38</strong>. रेकॉर्डिंगमध्ये पहिल्या तीन टाइल अजून लोड होत होत्या. खालच्या पट्टीतील <strong>सेव्ह करंट व्ह्यू</strong> हा कालावधी पुढच्या वेळेसाठी जपतो.",
          voice: "पुन्हा गीतम युनिव्हर्सिटी ॲनालिटिक्सवर, आता प्रत्येक टाइल दोन्ही महिन्यांचे एकूण दाखवते — संप, टाक्या, इमारती आणि टँकर. खालच्या पट्टीतील सेव्ह करंट व्ह्यू हा कालावधी पुढच्या वेळेसाठी जपतो.",
        },
        {
          label: 'फ्लो', title: 'प्रत्येक बिंदूवरचा फ्लो',
          body: "<strong>साइडबार → Gitam University → Gitam University Analytics</strong> मध्ये खाली <strong>फ्लो ॲट ईच पॉइंट</strong> पर्यंत स्क्रोल करा — तो पाण्याच्या मार्गाने जातो: <strong>बोअरवेल फ्लो (KLD)</strong> प्रत्येक बोअरवेल दाखवतो — <strong>केम्पेगौडा पार्क</strong>, <strong>AB-1 साउथ वेस्ट कॉर्नर</strong>, <strong>कोकिला सदन वेस्ट साइड</strong>, <strong>विनय सदन वेस्ट साइड</strong>, <strong>ऑपोझिट स्टाफ क्वार्टर्स</strong> आणि इतर — मग <strong>टँकर फ्लो</strong>, <strong>पाइपलाइन फ्लो</strong> आणि <strong>संप/टाकीपासून OHT पर्यंत फ्लो</strong>. खाली <strong>STP आउटलेट</strong> आणि <strong>बोअरवेल-1 ते बोअरवेल-12</strong> चे फ्लो-रेट चार्ट (KL/Hr).",
          voice: "गीतम युनिव्हर्सिटी ॲनालिटिक्समध्ये खाली फ्लो ॲट ईच पॉइंटपर्यंत स्क्रोल करा. तो पाण्याच्या मार्गाने जातो — प्रत्येक बोअरवेल, मग टँकर, पाइपलाइन आणि संपपासून ओव्हरहेड टाकीपर्यंतचे पाणी, आणि खाली बाराही बोअरवेलचा फ्लो रेट.",
        },
        {
          label: 'डाउनलोड', title: 'चार्ट करा, मग डाउनलोड करा',
          body: "<strong>Gitam University Analytics</strong> च्या <strong>फ्लो ॲट ईच पॉइंट</strong> मध्ये कोणत्याही विजेटवर होव्हर केल्यास त्याची साधने दिसतात. <strong>चूज चार्ट</strong> <strong>बोअरवेल फ्लो</strong> टेबलचा <strong>लाइन ग्राफ</strong> करतो — दोन महिन्यांत प्रत्येक बोअरवेलची एक रेषा. <strong>डाउनलोड CSV</strong> विजेटचा डेटा सेव्ह करतो; इथे <strong>widgetData (35).csv</strong>, <strong>7.5 KB</strong>, एका सेकंदात पूर्ण.",
          voice: "फ्लो ॲट ईच पॉइंटमध्ये विजेटवर होव्हर केल्यास त्याची साधने दिसतात. चूज चार्ट बोअरवेल टेबलचा लाइन ग्राफ करतो, आणि डाउनलोड सी एस व्ही त्याचा डेटा एका सेकंदात सेव्ह करतो.",
        },
        {
          label: 'Excel', title: 'दिवसाला एक ओळ, बोअरवेलला एक कॉलम',
          body: "ब्राउझरच्या <strong>डाउनलोड</strong> बबलमधून (वर उजवीकडे) फाइल उघडा, ती <strong>Excel</strong> मध्ये उघडते: कॉलम A मध्ये <strong>Date-Time</strong> — <strong>1 ऑक्टोबर</strong> पासून दिवसाला एक ओळ — आणि पुढे प्रत्येक बोअरवेलचा एक कॉलम, <strong>Borewell-Kokila Sadan East side Flow (KLD)</strong> पर्यंत. दोन बोअरवेल <strong>7–8 ऑक्टोबर</strong> पासूनच नोंद करू लागतात. फिल्टर, चार्ट किंवा फॉरवर्ड करण्यासाठी तयार.",
          voice: "ब्राउझरच्या डाउनलोडमधून फाइल उघडा — Excel मध्ये दिवसाला एक ओळ आणि बोअरवेलला एक कॉलम, फिल्टर, चार्ट किंवा तुमच्या टीमला पाठवण्यासाठी तयार.",
        },
        {
          label: 'सारांश', title: 'तुमचा बोअरवेल रिपोर्ट, कोणताही महिना',
          body: "संपूर्ण रिपोर्ट इतकाच: <strong>साइडबार → Gitam University → Gitam University Analytics</strong>, कॅलेंडर बटणातून <strong>कालावधी</strong> आणि <strong>ग्रॅन्युलॅरिटी</strong> निवडा, <strong>प्लांट समरी</strong> आणि <strong>फ्लो ॲट ईच पॉइंट</strong> वाचा, मग हव्या त्या विजेटमधून <strong>डाउनलोड CSV</strong> करा. तारखा बदला, आणि हेच टप्पे तुम्हाला कोणताही महिना — किंवा आठवडा — देतील.",
          voice: "एवढेच — साइडबारमधून गीतम युनिव्हर्सिटी ॲनालिटिक्स उघडा, कालावधी निवडा, समरी आणि प्रत्येक बिंदूचा फ्लो वाचा, आणि बोअरवेल विजेट डाउनलोड करा. कोणत्याही महिन्यासाठी किंवा आठवड्यासाठी तारखा बदला.",
          tip: { type: 'tipLabel', text: 'सेव्ह करंट व्ह्यू तुमचा कालावधी आणि ग्रॅन्युलॅरिटी जपतो, म्हणजे पुढचा महिना एका क्लिकवर.' },
        },
      ],
    },
  },
};

export default lesson;
