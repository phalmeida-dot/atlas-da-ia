
// GitHub Pages responde 404 (com o app via 404.html) em rotas internas abertas direto.
// Copiamos o index.html para <rota>/index.html para que cada rota responda 200.
import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist/client");
const index = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

const routes = fs
  .readdirSync("src/routes")
  .filter((f) => f.endsWith(".tsx") && !f.startsWith("__") && !f.includes("$"))
  .map((f) => f.replace(/\.tsx$/, ""))
  .filter((r) => r !== "index");

const slugs = new Set();
const catalog = fs.readFileSync("src/data/catalog.ts", "utf8");
for (const m of catalog.matchAll(/^\s+id: "([^"]+)"/gm)) slugs.add(m[1]);
const discovered = JSON.parse(fs.readFileSync("public/data/discovered-ais.json", "utf8"));
for (const d of discovered) if (d.id) slugs.add(String(d.id));

let n = 0;
for (const r of routes) {
  fs.mkdirSync(path.join(DIST, r), { recursive: true });
  fs.writeFileSync(path.join(DIST, r, "index.html"), index);
  n++;
}
for (const s of slugs) {
  if (!/^[\w.-]+$/.test(s)) continue;
  fs.mkdirSync(path.join(DIST, "ia", s), { recursive: true });
  fs.writeFileSync(path.join(DIST, "ia", s, "index.html"), index);
  n++;
}
console.log("prerender estático:", n, "rotas (", routes.length, "páginas +", slugs.size, "fichas )");
