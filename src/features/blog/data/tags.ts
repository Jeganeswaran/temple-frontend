import type { BlogTag, BlogTagId } from "../types";

/** Display order of the topic filter on /blog */
export const BLOG_TAGS: Readonly<Record<BlogTagId, BlogTag>> = {
  "pilgrimage-guide": { icon: "🧭", label: { en: "Pilgrimage Guide", hi: "तीर्थ यात्रा गाइड", te: "తీర్థయాత్ర గైడ్", ta: "யாத்திரை வழிகாட்டி" } },
  festivals: { icon: "🪔", label: { en: "Festivals", hi: "त्योहार", te: "పండుగలు", ta: "திருவிழாக்கள்" } },
  architecture: { icon: "🛕", label: { en: "Architecture", hi: "वास्तुकला", te: "వాస్తుశిల్పం", ta: "கட்டடக்கலை" } },
  history: { icon: "📜", label: { en: "History", hi: "इतिहास", te: "చరిత్ర", ta: "வரலாறு" } },
  etiquette: { icon: "🙏", label: { en: "Temple Etiquette", hi: "मंदिर शिष्टाचार", te: "ఆలయ మర్యాదలు", ta: "கோயில் நடைமுறைகள்" } },
  shiva: { icon: "🔱", label: { en: "Shiva", hi: "शिव", te: "శివుడు", ta: "சிவன்" } },
  vishnu: { icon: "🪷", label: { en: "Vishnu", hi: "विष्णु", te: "విష్ణువు", ta: "விஷ்ணு" } },
  devi: { icon: "🌺", label: { en: "Devi", hi: "देवी", te: "దేవి", ta: "தேவி" } },
  ganesha: { icon: "🐘", label: { en: "Ganesha", hi: "गणेश", te: "గణేశుడు", ta: "விநாயகர்" } },
  murugan: { icon: "🦚", label: { en: "Murugan", hi: "मुरुगन", te: "మురుగన్", ta: "முருகன்" } },
  "south-india": { icon: "🌴", label: { en: "South India", hi: "दक्षिण भारत", te: "దక్షిణ భారతదేశం", ta: "தென்னிந்தியா" } },
  "north-india": { icon: "🏔️", label: { en: "North India", hi: "उत्तर भारत", te: "ఉత్తర భారతదేశం", ta: "வட இந்தியா" } },
  "east-india": { icon: "🌅", label: { en: "East India", hi: "पूर्व भारत", te: "తూర్పు భారతదేశం", ta: "கிழக்கு இந்தியா" } },
  "west-india": { icon: "🌊", label: { en: "West India", hi: "पश्चिम भारत", te: "పశ్చిమ భారతదేశం", ta: "மேற்கு இந்தியா" } },
};
