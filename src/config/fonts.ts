import localFont from "next/font/local";

/*
 * Self-hosted variable fonts (OFL, see src/assets/fonts/LICENSE-OFL.txt).
 * Each script is its own face with a unicode-range, so a Telugu page never downloads
 * Devanagari and vice versa. The CSS variables are composed into --font-sans /
 * --font-display in globals.css. next/font requires literal options, hence the repetition.
 */

export const jakartaLatin = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
});

export const jakartaLatinExt = localFont({
  src: "../assets/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta-ext",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

export const cormorantLatin = localFont({
  src: [
    { path: "../assets/fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "../assets/fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
});

export const cormorantLatinExt = localFont({
  src: [
    { path: "../assets/fonts/cormorant-garamond-latin-ext-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "../assets/fonts/cormorant-garamond-latin-ext-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant-ext",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

export const notoSansDevanagari = localFont({
  src: "../assets/fonts/noto-sans-devanagari-devanagari-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-noto-sans-deva",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A" }],
});

export const notoSerifDevanagari = localFont({
  src: "../assets/fonts/noto-serif-devanagari-devanagari-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-noto-serif-deva",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A" }],
});

export const notoSansTelugu = localFont({
  src: "../assets/fonts/noto-sans-telugu-telugu-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-noto-sans-telu",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0C00-0C7F, U+1CDA, U+1CF2, U+200C-200D, U+25CC" }],
});

export const notoSerifTelugu = localFont({
  src: "../assets/fonts/noto-serif-telugu-telugu-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-noto-serif-telu",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0C00-0C7F, U+1CDA, U+1CF2, U+200C-200D, U+25CC" }],
});

export const notoSansTamil = localFont({
  src: "../assets/fonts/noto-sans-tamil-tamil-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-noto-sans-taml",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC" }],
});

export const notoSerifTamil = localFont({
  src: "../assets/fonts/noto-serif-tamil-tamil-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-noto-serif-taml",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC" }],
});

/** All font CSS variables — applied to <html>. */
export const fontVariables = [
  jakartaLatin.variable,
  jakartaLatinExt.variable,
  cormorantLatin.variable,
  cormorantLatinExt.variable,
  notoSansDevanagari.variable,
  notoSerifDevanagari.variable,
  notoSansTelugu.variable,
  notoSerifTelugu.variable,
  notoSansTamil.variable,
  notoSerifTamil.variable,
].join(" ");
