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
const assets = new Set(["/brand/xrstep.svg", "/brand/xrstep.png", "/brand/hardware.webp", "/brand/clinic.webp",
  "/brand/dental.webp", "/brand/tablet.webp", "/brand/hplc.webp", "/icon.png", "/apple-icon.png"]);
const origin = pages[0].origin;
if (!local) assert.equal(origin, base.origin);
assert.ok((await (await read("/robots.txt")).text()).includes(origin + "/sitemap.xml"));

const tables = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]);
assert.equal(unique.size, pages.length);
assert.equal(pages.length, tables.length);
assert.equal((sitemap.match(/<video:video>/g) ?? []).length, publicProjects.length * 4);
const titles = new Set(), summaries = new Set(), linked = new Set();
let clips = 0;
for (const lang of ["ar", "en"]) {
  assert.ok(unique.has("/" + lang));
  assert.ok(unique.has("/" + lang + "/contact"));
  const prefix = `/${lang}/projects/`;
  assert.deepEqual([...unique].filter(p => p.startsWith(prefix)).sort(), publicProjects.map(slug => prefix + slug));
  for (const slug of archived.keys()) removedPaths.add(prefix + slug);
  for (const slug of publicProjects) assert.ok(unique.has(`/${lang}/watch/${slug}`));
  assert.equal([...unique].filter(p => p.startsWith(`/${lang}/solutions/`)).length, 9);
  for (const market of ["saudi-arabia", "qatar", "uae"]) {
    assert.ok([...unique].some(p => p.startsWith(`/${lang}/solutions/`) && p.endsWith("-" + market)), market);
  }
}
await Promise.all([...removedPaths].map(async path => {
  const response = await fetch(new URL(path, base), { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 404, path);
}));
async function checkPage(page) {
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
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const summary = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), page.pathname + " title");
  assert.ok(summary && !summaries.has(summary), page.pathname + " description");
  titles.add(title);
  summaries.add(summary);
  assert.ok(html.includes('name="robots" content="index, follow'), page.pathname);
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(og && new URL(og).origin === origin, page.pathname);
  assets.add(new URL(og).pathname);
  const entry = tables.find(t => t.includes(`<loc>${page.href}</loc>`));
  for (const language of ["ar", "en", "x-default"]) {
    const translated = page.pathname.replace(/^\/(en|ar)/, language === "ar" ? "/ar" : "/en");
    const href = origin + translated;
    assert.ok(unique.has(translated), translated);
    assert.ok(html.includes(`hrefLang="${language}" href="${href}"`), page.pathname);
    assert.ok(entry.includes(`hreflang="${language}" href="${href}"`), page.pathname);
  }
  for (const [,href] of html.matchAll(/<a\b[^>]*?href="(\/(?:ar|en)(?:[/?#][^"]*)?)"/g)) {
    const target = new URL(href, base).pathname;
    assert.ok(unique.has(target), page.pathname + " links to " + target);
    if (target !== page.pathname && target.startsWith("/" + lang + "/")) linked.add(target);
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  const graph = schema["@graph"];
  if (/^\/(ar|en)$/.test(page.pathname)) {
    assert.ok(graph.some(item => item["@type"] === "Organization"));
  } else {
    assert.ok(graph.some(item => item["@type"] === "BreadcrumbList"));
    const entity = graph.find(item => item.url === page.href);
    assert.equal(entity.inLanguage, lang);
    if (page.pathname.includes("/projects/")) {
      const video = entity.mainEntity.video;
      assert.equal(video.duration, "PT48S");
      assert.ok(entry.includes(`<video:content_loc>${video.contentUrl}</video:content_loc>`));
      assert.equal(video.caption.length, 2);
      for (const track of video.caption) {
        assert.ok(html.includes('src="' + new URL(track.contentUrl).pathname + '"'));
      }
      const sources = [...html.matchAll(/<video\b[^>]*?src="([^"]+)"/g)].map(m => m[1]);
      assert.equal(sources[0], new URL(video.contentUrl).pathname);
      assert.match(sources[1], /\/(lesson|walkthrough)\.mp4$/);
    }
    if (page.pathname.includes("/watch/")) {
      const video = entity.mainEntity;
      assert.equal(video["@type"], "VideoObject");
      assert.ok(entry.includes(`<video:content_loc>${video.contentUrl}</video:content_loc>`));
      assert.ok(html.includes('src="' + new URL(video.contentUrl).pathname + '"'));
      assert.ok(html.includes('poster="' + new URL(video.thumbnailUrl).pathname + '"'));
      assert.ok(video.hasPart.length > 1);
      for (const clip of video.hasPart) {
        assert.ok(clip.endOffset > clip.startOffset);
        assert.equal(clip.url, page.href + "?t=" + clip.startOffset);
        assert.ok(html.includes(`href="?t=${clip.startOffset}"`));
        clips++;
      }
    }
  }
  assets.add("/og/xrstep-" + lang + ".jpg");
  for (const match of html.matchAll(/(?:href|src|poster)="(\/(?:brand|projects)\/[^"]+)"/g)) assets.add(match[1]);
}
async function batches(items, fn) {
  for (let i = 0; i < items.length; i += 4) await Promise.all(items.slice(i, i + 4).map(fn));
}
await batches(pages, checkPage);
for (const path of unique) if (path.length > 3) assert.ok(linked.has(path), "Orphan page " + path);
await batches([...assets], async path => {
  const response = await fetch(new URL(path, base), { method: "HEAD", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, path);
});
for (const lang of ["ar","en"]) {
  const track = await (await read("/brand/reel." + lang + ".vtt")).text();
  assert.equal(track.match(/-->/g)?.length, 10);
}
const reel = await fetch(new URL("/brand/reel.mp4", base), { headers: { Range: "bytes=0-31" } });
assert.equal(reel.status, 206);
assert.equal((await reel.arrayBuffer()).byteLength, 32);
console.log("Passed", pages.length, "pages,", clips, "chapter links,", assets.size, "assets, both caption tracks and video seeking on", base.origin);
