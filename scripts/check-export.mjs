import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const requiredFiles = [
  "index.html",
  "about/index.html",
  "services/index.html",
  "lawn-maintenance/index.html",
  "landscaping/index.html",
  "seasonal-cleanup/index.html",
  "gallery/index.html",
  "service-area/index.html",
  "faq/index.html",
  "contact/index.html",
  "areas/jacksonville/index.html",
  "areas/piney-green/index.html",
  "privacy/index.html",
  "accessibility/index.html",
  "images/banner.jpg",
  "images/flat_lawn_1.jpg",
  "images/Bushes_1.jpg",
  "images/Icon+Logo.jpg",
  "404.html",
  "robots.txt",
  "sitemap.xml"
];
const errors = [];
const staticAssetPattern = /\.(?:css|js|svg|png|jpe?g|webp|gif|ico|txt|xml|json|woff2?)$/i;

function readAllFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      readAllFiles(full, result);
    } else {
      result.push(full);
    }
  }

  return result;
}

function stripBase(href) {
  if (basePath && href.startsWith(`${basePath}/`)) {
    return href.slice(basePath.length);
  }

  return href;
}

if (!fs.existsSync(outDir)) {
  errors.push("Static export directory out/ does not exist.");
} else {
  for (const file of requiredFiles) {
    if (!fs.existsSync(path.join(outDir, file))) {
      errors.push(`Missing exported file: ${file}`);
    }
  }

  for (const adFile of ["images/AD_1.jpg", "images/AD_2.jpg", "images/AD_3.jpg", "images/AD_4.jpg"]) {
    if (fs.existsSync(path.join(outDir, adFile))) {
      errors.push(`Ad reference image should not be exported publicly: ${adFile}`);
    }
  }

  const files = readAllFiles(outDir);
  const htmlFiles = files.filter((file) => file.endsWith(".html"));
  const html = htmlFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
  const contentHtml = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "");

  const bannedPatterns = [
    /Icanwaxdat/i,
    /Mobile Detailing/i,
    /Two Horses/i,
    /Pressure Washing/i,
    /\/pricing/i,
    /\/vehicle-types/i,
    /\/booking/i,
    /Book Now/i,
    /\$\s?\d{1,3}(?:,\d{3})*(?:\.\d{2})?\b/,
    /\blicensed\b/i,
    /\binsured\b/i,
    /\bcertified\b/i,
    /\bguarantee(?:d|s)?\b/i,
    /aggregateRating/i,
    /review carousel/i,
    /\b\d{1,2}:\d{2}\s?(?:am|pm)\b/i,
    /tree removal services/i,
    /irrigation services/i,
    /hardscaping services/i,
    /fertilization services/i,
    /pest-control services/i,
    /military discount/i
  ];

  for (const pattern of bannedPatterns) {
    if (pattern.test(contentHtml)) {
      errors.push(`Potential unverified claim or copied detail matched: ${pattern}`);
    }
  }

  const verifiedAreaMatches = [...contentHtml.matchAll(/(?:Jacksonville|Piney Green),?\s*NC/gi)].length;
  if (verifiedAreaMatches < 2) {
    errors.push("Expected verified Jacksonville, NC and Piney Green, NC references were not found.");
  }

  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("sms:") ||
      href.startsWith("mailto:") ||
      href.startsWith("#")
    ) {
      continue;
    }

    const withoutHash = stripBase(href).split("#")[0];
    if (!withoutHash || withoutHash === "/") {
      continue;
    }

    if (withoutHash.startsWith("/_next/") || withoutHash.startsWith("_next/")) {
      continue;
    }

    if (staticAssetPattern.test(withoutHash)) {
      const target = path.join(outDir, withoutHash.replace(/^\//, ""));
      if (!fs.existsSync(target)) {
        errors.push(`Broken static asset link: ${href}`);
      }
      continue;
    }

    const normalized = withoutHash.endsWith("/") ? withoutHash : `${withoutHash}/`;
    const target = path.join(outDir, normalized, "index.html");
    if (!fs.existsSync(target)) {
      errors.push(`Broken internal link target: ${href}`);
    }
  }

  const assetRefs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((value) => value.startsWith(`${basePath}/_next/`) || value.startsWith("/_next/"));

  for (const ref of assetRefs) {
    const withoutBase = stripBase(ref).replace(/^\//, "");
    if (!fs.existsSync(path.join(outDir, withoutBase))) {
      errors.push(`Broken exported asset reference: ${ref}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("Static export checks passed.");
