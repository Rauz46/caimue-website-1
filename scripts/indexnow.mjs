// Tells Bing, Yandex, Seznam and Naver (IndexNow) which pages changed, so they re-crawl them within hours.
// Run AFTER a deploy is live:  node scripts/indexnow.mjs            (all sitemap URLs)
//                              node scripts/indexnow.mjs /contact   (only these paths)
// The key file public/4f5dfd59741f3973166cf4bbddb79788.txt must be live at https://www.caimue.com/4f5dfd59741f3973166cf4bbddb79788.txt first.
const HOST = "www.caimue.com";
const KEY = "4f5dfd59741f3973166cf4bbddb79788";
const paths = process.argv.slice(2);
let urls;
if (paths.length) urls = paths.map((p) => `https://${HOST}${p.startsWith("/") ? p : "/" + p}`);
else {
    const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
    console.error(`Key file not live yet (https://${HOST}/${KEY}.txt). Deploy first.`);
    process.exit(1);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URLs`, res.status === 200 || res.status === 202 ? "(accepted)" : await res.text());
