// GitHub Pages has no SPA fallback: give every route its own HTML file.
import { copyFileSync, writeFileSync } from "node:fs";
for (const r of ["about", "experience", "projects", "contact", "404"]) copyFileSync("dist/index.html", `dist/${r}.html`);
writeFileSync("dist/.nojekyll", "");
