// Deployed-site audit for the TSIS-01 portfolio (real browser, real HTTPS URL).
//
// Reproduce from the repository root (Requires Node 18+ and a local Edge/Chromium):
//   cd tsis-01
//   npm i --no-save playwright-core@1.49.1
//   node checks/audit.mjs            # prints the CHECK 1-9 log and the SUMMARY lines
//   node checks/screenshots.mjs      # rewrites evidence/*.png from the live URL
// Optional: set TSIS_URL to audit a different deployment, e.g. a preview URL.
import { chromium } from "playwright-core";

const BASE = process.env.TSIS_URL || "https://mahdi-jafari-portfolio.pages.dev/";
const lines = [];
const log = (msg) => {
  lines.push(msg);
  console.log(msg);
};

const browser = await chromium.launch({ channel: "msedge", headless: true });

function watch(page) {
  const win = { console: [], failed: [], bad: [] };
  page.on("console", (m) => {
    if (m.type() === "error") win.console.push(m.text());
  });
  page.on("pageerror", (e) => win.console.push("pageerror: " + e.message));
  page.on("requestfailed", (r) => {
    const why = (r.failure() && r.failure().errorText) || "";
    win.failed.push(r.url() + " :: " + why);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) win.bad.push(r.status() + " " + r.url());
  });
  return win;
}

// ---------------------------------------------------------------- 1. HTTPS + entry document
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
const net = watch(page);
const entry = await page.goto(BASE, { waitUntil: "networkidle" });
const doc1 = await page.evaluate(() => ({
  lang: document.documentElement.lang,
  title: document.title,
  h1: document.querySelectorAll("h1").length,
  h1Text: document.querySelector("h1").innerText.replace(/\s+/g, " ").trim(),
  navs: [...document.querySelectorAll("nav")].map((n) => n.getAttribute("aria-label")),
  landmarks: document.querySelectorAll("header, main, section, footer").length,
  imgs: document.querySelectorAll("img").length,
  imgsNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
  storage: localStorage.getItem("portfolio-lang"),
}));
log(`[CHECK 1] entry url=${page.url()} status=${entry.status()} protocol=${new URL(page.url()).protocol}`);
log(`[CHECK 1] lang=${doc1.lang} title=${JSON.stringify(doc1.title)} h1=${doc1.h1} storage=${JSON.stringify(doc1.storage)}`);
log(`[CHECK 1] nav labels=${JSON.stringify(doc1.navs)} landmarks=${doc1.landmarks} imgs=${doc1.imgs} imgs-without-alt=${doc1.imgsNoAlt}`);

// ---------------------------------------------------------------- 2. one language at a time
for (const code of ["en", "ru", "kk"]) {
  await page.goto(BASE + "?lang=" + code, { waitUntil: "networkidle" });
  const seen = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    h1: document.querySelector("h1").innerText.replace(/\s+/g, " ").trim(),
    nav: [...document.querySelectorAll("nav li a")].slice(0, 3).map((a) => a.textContent.trim()),
    url: location.href,
    navEntries: performance.getEntriesByType("navigation").length,
  }));
  log(`[CHECK 2] ?lang=${code} -> html lang=${seen.lang} nav=${JSON.stringify(seen.nav)} url=${seen.url}`);
  log(`[CHECK 2] ?lang=${code} -> title=${JSON.stringify(seen.title)} h1=${JSON.stringify(seen.h1.slice(0, 70))} navigations=${seen.navEntries}`);
}


// ---------------------------------------------------------------- 3. click, no reload, URL reflects the choice
await page.goto(BASE, { waitUntil: "networkidle" });
const beforeSwitch = await page.evaluate(() => performance.getEntriesByType("navigation").length);
await page.getByRole("button", { name: "RU" }).click();
await page.waitForTimeout(600);
const afterRu = await page.evaluate(() => ({
  lang: document.documentElement.lang,
  title: document.title,
  url: location.href,
  storage: localStorage.getItem("portfolio-lang"),
  navEntries: performance.getEntriesByType("navigation").length,
  h1: document.querySelector("h1").innerText.replace(/\s+/g, " ").trim().slice(0, 40),
}));
await page.getByRole("button", { name: "KZ" }).click();
await page.waitForTimeout(600);
const afterKk = await page.evaluate(() => ({
  lang: document.documentElement.lang,
  url: location.href,
  storage: localStorage.getItem("portfolio-lang"),
  navEntries: performance.getEntriesByType("navigation").length,
  h1: document.querySelector("h1").innerText.replace(/\s+/g, " ").trim().slice(0, 40),
}));
log(`[CHECK 3] click RU: lang=${afterRu.lang} url=${afterRu.url} storage=${afterRu.storage} navigations=${beforeSwitch}->${afterRu.navEntries}`);
log(`[CHECK 3] click KZ: lang=${afterKk.lang} url=${afterKk.url} storage=${afterKk.storage} navigations=${afterKk.navEntries}`);
log(`[CHECK 3] RU h1=${JSON.stringify(afterRu.h1)} KK h1=${JSON.stringify(afterKk.h1)}`);

await page.goto(BASE, { waitUntil: "networkidle" });
const persisted = await page.evaluate(() => ({ lang: document.documentElement.lang, storage: localStorage.getItem("portfolio-lang") }));
log(`[CHECK 3] reload without ?lang keeps lang=${persisted.lang} storage=${persisted.storage}`);

// ---------------------------------------------------------------- 4. every navigation path
await page.goto(BASE + "?lang=en", { waitUntil: "networkidle" });
for (const id of ["about", "skills", "projects", "education", "contact"]) {
  await page.locator(`nav ul a[href="#${id}"]`).first().click();
  await page.waitForTimeout(1200);
  const landed = await page.evaluate((target) => {
    const el = document.getElementById(target);
    const box = el ? el.getBoundingClientRect() : null;
    return { hash: location.hash, top: box ? Math.round(box.top) : null, height: box ? Math.round(box.height) : null };
  }, id);
  log(`[CHECK 4] #${id} -> hash=${landed.hash} section-top=${landed.top}px height=${landed.height}px`);
}

// ---------------------------------------------------------------- 5. every asset
const responses = [];
page.on("response", (r) => responses.push({ url: r.url(), status: r.status(), type: r.request().resourceType() }));
await page.goto(BASE, { waitUntil: "networkidle" });
await page.mouse.wheel(0, 4000);
await page.waitForTimeout(2500);
const byHost = {};
for (const r of responses) {
  const host = new URL(r.url).host;
  byHost[host] = (byHost[host] || 0) + 1;
}
const badStatus = responses.filter((r) => r.status >= 400);
log(`[CHECK 5] responses=${responses.length} hosts=${JSON.stringify(byHost)} status>=400=${badStatus.length} ${JSON.stringify(badStatus.slice(0, 4))}`);
const missingAsset = await page.request.get(BASE + "assets/does-not-exist.js");
log(`[CHECK 5] missing asset /assets/does-not-exist.js -> HTTP ${missingAsset.status()}`);
const fontProbe = await page.request.get("https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap");
log(`[CHECK 5] google fonts css probe -> HTTP ${fontProbe.status()}`);
const jsAsset = responses.map((r) => r.url).filter((u) => u.includes("/assets/"));
log(`[CHECK 5] built assets=${JSON.stringify(jsAsset)}`);

// ---------------------------------------------------------------- 6. horizontal overflow at seven widths
for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "?lang=en", { waitUntil: "networkidle" });
  await p.waitForTimeout(700);
  const m = await p.evaluate(() => {
    const vw = window.innerWidth;
    const clippedByAncestor = (el) => {
      for (let p = el.parentElement; p; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (/(hidden|clip|auto|scroll)/.test(s.overflowX)) return true;
      }
      return false;
    };
    const wide = [...document.querySelectorAll("body *")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.width > 0 &&
          r.right > vw + 1 &&
          getComputedStyle(el).position !== "fixed" &&
          !clippedByAncestor(el)
        );
      })
      .slice(0, 3)
      .map((el) => el.tagName.toLowerCase() + "." + String(el.className || "").split(" ")[0] + "@" + Math.round(el.getBoundingClientRect().right));
    return { vw, docScroll: document.documentElement.scrollWidth, bodyScroll: document.body.scrollWidth, wide };
  });
  log(`[CHECK 6] viewport=${m.vw}px doc-scrollWidth=${m.docScroll} body-scrollWidth=${m.bodyScroll} overflowing=${m.wide.length} ${JSON.stringify(m.wide)}`);
  await ctx.close();
}

// ---------------------------------------------------------------- 7. mobile menu, keyboard, touch targets
const mobileCtx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
});
const mobile = await mobileCtx.newPage();
await mobile.goto(BASE + "?lang=en", { waitUntil: "networkidle" });
await mobile.waitForTimeout(600);
const triggerBox = await mobile.locator('button[aria-controls="mobile-menu"]').boundingBox();
await mobile.locator('button[aria-controls="mobile-menu"]').click();
await mobile.waitForTimeout(800);
const opened = await mobile.evaluate(() => ({
  dialog: !!document.querySelector('#mobile-menu[role="dialog"]'),
  bodyOverflow: document.body.style.overflow,
  focused: document.activeElement && document.activeElement.getAttribute("aria-label"),
  items: [...document.querySelectorAll("#mobile-menu a")].length,
}));
await mobile.keyboard.press("Escape");
await mobile.waitForTimeout(1200);
const closed = await mobile.evaluate(() => ({
  dialog: !!document.querySelector('#mobile-menu[role="dialog"]'),
  bodyOverflow: document.body.style.overflow,
  focused: document.activeElement && document.activeElement.getAttribute("aria-controls"),
}));
log(`[CHECK 7] menu trigger ${Math.round(triggerBox.width)}x${Math.round(triggerBox.height)}px; open dialog=${opened.dialog} items=${opened.items} focus=${opened.focused} body-overflow=${opened.bodyOverflow}`);
log(`[CHECK 7] after Escape: dialog=${closed.dialog} focus-back-on-trigger=${closed.focused === "mobile-menu"} body-overflow=${JSON.stringify(closed.bodyOverflow)}`);

const touchTargets = await mobile.evaluate(() => {
  const describe = (el) => {
    const b = el.getBoundingClientRect();
    const where = el.closest("footer") ? "footer" : el.closest("header") ? "header" : "main";
    return {
      label: (el.textContent || el.getAttribute("aria-label") || el.getAttribute("name") || "").trim().slice(0, 20),
      where,
      w: Math.round(b.width),
      h: Math.round(b.height),
    };
  };
  const controls = [...document.querySelectorAll("a[href], button, input, textarea")].filter(
    (el) => el.getBoundingClientRect().width > 0,
  );
  const under40 = controls.filter((el) => {
    const b = el.getBoundingClientRect();
    return b.height < 39.5 || b.width < 39.5;
  });
  const under24 = controls.filter((el) => {
    const b = el.getBoundingClientRect();
    return b.height < 23.5 || b.width < 23.5;
  });
  return { total: controls.length, under40: under40.map(describe), under24: under24.map(describe) };
});
log(`[CHECK 7] renderable controls on mobile=${touchTargets.total}; smaller than 40px=${touchTargets.under40.length} ${JSON.stringify(touchTargets.under40.slice(0, 8))}`);
log(`[CHECK 7] smaller than 24px (WCAG 2.5.8 AA)=${touchTargets.under24.length} ${JSON.stringify(touchTargets.under24.slice(0, 8))}`);

// ---------------------------------------------------------------- 8. the form: empty submit, then a valid one
const formPage = await desktop.newPage();
const formNet = watch(formPage);
const posts = [];
formPage.on("request", (r) => {
  if (r.method() !== "GET") posts.push(r.method() + " " + r.url());
});
await formPage.goto(BASE + "?lang=en#contact", { waitUntil: "networkidle" });
await formPage.waitForTimeout(900);
await formPage.locator('button[type="submit"]').click();
await formPage.waitForTimeout(600);
const invalid = await formPage.evaluate(() => ({
  alerts: [...document.querySelectorAll('[role="alert"]')].map((a) => a.textContent.trim()),
  invalid: ["contact-name", "contact-email", "contact-message"].map((id) => document.getElementById(id).getAttribute("aria-invalid")),
  described: ["contact-name", "contact-email", "contact-message"].map((id) => document.getElementById(id).getAttribute("aria-describedby")),
}));
log(`[CHECK 8] empty submit: alerts=${invalid.alerts.length} ${JSON.stringify(invalid.alerts)}`);
log(`[CHECK 8] aria-invalid=${JSON.stringify(invalid.invalid)} aria-describedby=${JSON.stringify(invalid.described)} non-GET requests=${posts.length}`);

await formPage.fill("#contact-name", "Test Visitor");
await formPage.fill("#contact-email", "visitor@example.com");
await formPage.fill("#contact-message", "Deployed-site audit message.");
let mailtoState = "no navigation observed";
try {
  await Promise.all([
    formPage.waitForEvent("framenavigated", { timeout: 3000 }).catch(() => null),
    formPage.locator('button[type="submit"]').click(),
  ]);
  await formPage.waitForTimeout(900);
  mailtoState = await formPage.evaluate(() => ({
    href: location.href,
    status: (document.querySelector('[aria-live="polite"]') || {}).textContent,
    stillRendered: !!document.querySelector("h1"),
  }));
  mailtoState = JSON.stringify(mailtoState);
} catch (error) {
  mailtoState = "blocked: " + error.message.split("\n")[0];
}
log(`[CHECK 8] valid submit -> ${mailtoState}`);
log(`[CHECK 8] non-GET requests after valid submit=${posts.length} console errors=${formNet.console.length} ${JSON.stringify(formNet.console.slice(0, 3))}`);

// ---------------------------------------------------------------- 9. reduced motion
const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const rmPage = await rmCtx.newPage();
await rmPage.goto(BASE, { waitUntil: "networkidle" });
await rmPage.waitForTimeout(700);
const rm = await rmPage.evaluate(() => ({
  media: matchMedia("(prefers-reduced-motion: reduce)").matches,
  h1Visible: document.querySelector("h1").getBoundingClientRect().height > 0,
  headline: document.querySelector("h1").innerText.replace(/\s+/g, " ").trim().slice(0, 55),
}));
log(`[CHECK 9] reduced motion: media=${rm.media} headline-visible=${rm.h1Visible} text=${JSON.stringify(rm.headline)}`);

// ---------------------------------------------------------------- 10. failure inventory
log(`[SUMMARY] console errors=${net.console.length} ${JSON.stringify(net.console.slice(0, 4))}`);
log(`[SUMMARY] failed requests=${net.failed.length} ${JSON.stringify(net.failed.slice(0, 4))}`);
log(`[SUMMARY] HTTP >=400=${net.bad.length} ${JSON.stringify(net.bad.slice(0, 4))}`);

await browser.close();
console.log("\n--- audit finished ---");
