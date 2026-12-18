/* Sample articles. English is required; add hi / te / ta translations as they become available. */
import type { BlogPost } from "../types";

const AUTHOR = "OurTemples Editorial";

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "tirumala-first-visit-guide",
    publishedAt: "2026-12-10",
    author: AUTHOR,
    tags: ["pilgrimage-guide", "vishnu", "south-india"],
    templeIds: ["tirupati"],
    content: {
      en: {
        title: "Your First Visit to Tirumala: Darshan, Footpaths and Prasadam",
        excerpt: "Everything a first-time pilgrim should know before climbing the seven hills to Sri Venkateswara — booking darshan, choosing a footpath and what to carry.",
        body: [
          { type: "p", text: "Tirumala is the busiest pilgrimage centre in the world, and a little planning turns a long, tiring day into a calm and joyful darshan. Here is how to prepare for your first visit to Lord Venkateswara." },
          { type: "h2", text: "Book darshan early" },
          { type: "p", text: "Special-entry darshan tickets and accommodation are released online by the temple trust and sell out quickly, especially on weekends and festival days. Free darshan is always available, but expect long queues in the Vaikuntam queue complex." },
          { type: "h2", text: "Walk up, or take the ghat road" },
          { type: "p", text: "Many devotees climb on foot as a vow. The Alipiri path is the longer, traditional route; Srivari Mettu is shorter and steeper. Buses and taxis run up the ghat road for those who cannot walk." },
          { type: "h2", text: "What to carry" },
          { type: "ul", items: ["Traditional dress — dhoti or kurta-pyjama for men, saree or churidar for women", "Your darshan ticket and the photo ID used to book it", "Water and a light shawl for early-morning queues", "Very little else — phones and bags are deposited before darshan"] },
          { type: "quote", text: "Do not leave without the Tirupati laddu — the temple's famous prasadam, distributed after darshan." },
        ],
      },
      te: {
        title: "తిరుమల తొలి యాత్ర: దర్శనం, కాలినడక మార్గాలు, ప్రసాదం",
        excerpt: "ఏడు కొండలెక్కి శ్రీ వేంకటేశ్వరుని దర్శించుకునే ముందు తొలిసారి వెళ్లే భక్తులు తెలుసుకోవలసినవన్నీ — దర్శనం బుకింగ్, నడక మార్గం, వెంట తీసుకెళ్లవలసినవి.",
        body: [
          { type: "p", text: "తిరుమల ప్రపంచంలోనే అత్యంత రద్దీగల పుణ్యక్షేత్రం. కొంచెం ముందస్తు ప్రణాళికతో సుదీర్ఘమైన రోజును ప్రశాంతమైన, ఆనందకరమైన దర్శనంగా మార్చుకోవచ్చు." },
          { type: "h2", text: "దర్శనాన్ని ముందుగానే బుక్ చేసుకోండి" },
          { type: "p", text: "ప్రత్యేక ప్రవేశ దర్శనం టికెట్లు, వసతి గదులను దేవస్థానం ఆన్‌లైన్‌లో విడుదల చేస్తుంది; వారాంతాల్లో, పండుగ రోజుల్లో అవి త్వరగా అయిపోతాయి. సర్వదర్శనం ఎప్పుడూ ఉంటుంది, కానీ వైకుంఠం క్యూ కాంప్లెక్స్‌లో ఎక్కువ సేపు వేచి ఉండవలసి రావచ్చు." },
          { type: "h2", text: "కాలినడకనా, ఘాట్ రోడ్డా" },
          { type: "p", text: "చాలా మంది భక్తులు మొక్కుగా కాలినడకన కొండ ఎక్కుతారు. అలిపిరి మార్గం పొడవైన సంప్రదాయ మార్గం; శ్రీవారి మెట్టు చిన్నదైనా ఏటవాలుగా ఉంటుంది. నడవలేని వారికి ఘాట్ రోడ్డుపై బస్సులు, ట్యాక్సీలు ఉన్నాయి." },
          { type: "h2", text: "వెంట తీసుకెళ్లవలసినవి" },
          { type: "ul", items: ["సంప్రదాయ దుస్తులు — పురుషులకు పంచె లేదా కుర్తా-పైజామా, స్త్రీలకు చీర లేదా చుడీదార్", "దర్శనం టికెట్, బుకింగ్‌కు వాడిన ఫోటో గుర్తింపు కార్డు", "తెల్లవారుజాము క్యూల కోసం నీళ్లు, తేలికపాటి శాలువ", "ఇంకేమీ వద్దు — ఫోన్లు, బ్యాగులు దర్శనానికి ముందే డిపాజిట్ చేయాలి"] },
          { type: "quote", text: "తిరుపతి లడ్డూ ప్రసాదం తీసుకోకుండా తిరిగి రాకండి — దర్శనం తర్వాత అందజేస్తారు." },
        ],
      },
    },
  },
  {
    slug: "twelve-jyotirlingas-beginners-guide",
    publishedAt: "2026-11-28",
    author: AUTHOR,
    tags: ["shiva", "pilgrimage-guide", "history"],
    templeIds: ["kashi", "somnath"],
    content: {
      en: {
        title: "The 12 Jyotirlingas: A Beginner's Guide to Shiva's Shrines of Light",
        excerpt: "What a Jyotirlinga is, where all twelve are, and how pilgrims usually plan the journey — starting from Somnath and Kashi.",
        body: [
          { type: "p", text: "A Jyotirlinga is a shrine where Shiva is worshipped as a column of infinite light. Tradition counts twelve of them, spread from the Himalayas to the southern sea, and visiting all twelve is one of the great pilgrimages of Shaivism." },
          { type: "h2", text: "Where they are" },
          { type: "ul", items: ["Somnath and Nageshwar — Gujarat", "Mallikarjuna — Srisailam, Andhra Pradesh", "Mahakaleshwar and Omkareshwar — Madhya Pradesh", "Kedarnath — Uttarakhand", "Bhimashankar, Trimbakeshwar and Grishneshwar — Maharashtra", "Kashi Vishwanath — Varanasi, Uttar Pradesh", "Vaidyanath — Deoghar, Jharkhand", "Ramanathaswamy — Rameswaram, Tamil Nadu"] },
          { type: "h2", text: "Planning the journey" },
          { type: "p", text: "Few pilgrims see all twelve in one trip. Most group them by region — the three Maharashtra shrines together, Ujjain with Omkareshwar, Somnath with Nageshwar — and complete the circuit over several years. Kedarnath is open only in the summer months, so plan it separately." },
          { type: "quote", text: "Maha Shivaratri is the most auspicious night to visit any Jyotirlinga — and the most crowded." },
        ],
      },
      hi: {
        title: "12 ज्योतिर्लिंग: शिव के प्रकाश-धामों की शुरुआती मार्गदर्शिका",
        excerpt: "ज्योतिर्लिंग क्या है, बारहों कहाँ स्थित हैं और तीर्थयात्री सोमनाथ और काशी से शुरू करके यात्रा की योजना कैसे बनाते हैं।",
        body: [
          { type: "p", text: "ज्योतिर्लिंग वह धाम है जहाँ शिव की आराधना अनंत प्रकाश-स्तंभ के रूप में होती है। परंपरा में ऐसे बारह धाम माने गए हैं, जो हिमालय से दक्षिणी समुद्र तक फैले हैं। बारहों के दर्शन शैव परंपरा की महान तीर्थयात्राओं में से एक है।" },
          { type: "h2", text: "कहाँ स्थित हैं" },
          { type: "ul", items: ["सोमनाथ और नागेश्वर — गुजरात", "मल्लिकार्जुन — श्रीशैलम, आंध्र प्रदेश", "महाकालेश्वर और ओंकारेश्वर — मध्य प्रदेश", "केदारनाथ — उत्तराखंड", "भीमाशंकर, त्र्यंबकेश्वर और घृष्णेश्वर — महाराष्ट्र", "काशी विश्वनाथ — वाराणसी, उत्तर प्रदेश", "वैद्यनाथ — देवघर, झारखंड", "रामनाथस्वामी — रामेश्वरम, तमिलनाडु"] },
          { type: "h2", text: "यात्रा की योजना" },
          { type: "p", text: "बहुत कम यात्री एक ही यात्रा में बारहों के दर्शन करते हैं। अधिकांश उन्हें क्षेत्र के अनुसार समूहों में बाँटते हैं — महाराष्ट्र के तीन धाम एक साथ, उज्जैन के साथ ओंकारेश्वर, सोमनाथ के साथ नागेश्वर — और कई वर्षों में यात्रा पूरी करते हैं। केदारनाथ केवल गर्मियों में खुलता है, इसलिए उसकी योजना अलग से बनाएँ।" },
          { type: "quote", text: "महाशिवरात्रि किसी भी ज्योतिर्लिंग के दर्शन की सबसे शुभ रात्रि है — और सबसे भीड़भाड़ वाली भी।" },
        ],
      },
    },
  },
  {
    slug: "reading-a-dravidian-gopuram",
    publishedAt: "2026-11-12",
    author: AUTHOR,
    tags: ["architecture", "history", "south-india"],
    templeIds: ["meenakshi", "brihadeeswarar"],
    content: {
      en: {
        title: "How to Read a Dravidian Temple: Gopurams, Vimanas and Mandapas",
        excerpt: "A short field guide to the parts of a South Indian temple, with Madurai's Meenakshi Amman and Thanjavur's Brihadeeswarar as examples.",
        body: [
          { type: "p", text: "South Indian temples can feel overwhelming at first — towering gateways, endless pillared halls, carvings on every surface. Once you know the basic vocabulary, the plan becomes easy to read." },
          { type: "h2", text: "Gopuram — the gateway tower" },
          { type: "p", text: "The gopuram is the tall, tiered tower over each entrance in the outer walls. In later temples such as Meenakshi Amman in Madurai, the gopurams grew taller than the shrine itself and are covered with brightly painted figures of gods, demons and devotees." },
          { type: "h2", text: "Vimana — the tower over the sanctum" },
          { type: "p", text: "The vimana rises directly above the garbhagriha, the dark inner sanctum where the main deity resides. At the Brihadeeswarar temple in Thanjavur, built by Rajaraja Chola I in the early eleventh century, the vimana is the dominant feature, and one of the tallest of its kind." },
          { type: "h2", text: "Mandapa — the halls" },
          { type: "p", text: "Between gateway and sanctum lie mandapas: pillared halls for gathering, music, dance and festival rituals. Look for the hall of a thousand pillars and for the stone Nandi or vahana facing the sanctum." },
        ],
      },
      ta: {
        title: "திராவிடக் கோயிலை எப்படிப் புரிந்துகொள்வது: கோபுரம், விமானம், மண்டபம்",
        excerpt: "மதுரை மீனாட்சி அம்மன் மற்றும் தஞ்சை பெரிய கோயிலை எடுத்துக்காட்டாகக் கொண்டு, தென்னிந்தியக் கோயிலின் பகுதிகளுக்கான சிறு வழிகாட்டி.",
        body: [
          { type: "p", text: "தென்னிந்தியக் கோயில்கள் முதலில் பிரமிப்பூட்டுபவை — உயர்ந்த வாயில்கள், முடிவில்லாத தூண் மண்டபங்கள், எங்கும் சிற்பங்கள். அடிப்படைச் சொற்களை அறிந்தால், கோயிலின் அமைப்பை எளிதில் புரிந்துகொள்ளலாம்." },
          { type: "h2", text: "கோபுரம் — நுழைவாயில் கோபுரம்" },
          { type: "p", text: "வெளிச் சுவர்களின் ஒவ்வொரு நுழைவாயிலின் மேலும் உள்ள அடுக்கு கோபுரமே கோபுரம். மதுரை மீனாட்சி அம்மன் கோயில் போன்ற பிற்காலக் கோயில்களில், கோபுரங்கள் கருவறையை விட உயரமாக வளர்ந்து, வண்ணமயமான சிற்பங்களால் நிறைந்துள்ளன." },
          { type: "h2", text: "விமானம் — கருவறை மேலுள்ள கோபுரம்" },
          { type: "p", text: "மூலவர் வீற்றிருக்கும் கருவறையின் நேர் மேலே விமானம் எழுகிறது. பதினொன்றாம் நூற்றாண்டின் தொடக்கத்தில் முதலாம் இராஜராஜ சோழன் கட்டிய தஞ்சை பெரிய கோயிலில், விமானமே முதன்மையானது; அதன் வகையில் மிக உயரமானவற்றுள் ஒன்று." },
          { type: "h2", text: "மண்டபம் — கூடங்கள்" },
          { type: "p", text: "வாயிலுக்கும் கருவறைக்கும் இடையே மண்டபங்கள் உள்ளன: கூடுதல், இசை, நடனம், திருவிழாச் சடங்குகளுக்கான தூண் மண்டபங்கள். ஆயிரங்கால் மண்டபத்தையும், கருவறையை நோக்கி அமர்ந்துள்ள கல் நந்தியையும் கவனியுங்கள்." },
        ],
      },
    },
  },
  {
    slug: "temple-etiquette-dress-code-darshan",
    publishedAt: "2026-10-30",
    author: AUTHOR,
    tags: ["etiquette", "pilgrimage-guide"],
    content: {
      en: {
        title: "Temple Etiquette: Dress Code and Darshan Tips for Every Visitor",
        excerpt: "Simple customs that make a temple visit respectful and stress-free — what to wear, what to leave outside and how to behave in the queue.",
        body: [
          { type: "p", text: "Every temple has its own traditions, but a few customs hold almost everywhere. Following them shows respect to the deity and to the devotees around you." },
          { type: "h2", text: "Before you enter" },
          { type: "ul", items: ["Wear modest, traditional clothing; some temples insist on a dhoti or saree", "Remove footwear at the designated stand outside", "Check whether photography and phones are allowed — many sanctums forbid them", "Wash your hands and feet if a tank or tap is provided"] },
          { type: "h2", text: "In the queue and at the sanctum" },
          { type: "p", text: "Keep your voice low, keep the line moving and give way to elders. Walk around the shrine clockwise (pradakshina). Offer flowers, fruit or coconut only where the priests accept them, and receive prasadam with your right hand." },
          { type: "quote", text: "When in doubt, watch what local devotees do — and ask a temple volunteer." },
        ],
      },
      hi: {
        title: "मंदिर शिष्टाचार: हर दर्शनार्थी के लिए वेशभूषा और दर्शन सुझाव",
        excerpt: "सरल रीतियाँ जो मंदिर दर्शन को सम्मानजनक और सहज बनाती हैं — क्या पहनें, क्या बाहर छोड़ें और कतार में कैसा व्यवहार करें।",
        body: [
          { type: "p", text: "हर मंदिर की अपनी परंपराएँ होती हैं, पर कुछ रीतियाँ लगभग हर जगह मानी जाती हैं। इनका पालन देवता और आसपास के भक्तों के प्रति सम्मान दर्शाता है।" },
          { type: "h2", text: "प्रवेश से पहले" },
          { type: "ul", items: ["शालीन, पारंपरिक वस्त्र पहनें; कुछ मंदिरों में धोती या साड़ी अनिवार्य है", "जूते-चप्पल बाहर निर्धारित स्थान पर उतारें", "देखें कि फ़ोटोग्राफ़ी और फ़ोन की अनुमति है या नहीं — कई गर्भगृहों में मनाही है", "जहाँ जल की व्यवस्था हो, वहाँ हाथ-पैर धो लें"] },
          { type: "h2", text: "कतार में और गर्भगृह पर" },
          { type: "p", text: "धीमे स्वर में बात करें, कतार चलती रहने दें और बुज़ुर्गों को पहले जाने दें। मंदिर की परिक्रमा दक्षिणावर्त करें। फूल, फल या नारियल वहीं चढ़ाएँ जहाँ पुजारी स्वीकार करते हों, और प्रसाद दाहिने हाथ से ग्रहण करें।" },
          { type: "quote", text: "संदेह हो तो स्थानीय भक्तों को देखें — और किसी मंदिर स्वयंसेवक से पूछ लें।" },
        ],
      },
      te: {
        title: "ఆలయ మర్యాదలు: ప్రతి భక్తునికీ వస్త్రధారణ, దర్శన సూచనలు",
        excerpt: "ఆలయ దర్శనాన్ని గౌరవప్రదంగా, సులభంగా మార్చే చిన్న ఆచారాలు — ఏమి ధరించాలి, ఏమి బయట వదలాలి, క్యూలో ఎలా ఉండాలి.",
        body: [
          { type: "p", text: "ప్రతి ఆలయానికీ దాని సంప్రదాయాలు ఉంటాయి, కానీ కొన్ని ఆచారాలు దాదాపు అన్నిచోట్లా పాటిస్తారు. వాటిని పాటించడం దైవం పట్ల, చుట్టూ ఉన్న భక్తుల పట్ల గౌరవాన్ని చూపుతుంది." },
          { type: "h2", text: "లోపలికి వెళ్లే ముందు" },
          { type: "ul", items: ["నిరాడంబరమైన సంప్రదాయ దుస్తులు ధరించండి; కొన్ని ఆలయాల్లో పంచె లేదా చీర తప్పనిసరి", "చెప్పులను బయట నిర్దేశిత స్థలంలో వదలండి", "ఫోటోలు, ఫోన్లకు అనుమతి ఉందో లేదో తెలుసుకోండి — చాలా గర్భాలయాల్లో నిషేధం", "నీటి సౌకర్యం ఉంటే కాళ్లు, చేతులు కడుక్కోండి"] },
          { type: "h2", text: "క్యూలో, గర్భాలయం వద్ద" },
          { type: "p", text: "మెల్లగా మాట్లాడండి, క్యూ కదులుతూ ఉండేలా చూడండి, పెద్దలకు దారి ఇవ్వండి. ఆలయం చుట్టూ సవ్య దిశలో ప్రదక్షిణ చేయండి. పూజారులు స్వీకరించే చోట మాత్రమే పూలు, పండ్లు, కొబ్బరికాయ సమర్పించండి; ప్రసాదాన్ని కుడిచేత్తో స్వీకరించండి." },
          { type: "quote", text: "సందేహం ఉంటే స్థానిక భక్తులను గమనించండి — ఆలయ సేవకులను అడగండి." },
        ],
      },
      ta: {
        title: "கோயில் நடைமுறைகள்: ஒவ்வொரு பக்தருக்குமான உடை மற்றும் தரிசனக் குறிப்புகள்",
        excerpt: "கோயில் வருகையை மரியாதையுடனும் எளிதாகவும் ஆக்கும் சில வழக்கங்கள் — என்ன அணிவது, எதை வெளியே விடுவது, வரிசையில் எப்படி நடந்துகொள்வது.",
        body: [
          { type: "p", text: "ஒவ்வொரு கோயிலுக்கும் தனி மரபுகள் உண்டு; ஆனால் சில வழக்கங்கள் கிட்டத்தட்ட எல்லா இடங்களிலும் பின்பற்றப்படுகின்றன. அவற்றைப் பின்பற்றுவது இறைவனுக்கும் சுற்றியுள்ள பக்தர்களுக்கும் மரியாதை காட்டுவதாகும்." },
          { type: "h2", text: "உள்ளே நுழையும் முன்" },
          { type: "ul", items: ["அடக்கமான, பாரம்பரிய உடை அணியுங்கள்; சில கோயில்களில் வேட்டி அல்லது புடவை கட்டாயம்", "காலணிகளை வெளியே உள்ள இடத்தில் விடுங்கள்", "புகைப்படம், கைபேசிக்கு அனுமதி உண்டா என அறியுங்கள் — பல கருவறைகளில் தடை", "நீர் வசதி இருந்தால் கை, கால் கழுவுங்கள்"] },
          { type: "h2", text: "வரிசையிலும் கருவறையிலும்" },
          { type: "p", text: "மெதுவாகப் பேசுங்கள், வரிசை நகர விடுங்கள், முதியோருக்கு வழி விடுங்கள். கோயிலை வலமாகச் சுற்றுங்கள். அர்ச்சகர்கள் ஏற்கும் இடத்தில் மட்டும் பூ, பழம், தேங்காய் சமர்ப்பியுங்கள்; பிரசாதத்தை வலக்கையால் பெறுங்கள்." },
          { type: "quote", text: "சந்தேகம் இருந்தால் உள்ளூர் பக்தர்களைக் கவனியுங்கள் — கோயில் தொண்டரிடம் கேளுங்கள்." },
        ],
      },
    },
  },
  {
    slug: "ganesh-chaturthi-at-siddhivinayak",
    publishedAt: "2026-09-02",
    author: AUTHOR,
    tags: ["festivals", "ganesha", "west-india"],
    templeIds: ["siddhivinayak"],
    content: {
      en: {
        title: "Ganesh Chaturthi in Mumbai: Visiting Siddhivinayak During the Festival",
        excerpt: "How Mumbai celebrates its favourite deity for ten days, and practical tips for darshan at the Siddhivinayak temple in Prabhadevi.",
        body: [
          { type: "p", text: "No city celebrates Ganesh Chaturthi like Mumbai. For ten days, neighbourhood pandals compete with music, lights and towering idols, and the Siddhivinayak temple in Prabhadevi sees some of its largest crowds of the year." },
          { type: "h2", text: "Darshan tips" },
          { type: "ul", items: ["Go early in the morning or late at night to avoid the longest queues", "Tuesdays are always busy at Siddhivinayak — even more so during the festival", "Carry as little as possible; security checks are thorough", "Use local trains and walk the last stretch — roads near the temple are congested"] },
          { type: "h2", text: "Visarjan" },
          { type: "p", text: "The festival ends on Anant Chaturdashi, when idols are carried in procession to the sea for immersion. The processions are spectacular but very crowded; watch from a safe distance and follow police instructions." },
        ],
      },
    },
  },
  {
    slug: "puri-rath-yatra-what-to-expect",
    publishedAt: "2026-07-01",
    author: AUTHOR,
    tags: ["festivals", "vishnu", "east-india"],
    templeIds: ["jagannath"],
    content: {
      en: {
        title: "Rath Yatra at Puri: What to Expect at the Chariot Festival",
        excerpt: "Three giant chariots, a million devotees and a journey to the Gundicha temple — a guide to Lord Jagannath's annual festival in Puri.",
        body: [
          { type: "p", text: "Once a year, Lord Jagannath, his brother Balabhadra and sister Subhadra leave their temple in Puri and ride in three enormous wooden chariots along the Bada Danda, the grand road, to the Gundicha temple." },
          { type: "h2", text: "The three chariots" },
          { type: "ul", items: ["Nandighosa — Lord Jagannath's chariot, the tallest of the three", "Taladhwaja — the chariot of Balabhadra", "Darpadalana — the chariot of Devi Subhadra"] },
          { type: "p", text: "The chariots are built anew every year by hereditary carpenters, and pulling the ropes is considered a great blessing. After about a week at Gundicha, the deities return in the Bahuda Yatra." },
          { type: "h2", text: "Tips for visitors" },
          { type: "p", text: "Book accommodation months ahead, stay hydrated in the monsoon heat, and choose a viewing spot early. Rooftops along the Bada Danda offer the best — and safest — views of the procession." },
        ],
      },
    },
  },
  {
    slug: "palani-murugan-pilgrimage",
    publishedAt: "2026-06-15",
    author: AUTHOR,
    tags: ["murugan", "pilgrimage-guide", "south-india"],
    templeIds: ["palani"],
    content: {
      en: {
        title: "Climbing Palani: A Pilgrim's Guide to Murugan's Hill Shrine",
        excerpt: "Steps, winch or rope car — how to reach the Dhandayuthapani temple at Palani, one of Murugan's six sacred abodes, and when to go.",
        body: [
          { type: "p", text: "Palani, in Tamil Nadu's Dindigul district, is one of the Arupadai Veedu — the six abodes of Lord Murugan. Here he is worshipped as Dhandayuthapani, the renunciant with a staff, atop a hill rising above the town." },
          { type: "h2", text: "Getting to the top" },
          { type: "ul", items: ["The stone stairway — the traditional climb, with shaded mandapas to rest along the way", "The winch — a funicular railway for those who prefer not to climb", "The rope car — the quickest option, with views over the plains"] },
          { type: "h2", text: "When to go" },
          { type: "p", text: "Thaipusam draws devotees from across South India, many walking for days carrying kavadi. For a quieter visit, avoid festival weeks and climb in the early morning. Do not miss the panchamirtham, the temple's sweet prasadam." },
        ],
      },
      ta: {
        title: "பழனி மலையேற்றம்: முருகனின் மலைக் கோயிலுக்கான யாத்திரை வழிகாட்டி",
        excerpt: "படிகள், விஞ்ச் அல்லது ரோப் கார் — முருகனின் அறுபடை வீடுகளில் ஒன்றான பழனி தண்டாயுதபாணி கோயிலை அடைவது எப்படி, எப்போது செல்வது.",
        body: [
          { type: "p", text: "திண்டுக்கல் மாவட்டத்தில் உள்ள பழனி, முருகனின் அறுபடை வீடுகளில் ஒன்று. நகரின் மேல் உயர்ந்து நிற்கும் மலை உச்சியில், கையில் தண்டம் ஏந்திய துறவியாக, தண்டாயுதபாணியாக முருகன் வழிபடப்படுகிறார்." },
          { type: "h2", text: "மலை உச்சிக்குச் செல்ல" },
          { type: "ul", items: ["கற்படிகள் — வழியில் ஓய்வெடுக்க நிழல் மண்டபங்களுடன் கூடிய பாரம்பரிய வழி", "விஞ்ச் — ஏற விரும்பாதவர்களுக்கான மலை ரயில்", "ரோப் கார் — சமவெளியின் காட்சியுடன் மிக விரைவான வழி"] },
          { type: "h2", text: "எப்போது செல்வது" },
          { type: "p", text: "தைப்பூசத்தன்று தென்னிந்தியா முழுவதிலுமிருந்து பக்தர்கள் வருகின்றனர்; பலர் காவடி சுமந்து பல நாட்கள் நடந்து வருகின்றனர். அமைதியான தரிசனத்திற்கு, திருவிழா வாரங்களைத் தவிர்த்து அதிகாலையில் ஏறுங்கள். கோயிலின் இனிய பிரசாதமான பஞ்சாமிர்தத்தைத் தவறவிடாதீர்கள்." },
        ],
      },
    },
  },
  {
    slug: "vaishno-devi-yatra-trek",
    publishedAt: "2026-05-20",
    author: AUTHOR,
    tags: ["devi", "pilgrimage-guide", "north-india"],
    templeIds: ["vaishno"],
    content: {
      en: {
        title: "The Vaishno Devi Yatra: Planning the Trek from Katra",
        excerpt: "Registration, the route to the Bhawan, helicopter and battery-car options, and what to pack for the mountain pilgrimage to Mata Vaishno Devi.",
        body: [
          { type: "p", text: "The holy cave of Mata Vaishno Devi lies high in the Trikuta hills of Jammu and Kashmir. Pilgrims begin at the town of Katra and walk a well-paved mountain path to the Bhawan, the shrine complex." },
          { type: "h2", text: "Before you start" },
          { type: "p", text: "Every pilgrim must register for the yatra and carry the registration card issued by the shrine board. Register online in advance during peak season, and keep the card with you all the way up." },
          { type: "h2", text: "On the route" },
          { type: "ul", items: ["Ardhkuwari, about halfway, is a cave shrine where many pilgrims break the journey", "Ponies, palkis and battery cars cover parts of the route", "A helicopter service runs from Katra to Sanjichhat for those short of time", "Many devotees continue from the Bhawan to the Bhairon temple to complete the yatra"] },
          { type: "h2", text: "What to pack" },
          { type: "p", text: "Comfortable walking shoes, warm layers for the night, a raincoat and a small torch. The path is lit and open around the clock, and many pilgrims walk through the night." },
        ],
      },
      hi: {
        title: "वैष्णो देवी यात्रा: कटरा से चढ़ाई की योजना",
        excerpt: "पंजीकरण, भवन तक का मार्ग, हेलीकॉप्टर और बैटरी कार के विकल्प, और माता वैष्णो देवी की पहाड़ी यात्रा के लिए क्या साथ रखें।",
        body: [
          { type: "p", text: "माता वैष्णो देवी की पवित्र गुफा जम्मू-कश्मीर की त्रिकूट पहाड़ियों में ऊँचाई पर स्थित है। यात्री कटरा कस्बे से शुरुआत करते हैं और पक्के पहाड़ी मार्ग से भवन तक पैदल जाते हैं।" },
          { type: "h2", text: "शुरुआत से पहले" },
          { type: "p", text: "हर यात्री के लिए यात्रा पंजीकरण अनिवार्य है और श्राइन बोर्ड द्वारा दिया गया पंजीकरण कार्ड साथ रखना होता है। भीड़ के मौसम में पहले से ऑनलाइन पंजीकरण करें और कार्ड पूरी चढ़ाई में अपने पास रखें।" },
          { type: "h2", text: "मार्ग पर" },
          { type: "ul", items: ["लगभग आधे रास्ते पर अर्धकुंवारी गुफा मंदिर है, जहाँ कई यात्री विश्राम करते हैं", "मार्ग के कुछ हिस्सों में घोड़े, पालकी और बैटरी कार उपलब्ध हैं", "समय कम हो तो कटरा से सांझीछत तक हेलीकॉप्टर सेवा है", "कई भक्त यात्रा पूर्ण करने के लिए भवन से भैरों मंदिर तक जाते हैं"] },
          { type: "h2", text: "क्या साथ रखें" },
          { type: "p", text: "आरामदायक जूते, रात के लिए गर्म कपड़े, बरसाती और एक छोटी टॉर्च। मार्ग पर रोशनी रहती है और यह चौबीसों घंटे खुला रहता है; कई यात्री रात भर चलते हैं।" },
        ],
      },
    },
  },
];
