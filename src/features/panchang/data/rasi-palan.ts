import type { Localized } from "@/i18n/types";

/** Zodiac glyphs for Mesha … Meena, used as the rasi picker icons */
export const RASHI_GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"] as const;

export type Outlook = "good" | "mixed" | "care";

/**
 * Chandra gochara: the Moon's transit house counted from one's janma rasi (1 = same sign).
 * Classical rule — 1, 3, 6, 7, 10, 11 favourable; 2, 5, 9 mixed; 4, 8, 12 adverse (8 = Chandrashtamam).
 */
export const GOCHARA: ReadonlyArray<{ outlook: Outlook; text: Localized }> = [
  {
    outlook: "good",
    text: {
      en: "The Moon is in your own sign — a fresh, confident day. Good for new beginnings and for taking care of yourself.",
      hi: "चंद्रमा आपकी ही राशि में है — ताज़गी और आत्मविश्वास भरा दिन। नई शुरुआत और अपनी देखभाल के लिए अच्छा।",
      te: "చంద్రుడు మీ రాశిలోనే ఉన్నాడు — ఉత్సాహం, ఆత్మవిశ్వాసం నిండిన రోజు. కొత్త ప్రారంభాలకు, స్వీయ సంరక్షణకు మంచిది.",
      ta: "சந்திரன் உங்கள் ராசியிலேயே — புத்துணர்ச்சியும் தன்னம்பிக்கையும் நிறைந்த நாள். புதிய தொடக்கங்களுக்கும் உடல் நலனுக்கும் நல்லது.",
    },
  },
  {
    outlook: "mixed",
    text: {
      en: "Attention turns to family and money. Speak gently and avoid impulsive spending.",
      hi: "परिवार और धन पर ध्यान रहेगा। मधुर बोलें और जल्दबाज़ी में खर्च से बचें।",
      te: "కుటుంబం, ధనం విషయాలపై దృష్టి. మృదువుగా మాట్లాడండి, ఆవేశంతో ఖర్చు చేయకండి.",
      ta: "குடும்பம், பணம் சார்ந்த விஷயங்களில் கவனம். இனிமையாகப் பேசுங்கள், அவசரச் செலவுகளைத் தவிர்க்கவும்.",
    },
  },
  {
    outlook: "good",
    text: {
      en: "Energy and courage run high. Good for short trips, time with siblings and finishing pending work.",
      hi: "ऊर्जा और साहस बढ़ा रहेगा। छोटी यात्राओं, भाई-बहनों के साथ समय और अधूरे काम पूरे करने के लिए अच्छा।",
      te: "ఉత్సాహం, ధైర్యం ఎక్కువగా ఉంటాయి. చిన్న ప్రయాణాలకు, తోబుట్టువులతో గడపడానికి, పెండింగ్ పనులు పూర్తి చేయడానికి మంచిది.",
      ta: "ஆற்றலும் துணிவும் அதிகம். சிறு பயணங்கள், உடன்பிறந்தோருடன் நேரம், நிலுவைப் பணிகளை முடிக்க நல்லது.",
    },
  },
  {
    outlook: "care",
    text: {
      en: "The mind may feel restless. Keep plans simple and look after your health and comfort at home.",
      hi: "मन अशांत रह सकता है। योजनाएँ सरल रखें, स्वास्थ्य और घर के सुख का ध्यान रखें।",
      te: "మనసు అశాంతిగా ఉండవచ్చు. ప్రణాళికలు సరళంగా ఉంచండి, ఆరోగ్యం, ఇంటి సౌకర్యంపై శ్రద్ధ వహించండి.",
      ta: "மனம் அமைதியின்றி இருக்கலாம். திட்டங்களை எளிமையாக வைத்து, உடல்நலம் மற்றும் வீட்டு வசதியில் கவனம் செலுத்துங்கள்.",
    },
  },
  {
    outlook: "mixed",
    text: {
      en: "A mixed day. Think twice before investing; children and creative work need patience.",
      hi: "मिला-जुला दिन। निवेश से पहले सोच-विचार करें; संतान और रचनात्मक कार्यों में धैर्य रखें।",
      te: "మిశ్రమ ఫలితాల రోజు. పెట్టుబడికి ముందు ఆలోచించండి; పిల్లలు, సృజనాత్మక పనుల విషయంలో ఓపిక అవసరం.",
      ta: "கலவையான நாள். முதலீட்டுக்கு முன் யோசியுங்கள்; பிள்ளைகள் மற்றும் படைப்புப் பணிகளில் பொறுமை தேவை.",
    },
  },
  {
    outlook: "good",
    text: {
      en: "You overcome obstacles. Good for health routines, clearing dues and competition.",
      hi: "बाधाओं पर विजय मिलेगी। स्वास्थ्य दिनचर्या, ऋण चुकाने और प्रतियोगिता के लिए अच्छा।",
      te: "అడ్డంకులను అధిగమిస్తారు. ఆరోగ్య నియమాలకు, బాకీలు తీర్చడానికి, పోటీలకు మంచిది.",
      ta: "தடைகளை வெல்வீர்கள். உடல்நலப் பழக்கங்கள், கடன் தீர்த்தல், போட்டிகளுக்கு நல்லது.",
    },
  },
  {
    outlook: "good",
    text: {
      en: "Pleasant for partnerships, marriage matters and meeting people.",
      hi: "साझेदारी, विवाह संबंधी बातों और लोगों से मिलने के लिए सुखद।",
      te: "భాగస్వామ్యాలకు, వివాహ విషయాలకు, ఇతరులను కలవడానికి అనుకూలం.",
      ta: "கூட்டாண்மை, திருமண விஷயங்கள், மனிதர்களைச் சந்திப்பதற்கு இனிமையான நாள்.",
    },
  },
  {
    outlook: "care",
    text: {
      en: "Chandrashtamam — avoid big decisions, long journeys and arguments. A good day for prayer and rest.",
      hi: "चंद्राष्टम — बड़े निर्णय, लंबी यात्रा और विवाद से बचें। प्रार्थना और विश्राम के लिए अच्छा दिन।",
      te: "చంద్రాష్టమం — పెద్ద నిర్ణయాలు, దూర ప్రయాణాలు, వాదనలు వద్దు. ప్రార్థన, విశ్రాంతికి మంచి రోజు.",
      ta: "சந்திராஷ்டமம் — பெரிய முடிவுகள், நீண்ட பயணங்கள், வாக்குவாதங்களைத் தவிர்க்கவும். பிரார்த்தனை, ஓய்வுக்கு ஏற்ற நாள்.",
    },
  },
  {
    outlook: "mixed",
    text: {
      en: "Lean on faith and the advice of elders. Good for temple visits; long-distance plans may see delays.",
      hi: "आस्था और बड़ों की सलाह पर भरोसा रखें। मंदिर दर्शन के लिए अच्छा; दूर की योजनाओं में देरी संभव।",
      te: "భక్తి, పెద్దల సలహాపై ఆధారపడండి. ఆలయ దర్శనానికి మంచిది; దూర ప్రణాళికల్లో ఆలస్యం కావచ్చు.",
      ta: "நம்பிக்கையும் பெரியோர் அறிவுரையும் துணை. கோயில் தரிசனத்திற்கு நல்லது; தொலைதூரத் திட்டங்களில் தாமதம் வரலாம்.",
    },
  },
  {
    outlook: "good",
    text: {
      en: "Work goes smoothly and recognition is likely. Good for official matters.",
      hi: "कार्य सुचारु रूप से चलेगा, सम्मान मिलने की संभावना। सरकारी कामों के लिए अच्छा।",
      te: "పనులు సజావుగా సాగుతాయి, గుర్తింపు లభించే అవకాశం. అధికారిక పనులకు మంచిది.",
      ta: "வேலை சீராக நடக்கும், அங்கீகாரம் கிடைக்க வாய்ப்பு. அலுவல் விஷயங்களுக்கு நல்லது.",
    },
  },
  {
    outlook: "good",
    text: {
      en: "Gains and good news. A fine day to meet friends and see wishes fulfilled.",
      hi: "लाभ और शुभ समाचार। मित्रों से मिलने और इच्छाएँ पूरी होने का अच्छा दिन।",
      te: "లాభాలు, శుభవార్తలు. స్నేహితులను కలవడానికి, కోరికలు నెరవేరడానికి మంచి రోజు.",
      ta: "லாபமும் நல்ல செய்தியும். நண்பர்களைச் சந்திக்கவும் விருப்பங்கள் நிறைவேறவும் ஏற்ற நாள்.",
    },
  },
  {
    outlook: "care",
    text: {
      en: "Expenses and tiredness are possible. Keep spending in check and get enough rest.",
      hi: "खर्च और थकान संभव। खर्च पर नियंत्रण रखें और पर्याप्त विश्राम करें।",
      te: "ఖర్చులు, అలసట ఉండవచ్చు. ఖర్చులను అదుపులో ఉంచి, తగినంత విశ్రాంతి తీసుకోండి.",
      ta: "செலவும் சோர்வும் வரலாம். செலவைக் கட்டுப்படுத்தி, போதுமான ஓய்வு எடுங்கள்.",
    },
  },
];

/** House (1–12) of the Moon counted from `rasi` */
export const gocharaHouse = (moonRashi: number, rasi: number) => ((moonRashi - rasi + 12) % 12) + 1;
