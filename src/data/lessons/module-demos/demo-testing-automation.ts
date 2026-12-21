import type { Lesson } from '../../types';

const BASE = `${import.meta.env.BASE_URL}screenshots/demo-testing-automation`;

/**
 * Demo — Testing Automation, dashboard tour. (hidden module-demos)
 *
 * Built from ONE screenshot uploaded 2026-12-21 (Content Studio job
 * 97bc210a, demo_style=overview, no notes): Dashboard → Unified Dashboard
 * (Summary), "Plant Health and Water Treatment Summary" for Nirlon STP –
 * 545 kld, granularity Hours / Yesterday (20 Dec 2026).
 *
 * Judgement calls:
 *  - There is no nav-drawer frame, so the sidebar entries are NOT listed; the
 *    path is given as the menu icon → Dashboard (the page's own title).
 *  - The same frame is reused for every step with a different spotlight.
 *  - Only what is visible is described: eight flow tiles, one flushing-flow
 *    tile (cropped at the bottom) and two Hydraulic Efficiency gauges.
 */
const lesson: Lesson = {
  id: 'demo-testing-automation',
  moduleId: 'module-demos',
  lessonNumber: 28,
  estimatedMinutes: 2,
  expiresAt: '2027-01-20', // 30 days after the job's upload (2026-12-21) — purged by cleanup-demos
  screenshots: {
    dash: `${BASE}/dashboard.jpg`,
  },
  layouts: [
    {
      mode: 'detail', screenshot: 'dash', caption: 'Start at the menu',
      spotlight: { top: '0%', left: '0%', width: '9%', height: '6.5%' },
      cursor: [
        { at: 0, x: 40, y: 20 },
        { at: 0.5, x: 1.2, y: 3, click: true },
      ],
    },
    {
      mode: 'detail', screenshot: 'dash', caption: 'The controls that drive every widget',
      spotlight: { top: '7.5%', left: '1.2%', width: '97.5%', height: '17.5%' },
      cursor: [
        { at: 0, x: 8, y: 20 },
        { at: 0.3, x: 61, y: 20 },
        { at: 0.6, x: 74, y: 20 },
        { at: 0.85, x: 92, y: 11 },
      ],
    },
    {
      mode: 'detail', screenshot: 'dash', caption: 'Flow at every stage',
      spotlight: { top: '29.5%', left: '1.2%', width: '97.5%', height: '70.5%' },
      cursor: [
        { at: 0, x: 9, y: 50 },
        { at: 0.25, x: 25, y: 50 },
        { at: 0.5, x: 41, y: 50 },
        { at: 0.75, x: 58, y: 50 },
        { at: 0.95, x: 90, y: 50 },
      ],
    },
    {
      mode: 'detail', screenshot: 'dash', caption: 'Efficiency, read at a glance',
      spotlight: { top: '73%', left: '17.4%', width: '32.4%', height: '27%' },
      cursor: [
        { at: 0, x: 9, y: 88 },
        { at: 0.5, x: 25, y: 90 },
        { at: 0.9, x: 41, y: 90 },
      ],
    },
    {
      mode: 'detail', screenshot: 'dash', caption: 'One page, one picture',
      spotlight: { top: '7.5%', left: '1.2%', width: '97.5%', height: '17.5%' },
      cursor: [
        { at: 0, x: 8, y: 20 },
        { at: 0.6, x: 61, y: 20 },
      ],
    },
  ],
  content: {
    en: {
      title: 'Testing Automation,<br><em>your plant on one page.</em>',
      subtitle:
        'A quick tour of the dashboard — the controls, the flow numbers for every stage and the hydraulic efficiency gauges.',
      chapter: 'Demo · Testing Automation',
      steps: [
        {
          label: 'Navigate', title: 'Start at the menu',
          body: "Tap the <strong>menu icon</strong> top left to open the sidebar, then choose <strong>Dashboard</strong>. Your plant's numbers live on one page, here the <strong>Unified Dashboard (Summary)</strong>.",
          voice: "Tap the menu icon at the top left to open the sidebar, then choose Dashboard. Your plant's numbers are all on this one page.",
        },
        {
          label: 'Controls', title: 'The controls that drive every widget',
          body: "The <strong>Page</strong> selector picks the dashboard page. <strong>Granularity</strong> (<strong>Hours</strong> here), the preset range (<strong>Yesterday</strong>) and the <strong>From</strong> / <strong>To</strong> dates drive every widget below. Top right: <strong>refresh</strong>, <strong>download</strong>, <strong>settings</strong>, <strong>layout</strong> and <strong>share</strong>.",
          voice: "The page selector, granularity and date range drive every widget below. Refresh, download, settings and share sit at the top right.",
        },
        {
          label: 'Flows', title: 'Flow at every stage',
          body: "<strong>Plant Health and Water Treatment Summary</strong> for <strong>Nirlon STP – 545 kld</strong>: one tile per meter — <strong>STP Inlet Flow</strong> <strong>86.56</strong> KL, <strong>EC Inlet</strong> <strong>73.26</strong>, <strong>DAF Inlet</strong> <strong>58.14</strong>, <strong>Filter Outlet</strong> <strong>51.43</strong> and <strong>Final Discharge Flushing Flow</strong> <strong>60.17</strong>. <strong>EQT Bypass</strong> and <strong>PSF Backwash</strong> read <strong>0</strong>. Each footer shows the window covered — 20 Dec, 00:00 to 23:59.",
          voice: "Each tile is one meter. Inlet flow is eighty-six kilolitres, falling through the E C, D A F and filter stages. Bypass and backwash read zero. The footer shows the window each value covers.",
        },
        {
          label: 'Efficiency', title: 'Efficiency, read at a glance',
          body: "Two <strong>Hydraulic Efficiency</strong> gauges — against <strong>EC Inlet Flow</strong> (<strong>70.2</strong>) and <strong>STP Inlet Flow</strong> (<strong>69.51</strong>). The needle sits on a red, amber and green scale, so you see at once where the plant stands.",
          voice: "Two hydraulic efficiency gauges, one against E C inlet flow at seventy point two, one against S T P inlet flow at sixty-nine point five. The colour scale shows where you stand.",
        },
        {
          label: 'Summary', title: 'One page, one picture',
          body: "Use the <strong>Dashboard</strong> for numbers and efficiency across the plant, over any range you set with the controls at the top.",
          voice: "Use the dashboard for the plant's numbers and efficiency, over any range you choose with the controls at the top.",
        },
      ],
    },
    hi: {
      title: 'टेस्टिंग ऑटोमेशन,<br><em>आपका प्लांट एक पेज पर।</em>',
      subtitle:
        'डैशबोर्ड का एक छोटा टूर — कंट्रोल, हर चरण के फ्लो के आँकड़े और हाइड्रोलिक एफिशिएंसी गेज।',
      chapter: 'डेमो · टेस्टिंग ऑटोमेशन',
      steps: [
        {
          label: 'नेविगेट', title: 'मेनू से शुरू करें',
          body: "ऊपर बाएँ <strong>मेनू आइकन</strong> दबाकर साइडबार खोलें, फिर <strong>डैशबोर्ड</strong> चुनें। आपके प्लांट के आँकड़े एक पेज पर हैं — यहाँ <strong>यूनिफाइड डैशबोर्ड (समरी)</strong>।",
          voice: "ऊपर बाएँ मेनू आइकन दबाकर साइडबार खोलें, फिर डैशबोर्ड चुनें। आपके प्लांट के सारे आँकड़े इसी एक पेज पर हैं।",
        },
        {
          label: 'कंट्रोल', title: 'हर विजेट को चलाने वाले कंट्रोल',
          body: "<strong>पेज</strong> सिलेक्टर डैशबोर्ड पेज चुनता है। <strong>ग्रैन्युलैरिटी</strong> (यहाँ <strong>घंटे</strong>), प्रीसेट रेंज (<strong>कल</strong>) और <strong>से</strong> / <strong>तक</strong> तारीखें नीचे के हर विजेट को चलाती हैं। ऊपर दाएँ: <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्स</strong>, <strong>लेआउट</strong> और <strong>शेयर</strong>।",
          voice: "पेज सिलेक्टर, ग्रैन्युलैरिटी और तारीख की रेंज नीचे के हर विजेट को चलाते हैं। रिफ्रेश, डाउनलोड, सेटिंग्स और शेयर ऊपर दाएँ हैं।",
        },
        {
          label: 'फ्लो', title: 'हर चरण का फ्लो',
          body: "<strong>Nirlon STP – 545 kld</strong> का <strong>प्लांट हेल्थ और वॉटर ट्रीटमेंट समरी</strong>: हर मीटर का एक टाइल — <strong>STP इनलेट फ्लो</strong> <strong>86.56</strong> KL, <strong>EC इनलेट</strong> <strong>73.26</strong>, <strong>DAF इनलेट</strong> <strong>58.14</strong>, <strong>फिल्टर आउटलेट</strong> <strong>51.43</strong> और <strong>फाइनल डिस्चार्ज फ्लशिंग फ्लो</strong> <strong>60.17</strong>। <strong>EQT बायपास</strong> और <strong>PSF बैकवॉश</strong> <strong>0</strong> हैं। हर फुटर बताता है कि मान किस अवधि का है — 20 दिसंबर, 00:00 से 23:59।",
          voice: "हर टाइल एक मीटर है। इनलेट फ्लो छियासी किलोलीटर है, जो ई सी, डी ए एफ और फिल्टर चरणों में घटता है। बायपास और बैकवॉश शून्य हैं। फुटर बताता है कि मान किस अवधि का है।",
        },
        {
          label: 'एफिशिएंसी', title: 'एफिशिएंसी, एक नज़र में',
          body: "दो <strong>हाइड्रोलिक एफिशिएंसी</strong> गेज — <strong>EC इनलेट फ्लो</strong> (<strong>70.2</strong>) और <strong>STP इनलेट फ्लो</strong> (<strong>69.51</strong>) के मुकाबले। सुई लाल, पीले और हरे पैमाने पर रहती है, इसलिए प्लांट की स्थिति तुरंत दिखती है।",
          voice: "दो हाइड्रोलिक एफिशिएंसी गेज, एक ई सी इनलेट फ्लो के मुकाबले सत्तर दशमलव दो, और एक एस टी पी इनलेट फ्लो के मुकाबले उनहत्तर दशमलव पाँच एक। रंगों का पैमाना स्थिति बताता है।",
        },
        {
          label: 'सारांश', title: 'एक पेज, एक तस्वीर',
          body: "प्लांट भर के आँकड़ों और एफिशिएंसी के लिए <strong>डैशबोर्ड</strong> इस्तेमाल करें — ऊपर के कंट्रोल से जो भी रेंज चुनें।",
          voice: "प्लांट के आँकड़ों और एफिशिएंसी के लिए डैशबोर्ड इस्तेमाल करें, ऊपर के कंट्रोल से चुनी किसी भी रेंज में।",
        },
      ],
    },
    ta: {
      title: 'டெஸ்டிங் ஆட்டோமேஷன்,<br><em>உங்கள் ஆலை ஒரே பக்கத்தில்.</em>',
      subtitle:
        'டாஷ்போர்டின் சுருக்கமான சுற்றுப்பயணம் — கட்டுப்பாடுகள், ஒவ்வொரு நிலையின் ஓட்ட அளவுகள் மற்றும் ஹைட்ராலிக் எஃபிஷியன்சி கேஜ்கள்.',
      chapter: 'டெமோ · டெஸ்டிங் ஆட்டோமேஷன்',
      steps: [
        {
          label: 'வழிசெலுத்தல்', title: 'மெனுவிலிருந்து தொடங்குங்கள்',
          body: "மேலே இடதுபுறம் உள்ள <strong>மெனு ஐகானை</strong> அழுத்தி சைட்பாரைத் திறந்து, <strong>டாஷ்போர்டு</strong> என்பதைத் தேர்ந்தெடுக்கவும். உங்கள் ஆலையின் எண்கள் ஒரே பக்கத்தில் உள்ளன — இங்கே <strong>யூனிஃபைடு டாஷ்போர்டு (சுருக்கம்)</strong>.",
          voice: "மேலே இடதுபுறம் உள்ள மெனு ஐகானை அழுத்தி சைட்பாரைத் திறந்து, டாஷ்போர்டைத் தேர்ந்தெடுக்கவும். உங்கள் ஆலையின் எல்லா எண்களும் இந்த ஒரே பக்கத்தில் உள்ளன.",
        },
        {
          label: 'கட்டுப்பாடுகள்', title: 'ஒவ்வொரு விட்ஜெட்டையும் இயக்கும் கட்டுப்பாடுகள்',
          body: "<strong>பக்கம்</strong> தேர்வி டாஷ்போர்டு பக்கத்தைத் தேர்ந்தெடுக்கும். <strong>கிரானுலாரிட்டி</strong> (இங்கே <strong>மணி</strong>), முன்னமைந்த வரம்பு (<strong>நேற்று</strong>) மற்றும் <strong>From</strong> / <strong>To</strong> தேதிகள் கீழுள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்கும். மேலே வலது: <strong>ரிஃப்ரெஷ்</strong>, <strong>டவுன்லோடு</strong>, <strong>செட்டிங்ஸ்</strong>, <strong>லேஅவுட்</strong>, <strong>ஷேர்</strong>.",
          voice: "பக்கத் தேர்வி, கிரானுலாரிட்டி மற்றும் தேதி வரம்பு கீழுள்ள ஒவ்வொரு விட்ஜெட்டையும் இயக்கும். ரிஃப்ரெஷ், டவுன்லோடு, செட்டிங்ஸ் மற்றும் ஷேர் மேலே வலதுபுறம் உள்ளன.",
        },
        {
          label: 'ஓட்டம்', title: 'ஒவ்வொரு நிலையிலும் ஓட்டம்',
          body: "<strong>Nirlon STP – 545 kld</strong> இன் <strong>ஆலை ஆரோக்கியம் மற்றும் நீர் சுத்திகரிப்பு சுருக்கம்</strong>: ஒவ்வொரு மீட்டருக்கும் ஒரு டைல் — <strong>STP இன்லெட் ஃப்ளோ</strong> <strong>86.56</strong> KL, <strong>EC இன்லெட்</strong> <strong>73.26</strong>, <strong>DAF இன்லெட்</strong> <strong>58.14</strong>, <strong>ஃபில்டர் அவுட்லெட்</strong> <strong>51.43</strong>, <strong>இறுதி வெளியேற்ற ஃப்ளஷிங் ஃப்ளோ</strong> <strong>60.17</strong>. <strong>EQT பைபாஸ்</strong> மற்றும் <strong>PSF பேக்வாஷ்</strong> <strong>0</strong>. ஒவ்வொரு அடிக்குறிப்பும் மதிப்பு எந்தக் காலத்துக்கானது என்பதைக் காட்டும் — டிச 20, 00:00 முதல் 23:59.",
          voice: "ஒவ்வொரு டைலும் ஒரு மீட்டர். இன்லெட் ஓட்டம் எண்பத்தாறு கிலோலிட்டர், ஈ சி, டி ஏ எஃப் மற்றும் ஃபில்டர் நிலைகளில் குறைகிறது. பைபாஸ் மற்றும் பேக்வாஷ் பூஜ்ஜியம். அடிக்குறிப்பு மதிப்பின் காலத்தைக் காட்டும்.",
        },
        {
          label: 'எஃபிஷியன்சி', title: 'எஃபிஷியன்சி, ஒரே பார்வையில்',
          body: "இரண்டு <strong>ஹைட்ராலிக் எஃபிஷியன்சி</strong> கேஜ்கள் — <strong>EC இன்லெட் ஃப்ளோ</strong> (<strong>70.2</strong>) மற்றும் <strong>STP இன்லெட் ஃப்ளோ</strong> (<strong>69.51</strong>) அடிப்படையில். முள் சிவப்பு, மஞ்சள், பச்சை அளவில் இருப்பதால் ஆலையின் நிலை உடனே தெரியும்.",
          voice: "இரண்டு ஹைட்ராலிக் எஃபிஷியன்சி கேஜ்கள், ஒன்று ஈ சி இன்லெட் ஓட்டத்துக்கு எழுபது புள்ளி இரண்டு, மற்றொன்று எஸ் டி பி இன்லெட் ஓட்டத்துக்கு அறுபத்தொன்பது புள்ளி ஐந்து ஒன்று. நிற அளவு நிலையைக் காட்டும்.",
        },
        {
          label: 'சுருக்கம்', title: 'ஒரு பக்கம், ஒரே படம்',
          body: "ஆலை முழுவதும் எண்கள் மற்றும் எஃபிஷியன்சிக்கு <strong>டாஷ்போர்டை</strong> பயன்படுத்துங்கள் — மேலுள்ள கட்டுப்பாடுகளால் நீங்கள் அமைக்கும் எந்த வரம்பிலும்.",
          voice: "ஆலையின் எண்கள் மற்றும் எஃபிஷியன்சிக்கு டாஷ்போர்டைப் பயன்படுத்துங்கள், மேலுள்ள கட்டுப்பாடுகளால் நீங்கள் தேர்ந்தெடுக்கும் எந்த வரம்பிலும்.",
        },
      ],
    },
    mr: {
      title: 'टेस्टिंग ऑटोमेशन,<br><em>तुमचा प्लांट एका पेजवर.</em>',
      subtitle:
        'डॅशबोर्डचा एक छोटा टूर — कंट्रोल, प्रत्येक टप्प्याचे फ्लो आकडे आणि हायड्रॉलिक एफिशिएन्सी गेज.',
      chapter: 'डेमो · टेस्टिंग ऑटोमेशन',
      steps: [
        {
          label: 'नेव्हिगेट', title: 'मेनूपासून सुरुवात करा',
          body: "वर डावीकडील <strong>मेनू आयकॉन</strong> दाबून साइडबार उघडा, मग <strong>डॅशबोर्ड</strong> निवडा. तुमच्या प्लांटचे आकडे एका पेजवर आहेत — इथे <strong>युनिफाइड डॅशबोर्ड (समरी)</strong>.",
          voice: "वर डावीकडील मेनू आयकॉन दाबून साइडबार उघडा, मग डॅशबोर्ड निवडा. तुमच्या प्लांटचे सगळे आकडे याच एका पेजवर आहेत.",
        },
        {
          label: 'कंट्रोल', title: 'प्रत्येक विजेट चालवणारे कंट्रोल',
          body: "<strong>पेज</strong> सिलेक्टर डॅशबोर्ड पेज निवडतो. <strong>ग्रॅन्युलॅरिटी</strong> (इथे <strong>तास</strong>), प्रीसेट रेंज (<strong>काल</strong>) आणि <strong>From</strong> / <strong>To</strong> तारखा खालील प्रत्येक विजेट चालवतात. वर उजवीकडे: <strong>रिफ्रेश</strong>, <strong>डाउनलोड</strong>, <strong>सेटिंग्ज</strong>, <strong>लेआउट</strong> आणि <strong>शेअर</strong>.",
          voice: "पेज सिलेक्टर, ग्रॅन्युलॅरिटी आणि तारखेची रेंज खालील प्रत्येक विजेट चालवतात. रिफ्रेश, डाउनलोड, सेटिंग्ज आणि शेअर वर उजवीकडे आहेत.",
        },
        {
          label: 'फ्लो', title: 'प्रत्येक टप्प्यावरचा फ्लो',
          body: "<strong>Nirlon STP – 545 kld</strong> चा <strong>प्लांट हेल्थ आणि वॉटर ट्रीटमेंट समरी</strong>: प्रत्येक मीटरसाठी एक टाइल — <strong>STP इनलेट फ्लो</strong> <strong>86.56</strong> KL, <strong>EC इनलेट</strong> <strong>73.26</strong>, <strong>DAF इनलेट</strong> <strong>58.14</strong>, <strong>फिल्टर आउटलेट</strong> <strong>51.43</strong> आणि <strong>फायनल डिस्चार्ज फ्लशिंग फ्लो</strong> <strong>60.17</strong>. <strong>EQT बायपास</strong> आणि <strong>PSF बॅकवॉश</strong> <strong>0</strong> आहेत. प्रत्येक फूटर मूल्य कोणत्या कालावधीचे आहे ते सांगतो — 20 डिसेंबर, 00:00 ते 23:59.",
          voice: "प्रत्येक टाइल म्हणजे एक मीटर. इनलेट फ्लो शहाऐंशी किलोलिटर आहे, जो ई सी, डी ए एफ आणि फिल्टर टप्प्यांत कमी होतो. बायपास आणि बॅकवॉश शून्य आहेत. फूटर मूल्याचा कालावधी सांगतो.",
        },
        {
          label: 'एफिशिएन्सी', title: 'एफिशिएन्सी, एका नजरेत',
          body: "दोन <strong>हायड्रॉलिक एफिशिएन्सी</strong> गेज — <strong>EC इनलेट फ्लो</strong> (<strong>70.2</strong>) आणि <strong>STP इनलेट फ्लो</strong> (<strong>69.51</strong>) च्या तुलनेत. सुई लाल, पिवळ्या आणि हिरव्या स्केलवर असते, त्यामुळे प्लांटची स्थिती लगेच कळते.",
          voice: "दोन हायड्रॉलिक एफिशिएन्सी गेज, एक ई सी इनलेट फ्लोच्या तुलनेत सत्तर पूर्णांक दोन, आणि एक एस टी पी इनलेट फ्लोच्या तुलनेत एकोणसत्तर पूर्णांक पाच एक. रंगांचे स्केल स्थिती सांगते.",
        },
        {
          label: 'सारांश', title: 'एक पेज, एक चित्र',
          body: "प्लांटभरच्या आकड्यांसाठी आणि एफिशिएन्सीसाठी <strong>डॅशबोर्ड</strong> वापरा — वरच्या कंट्रोलने तुम्ही निवडलेल्या कोणत्याही रेंजमध्ये.",
          voice: "प्लांटचे आकडे आणि एफिशिएन्सीसाठी डॅशबोर्ड वापरा, वरच्या कंट्रोलने निवडलेल्या कोणत्याही रेंजमध्ये.",
        },
      ],
    },
  },
};

export default lesson;
