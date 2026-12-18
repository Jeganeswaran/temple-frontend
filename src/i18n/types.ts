export type Locale = "en" | "hi" | "te" | "ta";

/** A string translated into every supported locale. */
export type Localized = Readonly<Record<Locale, string>>;

/** A list translated into every supported locale. */
export type LocalizedList = Readonly<Record<Locale, readonly string[]>>;
