import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, "src/index.template.html"), "utf8");
const styles = readFileSync(join(here, "src/styles.css"), "utf8");
const app = readFileSync(join(here, "src/app.js"), "utf8");

if (!template.includes("/*__STYLES__*/") || !template.includes("/*__SCRIPT__*/")) {
  throw new Error("Template markers missing");
}

const html = template
  .replace("/*__STYLES__*/", styles)
  .replace("/*__SCRIPT__*/", app);

writeFileSync(join(here, "index.html"), html, "utf8");
console.log(`Built index.html (${html.length} chars)`);
