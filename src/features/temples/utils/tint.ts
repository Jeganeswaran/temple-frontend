import type { CSSProperties } from "react";
import type { Tint } from "../types";

/** Inline custom properties consumed by the .tint-radial / .tint-linear classes */
export const tintStyle = ([from, to]: Tint) => ({ "--tint-from": from, "--tint-to": to }) as CSSProperties;
