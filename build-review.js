const fs = require("fs");

async function main() {
  const html = await (await fetch("https://github.com/1Cryptify", { cache: "no-store" })).text();
  const i = html.indexOf('<article class="markdown-body');
  const j = html.indexOf("</article>", i);
  if (i < 0 || j < 0) throw new Error("article not found");
  const frag = html.slice(html.indexOf(">", i) + 1, j);

  const tmpl = (css, bg, fg) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${css}">
<style>
  html,body{margin:0;background:${bg};}
  .page{max-width:1012px;margin:0 auto;padding:32px 32px 64px;}
  .markdown-body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;color:${fg};}
</style></head><body><div class="page"><article class="markdown-body">${frag}</article></div></body></html>`;

  fs.writeFileSync("review-light.html", tmpl("https://cdn.jsdelivr.net/npm/github-markdown-css@5.6.1/github-markdown-light.css", "#ffffff", "#1f2328"));
  fs.writeFileSync("review-dark.html", tmpl("https://cdn.jsdelivr.net/npm/github-markdown-css@5.6.1/github-markdown-dark.css", "#0d1117", "#e6edf3"));
  console.log("ok", frag.length);
}
main().catch(e => { console.error(e.message); process.exit(1); });
