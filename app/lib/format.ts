import type { Lang } from "~/content/copy";

/** Groups an integer by thousands, the same on the server and in the browser. */
export const thousands = (value: number, lang: Lang) => String(value).replace(/\B(?=(\d{3})+$)/g, lang === "en" ? "," : ".");
