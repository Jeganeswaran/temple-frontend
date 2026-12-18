/* Generated from the legacy static site (legacy/assets/js). Edit freely — this is now the source of truth. */
import type { Region, RegionId } from "../types";

export const REGIONS: Readonly<Record<RegionId, Region>> = {
  south: {
    label: { en: "South India", hi: "दक्षिण भारत", te: "దక్షిణ భారతదేశం", ta: "தென்னிந்தியா" },
    representativeTempleId: "meenakshi",
  },
  north: {
    label: { en: "North India", hi: "उत्तर भारत", te: "ఉత్తర భారతదేశం", ta: "வட இந்தியா" },
    representativeTempleId: "kashi",
  },
  east: {
    label: { en: "East India", hi: "पूर्वी भारत", te: "తూర్పు భారతదేశం", ta: "கிழக்கு இந்தியா" },
    representativeTempleId: "jagannath",
  },
  west: {
    label: { en: "West India", hi: "पश्चिमी भारत", te: "పశ్చిమ భారతదేశం", ta: "மேற்கு இந்தியா" },
    representativeTempleId: "somnath",
  },
};
