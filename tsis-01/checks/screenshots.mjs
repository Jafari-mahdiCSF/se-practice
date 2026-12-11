// Evidence capture for TSIS-01 against the live HTTPS deployment.
//   cd tsis-01 && npm i --no-save playwright-core@1.49.1 && node checks/screenshots.mjs
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";

const BASE = process.env.TSIS_URL || "https://mahdi-jafari-portfolio.pages.dev/";
const OUT = fileURLToPath(new URL("../evidence/", import.meta.url));
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

const browser = await chromium.launch({ channel: "msedge", headless: true });

async function shot(name, contextOptions, url) {
  const ctx = await browser.newContext(contextOptions);
  const page = await ctx.newPage();
  const resp = await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(6000); // hero animation settles
  await page.screenshot({ path: OUT + name });
  const size = await page.evaluate(() => ({
    w: innerWidth,
    h: innerHeight,
    lang: document.documentElement.lang,
    title: document.title,
    overflow: document.documentElement.scrollWidth - innerWidth,
  }));
  console.log(`${name} status=${resp.status()} viewport=${size.w}x${size.h} lang=${size.lang} overflow=${size.overflow} title=${JSON.stringify(size.title)}`);
  await ctx.close();
}

const desktop = { viewport: { width: 1440, height: 900 } };
await shot("launch-desktop.png", desktop, BASE);
await shot("lang-en.png", desktop, BASE + "?lang=en");
await shot("lang-ru.png", desktop, BASE + "?lang=ru");
await shot("lang-kk.png", desktop, BASE + "?lang=kk");
await shot(
  "launch-mobile.png",
  {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    userAgent: IPHONE,
  },
  BASE + "?lang=en",
);

await browser.close();
console.log("screenshots written to " + OUT);
