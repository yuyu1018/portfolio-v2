// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// GitHub Pagesの「ユーザー名.github.io/リポジトリ名/」で公開する前提。
// 独自ドメインやルートで公開する場合は、BASE_PATH=/ を指定してビルドする。
const base = process.env.BASE_PATH ?? "/portfolio-v2";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://yuyu1018.github.io",
  base,
  // 公開パス末尾のスラッシュはどちらの形式でも受け付ける。
  trailingSlash: "ignore",
  build: {
    // 旧サイトと同じ「works/〇〇.html」のURLを保つ。
    format: "file",
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter Tight",
      cssVariable: "--font-grotesk",
      weights: [700, 800, 900],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Fredoka",
      cssVariable: "--font-en",
      weights: [500, 600, 700],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Noto Sans JP",
      cssVariable: "--font-ja",
      weights: [400, 500, 700, 900],
      fallbacks: ["sans-serif"],
    },
  ],
});
