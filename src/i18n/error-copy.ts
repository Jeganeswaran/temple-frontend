import type { Locale } from "./types";

/** Copy for the client-side error boundary (kept tiny so the full dictionary isn't shipped to the browser) */
export const ERROR_COPY: Readonly<Record<Locale, { title: string; body: string; retry: string; home: string }>> = {
  en: { title: "Something went wrong", body: "This page could not be loaded. Please try again.", retry: "Try again", home: "Back to home" },
  hi: { title: "कुछ गड़बड़ हो गई", body: "यह पृष्ठ लोड नहीं हो सका। कृपया पुनः प्रयास करें।", retry: "पुनः प्रयास करें", home: "मुखपृष्ठ पर लौटें" },
  te: { title: "ఏదో పొరపాటు జరిగింది", body: "ఈ పేజీని లోడ్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.", retry: "మళ్లీ ప్రయత్నించండి", home: "హోమ్‌కు తిరిగి వెళ్లండి" },
  ta: { title: "ஏதோ தவறு நடந்தது", body: "இந்தப் பக்கத்தை ஏற்ற முடியவில்லை. மீண்டும் முயலவும்.", retry: "மீண்டும் முயல்க", home: "முகப்புக்குத் திரும்பு" },
};
