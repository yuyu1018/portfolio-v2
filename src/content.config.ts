import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 実績1件 = src/content/works/〇〇.yaml の1ファイル。ファイル名がURL（works/〇〇.html）になる。
const works = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/works" }),
  schema: ({ image }) =>
    z.object({
      /** 一覧での並び順（小さいほど前） */
      order: z.number(),
      /** 一覧の絞り込み：client = 実案件（Client Work）、original = 自主制作（Original） */
      kind: z.enum(["client", "original"]),
      /** true にすると一覧のサムネイルに「NEW」を付ける */
      isNew: z.boolean().default(false),
      /** 一覧・詳細・前後リンクに表示する実績名 */
      title: z.string(),
      /** 検索結果・SNS用のタイトル（サイト名は共通レイアウトで付ける） */
      seoTitle: z.string(),
      /** 一覧カードの分類（英字） */
      category: z.string(),
      /** 詳細ページの見出し上の分類 */
      eyebrow: z.string(),
      /** 検索結果・SNS用の説明文 */
      description: z.string(),
      /** ページのアクセントカラー */
      accent: z.enum(["yellow", "blue", "green", "red"]),
      thumbnail: image(),
      thumbnailAlt: z.string(),
      previewAlt: z.string(),
      /**
       * 一覧カードに出す担当範囲（タグ）。決まった言葉から選ぶ。並び順はここに書いた順にそろえて表示する
       *   Planning＝情報設計 / Design＝デザイン / Coding＝コーディング / WordPress＝WordPressのテーマ制作 / Direction＝クライアント対応・進行
       * 詳細ページの「担当範囲」は facts に日本語で書く
       */
      scope: z.array(z.enum(["Planning", "Design", "Coding", "WordPress", "Direction"])).min(1),
      /** 一覧カードに並べる使用技術 */
      tech: z.array(z.string()),
      /** 改行は「\n」で指定 */
      lead: z.string(),
      copy: z.string(),
      facts: z.array(
        z.object({
          label: z.string(),
          /** 配列にすると「 / 」区切りで、項目の途中では改行しない */
          value: z.union([z.string(), z.array(z.string())]).optional(),
          /** 「/」から始まるとサイト内、「https://」から始まると外部リンク */
          href: z.string().optional(),
          linkText: z.string().optional(),
          en: z.boolean().optional(),
        }),
      ),
      points: z
        .array(
          z.object({
            title: z.string(),
            body: z.string(),
          }),
        )
        .length(3),
      /**
       * 追加の画像（任意）。device: pc＝ブラウザの枠、sp＝スマホの枠に入れて並べる。
       * caption は画像の下に出す短い説明（例：「施工事例の一覧ページ」）
       */
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
            device: z.enum(["pc", "sp"]).default("pc"),
          }),
        )
        .default([]),
      live: z.object({
        label: z.string(),
        href: z.string(),
      }),
    }),
});

export const collections = { works };
