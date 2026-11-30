import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const skipDirs = new Set(["node_modules", "dist", ".astro", ".git", ".wrangler", "private", "diagnostics"]);
const files = [];
const errors = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (skipDirs.has(entry)) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full);
    } else {
      files.push(full);
    }
  }
}

walk(root);

const skippedTextFiles = new Set(["package-lock.json"]);
const textFiles = files.filter((file) => /\.(astro|css|js|json|md|mjs|svg|ts)$/i.test(file) && !skippedTextFiles.has(file.split(/[\\/]/).at(-1)));
const text = new Map(textFiles.map((file) => [file, readFileSync(file, "utf8")]));
const badTerms = [
  ["y", "t", "k", "i", "m"].join(""),
  ["y", "t", "k", "i", "m", "4", "5", "5", "8"].join(""),
  ["A", "W", "S"].join(""),
  ["A", "m", "a", "z", "o", "n"].join(""),
  ["실", "명"].join(""),
  ["전", "문", " ", "포", "트", "폴", "리", "오"].join("")
];

for (const [file, content] of text) {
  const malformedAssetPath = ["/yougif-site", "assets/"].join("");
  if (content.includes(malformedAssetPath)) {
    errors.push(`Malformed base asset path in ${file}`);
  }

  for (const term of badTerms) {
    if (content.toLowerCase().includes(term.toLowerCase())) {
      errors.push(`Forbidden term in ${file}`);
    }
  }
}

const localAssetText = [...text.values()].join("\n");
const clientScript = readFileSync(join(root, "public", "scripts", "site.js"), "utf8");
const css = readFileSync(join(root, "src", "styles", "global.css"), "utf8");
const landingComponent = join(root, "src", "components", "yougif", "YougifHome.astro");

if (existsSync(landingComponent)) {
  const component = readFileSync(landingComponent, "utf8");
  if (!component.includes("project-card") || !component.includes("project.href")) {
    errors.push("Project card markup is missing in the landing component");
  }
  if (!component.includes("gallery-grid") || !component.includes("lightbox")) {
    errors.push("Gallery lightbox markup is missing in the landing component");
  }
  if (!component.includes("data-lightbox-src")) {
    errors.push("Gallery lightbox data attributes are missing in the landing component");
  }
}

const localeFile = join(root, "src", "data", "yougif-i18n.ts");
if (!existsSync(localeFile)) {
  errors.push("Missing locale dictionary: src/data/yougif-i18n.ts");
} else {
  const localeText = readFileSync(localeFile, "utf8");
  for (const key of ["const ko: HomeCopy", "const en: HomeCopy", "const ja: HomeCopy"]) {
    if (!localeText.includes(key)) errors.push(`Missing locale dictionary entry: ${key}`);
  }
  if (!localeText.includes("자세히 보기")) {
    errors.push("Korean landing copy lost its project detail label");
  }
}

/* ---------------------------------------------------------- built pages */

const requiredSections = ["top", "projects", "gallery", "workflow", "automation", "links"];
const landingRoutes = [
  { file: join(root, "dist", "index.html"), lang: "ko", label: "/" },
  { file: join(root, "dist", "en", "index.html"), lang: "en", label: "/en/" },
  { file: join(root, "dist", "ja", "index.html"), lang: "ja", label: "/ja/" }
];

for (const route of landingRoutes) {
  if (!existsSync(route.file)) {
    errors.push(`Missing built landing page: ${route.label} (run npm run build first)`);
    continue;
  }

  const html = readFileSync(route.file, "utf8");

  if (!html.includes(`<html lang="${route.lang}"`)) {
    errors.push(`Wrong <html lang> on ${route.label}`);
  }

  const backslash = String.fromCharCode(92);
  const drivePrefixPattern = new RegExp("[A-Z]:" + backslash + backslash, "i");
  if (drivePrefixPattern.test(html)) {
    errors.push(`Built HTML exposes a local filesystem path on ${route.label}`);
  }

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  for (const sectionId of requiredSections) {
    if (!ids.has(sectionId)) {
      errors.push(`Missing required section: #${sectionId} on ${route.label}`);
    }
  }
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    if (!ids.has(match[1])) {
      errors.push(`Missing internal anchor target: #${match[1]} on ${route.label}`);
    }
  }

  if (!html.includes('class="is-active"') || !html.includes('aria-current="page"')) {
    errors.push(`Language switcher is missing its active state on ${route.label}`);
  }
  if (!html.includes('hreflang="en"') || !html.includes('hreflang="ja"')) {
    errors.push(`Language alternates are missing on ${route.label}`);
  }
  if (!html.includes("gallery-item")) {
    errors.push(`Gallery items are missing on ${route.label}`);
  }
}

if (existsSync(join(root, "dist", "index.html"))) {
  const homeHtml = readFileSync(join(root, "dist", "index.html"), "utf8");
  if (!homeHtml.includes("자세히 보기")) {
    errors.push("Korean landing page is missing its project detail link");
  }
}

for (const match of localAssetText.matchAll(/\/yougif-site\/([A-Za-z0-9_./% -]+)/g)) {
  const target = match[1].replace(/^yougif-site\//, "");
  if (target.startsWith("#")) continue;
  const full = join(root, "public", target);
  if (!existsSync(full)) {
    errors.push(`Missing public asset: /${target}`);
  }
}

const projectDetailRoutes = [
  join(root, "dist", "projects", "relay-vanguard", "index.html"),
  join(root, "dist", "projects", "broadcast", "index.html"),
  join(root, "dist", "projects", "shorts-automation", "index.html")
];
for (const route of projectDetailRoutes) {
  if (!existsSync(route)) {
    errors.push(`Missing project detail page: ${route}`);
  }
}

if (!clientScript.includes("document.querySelectorAll(\".gallery-item\")") || !clientScript.includes("openModal(lightbox)")) {
  errors.push("Gallery lightbox click handler is missing");
}

if (!css.includes("@media (max-width: 520px)") || !css.includes(".gallery-grid")) {
  errors.push("Mobile gallery layout rule is missing");
}

if (!css.includes("overflow: hidden") || !css.includes("overflow-x: auto")) {
  errors.push("Overflow control rules are missing");
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`validate-site passed: ${files.length} files checked`);
