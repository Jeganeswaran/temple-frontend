/* =====================================================================
   1. UI TRANSLATIONS  (loaded first on every page)
   ===================================================================== */
const I18N = {
en:{home:"Home",deities:"Deities",temples:"Temples",regions:"Regions",festivals:"Festivals",add:"Add a Temple",
 eyebrow:"Sacred Heritage Directory",h1a:"Discover the",h1b:"Divine",h1c:"Temples of Bharat",
 heroP:"Explore sacred temples — their legends, darshan timings, festivals, architecture and how to reach them. A spiritual guide for every devotee and traveller.",
 searchPh:"Search temple, city or state…",search:"Search",popular:"Popular:",allDeities:"All Deities",
 sTemples:"Temples Listed",sStates:"States & UTs",sFest:"Festivals Tracked",sDev:"Devotees Monthly",
 dK:"Browse by Deity",dT:"Seek Your Ishta Devata",dP:"Find temples dedicated to the deity closest to your heart — from ancient Jyotirlingas to Shakti Peethas and Divya Desams.",
 tK:"Featured Temples",tT:"Timeless Abodes of the Divine",tP:"Handpicked sacred sites celebrated for their history, architecture and spiritual energy.",
 all:"All",rK:"Explore by Region",rT:"A Pilgrimage Across the Land",allTemples:"All temples",featuredN:"featured temples",soon:"Coming soon",
 fK:"Upcoming Utsavams",fT:"Festivals & Sacred Days",fP:"Never miss an auspicious occasion. Plan your darshan around the grand celebrations.",fNote:"Dates are indicative — confirm with your local panchang.",
 panchang:"Today's Panchang",sample:"Sample data",tithi:"Tithi",nak:"Nakshatra",sunrise:"Sunrise",sunset:"Sunset",rahu:"Rahu Kalam",abhijit:"Abhijit Muhurta",tithiV:"Shukla Ekadashi",nakV:"Rohini",
 ctaT:"Know a temple that deserves to be found?",ctaP:"Help preserve our heritage. Share details, photos and stories of temples in your village or city — and let devotees across the world discover them.",submit:"Submit a Temple",share:"Share Photos",
 footAbout:"A devotional, community-driven directory celebrating the sacred temples, traditions and timeless culture of India and beyond.",
 fExplore:"Explore",fRes:"Resources",fNews:"Divine Updates",newsP:"Get festival reminders and new temple stories in your inbox.",email:"Your email",subscribe:"Subscribe",rights:"All rights reserved.",made:"Made with 🙏 for devotees everywhere",
 explore:"Explore",none:"No temples found. Try another search.",
 jyot:"Jyotirlingas",shakti:"Shakti Peethas",divya:"108 Divya Desams",char:"Char Dham",ashta:"Ashtavinayak",panchangL:"Panchang",festCal:"Festival Calendar",stotra:"Stotras & Mantras",travel:"Travel Guides",contact:"Contact Us",
 back:"All temples",overview:"Overview",timings:"Timings",history:"History",gallery:"Gallery",location:"Location",directions:"Get Directions",official:"Official Website",shareBtn:"Share",
 facts:"Quick Facts",deity:"Presiding Deity",built:"Built / Present Structure",arch:"Architecture",best:"Best Time to Visit",air:"Nearest Airport",rail:"Nearest Railway",dress:"Dress Code",festL:"Major Festivals",
 todaySched:"Darshan & Puja Timings",tNote:"Timings are indicative and change on festival days. Please confirm on the official website before visiting.",
 openNow:"Open now",closedNow:"Closed now",opensAt:"Opens at",closesAt:"Closes at",
 galleryP:"Photos from Wikimedia Commons",loading:"Loading photos…",noPhotos:"Photos could not be loaded right now.",more:"More Sacred Temples",mapP:"Plan your visit with the map below.",
 strict:"Traditional attire required — dhoti / kurta-pyjama for men; saree / churidar with dupatta for women.",modest:"Modest attire — shoulders and knees covered.",
 ancient:"Ancient",copied:"Link copied!",thanks:"🙏 Thank you! Submission form coming soon.",photoSoon:"📸 Photo upload coming soon.",subscribed:"🪔 Subscribed! Blessings to you.",viewOnCommons:"View on Wikimedia Commons",
 photosNote:"Temple photographs courtesy of Wikimedia Commons contributors, used under their respective Creative Commons licences."},

hi:{home:"मुखपृष्ठ",deities:"देवता",temples:"मंदिर",regions:"क्षेत्र",festivals:"त्योहार",add:"मंदिर जोड़ें",
 eyebrow:"पावन धरोहर निर्देशिका",h1a:"भारत के",h1b:"दिव्य",h1c:"मंदिरों की खोज करें",
 heroP:"पवित्र मंदिरों की कथाएँ, दर्शन समय, त्योहार, स्थापत्य और वहाँ पहुँचने का मार्ग जानें। हर भक्त और यात्री के लिए एक आध्यात्मिक मार्गदर्शिका।",
 searchPh:"मंदिर, शहर या राज्य खोजें…",search:"खोजें",popular:"लोकप्रिय:",allDeities:"सभी देवता",
 sTemples:"सूचीबद्ध मंदिर",sStates:"राज्य व केंद्रशासित प्रदेश",sFest:"त्योहार",sDev:"मासिक भक्त",
 dK:"देवता अनुसार",dT:"अपने इष्ट देव को खोजें",dP:"अपने हृदय के निकटतम देवता के मंदिर खोजें — प्राचीन ज्योतिर्लिंगों से लेकर शक्तिपीठों और दिव्य देशमों तक।",
 tK:"प्रमुख मंदिर",tT:"दिव्यता के शाश्वत धाम",tP:"अपने इतिहास, स्थापत्य और आध्यात्मिक ऊर्जा के लिए प्रसिद्ध चुने हुए पवित्र स्थल।",
 all:"सभी",rK:"क्षेत्र अनुसार",rT:"संपूर्ण भारत की तीर्थयात्रा",allTemples:"सभी मंदिर",featuredN:"प्रमुख मंदिर",soon:"शीघ्र आ रहा है",
 fK:"आगामी उत्सव",fT:"त्योहार एवं पावन दिवस",fP:"कोई शुभ अवसर न चूकें। भव्य उत्सवों के अनुसार अपने दर्शन की योजना बनाएँ।",fNote:"तिथियाँ सांकेतिक हैं — स्थानीय पंचांग से पुष्टि करें।",
 panchang:"आज का पंचांग",sample:"नमूना डेटा",tithi:"तिथि",nak:"नक्षत्र",sunrise:"सूर्योदय",sunset:"सूर्यास्त",rahu:"राहु काल",abhijit:"अभिजित मुहूर्त",tithiV:"शुक्ल एकादशी",nakV:"रोहिणी",
 ctaT:"क्या आप किसी ऐसे मंदिर को जानते हैं जिसे सबको जानना चाहिए?",ctaP:"हमारी धरोहर को सहेजने में सहायता करें। अपने गाँव या शहर के मंदिरों की जानकारी, चित्र और कथाएँ साझा करें — ताकि दुनिया भर के भक्त उन्हें जान सकें।",submit:"मंदिर जोड़ें",share:"चित्र साझा करें",
 footAbout:"भारत और विश्व के पवित्र मंदिरों, परंपराओं और शाश्वत संस्कृति को समर्पित एक भक्तिमय, समुदाय-संचालित निर्देशिका।",
 fExplore:"अन्वेषण",fRes:"संसाधन",fNews:"दिव्य समाचार",newsP:"त्योहारों की सूचना और नए मंदिरों की कथाएँ अपने ईमेल पर पाएँ।",email:"आपका ईमेल",subscribe:"सदस्य बनें",rights:"सर्वाधिकार सुरक्षित।",made:"सभी भक्तों के लिए 🙏 सहित निर्मित",
 explore:"देखें",none:"कोई मंदिर नहीं मिला। कृपया दूसरी खोज करें।",
 jyot:"ज्योतिर्लिंग",shakti:"शक्तिपीठ",divya:"108 दिव्य देशम",char:"चार धाम",ashta:"अष्टविनायक",panchangL:"पंचांग",festCal:"त्योहार कैलेंडर",stotra:"स्तोत्र एवं मंत्र",travel:"यात्रा मार्गदर्शिका",contact:"संपर्क करें",
 back:"सभी मंदिर",overview:"परिचय",timings:"समय",history:"इतिहास",gallery:"चित्र दीर्घा",location:"स्थान",directions:"मार्ग देखें",official:"आधिकारिक वेबसाइट",shareBtn:"साझा करें",
 facts:"मुख्य जानकारी",deity:"प्रमुख देवता",built:"निर्माण / वर्तमान संरचना",arch:"स्थापत्य शैली",best:"यात्रा का उत्तम समय",air:"निकटतम हवाई अड्डा",rail:"निकटतम रेलवे स्टेशन",dress:"वेशभूषा नियम",festL:"प्रमुख त्योहार",
 todaySched:"दर्शन एवं पूजा समय",tNote:"समय सांकेतिक हैं और त्योहारों पर बदल सकते हैं। यात्रा से पहले आधिकारिक वेबसाइट पर पुष्टि करें।",
 openNow:"अभी खुला है",closedNow:"अभी बंद है",opensAt:"खुलने का समय",closesAt:"बंद होने का समय",
 galleryP:"विकिमीडिया कॉमन्स से चित्र",loading:"चित्र लोड हो रहे हैं…",noPhotos:"अभी चित्र लोड नहीं हो सके।",more:"अन्य पवित्र मंदिर",mapP:"नीचे दिए मानचित्र से अपनी यात्रा की योजना बनाएँ।",
 strict:"पारंपरिक वेशभूषा अनिवार्य — पुरुषों के लिए धोती / कुर्ता-पायजामा; महिलाओं के लिए साड़ी / चूड़ीदार व दुपट्टा।",modest:"शालीन वस्त्र — कंधे और घुटने ढके हों।",
 ancient:"प्राचीन",copied:"लिंक कॉपी हो गया!",thanks:"🙏 धन्यवाद! प्रविष्टि फ़ॉर्म शीघ्र आ रहा है।",photoSoon:"📸 चित्र अपलोड सुविधा शीघ्र आ रही है।",subscribed:"🪔 सदस्यता सफल! आपको शुभाशीष।",viewOnCommons:"विकिमीडिया कॉमन्स पर देखें",
 photosNote:"मंदिरों के चित्र विकिमीडिया कॉमन्स योगदानकर्ताओं के सौजन्य से, उनके संबंधित क्रिएटिव कॉमन्स लाइसेंस के अंतर्गत।"},

te:{home:"హోమ్",deities:"దేవతలు",temples:"ఆలయాలు",regions:"ప్రాంతాలు",festivals:"పండుగలు",add:"ఆలయాన్ని జోడించండి",
 eyebrow:"పవిత్ర వారసత్వ దర్శిని",h1a:"భారతదేశంలోని",h1b:"దివ్య",h1c:"ఆలయాలను దర్శించండి",
 heroP:"పవిత్ర ఆలయాల స్థల పురాణాలు, దర్శన సమయాలు, ఉత్సవాలు, శిల్పకళ మరియు చేరుకునే మార్గాలను తెలుసుకోండి. ప్రతి భక్తునికి, యాత్రికునికి ఆధ్యాత్మిక మార్గదర్శి.",
 searchPh:"ఆలయం, నగరం లేదా రాష్ట్రం వెతకండి…",search:"వెతకండి",popular:"ప్రసిద్ధం:",allDeities:"అన్ని దేవతలు",
 sTemples:"నమోదైన ఆలయాలు",sStates:"రాష్ట్రాలు & కేంద్రపాలిత ప్రాంతాలు",sFest:"పండుగలు",sDev:"నెలవారీ భక్తులు",
 dK:"దేవతల వారీగా",dT:"మీ ఇష్టదైవాన్ని దర్శించండి",dP:"మీ మనసుకు దగ్గరైన దేవుని ఆలయాలను కనుగొనండి — ప్రాచీన జ్యోతిర్లింగాల నుంచి శక్తిపీఠాలు, దివ్యదేశాల వరకు.",
 tK:"ప్రముఖ ఆలయాలు",tT:"దైవత్వానికి శాశ్వత నిలయాలు",tP:"చరిత్ర, శిల్పకళ, ఆధ్యాత్మిక శక్తికి ప్రసిద్ధి చెందిన ఎంపిక చేసిన పవిత్ర క్షేత్రాలు.",
 all:"అన్నీ",rK:"ప్రాంతాల వారీగా",rT:"దేశమంతటా తీర్థయాత్ర",allTemples:"అన్ని ఆలయాలు",featuredN:"ప్రముఖ ఆలయాలు",soon:"త్వరలో",
 fK:"రాబోయే ఉత్సవాలు",fT:"పండుగలు & పర్వదినాలు",fP:"ఏ శుభ సందర్భాన్నీ కోల్పోకండి. వైభవమైన ఉత్సవాలకు అనుగుణంగా మీ దర్శనాన్ని ప్లాన్ చేసుకోండి.",fNote:"తేదీలు సూచనప్రాయం — స్థానిక పంచాంగంతో నిర్ధారించుకోండి.",
 panchang:"నేటి పంచాంగం",sample:"నమూనా వివరాలు",tithi:"తిథి",nak:"నక్షత్రం",sunrise:"సూర్యోదయం",sunset:"సూర్యాస్తమయం",rahu:"రాహు కాలం",abhijit:"అభిజిత్ ముహూర్తం",tithiV:"శుక్ల ఏకాదశి",nakV:"రోహిణి",
 ctaT:"అందరికీ తెలియాల్సిన ఆలయం మీకు తెలుసా?",ctaP:"మన వారసత్వాన్ని కాపాడటంలో సహాయపడండి. మీ గ్రామం లేదా నగరంలోని ఆలయాల వివరాలు, ఫోటోలు, కథలను పంచుకోండి — ప్రపంచవ్యాప్తంగా భక్తులు వాటిని తెలుసుకుంటారు.",submit:"ఆలయాన్ని జోడించండి",share:"ఫోటోలు పంచుకోండి",
 footAbout:"భారతదేశం మరియు ప్రపంచంలోని పవిత్ర ఆలయాలు, సంప్రదాయాలు, శాశ్వత సంస్కృతిని వేడుక చేసే భక్తిపూర్వక, సమాజ ఆధారిత దర్శిని.",
 fExplore:"అన్వేషించండి",fRes:"వనరులు",fNews:"దివ్య సమాచారం",newsP:"పండుగ రిమైండర్లు, కొత్త ఆలయ కథలను మీ ఇన్‌బాక్స్‌లో పొందండి.",email:"మీ ఇమెయిల్",subscribe:"సభ్యత్వం",rights:"సర్వ హక్కులు ప్రత్యేకించబడ్డాయి.",made:"భక్తులందరి కోసం 🙏 తో రూపొందించబడింది",
 explore:"చూడండి",none:"ఆలయాలు కనబడలేదు. మరో పదంతో వెతకండి.",
 jyot:"జ్యోతిర్లింగాలు",shakti:"శక్తిపీఠాలు",divya:"108 దివ్యదేశాలు",char:"చార్ ధామ్",ashta:"అష్టవినాయక",panchangL:"పంచాంగం",festCal:"పండుగల క్యాలెండర్",stotra:"స్తోత్రాలు & మంత్రాలు",travel:"యాత్రా గైడ్‌లు",contact:"సంప్రదించండి",
 back:"అన్ని ఆలయాలు",overview:"పరిచయం",timings:"సమయాలు",history:"చరిత్ర",gallery:"ఫోటో గ్యాలరీ",location:"స్థానం",directions:"దారి చూపించు",official:"అధికారిక వెబ్‌సైట్",shareBtn:"పంచుకోండి",
 facts:"ముఖ్య వివరాలు",deity:"మూలవిరాట్టు",built:"నిర్మాణం / ప్రస్తుత కట్టడం",arch:"శిల్ప శైలి",best:"దర్శనానికి అనువైన సమయం",air:"సమీప విమానాశ్రయం",rail:"సమీప రైల్వే స్టేషన్",dress:"వస్త్రధారణ నియమం",festL:"ప్రధాన ఉత్సవాలు",
 todaySched:"దర్శన & పూజా సమయాలు",tNote:"సమయాలు సూచనప్రాయమైనవి; పండుగ రోజుల్లో మారవచ్చు. దర్శనానికి ముందు అధికారిక వెబ్‌సైట్‌లో నిర్ధారించుకోండి.",
 openNow:"ఇప్పుడు తెరిచి ఉంది",closedNow:"ప్రస్తుతం మూసి ఉంది",opensAt:"తెరిచే సమయం",closesAt:"మూసే సమయం",
 galleryP:"వికీమీడియా కామన్స్ నుండి ఫోటోలు",loading:"ఫోటోలు లోడ్ అవుతున్నాయి…",noPhotos:"ప్రస్తుతం ఫోటోలు లోడ్ కాలేదు.",more:"మరిన్ని పవిత్ర ఆలయాలు",mapP:"కింది మ్యాప్‌తో మీ యాత్రను ప్లాన్ చేసుకోండి.",
 strict:"సంప్రదాయ వస్త్రధారణ తప్పనిసరి — పురుషులకు పంచె / కుర్తా-పైజామా; స్త్రీలకు చీర / చుడీదార్ దుపట్టాతో.",modest:"మర్యాదపూర్వక వస్త్రధారణ — భుజాలు, మోకాళ్లు కప్పి ఉండాలి.",
 ancient:"ప్రాచీనం",copied:"లింక్ కాపీ అయింది!",thanks:"🙏 ధన్యవాదాలు! సమర్పణ ఫారం త్వరలో వస్తుంది.",photoSoon:"📸 ఫోటో అప్‌లోడ్ త్వరలో వస్తుంది.",subscribed:"🪔 సభ్యత్వం విజయవంతం! శుభాశీస్సులు.",viewOnCommons:"వికీమీడియా కామన్స్‌లో చూడండి",
 photosNote:"ఆలయ ఛాయాచిత్రాలు వికీమీడియా కామన్స్ సహకారుల సౌజన్యంతో, వారి క్రియేటివ్ కామన్స్ లైసెన్సుల ప్రకారం."},

ta:{home:"முகப்பு",deities:"தெய்வங்கள்",temples:"கோயில்கள்",regions:"பகுதிகள்",festivals:"திருவிழாக்கள்",add:"கோயிலைச் சேர்க்க",
 eyebrow:"புனிதப் பாரம்பரியக் கையேடு",h1a:"பாரதத்தின்",h1b:"தெய்வீகக்",h1c:"கோயில்களைக் கண்டறியுங்கள்",
 heroP:"புனிதக் கோயில்களின் தல வரலாறு, தரிசன நேரங்கள், திருவிழாக்கள், கட்டடக்கலை மற்றும் செல்லும் வழிகளை அறியுங்கள். ஒவ்வொரு பக்தருக்கும் பயணிக்கும் ஓர் ஆன்மீக வழிகாட்டி.",
 searchPh:"கோயில், நகரம் அல்லது மாநிலத்தைத் தேடுங்கள்…",search:"தேடு",popular:"பிரபலமானவை:",allDeities:"அனைத்து தெய்வங்கள்",
 sTemples:"பட்டியலிடப்பட்ட கோயில்கள்",sStates:"மாநிலங்கள் & யூனியன் பிரதேசங்கள்",sFest:"திருவிழாக்கள்",sDev:"மாதாந்திர பக்தர்கள்",
 dK:"தெய்வ வாரியாக",dT:"உங்கள் இஷ்ட தெய்வத்தைத் தேடுங்கள்",dP:"உங்கள் மனதுக்கு நெருக்கமான தெய்வத்தின் கோயில்களைக் கண்டறியுங்கள் — பழமையான ஜோதிர்லிங்கங்கள் முதல் சக்தி பீடங்கள், திவ்ய தேசங்கள் வரை.",
 tK:"சிறப்புக் கோயில்கள்",tT:"இறைவனின் காலத்தால் அழியாத உறைவிடங்கள்",tP:"வரலாறு, கட்டடக்கலை, ஆன்மீக ஆற்றலுக்குப் புகழ்பெற்ற தேர்ந்தெடுத்த புனிதத் தலங்கள்.",
 all:"அனைத்தும்",rK:"பகுதி வாரியாக",rT:"நாடு முழுவதும் ஒரு புனித யாத்திரை",allTemples:"அனைத்து கோயில்கள்",featuredN:"சிறப்புக் கோயில்கள்",soon:"விரைவில்",
 fK:"வரவிருக்கும் உற்சவங்கள்",fT:"திருவிழாக்கள் & புனித நாட்கள்",fP:"எந்த நல்ல நாளையும் தவறவிடாதீர்கள். பெருவிழாக்களுக்கு ஏற்ப உங்கள் தரிசனத்தைத் திட்டமிடுங்கள்.",fNote:"தேதிகள் தோராயமானவை — உள்ளூர் பஞ்சாங்கத்தில் உறுதிசெய்யுங்கள்.",
 panchang:"இன்றைய பஞ்சாங்கம்",sample:"மாதிரித் தரவு",tithi:"திதி",nak:"நட்சத்திரம்",sunrise:"சூரிய உதயம்",sunset:"சூரிய அஸ்தமனம்",rahu:"ராகு காலம்",abhijit:"அபிஜித் முகூர்த்தம்",tithiV:"வளர்பிறை ஏகாதசி",nakV:"ரோகிணி",
 ctaT:"அனைவரும் அறிய வேண்டிய ஒரு கோயில் உங்களுக்குத் தெரியுமா?",ctaP:"நம் பாரம்பரியத்தைப் பாதுகாக்க உதவுங்கள். உங்கள் ஊர் அல்லது நகரத்தின் கோயில்களின் விவரங்கள், படங்கள், கதைகளைப் பகிருங்கள் — உலகெங்கும் உள்ள பக்தர்கள் அவற்றை அறியட்டும்.",submit:"கோயிலைச் சேர்க்க",share:"படங்களைப் பகிர",
 footAbout:"இந்தியா மற்றும் உலகெங்கும் உள்ள புனிதக் கோயில்கள், மரபுகள், நிலைத்த பண்பாட்டைக் கொண்டாடும் பக்திமிகு, சமூகம் சார்ந்த கையேடு.",
 fExplore:"ஆராயுங்கள்",fRes:"வளங்கள்",fNews:"தெய்வீகச் செய்திகள்",newsP:"திருவிழா நினைவூட்டல்களையும் புதிய கோயில் கதைகளையும் மின்னஞ்சலில் பெறுங்கள்.",email:"உங்கள் மின்னஞ்சல்",subscribe:"பதிவு செய்",rights:"அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",made:"எல்லா பக்தர்களுக்காகவும் 🙏 உடன் உருவாக்கப்பட்டது",
 explore:"காண்க",none:"கோயில்கள் எதுவும் கிடைக்கவில்லை. வேறு சொல்லில் தேடுங்கள்.",
 jyot:"ஜோதிர்லிங்கங்கள்",shakti:"சக்தி பீடங்கள்",divya:"108 திவ்ய தேசங்கள்",char:"சார் தாம்",ashta:"அஷ்டவிநாயகர்",panchangL:"பஞ்சாங்கம்",festCal:"திருவிழா நாட்காட்டி",stotra:"தோத்திரங்கள் & மந்திரங்கள்",travel:"பயண வழிகாட்டிகள்",contact:"தொடர்பு கொள்ள",
 back:"அனைத்து கோயில்கள்",overview:"அறிமுகம்",timings:"நேரங்கள்",history:"வரலாறு",gallery:"படத்தொகுப்பு",location:"இருப்பிடம்",directions:"வழி காட்டு",official:"அதிகாரப்பூர்வ இணையதளம்",shareBtn:"பகிர்",
 facts:"முக்கியத் தகவல்கள்",deity:"மூலவர்",built:"கட்டப்பட்டது / தற்போதைய அமைப்பு",arch:"கட்டடக்கலைப் பாணி",best:"செல்ல உகந்த காலம்",air:"அருகிலுள்ள விமான நிலையம்",rail:"அருகிலுள்ள ரயில் நிலையம்",dress:"ஆடை விதிமுறை",festL:"முக்கியத் திருவிழாக்கள்",
 todaySched:"தரிசன & பூஜை நேரங்கள்",tNote:"நேரங்கள் தோராயமானவை; திருவிழா நாட்களில் மாறலாம். செல்லும் முன் அதிகாரப்பூர்வ இணையதளத்தில் உறுதிசெய்யுங்கள்.",
 openNow:"இப்போது திறந்துள்ளது",closedNow:"தற்போது மூடப்பட்டுள்ளது",opensAt:"திறக்கும் நேரம்",closesAt:"மூடும் நேரம்",
 galleryP:"விக்கிமீடியா காமன்ஸ் படங்கள்",loading:"படங்கள் ஏற்றப்படுகின்றன…",noPhotos:"தற்போது படங்களை ஏற்ற முடியவில்லை.",more:"மேலும் புனிதக் கோயில்கள்",mapP:"கீழுள்ள வரைபடத்துடன் உங்கள் பயணத்தைத் திட்டமிடுங்கள்.",
 strict:"பாரம்பரிய உடை கட்டாயம் — ஆண்களுக்கு வேட்டி / குர்தா-பைஜாமா; பெண்களுக்கு புடவை / துப்பட்டாவுடன் சுடிதார்.",modest:"கண்ணியமான உடை — தோள்களும் முழங்கால்களும் மறைக்கப்பட வேண்டும்.",
 ancient:"பழமையானது",copied:"இணைப்பு நகலெடுக்கப்பட்டது!",thanks:"🙏 நன்றி! சமர்ப்பிப்புப் படிவம் விரைவில்.",photoSoon:"📸 படப் பதிவேற்றம் விரைவில்.",subscribed:"🪔 பதிவு வெற்றி! இறையருள் கிடைக்கட்டும்.",viewOnCommons:"விக்கிமீடியா காமன்ஸில் காண்க",
 photosNote:"கோயில் படங்கள் விக்கிமீடியா காமன்ஸ் பங்களிப்பாளர்களின் உதவியுடன், அவர்களின் கிரியேட்டிவ் காமன்ஸ் உரிமங்களின்படி."}
};
const LOCALE={en:"en-IN",hi:"hi-IN",te:"te-IN",ta:"ta-IN"};

const DEITY = {
 Shiva:{i:"🔱",en:"Shiva",hi:"शिव",te:"శివుడు",ta:"சிவன்"},
 Vishnu:{i:"🐚",en:"Vishnu",hi:"विष्णु",te:"విష్ణువు",ta:"விஷ்ணு"},
 Devi:{i:"🌺",en:"Devi",hi:"देवी",te:"దేవి",ta:"தேவி"},
 Ganesha:{i:"🐘",en:"Ganesha",hi:"गणेश",te:"వినాయకుడు",ta:"விநாயகர்"},
 Murugan:{i:"🦚",en:"Murugan",hi:"मुरुगन",te:"సుబ్రహ్మణ్యస్వామి",ta:"முருகன்"},
 Hanuman:{i:"🚩",en:"Hanuman",hi:"हनुमान",te:"ఆంజనేయుడు",ta:"அனுமன்"},
 Surya:{i:"☀️",en:"Surya",hi:"सूर्य देव",te:"సూర్యుడు",ta:"சூரியன்"},
 Ayyappa:{i:"⛰️",en:"Ayyappa",hi:"अय्यप्पा",te:"అయ్యప్ప",ta:"ஐயப்பன்"}
};
const REGION = {
 south:{en:"South India",hi:"दक्षिण भारत",te:"దక్షిణ భారతదేశం",ta:"தென்னிந்தியா",rep:"meenakshi"},
 north:{en:"North India",hi:"उत्तर भारत",te:"ఉత్తర భారతదేశం",ta:"வட இந்தியா",rep:"kashi"},
 east:{en:"East India",hi:"पूर्वी भारत",te:"తూర్పు భారతదేశం",ta:"கிழக்கு இந்தியா",rep:"jagannath"},
 west:{en:"West India",hi:"पश्चिमी भारत",te:"పశ్చిమ భారతదేశం",ta:"மேற்கு இந்தியா",rep:"somnath"}
};
const ARCH = {
 dravidian:{en:"Dravidian",hi:"द्रविड़",te:"ద్రావిడ",ta:"திராவிடம்"},
 nagara:{en:"Nagara",hi:"नागर",te:"నాగర",ta:"நாகரம்"},
 kalinga:{en:"Kalinga",hi:"कलिंग",te:"కళింగ",ta:"கலிங்கம்"},
 maru:{en:"Māru-Gurjara (Chaulukya)",hi:"मारु-गुर्जर (चालुक्य)",te:"మారు-గుర్జర (చాళుక్య)",ta:"மாரு-குர்ஜரம் (சாளுக்கியம்)"},
 modern:{en:"Modern",hi:"आधुनिक",te:"ఆధునిక",ta:"நவீனம்"},
 cave:{en:"Natural cave shrine",hi:"प्राकृतिक गुफा मंदिर",te:"సహజ గుహాలయం",ta:"இயற்கைக் குகைக் கோயில்"}
};
const SCHED = {
 open:{en:"Temple opens",hi:"मंदिर खुलता है",te:"ఆలయం తెరిచే సమయం",ta:"நடை திறப்பு"},
 suprabhatam:{en:"Suprabhatam",hi:"सुप्रभातम्",te:"సుప్రభాత సేవ",ta:"சுப்ரபாதம்"},
 mangala:{en:"Mangala Aarti",hi:"मंगला आरती",te:"మంగళ హారతి",ta:"மங்கள ஆரத்தி"},
 darshan:{en:"Darshan",hi:"दर्शन",te:"దర్శనం",ta:"தரிசனம்"},
 morningDarshan:{en:"Morning Darshan",hi:"प्रातः दर्शन",te:"ఉదయం దర్శనం",ta:"காலை தரிசனம்"},
 eveningDarshan:{en:"Evening Darshan",hi:"सायं दर्शन",te:"సాయంత్రం దర్శనం",ta:"மாலை தரிசனம்"},
 break:{en:"Afternoon closure",hi:"दोपहर विश्राम (पट बंद)",te:"మధ్యాహ్న విరామం",ta:"மதிய நடை அடைப்பு"},
 aarti:{en:"Aarti",hi:"आरती",te:"హారతి",ta:"ஆரத்தி"},
 eveningAarti:{en:"Evening Aarti",hi:"संध्या आरती",te:"సంధ్యా హారతి",ta:"மாலை ஆரத்தி"},
 shayan:{en:"Shayan (night) Aarti",hi:"शयन आरती",te:"పవళింపు సేవ",ta:"பள்ளியறை பூஜை"},
 close:{en:"Temple closes",hi:"मंदिर बंद",te:"ఆలయం మూసివేత",ta:"நடை அடைப்பு"},
 allday:{en:"Open 24 hours",hi:"24 घंटे खुला",te:"24 గంటలు తెరిచి ఉంటుంది",ta:"24 மணி நேரமும் திறந்திருக்கும்"}
};

/* ---------------------------------------------------------------------
   1b. PAGE STRINGS (multi-page site: nav, inner pages, forms)
   Merged into I18N below so tr() resolves them like any other key.
   --------------------------------------------------------------------- */
const I18N_PAGES = {
en:{about:"About Us",searchNav:"Search",viewAll:"View all temples",allFest:"See all festivals",backHome:"Back to home",templesN:"temples",viewTemples:"View temples",
 tpK:"Temple Directory",tpT:"All Sacred Temples",tpP:"Browse every temple in our directory — filter by deity or region to plan your next darshan.",fltDeity:"Deity",fltRegion:"Region",allRegions:"All Regions",
 srK:"Search",srT:"Find a Temple",srP:"Search by temple name, town, state or deity — in any of our four languages.",resultsN:"temples found",clear:"Clear",
 dpP:"Every deity, every tradition. Choose your Ishta Devata to see the temples where they are worshipped.",
 rP:"From the Himalayas to the southern seas — explore the sacred geography of Bharat, one region at a time.",
 past:"Concluded",festByT:"Festivals at Each Temple",festByP:"The great utsavams celebrated at the temples in our directory.",
 aK:"About Us",aT:"Preserving India's Sacred Heritage",aP:"OurTemples is a devotional, community-driven guide to the temples of Bharat — their stories, rituals and living traditions.",
 missionT:"Our Mission",missionP:"Every temple holds centuries of devotion, art and memory. We bring together accurate, respectful information — legends, darshan timings, festivals, architecture and travel details — so that every devotee and traveller can find, understand and visit these sacred places with ease.",
 storyT:"Our Story",storyP:"What began as a family list of pilgrimage notes grew into a shared directory. Volunteers, priests, historians and travellers now contribute details and photographs, and every listing is reviewed before it is published.",
 valuesT:"What We Stand For",v1T:"Authentic Information",v1P:"Details are cross-checked with temple trusts and public sources, and corrected whenever devotees point out an error.",v2T:"In Your Language",v2P:"The directory is available in English, Telugu, Tamil and Hindi, with more languages to come.",v3T:"Community Driven",v3P:"Anyone can suggest a temple, share photos or correct a listing — the directory grows with its devotees.",v4T:"Free for Everyone",v4P:"No paywalls and no paid rankings. Every temple is presented with the same care and respect.",
 cK:"Contact Us",cT:"We'd Love to Hear From You",cP:"Questions, corrections or partnership ideas — write to us and our volunteers will respond.",
 formName:"Your name",formSubject:"Subject",formMsg:"Message",send:"Send Message",sent:"🙏 Thank you! We'll get back to you soon.",
 subjGeneral:"General enquiry",subjCorr:"Correction to a temple listing",subjPartner:"Partnership",subjOther:"Other",
 infoT:"Get in Touch",emailL:"Email",respL:"Response time",respV:"Usually within 2–3 working days",
 faqT:"Frequently Asked Questions",q1:"Are the darshan timings official?",a1:"Timings are collected from temple trusts and public sources, but they change on festival days. Please confirm on the official website before you travel.",
 q2:"How can I add a temple?",a2:"Use the 'Submit a Temple' page to share its name, location and a short description. Our volunteers review every submission.",
 q3:"Can I use the photographs?",a3:"Photographs come from Wikimedia Commons and are shared under their respective Creative Commons licences. Follow the link on each photo for its licence.",
 subK:"Contribute",subP:"Share the name, location and story of a temple in your village or town. Our volunteers will review your submission before it appears in the directory.",
 fTemple:"Temple name",fCity:"Town / City",fState:"State",fDesc:"Tell us about the temple",fDescPh:"Legends, festivals, timings, how to reach…",fPhotos:"Photos (optional)",aboutYou:"About you",subThanks:"🙏 Thank you! Our volunteers will review your submission.",
 nfT:"Page Not Found",nfP:"The page you are looking for has moved or does not exist."},

hi:{about:"हमारे बारे में",searchNav:"खोजें",viewAll:"सभी मंदिर देखें",allFest:"सभी त्योहार देखें",backHome:"मुखपृष्ठ पर लौटें",templesN:"मंदिर",viewTemples:"मंदिर देखें",
 tpK:"मंदिर निर्देशिका",tpT:"सभी पवित्र मंदिर",tpP:"हमारी निर्देशिका के सभी मंदिर देखें — अगले दर्शन की योजना के लिए देवता या क्षेत्र से छाँटें।",fltDeity:"देवता",fltRegion:"क्षेत्र",allRegions:"सभी क्षेत्र",
 srK:"खोज",srT:"मंदिर खोजें",srP:"मंदिर के नाम, नगर, राज्य या देवता से खोजें — हमारी चारों भाषाओं में।",resultsN:"मंदिर मिले",clear:"साफ़ करें",
 dpP:"हर देवता, हर परंपरा। अपने इष्ट देव को चुनें और वे मंदिर देखें जहाँ उनकी पूजा होती है।",
 rP:"हिमालय से दक्षिणी समुद्र तक — एक-एक क्षेत्र में भारत के पावन भूगोल की यात्रा करें।",
 past:"संपन्न",festByT:"हर मंदिर के उत्सव",festByP:"हमारी निर्देशिका के मंदिरों में मनाए जाने वाले प्रमुख उत्सव।",
 aK:"हमारे बारे में",aT:"भारत की पावन धरोहर का संरक्षण",aP:"OurTemples भारत के मंदिरों — उनकी कथाओं, अनुष्ठानों और जीवंत परंपराओं — की एक भक्तिमय, समुदाय-संचालित मार्गदर्शिका है।",
 missionT:"हमारा उद्देश्य",missionP:"हर मंदिर में सदियों की भक्ति, कला और स्मृतियाँ बसी हैं। हम कथाएँ, दर्शन समय, त्योहार, स्थापत्य और यात्रा की सटीक व आदरपूर्ण जानकारी एक साथ लाते हैं, ताकि हर भक्त और यात्री इन पवित्र स्थलों को सहजता से खोज, समझ और देख सके।",
 storyT:"हमारी कहानी",storyP:"तीर्थयात्रा के पारिवारिक नोट्स से शुरू हुई यह सूची आज एक साझा निर्देशिका बन गई है। स्वयंसेवक, पुजारी, इतिहासकार और यात्री जानकारी व चित्र देते हैं, और हर प्रविष्टि प्रकाशन से पहले जाँची जाती है।",
 valuesT:"हमारे मूल्य",v1T:"प्रामाणिक जानकारी",v1P:"जानकारी मंदिर न्यासों और सार्वजनिक स्रोतों से मिलाई जाती है, और भक्तों द्वारा त्रुटि बताए जाने पर सुधारी जाती है।",v2T:"आपकी भाषा में",v2P:"निर्देशिका अंग्रेज़ी, तेलुगु, तमिल और हिन्दी में उपलब्ध है, और भाषाएँ शीघ्र जुड़ेंगी।",v3T:"समुदाय-संचालित",v3P:"कोई भी मंदिर सुझा सकता है, चित्र साझा कर सकता है या जानकारी सुधार सकता है — निर्देशिका भक्तों के साथ बढ़ती है।",v4T:"सबके लिए निःशुल्क",v4P:"न कोई शुल्क, न सशुल्क रैंकिंग। हर मंदिर को समान श्रद्धा और सम्मान से प्रस्तुत किया जाता है।",
 cK:"संपर्क करें",cT:"हमें आपसे सुनकर प्रसन्नता होगी",cP:"प्रश्न, सुधार या साझेदारी के विचार — हमें लिखें, हमारे स्वयंसेवक उत्तर देंगे।",
 formName:"आपका नाम",formSubject:"विषय",formMsg:"संदेश",send:"संदेश भेजें",sent:"🙏 धन्यवाद! हम शीघ्र आपसे संपर्क करेंगे।",
 subjGeneral:"सामान्य पूछताछ",subjCorr:"मंदिर की जानकारी में सुधार",subjPartner:"साझेदारी",subjOther:"अन्य",
 infoT:"संपर्क सूत्र",emailL:"ईमेल",respL:"उत्तर का समय",respV:"सामान्यतः 2–3 कार्यदिवसों में",
 faqT:"अक्सर पूछे जाने वाले प्रश्न",q1:"क्या दर्शन समय आधिकारिक हैं?",a1:"समय मंदिर न्यासों और सार्वजनिक स्रोतों से लिए जाते हैं, परंतु त्योहारों पर बदल जाते हैं। यात्रा से पहले आधिकारिक वेबसाइट पर पुष्टि करें।",
 q2:"मैं मंदिर कैसे जोड़ूँ?",a2:"'मंदिर जोड़ें' पृष्ठ पर मंदिर का नाम, स्थान और संक्षिप्त विवरण भेजें। हमारे स्वयंसेवक हर प्रविष्टि की समीक्षा करते हैं।",
 q3:"क्या मैं चित्रों का उपयोग कर सकता हूँ?",a3:"चित्र विकिमीडिया कॉमन्स से हैं और उनके संबंधित क्रिएटिव कॉमन्स लाइसेंस के अंतर्गत साझा किए गए हैं। लाइसेंस के लिए हर चित्र का लिंक देखें।",
 subK:"योगदान करें",subP:"अपने गाँव या नगर के मंदिर का नाम, स्थान और कथा साझा करें। निर्देशिका में दिखने से पहले हमारे स्वयंसेवक आपकी प्रविष्टि की समीक्षा करेंगे।",
 fTemple:"मंदिर का नाम",fCity:"नगर / शहर",fState:"राज्य",fDesc:"मंदिर के बारे में बताएँ",fDescPh:"कथाएँ, त्योहार, समय, कैसे पहुँचें…",fPhotos:"चित्र (वैकल्पिक)",aboutYou:"आपके बारे में",subThanks:"🙏 धन्यवाद! हमारे स्वयंसेवक आपकी प्रविष्टि की समीक्षा करेंगे।",
 nfT:"पृष्ठ नहीं मिला",nfP:"आप जिस पृष्ठ को खोज रहे हैं वह हटा दिया गया है या मौजूद नहीं है।"},

te:{about:"మా గురించి",searchNav:"వెతకండి",viewAll:"అన్ని ఆలయాలు చూడండి",allFest:"అన్ని పండుగలు చూడండి",backHome:"హోమ్‌కు తిరిగి వెళ్ళండి",templesN:"ఆలయాలు",viewTemples:"ఆలయాలు చూడండి",
 tpK:"ఆలయ దర్శిని",tpT:"అన్ని పవిత్ర ఆలయాలు",tpP:"మా దర్శినిలోని ప్రతి ఆలయాన్ని చూడండి — మీ తదుపరి దర్శనం కోసం దేవత లేదా ప్రాంతం వారీగా ఎంచుకోండి.",fltDeity:"దేవత",fltRegion:"ప్రాంతం",allRegions:"అన్ని ప్రాంతాలు",
 srK:"శోధన",srT:"ఆలయాన్ని వెతకండి",srP:"ఆలయం పేరు, ఊరు, రాష్ట్రం లేదా దేవత పేరుతో వెతకండి — మా నాలుగు భాషలలో దేనిలోనైనా.",resultsN:"ఆలయాలు కనబడ్డాయి",clear:"తొలగించు",
 dpP:"ప్రతి దేవత, ప్రతి సంప్రదాయం. మీ ఇష్టదైవాన్ని ఎంచుకుని, ఆయన కొలువైన ఆలయాలను చూడండి.",
 rP:"హిమాలయాల నుంచి దక్షిణ సముద్రాల వరకు — ఒక్కో ప్రాంతంగా భారతదేశ పవిత్ర భౌగోళికాన్ని అన్వేషించండి.",
 past:"ముగిసింది",festByT:"ప్రతి ఆలయ ఉత్సవాలు",festByP:"మా దర్శినిలోని ఆలయాలలో జరిగే ప్రధాన ఉత్సవాలు.",
 aK:"మా గురించి",aT:"భారతదేశ పవిత్ర వారసత్వ పరిరక్షణ",aP:"OurTemples భారతదేశ ఆలయాలు — వాటి కథలు, ఆచారాలు, సజీవ సంప్రదాయాలకు అంకితమైన భక్తిపూర్వక, సమాజ ఆధారిత మార్గదర్శి.",
 missionT:"మా లక్ష్యం",missionP:"ప్రతి ఆలయంలో శతాబ్దాల భక్తి, కళ, జ్ఞాపకాలు దాగి ఉన్నాయి. స్థల పురాణాలు, దర్శన సమయాలు, ఉత్సవాలు, శిల్పకళ, ప్రయాణ వివరాలను ఖచ్చితంగా, గౌరవపూర్వకంగా ఒకేచోట అందిస్తాము — ప్రతి భక్తుడు, యాత్రికుడు ఈ పవిత్ర క్షేత్రాలను సులభంగా తెలుసుకుని దర్శించుకునేలా.",
 storyT:"మా కథ",storyP:"ఒక కుటుంబపు తీర్థయాత్ర నోట్సుగా మొదలైనది నేడు అందరి దర్శినిగా ఎదిగింది. స్వచ్ఛంద సేవకులు, అర్చకులు, చరిత్రకారులు, యాత్రికులు వివరాలు, ఫోటోలు అందిస్తారు; ప్రచురణకు ముందు ప్రతి వివరాన్ని పరిశీలిస్తాము.",
 valuesT:"మా విలువలు",v1T:"ప్రామాణిక సమాచారం",v1P:"వివరాలను ఆలయ ట్రస్టులు, బహిరంగ వనరులతో సరిచూస్తాము; భక్తులు తప్పు చూపినప్పుడల్లా సరిదిద్దుతాము.",v2T:"మీ భాషలో",v2P:"దర్శిని ఇంగ్లీష్, తెలుగు, తమిళం, హిందీలలో లభిస్తుంది; మరిన్ని భాషలు త్వరలో.",v3T:"సమాజ ఆధారితం",v3P:"ఎవరైనా ఆలయాన్ని సూచించవచ్చు, ఫోటోలు పంచుకోవచ్చు, వివరాలు సరిదిద్దవచ్చు — దర్శిని భక్తులతో పాటు ఎదుగుతుంది.",v4T:"అందరికీ ఉచితం",v4P:"రుసుములు లేవు, చెల్లింపు ర్యాంకింగ్‌లు లేవు. ప్రతి ఆలయాన్ని ఒకే శ్రద్ధ, గౌరవంతో అందిస్తాము.",
 cK:"సంప్రదించండి",cT:"మీ నుంచి వినడానికి సంతోషిస్తాము",cP:"ప్రశ్నలు, సవరణలు లేదా భాగస్వామ్య ఆలోచనలు — మాకు రాయండి, మా స్వచ్ఛంద సేవకులు స్పందిస్తారు.",
 formName:"మీ పేరు",formSubject:"విషయం",formMsg:"సందేశం",send:"సందేశం పంపండి",sent:"🙏 ధన్యవాదాలు! త్వరలో మిమ్మల్ని సంప్రదిస్తాము.",
 subjGeneral:"సాధారణ విచారణ",subjCorr:"ఆలయ వివరాల సవరణ",subjPartner:"భాగస్వామ్యం",subjOther:"ఇతరం",
 infoT:"సంప్రదింపు వివరాలు",emailL:"ఇమెయిల్",respL:"స్పందన సమయం",respV:"సాధారణంగా 2–3 పని దినాలలో",
 faqT:"తరచుగా అడిగే ప్రశ్నలు",q1:"దర్శన సమయాలు అధికారికమైనవా?",a1:"సమయాలను ఆలయ ట్రస్టులు, బహిరంగ వనరుల నుంచి సేకరిస్తాము; పండుగ రోజుల్లో మారవచ్చు. ప్రయాణానికి ముందు అధికారిక వెబ్‌సైట్‌లో నిర్ధారించుకోండి.",
 q2:"ఆలయాన్ని ఎలా జోడించాలి?",a2:"'ఆలయాన్ని జోడించండి' పేజీలో ఆలయం పేరు, స్థానం, చిన్న వివరణ పంపండి. మా స్వచ్ఛంద సేవకులు ప్రతి సమర్పణను పరిశీలిస్తారు.",
 q3:"ఫోటోలను ఉపయోగించవచ్చా?",a3:"ఫోటోలు వికీమీడియా కామన్స్ నుంచి, వాటి క్రియేటివ్ కామన్స్ లైసెన్సుల ప్రకారం ఉపయోగించబడ్డాయి. లైసెన్స్ కోసం ప్రతి ఫోటో లింక్ చూడండి.",
 subK:"సహకరించండి",subP:"మీ గ్రామం లేదా పట్టణంలోని ఆలయం పేరు, స్థానం, కథను పంచుకోండి. దర్శినిలో కనిపించే ముందు మా స్వచ్ఛంద సేవకులు మీ సమర్పణను పరిశీలిస్తారు.",
 fTemple:"ఆలయం పేరు",fCity:"ఊరు / నగరం",fState:"రాష్ట్రం",fDesc:"ఆలయం గురించి చెప్పండి",fDescPh:"స్థల పురాణం, ఉత్సవాలు, సమయాలు, చేరుకునే మార్గం…",fPhotos:"ఫోటోలు (ఐచ్ఛికం)",aboutYou:"మీ గురించి",subThanks:"🙏 ధన్యవాదాలు! మా స్వచ్ఛంద సేవకులు మీ సమర్పణను పరిశీలిస్తారు.",
 nfT:"పేజీ కనబడలేదు",nfP:"మీరు వెతుకుతున్న పేజీ తరలించబడింది లేదా ఉనికిలో లేదు."},

ta:{about:"எங்களைப் பற்றி",searchNav:"தேடு",viewAll:"அனைத்து கோயில்களையும் காண்க",allFest:"அனைத்து திருவிழாக்களையும் காண்க",backHome:"முகப்புக்குத் திரும்பு",templesN:"கோயில்கள்",viewTemples:"கோயில்களைக் காண்க",
 tpK:"கோயில் கையேடு",tpT:"அனைத்து புனிதக் கோயில்கள்",tpP:"எங்கள் கையேட்டில் உள்ள ஒவ்வொரு கோயிலையும் காணுங்கள் — அடுத்த தரிசனத்தைத் திட்டமிட தெய்வம் அல்லது பகுதி வாரியாக வடிகட்டுங்கள்.",fltDeity:"தெய்வம்",fltRegion:"பகுதி",allRegions:"அனைத்து பகுதிகள்",
 srK:"தேடல்",srT:"கோயிலைத் தேடுங்கள்",srP:"கோயில் பெயர், ஊர், மாநிலம் அல்லது தெய்வத்தின் பெயரால் தேடுங்கள் — எங்கள் நான்கு மொழிகளில் எதிலும்.",resultsN:"கோயில்கள் கிடைத்தன",clear:"அழி",
 dpP:"ஒவ்வொரு தெய்வமும், ஒவ்வொரு மரபும். உங்கள் இஷ்ட தெய்வத்தைத் தேர்ந்தெடுத்து, அவர் வழிபடப்படும் கோயில்களைக் காணுங்கள்.",
 rP:"இமயம் முதல் தென் கடல் வரை — பாரதத்தின் புனிதப் புவியியலைப் பகுதி பகுதியாக ஆராயுங்கள்.",
 past:"நிறைவடைந்தது",festByT:"ஒவ்வொரு கோயிலின் திருவிழாக்கள்",festByP:"எங்கள் கையேட்டில் உள்ள கோயில்களில் கொண்டாடப்படும் பெருவிழாக்கள்.",
 aK:"எங்களைப் பற்றி",aT:"பாரதத்தின் புனிதப் பாரம்பரியத்தைப் பாதுகாத்தல்",aP:"OurTemples என்பது பாரதத்தின் கோயில்கள் — அவற்றின் கதைகள், சடங்குகள், உயிர்ப்புள்ள மரபுகள் — பற்றிய பக்திமிகு, சமூகம் சார்ந்த வழிகாட்டி.",
 missionT:"எங்கள் நோக்கம்",missionP:"ஒவ்வொரு கோயிலிலும் நூற்றாண்டுகளின் பக்தி, கலை, நினைவுகள் உறைந்துள்ளன. தல வரலாறு, தரிசன நேரங்கள், திருவிழாக்கள், கட்டடக்கலை, பயண விவரங்களைத் துல்லியமாகவும் மரியாதையுடனும் ஒரே இடத்தில் தருகிறோம் — ஒவ்வொரு பக்தரும் பயணியும் இப்புனிதத் தலங்களை எளிதாக அறிந்து தரிசிக்க.",
 storyT:"எங்கள் கதை",storyP:"ஒரு குடும்பத்தின் யாத்திரைக் குறிப்புகளாகத் தொடங்கியது இன்று அனைவருக்குமான கையேடாக வளர்ந்துள்ளது. தன்னார்வலர்கள், அர்ச்சகர்கள், வரலாற்றாளர்கள், பயணிகள் விவரங்களையும் படங்களையும் வழங்குகின்றனர்; வெளியிடும் முன் ஒவ்வொரு பதிவும் சரிபார்க்கப்படுகிறது.",
 valuesT:"எங்கள் கொள்கைகள்",v1T:"நம்பகமான தகவல்",v1P:"விவரங்கள் கோயில் அறக்கட்டளைகள், பொது ஆதாரங்களுடன் ஒப்பிட்டுச் சரிபார்க்கப்படுகின்றன; பக்தர்கள் பிழையைச் சுட்டும்போதெல்லாம் திருத்தப்படுகின்றன.",v2T:"உங்கள் மொழியில்",v2P:"கையேடு ஆங்கிலம், தெலுங்கு, தமிழ், இந்தி மொழிகளில் கிடைக்கிறது; மேலும் மொழிகள் விரைவில்.",v3T:"சமூகம் சார்ந்தது",v3P:"யார் வேண்டுமானாலும் கோயிலைப் பரிந்துரைக்கலாம், படங்களைப் பகிரலாம், விவரங்களைத் திருத்தலாம் — கையேடு பக்தர்களுடன் வளர்கிறது.",v4T:"அனைவருக்கும் இலவசம்",v4P:"கட்டணம் இல்லை, பணம் பெற்ற தரவரிசை இல்லை. ஒவ்வொரு கோயிலும் ஒரே அக்கறையுடனும் மரியாதையுடனும் வழங்கப்படுகிறது.",
 cK:"தொடர்பு கொள்ள",cT:"உங்களிடமிருந்து கேட்க ஆவலாக உள்ளோம்",cP:"கேள்விகள், திருத்தங்கள் அல்லது கூட்டாண்மை யோசனைகள் — எங்களுக்கு எழுதுங்கள், எங்கள் தன்னார்வலர்கள் பதிலளிப்பார்கள்.",
 formName:"உங்கள் பெயர்",formSubject:"பொருள்",formMsg:"செய்தி",send:"செய்தி அனுப்பு",sent:"🙏 நன்றி! விரைவில் உங்களைத் தொடர்பு கொள்வோம்.",
 subjGeneral:"பொது விசாரணை",subjCorr:"கோயில் விவரத் திருத்தம்",subjPartner:"கூட்டாண்மை",subjOther:"மற்றவை",
 infoT:"தொடர்பு விவரங்கள்",emailL:"மின்னஞ்சல்",respL:"பதில் நேரம்",respV:"பொதுவாக 2–3 வேலை நாட்களுக்குள்",
 faqT:"அடிக்கடி கேட்கப்படும் கேள்விகள்",q1:"தரிசன நேரங்கள் அதிகாரப்பூர்வமானவையா?",a1:"நேரங்கள் கோயில் அறக்கட்டளைகள், பொது ஆதாரங்களிலிருந்து சேகரிக்கப்படுகின்றன; திருவிழா நாட்களில் மாறலாம். பயணத்திற்கு முன் அதிகாரப்பூர்வ இணையதளத்தில் உறுதிசெய்யுங்கள்.",
 q2:"கோயிலை எப்படிச் சேர்ப்பது?",a2:"'கோயிலைச் சேர்க்க' பக்கத்தில் கோயிலின் பெயர், இருப்பிடம், சிறு விளக்கத்தை அனுப்புங்கள். எங்கள் தன்னார்வலர்கள் ஒவ்வொரு சமர்ப்பிப்பையும் சரிபார்ப்பார்கள்.",
 q3:"படங்களைப் பயன்படுத்தலாமா?",a3:"படங்கள் விக்கிமீடியா காமன்ஸிலிருந்து, அவற்றின் கிரியேட்டிவ் காமன்ஸ் உரிமங்களின்படி பகிரப்படுகின்றன. உரிமத்திற்கு ஒவ்வொரு படத்தின் இணைப்பையும் பாருங்கள்.",
 subK:"பங்களியுங்கள்",subP:"உங்கள் ஊர் அல்லது நகரத்தின் கோயிலின் பெயர், இருப்பிடம், கதையைப் பகிருங்கள். கையேட்டில் தோன்றும் முன் எங்கள் தன்னார்வலர்கள் உங்கள் சமர்ப்பிப்பைச் சரிபார்ப்பார்கள்.",
 fTemple:"கோயிலின் பெயர்",fCity:"ஊர் / நகரம்",fState:"மாநிலம்",fDesc:"கோயிலைப் பற்றிக் கூறுங்கள்",fDescPh:"தல வரலாறு, திருவிழாக்கள், நேரங்கள், செல்லும் வழி…",fPhotos:"படங்கள் (விருப்பத்தேர்வு)",aboutYou:"உங்களைப் பற்றி",subThanks:"🙏 நன்றி! எங்கள் தன்னார்வலர்கள் உங்கள் சமர்ப்பிப்பைச் சரிபார்ப்பார்கள்.",
 nfT:"பக்கம் கிடைக்கவில்லை",nfP:"நீங்கள் தேடும் பக்கம் நகர்த்தப்பட்டது அல்லது இல்லை."}
};
for (const l in I18N_PAGES) Object.assign(I18N[l], I18N_PAGES[l]);

/* ---------------------------------------------------------------------
   1c. HOME PAGE STRINGS (hero, quick-links, near-you, groups)
   --------------------------------------------------------------------- */
const I18N_HOME = {
en:{hEye:"Discover · Explore · Experience",hT1:"Discover",hT2:"Temples",hSub:"The Temples & Spiritual Discovery Platform",hPh:"Try: Madurai, Shiva or Tamil Nadu",
 stTemples:"Temples",stDeities:"Deities",stRegions:"Regions",stGroups:"Sacred Groups",
 c1T:"Discover temples",c1P:"India and beyond",c2T:"Explore heritage",c2P:"History and traditions",c3T:"Plan pilgrimages",c3P:"Temple circuits and yatras",c4T:"Experience spirituality",c4P:"Daily devotion and festivals",
 byDeity:"By Deity",byRegion:"By Region",nearPlace:"Near me",byFest:"By Festival",ourStory:"Our story",yatras:"Yatra circuits",timingsL:"Darshan timings",upcoming:"Upcoming festivals",
 nearT:"Temples Near You",nearP:"Nearest first, with live open status",useLoc:"Use my location",nearCity:"Search near a city",locBusy:"Finding temples near you…",locErr:"Couldn't get your location. Try searching by city instead.",kmAway:"km away",
 gT:"Temple Groups and Yatras",gCount:"{a} of {b} temples",gSoon:"{b} temples · coming soon"},
hi:{hEye:"खोजें · जानें · अनुभव करें",hT1:"मंदिरों की",hT2:"खोज",hSub:"मंदिर और आध्यात्मिक खोज का मंच",hPh:"उदाहरण: मदुरै, शिव या तमिलनाडु",
 stTemples:"मंदिर",stDeities:"देवता",stRegions:"क्षेत्र",stGroups:"पावन समूह",
 c1T:"मंदिर खोजें",c1P:"भारत और विश्व भर में",c2T:"धरोहर जानें",c2P:"इतिहास और परंपराएँ",c3T:"तीर्थयात्रा की योजना",c3P:"मंदिर परिक्रमा और यात्राएँ",c4T:"आध्यात्मिकता का अनुभव",c4P:"दैनिक भक्ति और त्योहार",
 byDeity:"देवता अनुसार",byRegion:"क्षेत्र अनुसार",nearPlace:"मेरे पास",byFest:"त्योहार अनुसार",ourStory:"हमारी कहानी",yatras:"यात्रा मार्ग",timingsL:"दर्शन समय",upcoming:"आगामी त्योहार",
 nearT:"आपके पास के मंदिर",nearP:"सबसे नज़दीकी पहले, अभी खुले/बंद की जानकारी के साथ",useLoc:"मेरी लोकेशन इस्तेमाल करें",nearCity:"शहर के पास खोजें",locBusy:"आपके पास के मंदिर खोजे जा रहे हैं…",locErr:"आपकी लोकेशन नहीं मिल सकी। शहर से खोजकर देखें।",kmAway:"कि.मी. दूर",
 gT:"मंदिर समूह और यात्राएँ",gCount:"{b} में से {a} मंदिर",gSoon:"{b} मंदिर · जल्द आ रहे हैं"},
te:{hEye:"కనుగొనండి · అన్వేషించండి · అనుభవించండి",hT1:"ఆలయాలను",hT2:"కనుగొనండి",hSub:"ఆలయాలు & ఆధ్యాత్మిక అన్వేషణ వేదిక",hPh:"ఉదా: మదురై, శివుడు లేదా తమిళనాడు",
 stTemples:"ఆలయాలు",stDeities:"దేవతలు",stRegions:"ప్రాంతాలు",stGroups:"పవిత్ర సమూహాలు",
 c1T:"ఆలయాలను కనుగొనండి",c1P:"భారతదేశం మరియు ప్రపంచవ్యాప్తంగా",c2T:"వారసత్వాన్ని తెలుసుకోండి",c2P:"చరిత్ర మరియు సంప్రదాయాలు",c3T:"తీర్థయాత్రలు ప్లాన్ చేయండి",c3P:"ఆలయ యాత్రా మార్గాలు",c4T:"ఆధ్యాత్మిక అనుభూతి",c4P:"నిత్య భక్తి మరియు పండుగలు",
 byDeity:"దేవత వారీగా",byRegion:"ప్రాంతం వారీగా",nearPlace:"నా దగ్గర",byFest:"పండుగ వారీగా",ourStory:"మా కథ",yatras:"యాత్రా మార్గాలు",timingsL:"దర్శన వేళలు",upcoming:"రాబోయే పండుగలు",
 nearT:"మీ దగ్గరి ఆలయాలు",nearP:"దగ్గరివి ముందుగా, ఇప్పుడు తెరిచి ఉందో లేదో సహా",useLoc:"నా లొకేషన్ ఉపయోగించండి",nearCity:"నగరం దగ్గర వెతకండి",locBusy:"మీ దగ్గరి ఆలయాలను వెతుకుతున్నాం…",locErr:"మీ లొకేషన్ దొరకలేదు. నగరం పేరుతో వెతకండి.",kmAway:"కి.మీ. దూరం",
 gT:"ఆలయ సమూహాలు & యాత్రలు",gCount:"{b}లో {a} ఆలయాలు",gSoon:"{b} ఆలయాలు · త్వరలో"},
ta:{hEye:"கண்டறி · ஆராய் · அனுபவி",hT1:"கோயில்களைக்",hT2:"கண்டறியுங்கள்",hSub:"கோயில்கள் & ஆன்மீகத் தேடல் தளம்",hPh:"உதா: மதுரை, சிவன் அல்லது தமிழ்நாடு",
 stTemples:"கோயில்கள்",stDeities:"தெய்வங்கள்",stRegions:"பகுதிகள்",stGroups:"புனிதத் தொகுப்புகள்",
 c1T:"கோயில்களைக் கண்டறியுங்கள்",c1P:"இந்தியா மற்றும் உலகெங்கும்",c2T:"பாரம்பரியத்தை அறியுங்கள்",c2P:"வரலாறும் மரபுகளும்",c3T:"யாத்திரையைத் திட்டமிடுங்கள்",c3P:"கோயில் சுற்றுகளும் யாத்திரைகளும்",c4T:"ஆன்மீக அனுபவம்",c4P:"தினசரி பக்தியும் திருவிழாக்களும்",
 byDeity:"தெய்வம் வாரியாக",byRegion:"பகுதி வாரியாக",nearPlace:"எனக்கு அருகில்",byFest:"திருவிழா வாரியாக",ourStory:"எங்கள் கதை",yatras:"யாத்திரைச் சுற்றுகள்",timingsL:"தரிசன நேரங்கள்",upcoming:"வரவிருக்கும் திருவிழாக்கள்",
 nearT:"உங்கள் அருகிலுள்ள கோயில்கள்",nearP:"அருகிலுள்ளவை முதலில், இப்போது திறந்துள்ளதா என்பதுடன்",useLoc:"என் இருப்பிடத்தைப் பயன்படுத்து",nearCity:"நகரத்தின் அருகே தேடு",locBusy:"உங்கள் அருகிலுள்ள கோயில்களைத் தேடுகிறோம்…",locErr:"உங்கள் இருப்பிடத்தைப் பெற முடியவில்லை. நகரப் பெயரால் தேடுங்கள்.",kmAway:"கி.மீ. தொலைவில்",
 gT:"கோயில் தொகுப்புகளும் யாத்திரைகளும்",gCount:"{b} இல் {a} கோயில்கள்",gSoon:"{b} கோயில்கள் · விரைவில்"}
};
for (const l in I18N_HOME) Object.assign(I18N[l], I18N_HOME[l]);

/* ---------------------------------------------------------------------
   1d. NAV MEGA-MENU STRINGS (Temples dropdown, all pages)
   --------------------------------------------------------------------- */
const I18N_MENU = {
en:{mDisc:"Discover",mDiscP:"find any temple",mExp:"Explore",mExpP:"history and sacred traditions",mPlan:"Plan your visit",mDaily:"Experience every day",
 dAll:"Browse every temple in the directory",dDeity:"Shiva, Vishnu, Devi, Ganesha, Murugan…",dRegion:"North, South, East and West India",dSearch:"Find a temple by name, town or state",dNear:"Temples closest to where you are",
 dGroups:"Jyotirlingas, Divya Desams, Char Dham…",dFest:"Where to go for Shivaratri, Rath Yatra…",dTimings:"Darshan and puja hours, open-now status",dSubmit:"Know a temple we're missing? Add it",
 dPanchang:"Tithi, nakshatra and good times today",dFestCal:"Every upcoming festival and utsavam",mNext:"Next festival",mMenu:"Temples menu"},
hi:{mDisc:"खोजें",mDiscP:"कोई भी मंदिर खोजें",mExp:"जानें",mExpP:"इतिहास और पावन परंपराएँ",mPlan:"यात्रा की योजना",mDaily:"हर दिन का अनुभव",
 dAll:"निर्देशिका के सभी मंदिर देखें",dDeity:"शिव, विष्णु, देवी, गणेश, मुरुगन…",dRegion:"उत्तर, दक्षिण, पूर्व और पश्चिम भारत",dSearch:"नाम, शहर या राज्य से मंदिर खोजें",dNear:"आपके सबसे नज़दीकी मंदिर",
 dGroups:"ज्योतिर्लिंग, दिव्य देशम, चार धाम…",dFest:"शिवरात्रि, रथ यात्रा पर कहाँ जाएँ…",dTimings:"दर्शन और पूजा का समय, अभी खुला है या नहीं",dSubmit:"कोई मंदिर छूट गया? उसे जोड़ें",
 dPanchang:"आज की तिथि, नक्षत्र और शुभ समय",dFestCal:"सभी आगामी त्योहार और उत्सव",mNext:"अगला त्योहार",mMenu:"मंदिर मेनू"},
te:{mDisc:"కనుగొనండి",mDiscP:"ఏ ఆలయాన్నైనా వెతకండి",mExp:"అన్వేషించండి",mExpP:"చరిత్ర మరియు పవిత్ర సంప్రదాయాలు",mPlan:"మీ యాత్రను ప్లాన్ చేయండి",mDaily:"ప్రతిరోజూ అనుభవించండి",
 dAll:"డైరెక్టరీలోని అన్ని ఆలయాలు చూడండి",dDeity:"శివుడు, విష్ణువు, దేవి, వినాయకుడు, సుబ్రహ్మణ్యస్వామి…",dRegion:"ఉత్తర, దక్షిణ, తూర్పు, పశ్చిమ భారతదేశం",dSearch:"పేరు, ఊరు లేదా రాష్ట్రంతో ఆలయాన్ని వెతకండి",dNear:"మీకు దగ్గరగా ఉన్న ఆలయాలు",
 dGroups:"జ్యోతిర్లింగాలు, దివ్య దేశాలు, చార్ ధామ్…",dFest:"శివరాత్రి, రథయాత్రకు ఎక్కడికి వెళ్లాలి…",dTimings:"దర్శన, పూజ వేళలు, ఇప్పుడు తెరిచి ఉందో లేదో",dSubmit:"మేము చేర్చని ఆలయం తెలుసా? జోడించండి",
 dPanchang:"ఈ రోజు తిథి, నక్షత్రం, శుభ సమయాలు",dFestCal:"రాబోయే అన్ని పండుగలు, ఉత్సవాలు",mNext:"తదుపరి పండుగ",mMenu:"ఆలయాల మెనూ"},
ta:{mDisc:"கண்டறி",mDiscP:"எந்தக் கோயிலையும் தேடுங்கள்",mExp:"ஆராய்",mExpP:"வரலாறும் புனித மரபுகளும்",mPlan:"பயணத்தைத் திட்டமிடுங்கள்",mDaily:"தினமும் அனுபவியுங்கள்",
 dAll:"கையேட்டில் உள்ள அனைத்துக் கோயில்களையும் காண்க",dDeity:"சிவன், விஷ்ணு, தேவி, விநாயகர், முருகன்…",dRegion:"வட, தென், கிழக்கு, மேற்கு இந்தியா",dSearch:"பெயர், ஊர் அல்லது மாநிலத்தால் கோயிலைத் தேடுங்கள்",dNear:"உங்களுக்கு அருகிலுள்ள கோயில்கள்",
 dGroups:"ஜோதிர்லிங்கங்கள், திவ்ய தேசங்கள், சார் தாம்…",dFest:"சிவராத்திரி, ரத யாத்திரைக்கு எங்கு செல்வது…",dTimings:"தரிசன, பூஜை நேரங்கள், இப்போது திறந்துள்ளதா",dSubmit:"விடுபட்ட கோயில் தெரியுமா? சேருங்கள்",
 dPanchang:"இன்றைய திதி, நட்சத்திரம், நல்ல நேரங்கள்",dFestCal:"வரவிருக்கும் அனைத்துத் திருவிழாக்களும் உற்சவங்களும்",mNext:"அடுத்த திருவிழா",mMenu:"கோயில்கள் மெனு"}
};
for (const l in I18N_MENU) Object.assign(I18N[l], I18N_MENU[l]);

/* ---------------------------------------------------------------------
   1e. LISTING + NEARBY STRINGS
   --------------------------------------------------------------------- */
const I18N_LIST = {
en:{tpSearchPh:"Search by temple, deity or town",nearInstead:"Search near a city or town instead",nearbyT:"Nearby Temples",nearbyP:"Distances are straight-line (as the crow flies), not by road.",thisTemple:"This temple"},
hi:{tpSearchPh:"मंदिर, देवता या शहर से खोजें",nearInstead:"इसके बजाय किसी शहर या कस्बे के पास खोजें",nearbyT:"आस-पास के मंदिर",nearbyP:"दूरियाँ सीधी रेखा में हैं, सड़क मार्ग से नहीं।",thisTemple:"यह मंदिर"},
te:{tpSearchPh:"ఆలయం, దేవత లేదా ఊరు పేరుతో వెతకండి",nearInstead:"బదులుగా ఒక నగరం లేదా పట్టణం దగ్గర వెతకండి",nearbyT:"సమీప ఆలయాలు",nearbyP:"దూరాలు సరళ రేఖలో ఉన్నాయి, రోడ్డు మార్గంలో కాదు.",thisTemple:"ఈ ఆలయం"},
ta:{tpSearchPh:"கோயில், தெய்வம் அல்லது ஊரால் தேடுங்கள்",nearInstead:"பதிலாக ஒரு நகரம் அல்லது ஊரின் அருகே தேடுங்கள்",nearbyT:"அருகிலுள்ள கோயில்கள்",nearbyP:"தொலைவுகள் நேர்கோட்டில் உள்ளன, சாலை வழியாக அல்ல.",thisTemple:"இந்தக் கோயில்"}
};
for (const l in I18N_LIST) Object.assign(I18N[l], I18N_LIST[l]);
