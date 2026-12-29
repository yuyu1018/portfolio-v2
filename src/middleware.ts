// 日本語の文を、文節の切れ目で改行できるようにする。
// できあがったHTMLの日本語の文に、BudouX（文節で区切るライブラリ）で文節の切れ目を探して <wbr>（ここで改行してよい印）を入れる。
// スマホでは global.css の word-break: keep-all で文節の途中では改行しないので、<wbr> の位置で折り返す。
// ビルドの時に1回だけ処理するので、ページを開く人の負担は増えない。
import { defineMiddleware } from "astro:middleware";
import { loadDefaultJapaneseParser } from "budoux";

const parser = loadDefaultJapaneseParser();
const japanese = /[\u3040-\u30ff\u3400-\u9fff\uff01-\uff60]/;
// 中身を書き換えない要素（文として表示しないもの・改行させないもの）
const skipTags = new Set(["script", "style", "title", "textarea", "option", "svg", "noscript", "template", "pre", "code"]);

// BudouX が区切らない所にも、改行してよい位置を足す
//   ・「・」のあと（例：ディレクション・<wbr>顧客対応）
//   ・4文字以上の英単語と、そのあとの日本語の間（例：WordPress<wbr>オリジナル。「Webサイト」のような短い語は分けない）
//   ・カタカナが続く長い語の中で、次の語の前（例：グリーンヒル<wbr>ホテル<wbr>グループ）。語は breakBefore に足す
// 逆に、「約」と数字の間では改行しない（間に、改行を止める見えない文字 U+2060 を入れる）
const breakBefore = ["ホテル", "グループ"];
const extraBreaks = (text: string) =>
  text
    .replace(/・(?!<wbr>)(?=[\u3040-\u30ff\u3400-\u9fff])/g, "・<wbr>")
    .replace(/([A-Za-z]{4,})(?!<wbr>)(?=[\u30a0-\u30ff\u3400-\u9fff])/g, "$1<wbr>")
    .replace(new RegExp(`([\\u30a0-\\u30ff])(?=${breakBefore.join("|")})`, "g"), "$1<wbr>")
    .replace(/約(?:<wbr>)?(?=\d)/g, "約\u2060")
    .replace(/(<wbr>)+/g, "<wbr>");

const addBreaks = (text: string) =>
  text
    // &amp; などの文字参照は区切らない
    .split(/(&#?\w+;)/)
    .map((part) => (part.startsWith("&") || !japanese.test(part) ? part : extraBreaks(parser.parse(part).join("<wbr>"))))
    .join("");

const transform = (html: string) => {
  const body = html.search(/<body[\s>]/i);
  if (body === -1) return html;
  const skipping: string[] = [];
  const rest = html.slice(body).replace(/(<[^>]*>)|([^<]+)/g, (match, tag: string | undefined, text: string | undefined) => {
    if (tag) {
      const name = /^<\/?([a-zA-Z][\w-]*)/.exec(tag)?.[1]?.toLowerCase();
      if (name && skipTags.has(name) && !tag.endsWith("/>")) {
        if (tag.startsWith("</")) {
          if (skipping.at(-1) === name) skipping.pop();
        } else {
          skipping.push(name);
        }
      }
      return match;
    }
    return skipping.length === 0 && text && japanese.test(text) ? addBreaks(text) : match;
  });
  return html.slice(0, body) + rest;
};

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const html = transform(await response.text());
  return new Response(html, { status: response.status, statusText: response.statusText, headers: response.headers });
});
