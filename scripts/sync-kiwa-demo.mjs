import { cp, mkdir, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// 木和工務店の制作フォルダから、配信用ファイル（dist）だけを同期する。
// ビルド・公開時には同期元フォルダは不要。
const source = new URL("../../06_木和工務店（架空）/dist/", import.meta.url);
const destination = new URL("../public/demos/kiwa-komuten/", import.meta.url);
const pages = [
  "index.html",
  "philosophy.html",
  "works.html",
  "work-natural.html",
  "news.html",
  "news-open-house.html",
  "events.html",
  "event-open-house.html",
  "event-consultation.html",
];

for (const page of pages) {
  const file = await stat(new URL(page, source)).catch(() => null);
  if (!file?.isFile()) throw new Error(`デモのページが見つかりません: ${page}`);
}

await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(source, destination, {
  recursive: true,
  filter: (path) => !path.endsWith(".DS_Store"),
});
console.log(`木和工務店のデモ${pages.length}ページを同期しました: ${fileURLToPath(destination)}`);
