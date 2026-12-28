/*
 * Tells Bing, Yandex and other IndexNow search engines that the site changed. Google does not use this.
 * Run it after a deploy: npm run indexnow
 */
const site = "https://tejasjadhav.design";
const key = "8ff4dd92c0ec96fa6d2414697ba5e981"; // public on purpose, the same as public/<key>.txt

const sitemap = await fetch(`${site}/sitemap.xml`).then((r) => r.text());
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No pages found in the sitemap");

const live = await fetch(`${site}/${key}.txt`).then((r) => r.text());
if (live.trim() !== key) throw new Error("The key file is not online yet. Deploy first, then run this again.");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, urlList }),
});
if (!response.ok) throw new Error(`IndexNow said ${response.status}: ${await response.text()}`);
console.log(`Sent ${urlList.length} pages (${response.status})`);
