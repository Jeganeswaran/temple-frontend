import type { Localized } from "@/i18n/types";
import type { Location } from "@/lib/panchang";

export interface City extends Location {
  id: string;
  name: Localized;
  /** Shown in its own <optgroup> */
  group: "india" | "world";
}

const city = (id: string, name: Localized, lat: number, lng: number, timeZone = "Asia/Kolkata", group: City["group"] = "india"): City => ({
  id,
  name,
  lat,
  lng,
  timeZone,
  group,
});

export const CITIES: readonly City[] = [
  city("hyderabad", { en: "Hyderabad", hi: "हैदराबाद", te: "హైదరాబాద్", ta: "ஹைதராபாத்" }, 17.385, 78.4867),
  city("chennai", { en: "Chennai", hi: "चेन्नई", te: "చెన్నై", ta: "சென்னை" }, 13.0827, 80.2707),
  city("bengaluru", { en: "Bengaluru", hi: "बेंगलुरु", te: "బెంగళూరు", ta: "பெங்களூரு" }, 12.9716, 77.5946),
  city("mumbai", { en: "Mumbai", hi: "मुंबई", te: "ముంబై", ta: "மும்பை" }, 19.076, 72.8777),
  city("delhi", { en: "New Delhi", hi: "नई दिल्ली", te: "న్యూఢిల్లీ", ta: "புது தில்லி" }, 28.6139, 77.209),
  city("kolkata", { en: "Kolkata", hi: "कोलकाता", te: "కోల్‌కతా", ta: "கொல்கத்தா" }, 22.5726, 88.3639),
  city("varanasi", { en: "Varanasi", hi: "वाराणसी", te: "వారణాసి", ta: "வாரணாசி" }, 25.3176, 82.9739),
  city("tirupati", { en: "Tirupati", hi: "तिरुपति", te: "తిరుపతి", ta: "திருப்பதி" }, 13.6288, 79.4192),
  city("vijayawada", { en: "Vijayawada", hi: "विजयवाड़ा", te: "విజయవాడ", ta: "விஜயவாடா" }, 16.5062, 80.648),
  city("visakhapatnam", { en: "Visakhapatnam", hi: "विशाखापत्तनम", te: "విశాఖపట్నం", ta: "விசாகப்பட்டினம்" }, 17.6868, 83.2185),
  city("madurai", { en: "Madurai", hi: "मदुरै", te: "మదురై", ta: "மதுரை" }, 9.9252, 78.1198),
  city("ahmedabad", { en: "Ahmedabad", hi: "अहमदाबाद", te: "అహ్మదాబాద్", ta: "அகமதாபாத்" }, 23.0225, 72.5714),
  city("pune", { en: "Pune", hi: "पुणे", te: "పుణె", ta: "புனே" }, 18.5204, 73.8567),
  city("singapore", { en: "Singapore", hi: "सिंगापुर", te: "సింగపూర్", ta: "சிங்கப்பூர்" }, 1.3521, 103.8198, "Asia/Singapore", "world"),
  city("dubai", { en: "Dubai", hi: "दुबई", te: "దుబాయ్", ta: "துபாய்" }, 25.2048, 55.2708, "Asia/Dubai", "world"),
  city("london", { en: "London", hi: "लंदन", te: "లండన్", ta: "லண்டன்" }, 51.5072, -0.1276, "Europe/London", "world"),
  city("new-york", { en: "New York", hi: "न्यूयॉर्क", te: "న్యూయార్క్", ta: "நியூயார்க்" }, 40.7128, -74.006, "America/New_York", "world"),
  city("toronto", { en: "Toronto", hi: "टोरंटो", te: "టొరంటో", ta: "டொராண்டோ" }, 43.6532, -79.3832, "America/Toronto", "world"),
  city("san-francisco", { en: "San Francisco", hi: "सैन फ्रांसिस्को", te: "శాన్ ఫ్రాన్సిస్కో", ta: "சான் பிரான்சிஸ்கோ" }, 37.7749, -122.4194, "America/Los_Angeles", "world"),
  city("sydney", { en: "Sydney", hi: "सिडनी", te: "సిడ్నీ", ta: "சிட்னி" }, -33.8688, 151.2093, "Australia/Sydney", "world"),
];

export const DEFAULT_CITY = CITIES[0]!;
