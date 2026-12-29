# YUSEI WEB Portfolio v2

デザインとコーディングの実績を紹介するポートフォリオサイトです。`../02_ポートフォリオ`（Vite版）の内容を引き継ぎ、Astroで作り直しました。

## 使用技術

- Astro 7（静的サイト生成）
- HTML / CSS / TypeScript
- フォントはビルド時にGoogle Fontsから取得して同梱（Inter Tight / Noto Sans JP、旧デザイン部分はFredoka）
- BudouX（日本語の文節区切り。スマホでの改行位置に使用）

## 開発

```sh
npm install
npm run dev      # http://localhost:4321/portfolio-v2/
npm run check    # 型チェック
npm run build    # dist/ に出力
npm run preview  # ビルド結果を確認
```

## フォルダ構成

```
src/
  pages/            ページ（index / contact / 404 / works/[slug]）
  content/works/    実績データ（1件 = 1ファイル）
  content.config.ts 実績データの項目定義
  data/site.ts      サイト名・強み・サービス・好きなもの・スキル・料金・フォーム送信先
  components/       ヘッダー・フッター・実績カード・トップの各セクション
  scripts/          ナビ・タブ・表示アニメーション・背景色の切り替え・フォーム送信
  styles/global.css 色・余白などの共通設定
  assets/images/    画像（ビルド時にWebPへ変換・リサイズ）
public/
  demos/kiwa-komuten/  木和工務店のデモサイト（そのまま配信）
```

## 実績を追加する

1. サムネイル画像を `src/assets/images/works/` に置く（横3:縦2がおすすめ）。
2. `src/content/works/` に既存のファイルをコピーして、新しい `〇〇.yaml` を作る。
3. ファイル名がURLになります（例：`new-site.yaml` → `works/new-site.html`）。
4. `order` の小さい順に一覧へ並びます。

必要な項目は `src/content.config.ts` に定義しています。足りない項目や間違いがあると、`npm run build` がエラーで知らせます。

- 見出しの改行は `\n` で指定します（例：`"運営も、清掃も。\nサービスを伝えるWebサイト。"`）。
- `kind` は `client`（実案件）か `original`（自主制作）で、TOPのWORKSの絞り込みタブに使います。
- `isNew: true` にすると、サムネイルに「NEW」の丸が付きます。
- `scope` は一覧カードと詳細のタイトル下に、記載した順で表示する担当範囲のタグです。`Planning`（情報設計）/ `Design` / `Coding` / `WordPress`（テーマ制作）/ `Direction`（クライアント対応・進行）から選びます。詳細ページの「担当範囲」は `facts` に日本語で書きます。
- `title` は一覧・詳細・前後リンクに使います。検索結果用のタイトルは `seoTitle` に書きます。
- `facts` のうち `href` のある行（サイトへのリンク）は、実績ページの概要の表には出しません。サイトへのリンクは、概要の説明の下の「サイトを見る」ボタン（`live` の `label` と `href`）に出ます。
- `gallery` に書いた画像は、実績ページの「SCREENS」に並びます。`device: pc` はブラウザの枠で2列、`device: sp` はスマホの枠で横に並びます。PC・スマホそれぞれ画像がまだない時は、縞模様の仮の枠（PCは2つ、スマホは3つ）が出ます。画像は `src/assets/images/works/実績のファイル名/` に置いています（今ある3件は、公開サイトをPC 1440×900・スマホ 390×823（2倍の解像度）で撮ったもの。スマホの枠は縦横9:19なので、この比率で撮るとちょうど収まります）。

```yaml
gallery:
  - image: ../../assets/images/works/kiwa-komuten/pc-works.jpg
    alt: 施工事例の一覧ページ
    caption: 施工事例の一覧ページ
  - image: ../../assets/images/works/kiwa-komuten/sp-top.jpg
    alt: スマホで見たトップページ
    device: sp
```

### 実績ページの作り

`src/pages/works/[slug].astro` が、実績のデータから1件ずつページを作ります。中身は `src/components/works/` にあります。

- `WorkDetail.astro` … ページ全体。上に実績名と、ブラウザの枠に入れたサイトの画像。その下に OVERVIEW（概要とサイトを見るボタン、黒いタブ「DATA」のフォルダに入れた表）、POINT（黄・青・赤のタブのフォルダ）。フォルダは右下に黒い影を落とし、本体の上から白い紙とタブと同じ色の紙が少しのぞく形で立体感を出しています、SCREENS、前後の実績へのリンク（丸い矢印ボタンの控えめなページネーション。真ん中にグリッドアイコン付きの「ALL WORKS」。前後はループし、最初の実績の前は最後の実績、最後の実績の次は最初の実績）
- `BrowserFrame.astro` / `PhoneFrame.astro` … ブラウザ・スマホの枠
- `WorkFacts.astro` … 概要の表（ABOUTと同じ黒いラベル）
- `WorkScreens.astro` … 追加の画像（gallery）
- `WorkPager.astro` / `WorkBack.astro` … 前後の実績へのリンク・実績一覧へ戻るリンク（`GridIcon.astro` は「ALL WORKS」のアイコン）
- `facts` の `href` は、`/` から始めるとサイト内、`https://` から始めると外部リンクになります。

## 料金・文章の変更

トップページの「強み（STRENGTH）」「サービス（SERVICE）」「好きなもの」「スキル」「料金」は `src/data/site.ts` にまとめています。STRENGTHは左右分割で、左のイラストと原色の図形（丸→四角→三角）が、右の強みを読み進めるたびに切り替わります。強みのイラスト（`illust`）は `src/assets/images/strength/` にある正方形・背景透明のPNGで、図形と同じ大きさで重ねています（01＝画像をはめこむ絵、02＝ブラウザの歯車をスパナで直す絵、03＝矢印を持ち上げる絵）。SERVICEは工程ごとの4項目（`services`）で、料金は載せていません。カードはフォルダ型（色のタブに英語名、黒枠の本体にアイコンとサービス名）で、実績詳細のフォルダと同じく右下に黒い影を落とし、本体の上から中の紙がのぞきます。見出しの下にリード文（「はじめてのサイト制作も、今あるサイトの見直しも。」、文言は `Service.astro` に直接書いています）、カードの下の真ん中にカメレオンが乗った相談ボタン（`service/ServiceCta.astro`）を置いています。アイコンはFVの絵と同じ「太い黒線＋タブの色の塗り」で、`icon`（pen=鉛筆と曲線 / code=PCとカーソル / gear=「</>」が出たブラウザと大小2つの歯車 / wrench=スパナとドライバー）で選びます。絵は `src/components/home/service/ServiceIcon.astro` にSVGで描いています。スマホでは横スクロールになります。料金（`prices`）は旧サイトと同じく仮の内容で、今はトップに出していません。

## スマホでの改行

スマホ（767px以下）では、見出しとキャッチコピーだけ、日本語を文節の途中で改行しないようにしています。本文はふつうに折り返します。

- ビルドの時に `src/middleware.ts` が、ページの日本語の文に「ここで改行してよい」印（`<wbr>`）を入れます。区切る位置は BudouX（文節で区切るライブラリ）で決め、ほかに「・」のあと、「WordPress」のような英単語と日本語の間、`breakBefore` に書いた語（今は「ホテル」「グループ」）の前でも区切れます。「約3年」のように「約」と数字の間では区切りません。
- `src/styles/global.css` の `word-break: keep-all` で、見出し（h1〜h4）と一部のキャッチコピー（実績の概要の大きな一文、SERVICEの見出しの一文、CONTACTの一文、前後の実績名、実績のDATA欄の項目）は、印のない所では改行しません。1つの文節が1行に収まらない時だけ、途中でも折り返します。ほかに文節で改行したい所は、そこにクラスを足してください。
- 見出しやキャッチコピーの `\n`（YAML）や `<br>` で入れた改行は、スマホでもそのまま改行します。本文に入れた `<br>` は、スマホでは消えます。
- 区切ってほしくない語・区切りたい語があれば、`src/middleware.ts` のルールに足してください。実績のデモ（`public/demos/`）は対象外です。
- `npm run dev` を起動したまま `src/middleware.ts` を変えた時は、起動し直すと反映されます。

## 公開（GitHub Pages）

`.github/workflows/deploy.yml` は、`main` へのpushで自動ビルド・公開する設定です（旧サイトと同じ仕組み）。

`https://yuyu1018.github.io/portfolio-v2/` での公開を前提に、`astro.config.mjs` でベースパスを `/portfolio-v2` にしています。別の場所で公開する場合は、ビルド時に環境変数で変更できます。

```sh
BASE_PATH=/ SITE_URL=https://example.com npm run build
```

実績ページは `https://yuyu1018.github.io/portfolio-v2/works/lodging-service.html` のように出力します。

## お問い合わせフォーム

送信先は `src/data/site.ts` の `formEndpoint`（現在 `https://formspree.io/f/mqpepynw`）です。空にするとフォームは無効になり、メールでの問い合わせを案内します。

お問い合わせページ（`src/pages/contact.astro`）は手紙・郵便がモチーフです。薄いグレーの背景に、黒い枠線の白い便せん（フォーム）を置き、宛名（TO YUSEI WEB）の右に、横並びでカメレオンの切手と「YUSEI WEB」の消印（日付はページを開いた日）を貼っています。部品は `src/components/contact/` にあります。

- `InquiryForm.astro` … フォーム（会社名・屋号、お名前、メールアドレス、ご相談の種類、ご希望の納期・ご予算、ご相談内容）。送信ボタンは紙飛行機のアイコン
- `PostStamp.astro` … 切手と消印
- `InquiryFlow.astro` … ご依頼の流れ（4ステップ。白い丸に入ったイラストを点線の道でつなぐ「配達ルート」。スマホは縦の道）
- `FlowIcon.astro` … ご依頼の流れのイラスト（封筒・紙飛行機・吹き出しと書類・ノートPC）。SERVICEのアイコンと同じ「太い黒線＋色の塗り」のSVG
- `SendEnvelope.astro` … 送信できた時のアニメーション（封筒に便せんが入り、ふたが閉じて封がされ、右上へ飛んでいく）。そのあとお礼のカードに切り替わります

返信の目安（2営業日以内）・ご依頼の種類・ご依頼の流れは `src/data/site.ts` の `inquiry` で変えられます。開発中は、`/contact/?sent` を開くと、送信せずにアニメーションを確認できます。

## 木和工務店のデモを更新する

`../06_木和工務店（架空）/dist/` から配信用ファイルだけをコピーします。

```sh
npm run sync:kiwa
npm run build
```

## FV（トップのファーストビュー）

`src/components/home/FirstView.astro` にまとめています。

- 男の子は「EI」、カメレオンは「W」、足跡は「B」の文字に紐づけて配置しています。位置や大きさは見出しの文字サイズ（em）が基準なので、画面幅が変わっても関係は崩れません。
- 見出しは、横幅いっぱいに収まる大きさと、画面の高さに収まる大きさの小さい方で表示します。
- フォントや文字を変えた時は、冒頭の `--fit-w`（1emあたりの見出しの横幅）と `--cap-top`（文字ボックス下端から大文字の上端までの距離）を測り直してください。
- イラストの元画像は `src/assets/images/fv/` にあります。
- 404ページ（`src/pages/404.astro`）はFVと同じ太い黒文字で、白地に大きな「404」を置いています。最後の「4」から足跡が右へ出ていきます（イラストはなし）。

ヘッダー（`Header.astro`）のメニューは、PCでは横並び、959px以下ではハンバーガーで開きます。開いたメニューは白地に、1項目ずつ黒い影付きのカード（左はしに4色の帯と番号、英語と日本語、右に丸い矢印。今いるセクションの矢印だけ黒く塗る）を並べ、下にカメレオンが乗った黄色い「お問い合わせ」ボタンとメールアドレスを置いています。日本語は `src/data/site.ts` の `navigation` の `ja` です。

ABOUTは横長のスタッフ証（セクションの上からストラップでさがり、マウスを乗せると揺れる）で、名前・自己紹介・プロフィールの項目は `src/data/site.ts` の `profile` で変えられます。顔のイラストは、カメレオンを肩に乗せた上半身の絵（`src/assets/images/about/about-profile.png`）です。旧デザインのABOUTは `AboutLegacy.astro`、旧デザインのCONTACTは `ContactLegacy.astro` として残しています（トップには出していません）。

CONTACT（`Contact.astro`）は、黄色の全面に大きな「LET'S TALK」を置いたデザインです。左の「E」に男の子が腰かけて紙飛行機を右へ飛ばし（絵は `src/assets/images/contact/contact-boy.png`）、右の「K」にカメレオンが乗っています（スマホは2行になるので、カメレオンは1行目の「S」の上、男の子の右側に移します）。文字は、すぐ下に続くサイト共通のフッター（`Footer.astro`。黒い帯にロゴ・メニュー・コピーライト）の上に立っています。フッターは全ページ共通です。旧デザインのPRICEセクションはSERVICEに置き換えてトップから外しました（部品 `Price.astro` とデータ `prices` は残しています）。旧デザインのSKILLセクションはトップから外しました（部品 `Skill.astro` とデータ `skillGroups` は残しています）。

## 旧サイトからの主な変更

- ヘッダーとFVを新デザインに変更（FVより下は作業中）。
- 実績ページをデータ（YAML）から自動生成するようにし、前後の実績へのリンクを追加。
- 画像をWebPに自動変換（画像を埋め込んだSVGはPNGに書き出してから変換）。
- フォントを自前配信に変更し、外部への読み込みをなくした。
- 404ページを追加。
