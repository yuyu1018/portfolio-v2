import type { CollectionEntry } from "astro:content";
import { isExternal, url } from "./url";

export type Work = CollectionEntry<"works">;

/** 「\n」で区切った文を行の配列にする */
export const lines = (text: string) => text.split("\n");

/** 「/」から始まるとサイト内（ベースパスを付ける）、「https://」はそのまま */
export const workHref = (path: string) => (isExternal(path) ? path : url(path));

/** 別タブで開くリンクの属性 */
export const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

/** 01, 02 … */
export const no = (i: number) => String(i + 1).padStart(2, "0");

/** 「実案件 / サービスサイト」→「実案件 | サービスサイト」 */
export const meta = (eyebrow: string) => eyebrow.replace(/\s*\/\s*/g, " | ");

/** 一覧と同じ並び順の担当範囲 */
const scopeOrder = ["Planning", "Design", "Coding", "WordPress", "Direction"];
export const sortScope = (scope: string[]) => [...scope].sort((a, b) => scopeOrder.indexOf(a) - scopeOrder.indexOf(b));

/** 実績の分類の英語表記 */
export const kindLabel = (kind: Work["data"]["kind"]) => (kind === "client" ? "CLIENT WORK" : "ORIGINAL");
