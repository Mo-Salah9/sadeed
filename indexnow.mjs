import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";

// Run manually after production smoke tests. Only submit changed, live canonicals.
const host = "xrstep.com";
const origin = "https://" + host;
const [, , date, action] = process.argv;
assert.match(date ?? "", /^\d{4}-\d{2}-\d{2}$/, "Pass an editorial date in YYYY-MM-DD format");
assert.ok(!action || action === "--send");
const keys = (await readdir(new URL("./public/", import.meta.url))).filter(file => /^[a-f0-9]{32}\.txt$/.test(file));
assert.equal(keys.length, 1);
const key = keys[0].slice(0, -4);
const keyLocation = origin + "/" + keys[0];
async function read(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, url);
  return response.text();
}
assert.equal((await read(keyLocation)).trim(), key, "IndexNow key is not live");
const sitemap = await read(origin + "/sitemap.xml");
const urlList = [];
for (const [block] of sitemap.matchAll(/<url>[\s\S]*?<\/url>/g)) {
  if (!block.includes("<lastmod>" + date + "</lastmod>")) continue;
  const url = new URL(block.match(/<loc>([^<]+)<\/loc>/)[1]);
  assert.equal(url.origin, origin);
  assert.match(url.pathname, /^\/(en|ar)(\/[a-z0-9-]+)*$/);
  assert.equal(url.href, origin + url.pathname);
  const html = await read(url.href);
  assert.ok(html.includes('rel="canonical" href="' + url.href + '"'), url.href);
  assert.ok(html.includes('name="robots" content="index, follow'), url.href);
  urlList.push(url.href);
}
assert.ok(urlList.length > 0 && urlList.length <= 10000, "Check production sitemap and revision date");
console.log(urlList.join("\n"));
if (action === "--send") {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(30000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
  console.log("IndexNow HTTP", response.status, "for", urlList.length, "URLs");
  assert.ok([200, 202].includes(response.status));
}
