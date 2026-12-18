/* =====================================================================
   2. TEMPLE DATA  (add your own photo with img:"https://..." to override)
   ===================================================================== */
const TEMPLES = [
{id:"tirupati",d:"Vishnu",r:"south",lat:13.6833,lng:79.3472,wiki:"Venkateswara_Temple,_Tirumala",era:{y:300,c:1},arch:"dravidian",best:[9,2],
 air:"Tirupati (TIR) · 40 km",rail:"Tirupati (TPTY) · 22 km",dress:"strict",site:"https://www.tirumala.org",g:["#F9C46B","#D9631E"],s:0,
 hours:[["03:00","24:00"],["00:00","01:00"]],sched:[["suprabhatam","03:00"],["darshan","03:30 – 00:30"],["close","01:00"]],
 tag:{en:"Tirupati",hi:"तिरुपति",te:"తిరుపతి",ta:"திருப்பதி"},
 name:{en:"Sri Venkateswara Temple",hi:"श्री वेंकटेश्वर मंदिर",te:"శ్రీ వేంకటేశ్వర స్వామి ఆలయం",ta:"திருமலை வெங்கடேஸ்வரர் கோயில்"},
 loc:{en:"Tirumala, Andhra Pradesh",hi:"तिरुमला, आंध्र प्रदेश",te:"తిరుమల, ఆంధ్రప్రదేశ్",ta:"திருமலை, ஆந்திரப் பிரதேசம்"},
 desc:{en:"The most visited temple in the world, perched on the seven hills of Tirumala.",hi:"सात पहाड़ियों पर स्थित, विश्व का सर्वाधिक दर्शनार्थियों वाला मंदिर।",te:"ఏడు కొండలపై వెలసిన, ప్రపంచంలో అత్యధిక భక్తులు దర్శించే ఆలయం.",ta:"ஏழுமலையின் மீது அமைந்த, உலகிலேயே அதிக பக்தர்கள் வருகை தரும் கோயில்."},
 hist:{en:"Dedicated to Lord Venkateswara, a form of Vishnu, the shrine stands on Venkatadri, one of the seven peaks of the Seshachalam hills. Pallava, Chola and Vijayanagara rulers endowed it richly — inscriptions record the gifts of Krishnadevaraya. Devotees traditionally offer their hair as a vow, and the famous Tirupati laddu is its prasadam.",
  hi:"भगवान विष्णु के स्वरूप श्री वेंकटेश्वर को समर्पित यह मंदिर शेषाचलम पर्वतमाला की सात चोटियों में से एक, वेंकटाद्रि पर स्थित है। पल्लव, चोल और विजयनगर शासकों ने इसे भरपूर दान दिए — शिलालेखों में कृष्णदेवराय के उपहार दर्ज हैं। भक्त मन्नत के रूप में केश अर्पित करते हैं, और प्रसिद्ध तिरुपति लड्डू यहाँ का प्रसाद है।",
  te:"విష్ణువు స్వరూపమైన శ్రీ వేంకటేశ్వర స్వామికి అంకితమైన ఈ ఆలయం శేషాచల పర్వతాల ఏడు శిఖరాలలో ఒకటైన వేంకటాద్రిపై ఉంది. పల్లవ, చోళ, విజయనగర రాజులు ఈ ఆలయానికి విశేషంగా దానాలు చేశారు — శ్రీకృష్ణదేవరాయల కానుకలను శాసనాలు నమోదు చేశాయి. భక్తులు మొక్కుగా తలనీలాలు సమర్పిస్తారు; తిరుపతి లడ్డూ ఇక్కడి ప్రసిద్ధ ప్రసాదం.",
  ta:"விஷ்ணுவின் வடிவமான ஸ்ரீ வெங்கடேஸ்வரருக்கு அர்ப்பணிக்கப்பட்ட இக்கோயில், சேஷாசல மலைத்தொடரின் ஏழு சிகரங்களில் ஒன்றான வேங்கடாத்ரியில் அமைந்துள்ளது. பல்லவர், சோழர், விஜயநகர மன்னர்கள் இக்கோயிலுக்கு பெரும் கொடைகள் அளித்தனர் — கிருஷ்ணதேவராயரின் காணிக்கைகளை கல்வெட்டுகள் பதிவு செய்துள்ளன. பக்தர்கள் நேர்த்திக்கடனாக முடி காணிக்கை செலுத்துவர்; திருப்பதி லட்டு இங்கு புகழ்பெற்ற பிரசாதம்."},
 fest:{en:"Brahmotsavam, Vaikuntha Ekadashi",hi:"ब्रह्मोत्सव, वैकुंठ एकादशी",te:"బ్రహ్మోత్సవాలు, వైకుంఠ ఏకాదశి",ta:"பிரம்மோற்சவம், வைகுண்ட ஏகாதசி"}},

{id:"meenakshi",d:"Devi",r:"south",lat:9.9195,lng:78.1193,wiki:"Meenakshi_Temple",era:{y:1600,c:1},arch:"dravidian",best:[10,3],
 air:"Madurai (IXM) · 12 km",rail:"Madurai Jn (MDU) · 1.5 km",dress:"strict",site:"https://maduraimeenakshi.hrce.tn.gov.in",g:["#F48FB1","#8E1E4A"],s:0,
 hours:[["05:00","12:30"],["16:00","22:00"]],sched:[["open","05:00"],["morningDarshan","05:00 – 12:30"],["break","12:30 – 16:00"],["eveningDarshan","16:00 – 21:30"],["shayan","21:30"],["close","22:00"]],
 tag:{en:"Madurai",hi:"मदुरै",te:"మదురై",ta:"மதுரை"},
 name:{en:"Meenakshi Amman Temple",hi:"मीनाक्षी अम्मन मंदिर",te:"మీనాక్షి అమ్మన్ ఆలయం",ta:"மீனாட்சி அம்மன் கோயில்"},
 loc:{en:"Madurai, Tamil Nadu",hi:"मदुरै, तमिलनाडु",te:"మదురై, తమిళనాడు",ta:"மதுரை, தமிழ்நாடு"},
 desc:{en:"A Dravidian masterpiece with 14 towering gopurams covered in thousands of colourful sculptures.",hi:"हज़ारों रंगीन मूर्तियों से सजे 14 ऊँचे गोपुरम वाला द्रविड़ स्थापत्य का अद्भुत नमूना।",te:"వేలాది రంగురంగుల శిల్పాలతో అలంకరించిన 14 గోపురాలు కలిగిన ద్రావిడ శిల్పకళా అద్భుతం.",ta:"ஆயிரக்கணக்கான வண்ணச் சிற்பங்களுடன் 14 உயர்ந்த கோபுரங்களைக் கொண்ட திராவிடக் கலைப் பொக்கிஷம்."},
 hist:{en:"The temple honours Goddess Meenakshi, a form of Parvati, and her consort Sundareswarar (Shiva). Though the shrine is praised in ancient Tamil literature, most of today's complex was rebuilt by the Nayak rulers in the 16th–17th centuries. Its southern gopuram rises about 52 m, and the annual Chithirai festival re-enacts the divine wedding.",
  hi:"यह मंदिर पार्वती के स्वरूप देवी मीनाक्षी और उनके पति सुंदरेश्वर (शिव) को समर्पित है। प्राचीन तमिल साहित्य में इसकी महिमा मिलती है, परंतु वर्तमान परिसर का अधिकांश भाग 16वीं–17वीं शताब्दी में नायक शासकों ने पुनर्निर्मित कराया। दक्षिणी गोपुरम लगभग 52 मीटर ऊँचा है, और वार्षिक चित्तिरै उत्सव में दिव्य विवाह का भव्य आयोजन होता है।",
  te:"పార్వతీ స్వరూపమైన మీనాక్షి అమ్మవారికి మరియు ఆమె భర్త సుందరేశ్వరుడికి (శివుడు) ఈ ఆలయం అంకితం. ప్రాచీన తమిళ సాహిత్యంలో ఈ క్షేత్ర ప్రస్తావన ఉన్నప్పటికీ, నేటి ఆలయ సముదాయంలో అధిక భాగాన్ని 16–17 శతాబ్దాలలో నాయక రాజులు పునర్నిర్మించారు. దక్షిణ గోపురం సుమారు 52 మీటర్ల ఎత్తు; ఏటా జరిగే చిత్తిరై ఉత్సవంలో దివ్య కల్యాణాన్ని వైభవంగా నిర్వహిస్తారు.",
  ta:"பார்வதியின் வடிவமான மீனாட்சி அம்மனுக்கும் அவரது துணைவர் சுந்தரேஸ்வரருக்கும் (சிவன்) இக்கோயில் அர்ப்பணிக்கப்பட்டது. பண்டைய தமிழ் இலக்கியங்களில் போற்றப்பட்டாலும், இன்றைய கோயில் வளாகத்தின் பெரும்பகுதி 16–17ஆம் நூற்றாண்டுகளில் நாயக்க மன்னர்களால் மீண்டும் கட்டப்பட்டது. தெற்கு கோபுரம் சுமார் 52 மீட்டர் உயரம்; ஆண்டுதோறும் நடைபெறும் சித்திரைத் திருவிழாவில் திருக்கல்யாணம் கொண்டாடப்படுகிறது."},
 fest:{en:"Chithirai Thiruvizha, Navaratri",hi:"चित्तिरै उत्सव, नवरात्रि",te:"చిత్తిరై ఉత్సవం, నవరాత్రి",ta:"சித்திரைத் திருவிழா, நவராத்திரி"}},

{id:"kashi",d:"Shiva",r:"north",lat:25.3109,lng:83.0107,wiki:"Kashi_Vishwanath_Temple",era:{y:1780},arch:"nagara",best:[10,3],
 air:"Varanasi (VNS) · 25 km",rail:"Varanasi Jn (BSB) · 5 km",dress:"modest",site:"https://shrikashivishwanath.org",g:["#FFD58A","#B5402A"],s:1,
 hours:[["03:00","23:00"]],sched:[["mangala","03:00 – 04:00"],["darshan","04:00 – 23:00"],["eveningAarti","19:00 – 20:15"],["shayan","22:30"],["close","23:00"]],
 tag:{en:"Kashi",hi:"काशी",te:"కాశీ",ta:"காசி"},
 name:{en:"Kashi Vishwanath Temple",hi:"काशी विश्वनाथ मंदिर",te:"కాశీ విశ్వనాథ ఆలయం",ta:"காசி விஸ்வநாதர் கோயில்"},
 loc:{en:"Varanasi, Uttar Pradesh",hi:"वाराणसी, उत्तर प्रदेश",te:"వారణాసి, ఉత్తరప్రదేశ్",ta:"வாரணாசி, உத்தரப் பிரதேசம்"},
 desc:{en:"One of the twelve Jyotirlingas, beside the holy Ganga in the eternal city of Kashi.",hi:"बारह ज्योतिर्लिंगों में से एक, पवित्र गंगा के तट पर शाश्वत नगरी काशी में स्थित।",te:"పన్నెండు జ్యోతిర్లింగాలలో ఒకటి — పవిత్ర గంగానది ఒడ్డున, శాశ్వత నగరి కాశీలో.",ta:"பன்னிரு ஜோதிர்லிங்கங்களில் ஒன்று — புனித கங்கைக் கரையில், நித்திய நகரமான காசியில்."},
 hist:{en:"Kashi Vishwanath, 'Lord of the Universe', is among the most sacred shrines of Shiva. The temple was destroyed and rebuilt several times; the present structure was built in 1780 by Maharani Ahilyabai Holkar of Indore, and Maharaja Ranjit Singh later donated gold to plate its spire. The Kashi Vishwanath Corridor, opened in 2021, now links the temple directly to the Ganga ghats.",
  hi:"काशी विश्वनाथ, अर्थात् 'ब्रह्मांड के स्वामी', भगवान शिव के सबसे पवित्र धामों में से एक है। मंदिर कई बार ध्वस्त हुआ और पुनः बना; वर्तमान मंदिर 1780 में इंदौर की महारानी अहिल्याबाई होल्कर ने बनवाया, और बाद में महाराजा रणजीत सिंह ने इसके शिखर को स्वर्ण-मंडित करने हेतु सोना दान किया। 2021 में खुला काशी विश्वनाथ कॉरिडोर अब मंदिर को सीधे गंगा घाटों से जोड़ता है।",
  te:"'విశ్వానికి అధిపతి' అయిన కాశీ విశ్వనాథుడు శివుని అత్యంత పవిత్ర క్షేత్రాలలో ఒకటి. ఈ ఆలయం అనేకసార్లు ధ్వంసమై తిరిగి నిర్మించబడింది; ప్రస్తుత ఆలయాన్ని 1780లో ఇండోర్ మహారాణి అహల్యాబాయి హోల్కర్ నిర్మించారు, తరువాత మహారాజా రంజిత్ సింగ్ శిఖరానికి బంగారు తాపడం కోసం స్వర్ణాన్ని సమర్పించారు. 2021లో ప్రారంభమైన కాశీ విశ్వనాథ్ కారిడార్ ఆలయాన్ని నేరుగా గంగా ఘాట్లతో కలుపుతుంది.",
  ta:"'பிரபஞ்சத்தின் இறைவன்' எனப் பொருள்படும் காசி விஸ்வநாதர், சிவனின் மிகப் புனிதமான தலங்களில் ஒன்று. இக்கோயில் பலமுறை அழிக்கப்பட்டு மீண்டும் கட்டப்பட்டது; தற்போதைய கோயிலை 1780இல் இந்தூர் மகாராணி அகல்யாபாய் ஹோல்கர் கட்டினார், பின்னர் மகாராஜா ரஞ்சித் சிங் கோபுரத்திற்குத் தங்கம் வேய நன்கொடை அளித்தார். 2021இல் திறக்கப்பட்ட காசி விஸ்வநாதர் வழித்தடம் கோயிலை நேரடியாக கங்கைப் படித்துறைகளுடன் இணைக்கிறது."},
 fest:{en:"Maha Shivaratri, Dev Deepawali",hi:"महाशिवरात्रि, देव दीपावली",te:"మహా శివరాత్రి, దేవ దీపావళి",ta:"மகா சிவராத்திரி, தேவ தீபாவளி"}},

{id:"jagannath",d:"Vishnu",r:"east",lat:19.8048,lng:85.8180,wiki:"Jagannath_Temple,_Puri",era:{y:1150,c:1},arch:"kalinga",best:[10,2],
 air:"Bhubaneswar (BBI) · 60 km",rail:"Puri (PURI) · 3 km",dress:"modest",site:"https://www.shreejagannatha.in",g:["#90CAF9","#1A3E72"],s:1,
 hours:[["05:00","23:00"]],sched:[["open","05:00"],["mangala","06:00"],["darshan","06:00 – 22:00"],["close","23:00"]],
 tag:{en:"Puri",hi:"पुरी",te:"పూరీ",ta:"பூரி"},
 name:{en:"Shree Jagannath Temple",hi:"श्री जगन्नाथ मंदिर",te:"శ్రీ జగన్నాథ ఆలయం",ta:"ஸ்ரீ ஜகந்நாதர் கோயில்"},
 loc:{en:"Puri, Odisha",hi:"पुरी, ओडिशा",te:"పూరీ, ఒడిశా",ta:"பூரி, ஒடிசா"},
 desc:{en:"Home of the grand annual Rath Yatra and one of the four sacred Char Dham.",hi:"भव्य वार्षिक रथ यात्रा का धाम और चार पवित्र धामों में से एक।",te:"వైభవమైన వార్షిక రథయాత్రకు నిలయం, పవిత్ర చార్ ధామ్‌లలో ఒకటి.",ta:"பிரம்மாண்டமான ஆண்டு ரத யாத்திரையின் தலம்; புனித சார் தாம்களில் ஒன்று."},
 hist:{en:"Lord Jagannath, worshipped with his siblings Balabhadra and Subhadra, is a form of Vishnu–Krishna whose wooden idols are ceremonially renewed in the Nabakalebara ritual. The present temple was begun in the 12th century by King Anantavarman Chodaganga Deva of the Eastern Ganga dynasty, in the Kalinga style. Its kitchen, among the largest in the world, prepares Mahaprasad for thousands of devotees every day.",
  hi:"भाई बलभद्र और बहन सुभद्रा के साथ पूजित भगवान जगन्नाथ विष्णु–कृष्ण के स्वरूप हैं, जिनकी काष्ठ प्रतिमाएँ नवकलेवर अनुष्ठान में विधिपूर्वक बदली जाती हैं। वर्तमान मंदिर का निर्माण 12वीं शताब्दी में पूर्वी गंग वंश के राजा अनंतवर्मन चोडगंग देव ने कलिंग शैली में आरंभ कराया। इसकी रसोई विश्व की सबसे बड़ी रसोइयों में से है, जहाँ प्रतिदिन हज़ारों भक्तों के लिए महाप्रसाद बनता है।",
  te:"సోదరుడు బలభద్రుడు, సోదరి సుభద్రతో కలిసి పూజలందుకునే జగన్నాథుడు విష్ణు–కృష్ణ స్వరూపం; ఆయన దారు విగ్రహాలను నవకలేవర ఉత్సవంలో శాస్త్రోక్తంగా మారుస్తారు. ప్రస్తుత ఆలయ నిర్మాణాన్ని 12వ శతాబ్దంలో తూర్పు గాంగ వంశానికి చెందిన అనంతవర్మ చోడగంగదేవుడు కళింగ శైలిలో ప్రారంభించాడు. ప్రపంచంలోని అతిపెద్ద వంటశాలలలో ఒకటైన ఇక్కడి వంటశాలలో ప్రతిరోజూ వేలాది భక్తులకు మహాప్రసాదం తయారవుతుంది.",
  ta:"சகோதரர் பலபத்திரர், சகோதரி சுபத்திரையுடன் வழிபடப்படும் ஜகந்நாதர் விஷ்ணு–கிருஷ்ணரின் வடிவம்; அவரது மரச் சிலைகள் நவகலேவர சடங்கில் முறைப்படி புதுப்பிக்கப்படுகின்றன. தற்போதைய கோயிலை 12ஆம் நூற்றாண்டில் கிழக்கு கங்க வம்சத்தைச் சேர்ந்த அனந்தவர்மன் சோடகங்க தேவன் கலிங்கப் பாணியில் கட்டத் தொடங்கினார். உலகின் மிகப்பெரிய சமையலறைகளில் ஒன்றான இங்கு தினமும் ஆயிரக்கணக்கான பக்தர்களுக்கு மகாபிரசாதம் தயாராகிறது."},
 fest:{en:"Rath Yatra, Snana Purnima",hi:"रथ यात्रा, स्नान पूर्णिमा",te:"రథయాత్ర, స్నాన పూర్ణిమ",ta:"ரத யாத்திரை, ஸ்நான பூர்ணிமா"}},

{id:"somnath",d:"Shiva",r:"west",lat:20.8880,lng:70.4013,wiki:"Somnath_temple",era:{y:1951},arch:"maru",best:[10,3],
 air:"Diu (DIU) · 85 km",rail:"Veraval (VRL) · 7 km",dress:"modest",site:"https://somnath.org",g:["#80DEEA","#0D5C63"],s:1,
 hours:[["06:00","22:00"]],sched:[["open","06:00"],["aarti","07:00 · 12:00"],["eveningAarti","19:00"],["close","22:00"]],
 tag:{en:"Somnath",hi:"सोमनाथ",te:"సోమనాథ్",ta:"சோமநாதம்"},
 name:{en:"Somnath Temple",hi:"सोमनाथ मंदिर",te:"సోమనాథ ఆలయం",ta:"சோமநாதர் கோயில்"},
 loc:{en:"Prabhas Patan, Gujarat",hi:"प्रभास पाटन, गुजरात",te:"ప్రభాస్ పటాన్, గుజరాత్",ta:"பிரபாஸ் பட்டன், குஜராத்"},
 desc:{en:"Revered as the first of the twelve Jyotirlingas, standing on the shore of the Arabian Sea.",hi:"बारह ज्योतिर्लिंगों में प्रथम माना जाने वाला, अरब सागर के तट पर स्थित मंदिर।",te:"పన్నెండు జ్యోతిర్లింగాలలో మొదటిదిగా పూజించబడే, అరేబియా సముద్ర తీరంలోని ఆలయం.",ta:"பன்னிரு ஜோதிர்லிங்கங்களில் முதலாவதாகப் போற்றப்படும், அரபிக் கடற்கரையில் அமைந்த கோயில்."},
 hist:{en:"Somnath, the 'Lord of the Moon', has a history of repeated destruction and rebuilding, including the raid by Mahmud of Ghazni in 1026. After Independence, Sardar Vallabhbhai Patel led its reconstruction, and the new temple in the Māru-Gurjara (Chaulukya) style was inaugurated in 1951. The Baan Stambh on its sea wall marks that there is no land in a straight line between here and Antarctica.",
  hi:"'चंद्रमा के स्वामी' सोमनाथ का इतिहास बार-बार ध्वंस और पुनर्निर्माण का रहा है, जिसमें 1026 में महमूद ग़ज़नवी का आक्रमण भी शामिल है। स्वतंत्रता के बाद सरदार वल्लभभाई पटेल के नेतृत्व में इसका पुनर्निर्माण हुआ और मारु-गुर्जर (चालुक्य) शैली का नया मंदिर 1951 में प्रतिष्ठित हुआ। समुद्र-तट की दीवार पर स्थित बाण स्तंभ दर्शाता है कि यहाँ से अंटार्कटिका तक सीधी रेखा में कोई भूमि नहीं है।",
  te:"'చంద్రునికి అధిపతి' అయిన సోమనాథ ఆలయం పదేపదే ధ్వంసమై పునర్నిర్మితమైంది — 1026లో మహమ్మద్ గజనీ దాడి కూడా అందులో ఒకటి. స్వాతంత్ర్యానంతరం సర్దార్ వల్లభ్‌భాయ్ పటేల్ నాయకత్వంలో పునర్నిర్మాణం జరిగి, మారు-గుర్జర (చాళుక్య) శైలిలోని కొత్త ఆలయం 1951లో ప్రతిష్ఠించబడింది. సముద్ర గోడపై ఉన్న బాణ స్తంభం ఇక్కడి నుంచి అంటార్కిటికా వరకు సరళ రేఖలో భూమి లేదని సూచిస్తుంది.",
  ta:"'சந்திரனின் இறைவன்' சோமநாதர் கோயில் பலமுறை அழிக்கப்பட்டு மீண்டும் கட்டப்பட்டது — 1026இல் கஜினி முகமதுவின் படையெடுப்பும் அவற்றில் ஒன்று. சுதந்திரத்திற்குப் பின் சர்தார் வல்லபாய் படேலின் முயற்சியால் மீண்டும் கட்டப்பட்டு, மாரு-குர்ஜர (சாளுக்கிய) பாணியிலான புதிய கோயில் 1951இல் திறக்கப்பட்டது. கடல் சுவரில் உள்ள பாண ஸ்தம்பம், இங்கிருந்து அண்டார்டிகா வரை நேர்கோட்டில் நிலம் இல்லை என்பதைக் குறிக்கிறது."},
 fest:{en:"Maha Shivaratri, Kartik Purnima",hi:"महाशिवरात्रि, कार्तिक पूर्णिमा",te:"మహా శివరాత్రి, కార్తీక పౌర్ణమి",ta:"மகா சிவராத்திரி, கார்த்திகை பௌர்ணமி"}},

{id:"siddhivinayak",d:"Ganesha",r:"west",lat:19.0169,lng:72.8302,wiki:"Siddhivinayak_Temple,_Mumbai|Shree_Siddhivinayak_Temple|Siddhivinayak_Temple",era:{y:1801},arch:"modern",best:[11,2],
 air:"Mumbai (BOM) · 12 km",rail:"Dadar (DR) · 2 km",dress:"modest",site:"https://www.siddhivinayak.org",g:["#FFAB91","#BF360C"],s:2,
 hours:[["05:30","22:00"]],sched:[["open","05:30"],["darshan","06:00 – 21:30"],["eveningAarti","19:30"],["close","22:00"]],
 name:{en:"Shree Siddhivinayak Temple",hi:"श्री सिद्धिविनायक मंदिर",te:"శ్రీ సిద్ధివినాయక ఆలయం",ta:"ஸ்ரீ சித்திவிநாயகர் கோயில்"},
 loc:{en:"Prabhadevi, Mumbai, Maharashtra",hi:"प्रभादेवी, मुंबई, महाराष्ट्र",te:"ప్రభాదేవి, ముంబై, మహారాష్ట్ర",ta:"பிரபாதேவி, மும்பை, மகாராஷ்டிரா"},
 desc:{en:"Mumbai's beloved shrine of Lord Ganesha, famed for fulfilling devotees' wishes.",hi:"मुंबई का प्रिय गणेश मंदिर, भक्तों की मनोकामनाएँ पूर्ण करने के लिए प्रसिद्ध।",te:"భక్తుల కోరికలు తీర్చే గణనాథుడిగా ప్రసిద్ధి చెందిన ముంబైలోని వినాయక ఆలయం.",ta:"பக்தர்களின் வேண்டுதல்களை நிறைவேற்றுவதாகப் புகழ்பெற்ற மும்பையின் அன்புக்குரிய விநாயகர் கோயில்."},
 hist:{en:"The temple was built in 1801 by contractor Laxman Vithu Patil, funded by Deubai Patil, a childless woman who prayed that Ganesha would grant children to other childless women. The black-stone idol, about 75 cm tall, has its trunk turned to the right and is flanked by Riddhi and Siddhi. Rebuilt in the 1990s as a multi-storey shrine with a gold-plated dome, it draws vast crowds every Tuesday.",
  hi:"यह मंदिर 1801 में ठेकेदार लक्ष्मण विठु पाटिल ने बनवाया, जिसका व्यय देउबाई पाटिल ने उठाया — एक निःसंतान महिला, जिन्होंने प्रार्थना की कि गणेश अन्य निःसंतान स्त्रियों को संतान दें। लगभग 75 सेमी ऊँची काले पत्थर की प्रतिमा की सूँड दाहिनी ओर मुड़ी है और दोनों ओर रिद्धि-सिद्धि विराजमान हैं। 1990 के दशक में स्वर्ण-मंडित गुंबद वाले बहुमंज़िला मंदिर के रूप में पुनर्निर्मित यह मंदिर हर मंगलवार विशाल भीड़ आकर्षित करता है।",
  te:"ఈ ఆలయాన్ని 1801లో కాంట్రాక్టర్ లక్ష్మణ్ విఠు పాటిల్ నిర్మించారు; సంతానం లేని దేఉబాయి పాటిల్ దీనికి నిధులు సమకూర్చి, ఇతర సంతానహీన స్త్రీలకు గణపతి సంతానం ప్రసాదించాలని ప్రార్థించారు. సుమారు 75 సెం.మీ. ఎత్తైన నల్లరాతి విగ్రహం తొండం కుడివైపుకు తిరిగి ఉంటుంది; ఇరువైపులా రిద్ధి, సిద్ధి కొలువై ఉంటారు. 1990లలో బంగారు పూత గుమ్మటంతో బహుళ అంతస్తుల ఆలయంగా పునర్నిర్మితమైన ఈ క్షేత్రానికి ప్రతి మంగళవారం భారీగా భక్తులు తరలివస్తారు.",
  ta:"இக்கோயில் 1801இல் ஒப்பந்ததாரர் லட்சுமண் விட்டு பாட்டீலால் கட்டப்பட்டது; குழந்தையில்லாத தேவுபாய் பாட்டீல் இதற்கு நிதியளித்து, பிற குழந்தையில்லாப் பெண்களுக்கு விநாயகர் மகப்பேறு அருள வேண்டும் என வேண்டினார். சுமார் 75 செ.மீ. உயரமுள்ள கருங்கல் சிலையின் தும்பிக்கை வலப்புறம் திரும்பியுள்ளது; இருபுறமும் ரித்தி, சித்தி உள்ளனர். 1990களில் தங்கக் குவிமாடத்துடன் பல அடுக்குக் கோயிலாக மீண்டும் கட்டப்பட்ட இதற்கு ஒவ்வொரு செவ்வாய்க்கிழமையும் பெருந்திரளான பக்தர்கள் வருகின்றனர்."},
 fest:{en:"Ganesh Chaturthi, Angarki Sankashti Chaturthi",hi:"गणेश चतुर्थी, अंगारकी संकष्टी चतुर्थी",te:"వినాయక చవితి, అంగారక సంకష్టహర చతుర్థి",ta:"விநாயகர் சதுர்த்தி, அங்காரக சங்கடஹர சதுர்த்தி"}},

{id:"brihadeeswarar",d:"Shiva",r:"south",lat:10.7828,lng:79.1318,wiki:"Brihadisvara_Temple,_Thanjavur|Brihadisvara_Temple",era:{y:1010},arch:"dravidian",best:[10,3],
 air:"Tiruchirappalli (TRZ) · 60 km",rail:"Thanjavur Jn (TJ) · 2 km",dress:"modest",site:"",g:["#E6C79C","#7A4A1E"],s:0,
 hours:[["06:00","12:30"],["16:00","20:30"]],sched:[["morningDarshan","06:00 – 12:30"],["break","12:30 – 16:00"],["eveningDarshan","16:00 – 20:30"]],
 name:{en:"Brihadeeswarar Temple",hi:"बृहदीश्वर मंदिर",te:"బృహదీశ్వర ఆలయం",ta:"தஞ்சை பெரிய கோயில்"},
 loc:{en:"Thanjavur, Tamil Nadu",hi:"तंजावुर, तमिलनाडु",te:"తంజావూరు, తమిళనాడు",ta:"தஞ்சாவூர், தமிழ்நாடு"},
 desc:{en:"A UNESCO World Heritage Chola marvel whose granite vimana has stood for over 1,000 years.",hi:"यूनेस्को विश्व धरोहर — चोल काल का चमत्कार, जिसका ग्रेनाइट विमान 1,000 वर्षों से अधिक समय से खड़ा है।",te:"వెయ్యి సంవత్సరాలకు పైగా నిలిచి ఉన్న గ్రానైట్ విమానంతో యునెస్కో ప్రపంచ వారసత్వ చోళ అద్భుతం.",ta:"ஆயிரம் ஆண்டுகளுக்கு மேலாக நிற்கும் கருங்கல் விமானம் கொண்ட யுனெஸ்கோ உலகப் பாரம்பரியச் சோழர் அதிசயம்."},
 hist:{en:"Built by the Chola emperor Rajaraja I and completed in 1010 CE, the 'Big Temple' is one of the largest temples in India. Its vimana rises about 66 m and is crowned by a massive granite capstone, while a monolithic Nandi guards the entrance. It forms part of the UNESCO 'Great Living Chola Temples' site, and its walls preserve rare Chola-era frescoes and inscriptions.",
  hi:"चोल सम्राट राजराज प्रथम द्वारा निर्मित और 1010 ई. में पूर्ण हुआ यह 'बड़ा मंदिर' भारत के सबसे विशाल मंदिरों में से एक है। इसका विमान लगभग 66 मीटर ऊँचा है और शीर्ष पर विशाल ग्रेनाइट शिखर-शिला है, जबकि प्रवेश पर एकाश्म नंदी विराजमान हैं। यह यूनेस्को के 'महान जीवंत चोल मंदिर' स्थल का हिस्सा है, और इसकी दीवारों पर दुर्लभ चोलकालीन भित्तिचित्र व शिलालेख सुरक्षित हैं।",
  te:"చోళ చక్రవర్తి మొదటి రాజరాజచోళుడు నిర్మించి, క్రీ.శ. 1010లో పూర్తి చేసిన ఈ 'పెద్ద గుడి' భారతదేశంలోని అతిపెద్ద ఆలయాలలో ఒకటి. దీని విమానం సుమారు 66 మీటర్ల ఎత్తు, శిఖరంపై భారీ గ్రానైట్ శిల ఉంటుంది; ప్రవేశ ద్వారం వద్ద ఏకశిలా నంది కొలువై ఉంది. ఇది యునెస్కో 'గ్రేట్ లివింగ్ చోళ టెంపుల్స్'లో భాగం; దీని గోడలపై అరుదైన చోళ కాలపు కుడ్యచిత్రాలు, శాసనాలు ఉన్నాయి.",
  ta:"சோழப் பேரரசர் முதலாம் ராஜராஜ சோழனால் கட்டப்பட்டு கி.பி. 1010இல் நிறைவடைந்த 'பெரிய கோயில்', இந்தியாவின் மிகப்பெரிய கோயில்களில் ஒன்று. இதன் விமானம் சுமார் 66 மீட்டர் உயரம், உச்சியில் பிரம்மாண்டமான கருங்கல் சிகரம் உள்ளது; நுழைவாயிலில் ஒற்றைக்கல் நந்தி வீற்றிருக்கிறார். இது யுனெஸ்கோவின் 'அழியாத பெரும் சோழர் கோயில்கள்' தளத்தின் ஒரு பகுதி; சுவர்களில் அரிய சோழர் கால ஓவியங்களும் கல்வெட்டுகளும் உள்ளன."},
 fest:{en:"Maha Shivaratri, Sadhaya Vizha",hi:"महाशिवरात्रि, सदय उत्सव",te:"మహా శివరాత్రి, సదయ ఉత్సవం",ta:"மகா சிவராத்திரி, சதய விழா"}},

{id:"palani",d:"Murugan",r:"south",lat:10.4383,lng:77.5195,wiki:"Palani_Murugan_Temple",era:{a:1},arch:"dravidian",best:[10,3],
 air:"Coimbatore (CJB) · 110 km",rail:"Palani (PLNI) · 2 km",dress:"strict",site:"https://palani.hrce.tn.gov.in",g:["#C5E1A5","#33691E"],s:2,
 hours:[["06:00","20:00"]],sched:[["open","06:00"],["darshan","06:00 – 20:00"],["close","20:00"]],
 name:{en:"Palani Murugan Temple",hi:"पलनी मुरुगन मंदिर",te:"పళని మురుగన్ ఆలయం",ta:"பழனி முருகன் கோயில்"},
 loc:{en:"Palani, Tamil Nadu",hi:"पलनी, तमिलनाडु",te:"పళని, తమిళనాడు",ta:"பழனி, தமிழ்நாடு"},
 desc:{en:"One of the six sacred abodes of Lord Murugan, atop Sivagiri hill.",hi:"भगवान मुरुगन के छह पवित्र धामों में से एक, शिवगिरि पहाड़ी के शिखर पर।",te:"శివగిరి కొండపై వెలసిన, సుబ్రహ్మణ్య స్వామి ఆరు పవిత్ర క్షేత్రాలలో ఒకటి.",ta:"சிவகிரி மலையுச்சியில் அமைந்த, முருகப்பெருமானின் ஆறுபடை வீடுகளில் ஒன்று."},
 hist:{en:"Palani is the third of the Arupadai Veedu, the six abodes of Lord Murugan. Legend says the young Murugan came here after losing a contest for a divine fruit, giving the place its name 'Pazham Nee' — 'You are the fruit'. The idol of Dhandayuthapani is believed to have been made by the siddha Bhogar from navapashanam, a blend of nine minerals. Pilgrims climb the hill's steps, or ride the winch and rope car, especially during Thai Poosam.",
  hi:"पलनी भगवान मुरुगन के छह धामों — अरुपडै वीडु — में तीसरा है। कथा है कि दिव्य फल की प्रतियोगिता हारने के बाद बाल मुरुगन यहाँ आए, और इसी से स्थान का नाम पड़ा 'पळम् नी' — 'तुम ही फल हो'। माना जाता है कि दण्डायुधपाणि की प्रतिमा सिद्ध भोगर ने नौ खनिजों के मिश्रण 'नवपाषाण' से बनाई थी। श्रद्धालु सीढ़ियों से, या विंच और रोपवे से पहाड़ी पर चढ़ते हैं, विशेषकर थाई पूसम के अवसर पर।",
  te:"సుబ్రహ్మణ్య స్వామి ఆరు క్షేత్రాలైన అరుపడై వీడులలో పళని మూడవది. దివ్య ఫలం కోసం జరిగిన పోటీలో ఓడిన బాల మురుగన్ ఇక్కడికి వచ్చాడని, అందుకే 'పళం నీ' — 'నీవే ఫలం' అనే పేరు వచ్చిందని పురాణం. దండాయుధపాణి విగ్రహాన్ని సిద్ధుడు భోగర్ తొమ్మిది ఖనిజాల మిశ్రమమైన 'నవపాషాణం'తో తయారు చేశాడని విశ్వాసం. భక్తులు మెట్ల మార్గంలో లేదా వించ్, రోప్‌కార్ ద్వారా కొండ ఎక్కుతారు — ముఖ్యంగా తైపూసం సమయంలో.",
  ta:"முருகனின் ஆறுபடை வீடுகளில் பழனி மூன்றாவது படைவீடு. ஞானப்பழப் போட்டியில் தோற்ற பாலமுருகன் இங்கு வந்தார் என்றும், அதனால் 'பழம் நீ' என்ற பெயர் வந்தது என்றும் புராணம் கூறுகிறது. தண்டாயுதபாணி சிலை, சித்தர் போகரால் ஒன்பது கனிமங்களின் கலவையான நவபாஷாணத்தால் செய்யப்பட்டது என நம்பப்படுகிறது. பக்தர்கள் படிகள் வழியாகவோ, இழுவை ரயில், ரோப் கார் மூலமாகவோ மலையேறுகின்றனர் — குறிப்பாக தைப்பூசத்தின்போது."},
 fest:{en:"Thai Poosam, Panguni Uthiram",hi:"थाई पूसम, पंगुनी उत्तिरम",te:"తైపూసం, పంగుని ఉత్తిరం",ta:"தைப்பூசம், பங்குனி உத்திரம்"}},

{id:"vaishno",d:"Devi",r:"north",lat:33.0308,lng:74.9490,wiki:"Vaishno_Devi_Temple|Vaishno_Devi",era:{a:1},arch:"cave",best:[3,10],
 air:"Jammu (IXJ) · 50 km",rail:"SMVD Katra (SVDK) · 13 km",dress:"modest",site:"https://www.maavaishnodevi.org",g:["#CE93D8","#4A148C"],s:2,
 hours:[["00:00","24:00"]],sched:[["allday",""],["aarti","06:20 – 08:00"],["eveningAarti","18:20 – 20:00"]],
 name:{en:"Mata Vaishno Devi",hi:"माता वैष्णो देवी",te:"మాతా వైష్ణో దేవి",ta:"மாதா வைஷ்ணோ தேவி"},
 loc:{en:"Katra, Jammu & Kashmir",hi:"कटरा, जम्मू और कश्मीर",te:"కట్రా, జమ్మూ కాశ్మీర్",ta:"கட்ரா, ஜம்மு காஷ்மீர்"},
 desc:{en:"A revered cave shrine high in the Trikuta mountains, visited by millions every year.",hi:"त्रिकूट पर्वत पर स्थित पूज्य गुफा-मंदिर, जहाँ हर वर्ष लाखों श्रद्धालु आते हैं।",te:"త్రికూట పర్వతాలపై వెలసిన, ఏటా లక్షలాది భక్తులు దర్శించే పవిత్ర గుహాలయం.",ta:"திரிகூட மலைகளில் உயரத்தில் அமைந்த, ஆண்டுதோறும் லட்சக்கணக்கானோர் தரிசிக்கும் புனிதக் குகைக் கோயில்."},
 hist:{en:"The shrine sits at about 5,200 ft in the Trikuta hills, reached by a trek of roughly 12 km from Katra. Inside the holy cave, the Goddess is worshipped as three natural rock formations, the Pindies, representing Maha Kali, Maha Lakshmi and Maha Saraswati. Since 1986 the Shri Mata Vaishno Devi Shrine Board has managed the yatra, adding helicopter services and a battery-car route to Bhawan.",
  hi:"यह धाम त्रिकूट पर्वत पर लगभग 5,200 फ़ीट की ऊँचाई पर है, जहाँ कटरा से लगभग 12 किमी की चढ़ाई कर पहुँचा जाता है। पवित्र गुफा में माता तीन प्राकृतिक पिंडियों के रूप में पूजी जाती हैं, जो महाकाली, महालक्ष्मी और महासरस्वती का प्रतीक हैं। 1986 से श्री माता वैष्णो देवी श्राइन बोर्ड यात्रा का प्रबंधन करता है और हेलीकॉप्टर सेवा तथा भवन तक बैटरी-कार मार्ग जैसी सुविधाएँ जोड़ी गई हैं।",
  te:"ఈ క్షేత్రం త్రికూట పర్వతాలపై సుమారు 5,200 అడుగుల ఎత్తులో ఉంది; కట్రా నుంచి దాదాపు 12 కి.మీ. నడక ద్వారా చేరుకోవచ్చు. పవిత్ర గుహలో అమ్మవారు మహాకాళి, మహాలక్ష్మి, మహాసరస్వతులకు ప్రతీకలైన మూడు సహజ శిలా రూపాలు — పిండీలుగా పూజలందుకుంటారు. 1986 నుంచి శ్రీ మాతా వైష్ణో దేవి శ్రైన్ బోర్డ్ యాత్రను నిర్వహిస్తూ, హెలికాప్టర్ సేవలు మరియు భవన్ వరకు బ్యాటరీ కార్ మార్గం వంటి సౌకర్యాలు కల్పించింది.",
  ta:"இத்தலம் திரிகூட மலையில் சுமார் 5,200 அடி உயரத்தில் உள்ளது; கட்ராவிலிருந்து ஏறத்தாழ 12 கி.மீ. நடைப்பயணம் மூலம் அடையலாம். புனிதக் குகையில் அன்னை, மகாகாளி, மகாலட்சுமி, மகாசரஸ்வதியைக் குறிக்கும் மூன்று இயற்கைப் பாறை வடிவங்களான 'பிண்டிகள்' ஆக வழிபடப்படுகிறார். 1986 முதல் ஸ்ரீ மாதா வைஷ்ணோ தேவி ஆலய வாரியம் யாத்திரையை நிர்வகித்து, ஹெலிகாப்டர் சேவை, பவன் வரை பேட்டரி கார் பாதை போன்ற வசதிகளைச் சேர்த்துள்ளது."},
 fest:{en:"Chaitra & Sharad Navratri",hi:"चैत्र एवं शारदीय नवरात्रि",te:"చైత్ర & శరన్నవరాత్రులు",ta:"சைத்ர & சாரதா நவராத்திரி"}}
];
const byId = Object.fromEntries(TEMPLES.map(t=>[t.id,t]));

const FESTS = [
 {date:"2026-01-14",link:"tirupati",n:{en:"Makara Sankranti",hi:"मकर संक्रांति",te:"మకర సంక్రాంతి",ta:"மகர சங்கராந்தி"},p:{en:"Sabarimala Makaravilakku • Pongal celebrations",hi:"सबरीमला मकरविलक्कु • पोंगल उत्सव",te:"శబరిమల మకరజ్యోతి • సంక్రాంతి సంబరాలు",ta:"சபரிமலை மகரவிளக்கு • பொங்கல் கொண்டாட்டம்"}},
 {date:"2026-02-15",link:"kashi",n:{en:"Maha Shivaratri",hi:"महाशिवरात्रि",te:"మహా శివరాత్రి",ta:"மகா சிவராத்திரி"},p:{en:"Night-long vigil at all 12 Jyotirlingas",hi:"सभी 12 ज्योतिर्लिंगों पर रात्रि जागरण",te:"12 జ్యోతిర్లింగాలలో రాత్రంతా జాగరణ",ta:"12 ஜோதிர்லிங்கங்களிலும் இரவு முழுவதும் விழிப்பு"}},
 {date:"2026-07-16",link:"jagannath",n:{en:"Rath Yatra",hi:"रथ यात्रा",te:"రథయాత్ర",ta:"ரத யாத்திரை"},p:{en:"Lord Jagannath's chariot festival, Puri",hi:"पुरी में भगवान जगन्नाथ की रथ यात्रा",te:"పూరీలో జగన్నాథుని రథోత్సవం",ta:"பூரியில் ஜகந்நாதரின் தேர்த் திருவிழா"}},
 {date:"2026-09-14",link:"siddhivinayak",n:{en:"Ganesh Chaturthi",hi:"गणेश चतुर्थी",te:"వినాయక చవితి",ta:"விநாயகர் சதுர்த்தி"},p:{en:"10-day festival • Siddhivinayak & Ashtavinayak",hi:"10 दिवसीय उत्सव • सिद्धिविनायक व अष्टविनायक",te:"10 రోజుల ఉత్సవం • సిద్ధివినాయక & అష్టవినాయక",ta:"10 நாள் திருவிழா • சித்திவிநாயகர் & அஷ்டவிநாயகர்"}}
];

/* Fallback silhouettes (shown until/if photos load) */
const SIL = [
 `<svg class="sil pointer-events-none absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2" aria-hidden="true" viewBox="0 0 200 200"><g fill="rgba(40,5,10,.5)"><rect x="40" y="170" width="120" height="30"/><path d="M45 170 L52 145 H148 L155 170Z"/><path d="M55 145 L62 120 H138 L145 145Z"/><path d="M65 120 L72 95 H128 L135 120Z"/><path d="M75 95 L82 72 H118 L125 95Z"/><path d="M84 72 Q100 40 116 72Z"/></g></svg>`,
 `<svg class="sil pointer-events-none absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2" aria-hidden="true" viewBox="0 0 200 200"><g fill="rgba(20,5,20,.5)"><rect x="30" y="160" width="140" height="40"/><path d="M60 160 Q60 80 100 40 Q140 80 140 160Z"/><path d="M35 160 Q35 120 55 100 Q75 120 75 160Z"/><path d="M125 160 Q125 120 145 100 Q165 120 165 160Z"/><circle cx="100" cy="35" r="7"/></g></svg>`,
 `<svg class="sil pointer-events-none absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2" aria-hidden="true" viewBox="0 0 200 200"><g fill="rgba(40,5,10,.5)"><rect x="35" y="150" width="130" height="50"/><path d="M55 150 Q55 90 100 85 Q145 90 145 150Z"/><rect x="92" y="60" width="16" height="28"/><path d="M90 62 Q100 40 110 62Z"/><path d="M35 150 V120 L50 105 L65 120 V150Z"/><path d="M135 150 V120 L150 105 L165 120 V150Z"/></g></svg>`
];

/* Sacred temple groups & yatra circuits.
   total = temples in the traditional group; members = ids of those listed in TEMPLES. */
const GROUPS = [
 {id:"jyotirlinga",wiki:"Jyotirlinga",total:12,members:["kashi","somnath"],g:["#F3D98B","#B9792A"],n:{en:"12 Jyotirlingas",hi:"12 ज्योतिर्लिंग",te:"12 జ్యోతిర్లింగాలు",ta:"12 ஜோதிர்லிங்கங்கள்"}},
 {id:"divya",wiki:"Divya_Desam",total:108,members:["tirupati","jagannath"],g:["#F9C46B","#D9631E"],n:{en:"108 Divya Desams",hi:"108 दिव्य देशम",te:"108 దివ్య దేశాలు",ta:"108 திவ்ய தேசங்கள்"}},
 {id:"chardham",wiki:"Char_Dham",total:4,members:["jagannath"],g:["#9FC5E8","#3D6E9C"],n:{en:"Char Dham",hi:"चार धाम",te:"చార్ ధామ్",ta:"சார் தாம்"}},
 {id:"arupadai",wiki:"Arupadaiveedu",total:6,members:["palani"],g:["#F5993F","#8C2230"],n:{en:"Arupadai Veedu",hi:"अरुपदै वीडु",te:"ఆరుపడై వీడు",ta:"அறுபடை வீடுகள்"}},
 {id:"chola",wiki:"Great_Living_Chola_Temples",total:3,members:["brihadeeswarar"],g:["#E8C463","#94691B"],n:{en:"Great Living Chola Temples",hi:"महान जीवंत चोल मंदिर",te:"గొప్ప చోళ ఆలయాలు",ta:"சோழர் பெருங்கோயில்கள்"}},
 {id:"shakti",wiki:"Shakti_Peetha",total:51,members:[],g:["#F7A8B8","#8C2230"],n:{en:"Shakti Peethas",hi:"शक्तिपीठ",te:"శక్తి పీఠాలు",ta:"சக்தி பீடங்கள்"}},
 {id:"panchabhoota",wiki:"Pancha_Bhoota_Stalam",total:5,members:[],g:["#C8E6C9","#2E7D4F"],n:{en:"Pancha Bhoota Sthalams",hi:"पंचभूत स्थल",te:"పంచభూత స్థలాలు",ta:"பஞ்சபூதத் தலங்கள்"}},
 {id:"pancharama",wiki:"Amararama",total:5,members:[],g:["#FCD3A5","#B44A16"],n:{en:"Pancharama Kshetras",hi:"पंचाराम क्षेत्र",te:"పంచారామ క్షేత్రాలు",ta:"பஞ்சாராம க்ஷேத்திரங்கள்"}},
 {id:"panchkedar",wiki:"Panch_Kedar",total:5,members:[],g:["#B3D4F0","#35597A"],n:{en:"Panch Kedar",hi:"पंच केदार",te:"పంచ కేదారాలు",ta:"பஞ்ச கேதாரங்கள்"}},
 {id:"ashtavinayak",wiki:"Ashtavinayaka",total:8,members:[],g:["#FFB6C8","#A83A44"],n:{en:"Ashtavinayak",hi:"अष्टविनायक",te:"అష్టవినాయక",ta:"அஷ்டவிநாயகர்"}}
];
const groupById = Object.fromEntries(GROUPS.map(g=>[g.id,g]));
