import type { ImageMetadata } from "astro";
import udon from "../assets/images/about/about-udon.png";
import music from "../assets/images/about/about-music.png";
import game from "../assets/images/about/about-game.png";
import drawing from "../assets/images/about/about-tablet.png";
import figma from "../assets/images/skill/skill-figma.png";
import photoshop from "../assets/images/skill/skill-photoshop.svg";
import htmlCss from "../assets/images/skill/skill-html-css.png";
import javascript from "../assets/images/skill/skill-javascript.svg";
import wordpress from "../assets/images/skill/skill-wordpress.png";
import profileIllust from "../assets/images/about/about-profile.png";
import strengthDesign from "../assets/images/strength/strength-design.png";
import strengthCode from "../assets/images/strength/strength-code.png";
import strengthGrowth from "../assets/images/strength/strength-growth.png";

const siteName = "YUSEI WEB";

export const site = {
  name: siteName,
  role: "WEB DESIGNER & DEVELOPER",
  location: "KYOTO, JAPAN",
  tagline: "DESIGN & CODE WITH CURIOSITY.",
  title: `${siteName}｜京都のWebデザイナー・コーダー 湯田勇生`,
  description: "京都を拠点に活動する湯田勇生のポートフォリオです。Webサイトのデザイン、コーディング、WordPress構築、公開後の保守・改善まで。下層ページの制作や既存サイトの改修もご相談ください。",
  email: "yudayusei@gmail.com",
  // Formspreeの送信先URL。空にするとフォームは無効になり、メールでの問い合わせを案内する。
  formEndpoint: "https://formspree.io/f/mqpepynw",
};

/** セクションごとに背景色が切り替わる（旧デザインのセクションで使用） */
export type Theme = "ink" | "paper" | "yellow" | "blue" | "green";

/**
 * グローバルナビ。section はトップページ内の移動先のid。
 * SERVICEのセクションは新デザインで作る予定のため、それまでは既存のPRICEセクションへ移動する。
 */
export const navigation = [
  { label: "WORKS", section: "works" },
  { label: "STRENGTH", section: "strength" },
  { label: "SERVICE", section: "service" },
  { label: "ABOUT", section: "about" },
] as const;

/**
 * STRENGTHの3つの強み。tone はイラストの背面の図形の色（黄・青・赤の原色）。
 * イラストは src/assets/images/strength/ にある正方形・背景透明のPNG。
 */
export const strengths: ReadonlyArray<{
  en: string;
  title: string;
  body: string;
  tone: "yellow" | "blue" | "red";
  illust: ImageMetadata;
}> = [
  {
    en: "DESIGN TO CODE",
    title: "デザインの意図を、実装まで。",
    body: "スマホで見たときに、写真のどこを残すか。見出しをどこで折り返すか。デザインの意図をくみ取り、画面幅に合わせて細かな見え方まで調整します。",
    tone: "yellow",
    illust: strengthDesign,
  },
  {
    en: "EASY TO UPDATE",
    title: "更新する人の目線でつくる。",
    body: "WordPressでサイトをつくる前に、誰が、どこを、どのくらいの頻度で更新するかを伺います。たとえば料金や日付は、ページ全体を編集せずに書き換えられるよう、専用の入力欄を設けます。",
    tone: "blue",
    illust: strengthCode,
  },
  {
    en: "ONGOING IMPROVEMENT",
    title: "公開後も、数字を見て改善。",
    body: "宿泊施設のサイトでは、客室ページの改修前後で、予約画面へ進んだ回数を比較しました。公開後もアクセス解析をもとに、次に見直す箇所をご提案します。",
    tone: "red",
    illust: strengthGrowth,
  },
];

/** ABOUTのスタッフ証に載せるプロフィール */
export const profile = {
  illust: profileIllust,
  nameEn: "YUSEI YUDA",
  nameJa: "湯田 勇生",
  role: site.role,
  /** 自己紹介。1つの文字列が1段落 */
  body: [
    "京都を拠点に、Web制作会社で働きながら、個人でもサイトの制作と運用をお手伝いしています。",
    "得意なのはコーディングです。制作会社では下層ページの制作や既存サイトの改修を担当。個人では、宿泊施設のWebサイトに2年以上携わり、公開後も客室ページや予約までの流れを見直してきました。",
  ],
  facts: [
    { label: "BASE", value: "京都府京都市" },
    { label: "EXPERIENCE", value: "Web制作の実務経験 約3年" },
    { label: "SKILLS", value: "HTML / CSS / JavaScript / PHP / WordPress" },
    { label: "TOOLS", value: "Figma / VS Code" },
  ],
} as const;

export const likes: ReadonlyArray<{ id: string; label: string; image: ImageMetadata; text: string }> = [
  { id: "udon", label: "UDON", image: udon, text: "食べ物の中でうどんが一番好きで、特に肉うどんが超大好きです。" },
  {
    id: "music",
    label: "MUSIC",
    image: music,
    text: "作業中や移動中によく音楽を聴きます。カラオケにもよく行きます。歌うのも聴くのもどっちも好きです。",
  },
  {
    id: "game",
    label: "GAME",
    image: game,
    text: "最近はRPGやシミュレーションゲームをよくやっています。のんびりできるゲームが好きになってきました。",
  },
  {
    id: "drawing",
    label: "DRAWING",
    image: drawing,
    text: "小さい頃から絵を描くのが好きで、白い紙とペンが目の前にあるとつい描いてしまいます。",
  },
];

export const skillGroups: ReadonlyArray<{
  id: string;
  label: string;
  items: ReadonlyArray<{ name: string; icon: ImageMetadata; text: string }>;
}> = [
  {
    id: "design",
    label: "DESIGN",
    items: [
      { name: "Figma", icon: figma, text: "ワイヤーフレームの作成から、Webサイトのデザイン制作まで対応できます。" },
      {
        name: "Photoshop",
        icon: photoshop,
        text: "画像の補正・切り抜き・加工など、Web制作に必要な基本的な画像編集ができます。",
      },
    ],
  },
  {
    id: "coding",
    label: "CODING",
    items: [
      {
        name: "HTML / CSS",
        icon: htmlCss,
        text: "レスポンシブ対応を含むWebサイトのコーディングができます。Flexbox・Grid・clamp関数・CSS変数を使用した実装経験があります。",
      },
      {
        name: "JavaScript",
        icon: javascript,
        text: "スライダー・モーダル・ハンバーガーメニュー・タブ切り替えなど、Webサイトで使用する基本的な動きの実装・調整ができます。",
      },
      {
        name: "WordPress",
        icon: wordpress,
        text: "オリジナルテーマの構築や、カスタム投稿タイプ・ACFを使用した更新しやすいサイトの実装経験があります。",
      },
    ],
  },
];

// SERVICE：制作会社からの依頼を想定した、工程ごとの対応内容（4つ）
// icon はカードに出すアイコン（pen=ペン、code=</>、gear=ブラウザと歯車、wrench=レンチ）
export const services: ReadonlyArray<{ en: string; name: string; text: string; icon: "pen" | "code" | "gear" | "wrench" }> = [
  { en: "DESIGN", name: "ディレクション・デザイン", text: "誰に何を伝えたいかを伺い、WebサイトやLPの構成を組み立て、デザインします。", icon: "pen" },
  { en: "CODING", name: "コーディング", text: "Figmaなどのデザインをもとに、スマホでのレイアウトやスクロールに合わせた動きも実装します。", icon: "code" },
  { en: "WORDPRESS", name: "WordPress構築", text: "オリジナルテーマの制作や、既存サイトへの投稿機能・入力項目の追加に対応します。", icon: "gear" },
  { en: "MAINTENANCE", name: "保守・運用", text: "文章や写真の更新に加え、アクセス解析をもとに、予約やお問い合わせまでの流れを見直します。", icon: "wrench" },
];

/**
 * お問い合わせページの内容。
 * reply … 返信の目安。types … フォームの「ご相談の種類」（SERVICEの4項目＋その他）。
 * flow … ご依頼の流れ。icon はイラスト（envelope=封筒 / plane=紙飛行機 / talk=吹き出しと書類 / laptop=ノートPC。絵は contact/FlowIcon.astro）
 */
const reply = "2営業日以内";
export const inquiry: {
  reply: string;
  types: string[];
  flow: ReadonlyArray<{ title: string; text: string; icon: "envelope" | "plane" | "talk" | "laptop" }>;
} = {
  reply,
  types: [...services.map((item) => item.name), "その他"],
  flow: [
    { title: "お問い合わせ", text: "フォームかメールで、ご希望やお困りのことをお知らせください。", icon: "envelope" },
    { title: "ご返信", text: "内容を確認し、対応の可否や確認したい点をメールでお送りします。", icon: "plane" },
    { title: "ご相談・お見積もり", text: "詳しいご要望を伺い、作業範囲と費用、スケジュールをご提示します。", icon: "talk" },
    { title: "制作開始", text: "お見積もりと進め方にご同意いただいたら、制作を始めます。", icon: "laptop" },
  ],
};

// 料金（旧デザインのPRICEで使っていたもの。今はトップに出していない）。
// 料金・対応範囲は仮の内容です。正式なプランが決まり次第差し替えてください。
export const prices = [
  {
    category: "WEB SITE",
    name: "Webサイト制作",
    amount: "200,000",
    unit: "円〜",
    text: "会社やお店のことを、複数のページで分かりやすく紹介するサイト。",
    scopes: ["想定範囲：5ページ程度／デザイン・コーディング・スマホ対応", "対応技術：HTML / CSS / JavaScript、WordPress、EmDash"],
  },
  {
    category: "LANDING PAGE",
    name: "LP制作",
    amount: "100,000",
    unit: "円〜",
    text: "サービスや商品の魅力を、1ページにまとめて伝えるサイト。",
    scopes: ["想定範囲：1ページ／デザイン・コーディング・スマホ対応"],
  },
  {
    category: "MAINTENANCE",
    name: "保守・管理",
    amount: "10,000",
    unit: "円／月",
    text: "公開後もサイトを使い続けられるよう、日々の運用をサポート。",
    scopes: ["想定範囲：定期的な表示確認・軽微な修正／対応内容は個別にご相談"],
  },
  {
    category: "UPDATE & SUPPORT",
    name: "修正・更新",
    amount: "5,000",
    unit: "円〜",
    text: "テキストや画像の差し替えなど、今あるサイトの小さな修正。",
    scopes: ["想定範囲：既存ページの部分的な修正・表示調整"],
  },
];

export const marquee = ["DESIGN", "CODING", "WORDPRESS", "RESPONSIVE", "FIGMA", "JAVASCRIPT"];
