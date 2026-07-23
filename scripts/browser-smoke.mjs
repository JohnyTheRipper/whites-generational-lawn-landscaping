import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright-core";

const outDir = path.resolve("out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const chromiumPath = process.env.CHROMIUM_PATH || "/usr/bin/chromium";
const viewports = [
  { width: 375, height: 900, name: "mobile-375" },
  { width: 768, height: 960, name: "tablet-768" },
  { width: 1366, height: 900, name: "desktop-1366" }
];
const routes = [
  "/",
  "/about/",
  "/services/",
  "/lawn-maintenance/",
  "/landscaping/",
  "/seasonal-cleanup/",
  "/service-area/",
  "/gallery/",
  "/faq/",
  "/contact/",
  "/areas/jacksonville/",
  "/areas/piney-green/",
  "/privacy/",
  "/accessibility/"
];

function contentType(filePath) {
  const extension = path.extname(filePath);
  return (
    {
      ".html": "text/html; charset=utf-8",
      ".txt": "text/plain; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".webp": "image/webp",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".xml": "application/xml; charset=utf-8"
    }[extension] || "application/octet-stream"
  );
}

function resolveFile(requestPath) {
  let pathname = decodeURIComponent(requestPath);

  if (basePath && pathname.startsWith(`${basePath}/`)) {
    pathname = pathname.slice(basePath.length);
  } else if (basePath && pathname === basePath) {
    pathname = "/";
  }

  if (pathname === "/") {
    return path.join(outDir, "index.html");
  }

  const direct = path.join(outDir, pathname.replace(/^\//, ""));
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) {
    return direct;
  }

  const indexFile = path.join(outDir, pathname.replace(/^\//, ""), "index.html");
  if (fs.existsSync(indexFile)) {
    return indexFile;
  }

  return path.join(outDir, "404.html");
}

function startServer() {
  const server = http.createServer((request, response) => {
    const url = new URL(request.url || "/", "http://127.0.0.1");
    const filePath = resolveFile(url.pathname);

    response.writeHead(fs.existsSync(filePath) ? 200 : 404, {
      "Content-Type": contentType(filePath),
      "Cache-Control": "no-store"
    });
    fs.createReadStream(filePath).pipe(response);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Unable to determine smoke-test server port."));
        return;
      }
      resolve({ server, origin: `http://127.0.0.1:${address.port}` });
    });
  });
}

function pageUrl(origin, route) {
  const normalizedRoute = route.startsWith("/") ? route : `/${route}`;
  return `${origin}${basePath}${normalizedRoute}`;
}

async function assertNoHorizontalOverflow(page, name) {
  const overflow = await page.evaluate(() => {
    const documentWidth = document.documentElement.scrollWidth;
    const viewportWidth = window.innerWidth;
    return {
      documentWidth,
      viewportWidth,
      hasOverflow: documentWidth > viewportWidth + 2
    };
  });

  if (overflow.hasOverflow) {
    throw new Error(
      `${name} has horizontal overflow: document ${overflow.documentWidth}px, viewport ${overflow.viewportWidth}px`
    );
  }
}

async function assertImagesLoaded(page, name) {
  const failedImages = await page.evaluate(async () => {
    const failures = [];

    for (const image of Array.from(document.images)) {
      const src = image.currentSrc || image.getAttribute("src");
      if (!src) {
        failures.push("Image missing src");
        continue;
      }

      const rect = image.getBoundingClientRect();
      const visibleInViewport = rect.top < window.innerHeight && rect.bottom > 0;

      if (image.complete && image.naturalWidth > 0) {
        continue;
      }

      if (visibleInViewport) {
        failures.push(`${src} did not load while visible`);
        continue;
      }

      const response = await fetch(src, { cache: "no-store" });
      if (!response.ok) {
        failures.push(`${src} returned ${response.status}`);
      }
    }

    return failures;
  });

  if (failedImages.length > 0) {
    throw new Error(`${name} has failed images: ${failedImages.join(", ")}`);
  }
}

async function triggerLazyImages(page) {
  await page.evaluate(async () => {
    const step = Math.max(window.innerHeight * 0.75, 300);
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => window.setTimeout(resolve, 60));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((resolve) => window.setTimeout(resolve, 100));
  });
  await page.waitForFunction(() => window.scrollY === 0);
  await page.waitForTimeout(300);
}

async function run() {
  if (!fs.existsSync(outDir)) {
    throw new Error("Run npm run build before npm run smoke:browser.");
  }

  const { server, origin } = await startServer();
  const browser = await chromium.launch({
    executablePath: chromiumPath,
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });

  const consoleErrors = [];

  try {
    for (const viewport of viewports) {
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1
      });

      page.on("console", (message) => {
        if (message.type() === "error") {
          consoleErrors.push(`${viewport.name}: ${message.text()}`);
        }
      });
      page.on("pageerror", (error) => {
        consoleErrors.push(`${viewport.name}: ${error.message}`);
      });

      await page.goto(pageUrl(origin, "/"), { waitUntil: "domcontentloaded" });
      await page.waitForLoadState("load", { timeout: 10000 }).catch(() => {});
      await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });
      await page.locator("h1").waitFor();
      await assertNoHorizontalOverflow(page, viewport.name);
      await triggerLazyImages(page);
      await assertImagesLoaded(page, viewport.name);

      const screenshotPath = path.resolve("/tmp", `whites-generational-${viewport.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: false });

      if (viewport.width === 375) {
        await page.getByRole("button", { name: /open navigation menu/i }).click();
        const mobileNavVisible = await page
          .getByRole("navigation", { name: /mobile navigation/i })
          .isVisible();
        if (!mobileNavVisible) {
          throw new Error("Mobile navigation drawer did not open at 375px.");
        }
        const menuScreenshotPath = path.resolve("/tmp", "whites-generational-mobile-menu-375.png");
        await page.screenshot({ path: menuScreenshotPath, fullPage: false });
        console.log(`Checked mobile menu; screenshot: ${menuScreenshotPath}`);
      }

      await page.close();
      console.log(`Checked ${viewport.name}; screenshot: ${screenshotPath}`);
    }

    const routePage = await browser.newPage({ viewport: { width: 1024, height: 768 } });
    routePage.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(`routes: ${message.text()}`);
      }
    });
    routePage.on("pageerror", (error) => {
      consoleErrors.push(`routes: ${error.message}`);
    });

    for (const route of routes) {
      const response = await routePage.goto(pageUrl(origin, route), { waitUntil: "domcontentloaded" });
      await routePage.waitForLoadState("load", { timeout: 10000 }).catch(() => {});
      await routePage.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });
      if (!response || !response.ok()) {
        throw new Error(`Route failed under base path: ${pageUrl(origin, route)}`);
      }
      await assertNoHorizontalOverflow(routePage, route);
      await triggerLazyImages(routePage);
      await assertImagesLoaded(routePage, route);
    }
    await routePage.close();

    if (consoleErrors.length > 0) {
      throw new Error(`Browser console errors:\n${consoleErrors.join("\n")}`);
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  console.log("Browser smoke checks passed.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
