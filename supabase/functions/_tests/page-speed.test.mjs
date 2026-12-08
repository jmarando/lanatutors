// Run with `npm run test:edge`. What keeps public pages light and readable: small tutor photos, no chart or PDF
// library on first load, tracking scripts that wait for the page without losing events, and the accessibility
// points an audit found. /tutors once sent 35 MB of photos, and every page downloaded the charting library.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import { transform } from "esbuild";

const root = new URL("../../../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

const [indexHtml, pixel, viteConfig, avatar, css, navigation, tutorSearch, groups] = await Promise.all(
  [
    "index.html",
    "src/utils/metaPixel.ts",
    "vite.config.ts",
    "src/components/PhotoAvatarImage.tsx",
    "src/index.css",
    "src/components/Navigation.tsx",
    "src/pages/TutorSearch.tsx",
    "src/pages/GroupClassMarketplace.tsx",
  ].map(read),
);

const importTs = async (path) => {
  const { code } = await transform(await read(path), { loader: "ts", format: "esm" });
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
};

// The tracking <script> from index.html, run against a stand-in browser.
const trackingPage = ({ idle = true } = {}) => {
  const script = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((s) => s.includes("afterPageReady"));
  assert.ok(script, "index.html has no tracking script");
  const listeners = new Map();
  const timers = [];
  const idles = [];
  const added = [];
  const window = {
    addEventListener: (name, fn) => listeners.set(name, [...(listeners.get(name) || []), fn]),
    removeEventListener: (name, fn) => listeners.set(name, (listeners.get(name) || []).filter((f) => f !== fn)),
    document: { createElement: () => ({}), head: { appendChild: (el) => added.push(el.src) } },
    setTimeout: (fn, ms) => timers.push({ fn, ms }),
  };
  if (idle) window.requestIdleCallback = (fn) => idles.push(fn);
  window.window = window;
  vm.runInNewContext(script, window);
  const fire = (name) => (listeners.get(name) || []).slice().forEach((fn) => fn());
  return { window, added, timers, idles, fire };
};

const GOOGLE = [
  "https://www.googletagmanager.com/gtm.js?id=GTM-W43P59FD",
  "https://www.googletagmanager.com/gtag/js?id=G-0XL1Q0XXCE",
];

test("no tracking script is fetched while the page is loading, and nothing queued is lost", () => {
  const page = trackingPage();
  assert.deepEqual(page.added, []);
  assert.doesNotMatch(indexHtml, /<script[^>]+src="https:\/\/(www\.googletagmanager\.com|connect\.facebook\.net)/);
  page.window.gtag("event", "assessment_form_completed");
  // Array.from: the queue belongs to the sandbox, and deepEqual wants an array from this side.
  const queued = Array.from(page.window.dataLayer, (entry) => entry.event || `${entry[0]} ${entry[0] === "js" ? "" : entry[1]}`.trim());
  assert.deepEqual(queued, ["gtm.js", "js", "config G-0XL1Q0XXCE", "event assessment_form_completed"]);
});

test("the tags are fetched once, when the loaded page is idle", () => {
  const page = trackingPage();
  page.fire("load");
  assert.deepEqual(page.added, []);
  page.idles.forEach((fn) => fn());
  assert.deepEqual(page.added, GOOGLE);
  page.fire("scroll");
  page.timers.forEach((t) => t.fn());
  assert.deepEqual(page.added, GOOGLE);
});

test("a tap, scroll or key press, or 4 seconds, fetches them even if the page is still loading", () => {
  for (const name of ["pointerdown", "keydown", "scroll", "touchstart"]) {
    const page = trackingPage();
    page.fire(name);
    assert.deepEqual(page.added, GOOGLE, name);
  }
  const page = trackingPage();
  const fallback = page.timers.find((t) => t.ms === 4000);
  fallback.fn();
  assert.deepEqual(page.added, GOOGLE);
});

test("without requestIdleCallback the load event still fetches them, and late callers run at once", () => {
  const page = trackingPage({ idle: false });
  page.fire("load");
  page.timers.find((t) => t.ms === 200).fn();
  assert.deepEqual(page.added, GOOGLE);
  let ran = false;
  page.window.afterPageReady(() => (ran = true));
  assert.ok(ran);
});

test("the Meta Pixel waits for the same signal", () => {
  assert.match(pixel, /window\.afterPageReady\(load\)/);
});

test("tutor photos are requested from storage at the size they are shown", async () => {
  const { resizedPhotoUrl } = await importTs("src/lib/resizedPhotoUrl.ts");
  const url = new URL(resizedPhotoUrl("https://abc.supabase.co/storage/v1/object/public/avatars/x/profile-photo.jpg?t=1", 256));
  assert.equal(url.pathname, "/storage/v1/render/image/public/avatars/x/profile-photo.jpg");
  assert.deepEqual(Object.fromEntries(url.searchParams), { t: "1", width: "256", height: "256", resize: "contain", quality: "75" });
  assert.equal(resizedPhotoUrl("/assets/consultant.jpg", 256), "/assets/consultant.jpg");
  assert.match(avatar, /object-cover object-\[50%_20%\]/);
  // Every public screen that shows a tutor's photo goes through the resizing component.
  for (const path of ["src/components/TutorDisplayInfo.tsx", "src/pages/Home.tsx"]) {
    const source = await read(path);
    assert.match(source, /<PhotoAvatarImage /, path);
    assert.doesNotMatch(source, /<AvatarImage /, path);
  }
});

test("the chart and PDF libraries are not forced into chunks of their own", () => {
  const chunks = viteConfig.match(/manualChunks: \{([\s\S]*?)\}/)[1];
  assert.doesNotMatch(chunks, /recharts|jspdf|html2canvas/);
});

// WCAG contrast between two HSL colours given as the CSS writes them, "7 79% 49%".
const luminance = (hsl) => {
  const [h, s, l] = hsl.split(" ").map((v) => parseFloat(v));
  const channel = (n) => {
    const k = (n + h / 30) % 12;
    const v = l / 100 - (s / 100) * Math.min(l / 100, 1 - l / 100) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(8) + 0.0722 * channel(4);
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test("brand red and grey text are readable on the backgrounds they sit on", () => {
  const light = css.slice(css.indexOf(":root"), css.indexOf(".dark"));
  const token = (name) => light.match(new RegExp(`--${name}: ([0-9.]+ [0-9.]+% [0-9.]+%)`))[1];
  assert.ok(contrast(token("primary"), token("primary-foreground")) >= 4.5, "white on the brand red");
  assert.ok(contrast(token("primary"), token("background")) >= 4.5, "red text on white");
  assert.ok(contrast(token("muted-foreground"), token("muted")) >= 4.5, "grey text on cream");
});

test("icon buttons and filter menus have names", async () => {
  assert.match(navigation, /size="icon" aria-label="Open menu"/);
  for (const label of ["Curriculum", "Level", "Subject", "Location"]) assert.match(tutorSearch, new RegExp(`<SelectTrigger aria-label="${label}"`));
  for (const label of ["Curriculum", "Grade", "Subject", "Day"]) assert.match(groups, new RegExp(`<SelectTrigger aria-label="${label}"`));
  const login = await read("src/pages/Login.tsx");
  assert.match(login, /aria-label=\{showPassword \? "Hide password" : "Show password"\}/);
});

// The header is sticky at z-50; a filter button with the same stacking order is drawn over it on scroll.
test("the tutor filters scroll under the header", () => {
  const triggers = [...tutorSearch.matchAll(/<SelectTrigger[^>]*>/g)].map((m) => m[0]);
  assert.equal(triggers.length, 4);
  for (const trigger of triggers) assert.doesNotMatch(trigger, /\bz-/);
});

test("faded white text is not used on the red call-to-action bands", () => {
  const pages = readdirSync(new URL("src/pages/", root)).filter((f) => f.endsWith(".tsx"));
  return Promise.all(pages.map(async (file) => assert.doesNotMatch(await read(`src/pages/${file}`), /text-primary-foreground\/\d/, file)));
});
