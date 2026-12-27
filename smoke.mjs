import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const local = ["localhost", "127.0.0.1"].includes(base.hostname);
async function read(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, path);
  return response;
}

const home = await read("/");
assert.equal(new URL(home.url).pathname, "/en");
const sitemap = await (await read("/sitemap.xml")).text();
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]));
const unique = new Set(pages.map(p => p.pathname));
const assets = new Set(["/brand/xrstep.svg", "/brand/hardware.webp", "/brand/clinic.webp",
  "/brand/dental.webp", "/brand/tablet.webp", "/brand/hplc.webp", "/icon.png", "/apple-icon.png"]);
const origin = pages[0].origin;
if (!local) assert.equal(origin, base.origin);
assert.ok((await (await read("/robots.txt")).text()).includes(origin + "/sitemap.xml"));

for (const lang of ["ar", "en"]) {
  assert.ok(unique.has("/" + lang));
  assert.ok(unique.has("/" + lang + "/contact"));
  assert.ok([...unique].filter(p => p.startsWith("/" + lang + "/projects/")).length >= 5);
}
for (const page of pages) {
  const html = await (await read(page.pathname)).text();
  const lang = page.pathname.split("/")[1];
  const dir = lang === "ar" ? "rtl" : "ltr";
  assert.ok(html.includes('lang="' + lang + '" dir="' + dir + '"'), page.pathname);
  assert.ok(html.includes('rel="canonical" href="' + page.href + '"'), page.pathname);
  assert.ok(html.includes("<title>") && html.split("</title>")[0].includes("XRStep"), page.pathname);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, page.pathname);
  assert.ok(html.includes('property="og:image" content="' + origin + "/og/xrstep-" + lang + '.jpg"'));
  assets.add("/og/xrstep-" + lang + ".jpg");
  for (const match of html.matchAll(/(?:href|src|poster)="(\/(?:brand|projects)\/[^"]+)"/g)) assets.add(match[1]);
}
for (const path of assets) {
  const response = await fetch(new URL(path, base), { method: "HEAD", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, path);
}
for (const lang of ["ar","en"]) {
  const track = await (await read("/brand/reel." + lang + ".vtt")).text();
  assert.equal(track.match(/-->/g)?.length, 10);
}
const reel = await fetch(new URL("/brand/reel.mp4", base), { headers: { Range: "bytes=0-31" } });
assert.equal(reel.status, 206);
assert.equal((await reel.arrayBuffer()).byteLength, 32);
console.log("Passed", pages.length, "pages,", assets.size, "assets, both caption tracks and video seeking on", base.origin);
