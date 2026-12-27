import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const mailbox = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@xrstep.com";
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
const publicProjects = ["dental-skills-vr", "hplc-virtual-lab", "tablet-manufacturing-vr"];
const archived = new Map([["hajj-umrah-vr", "hajj"], ["hijra-vr", "hijra"]]);
const removedPaths = new Set();
for (const folder of archived.values()) {
  removedPaths.add(`/projects/${folder}/cover.jpg`);
  removedPaths.add(`/projects/${folder}/video.mp4`);
}
const assets = new Set(["/brand/xrstep.svg", "/brand/hardware.webp", "/brand/clinic.webp",
  "/brand/dental.webp", "/brand/tablet.webp", "/brand/hplc.webp", "/icon.png", "/apple-icon.png"]);
const origin = pages[0].origin;
if (!local) assert.equal(origin, base.origin);
assert.ok((await (await read("/robots.txt")).text()).includes(origin + "/sitemap.xml"));

for (const lang of ["ar", "en"]) {
  assert.ok(unique.has("/" + lang));
  assert.ok(unique.has("/" + lang + "/contact"));
  const prefix = `/${lang}/projects/`;
  assert.deepEqual([...unique].filter(p => p.startsWith(prefix)).sort(), publicProjects.map(slug => prefix + slug));
  for (const slug of archived.keys()) removedPaths.add(prefix + slug);
}
await Promise.all([...removedPaths].map(async path => {
  const response = await fetch(new URL(path, base), { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 404, path);
}));
for (const page of pages) {
  const html = await (await read(page.pathname)).text();
  assert.doesNotMatch(html, /hajj-umrah-vr|hijra-vr|\/projects\/(hajj|hijra)\//, page.pathname);
  const lang = page.pathname.split("/")[1];
  const dir = lang === "ar" ? "rtl" : "ltr";
  assert.ok(html.includes('lang="' + lang + '" dir="' + dir + '"'), page.pathname);
  assert.ok(html.includes('rel="canonical" href="' + page.href + '"'), page.pathname);
  assert.ok(html.includes("<title>") && html.split("</title>")[0].includes("XRStep"), page.pathname);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, page.pathname);
  const links = [...html.matchAll(/href="mailto:([^"]+)"/g)].map(m => m[1]);
  const hasContactSection = /^\/(ar|en)(\/contact)?$/.test(page.pathname);
  assert.ok(links.length >= (hasContactSection ? 2 : 1), page.pathname);
  assert.ok(links.every(address => address === mailbox), page.pathname);
  if (/^\/(ar|en)$/.test(page.pathname)) {
    assert.ok(!html.includes('aria-controls="more-projects"'), page.pathname);
    for (const slug of publicProjects) assert.ok(html.includes(`href="/${lang}/projects/${slug}"`), slug);
    assert.ok(html.includes('"email":"' + mailbox + '"'), "Organisation email on " + page.pathname);
  }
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
