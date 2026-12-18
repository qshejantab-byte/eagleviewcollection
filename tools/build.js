// Build the production package: copies only public files into dist/.
// Usage (from the project folder):  node tools/build.js
// Upload the contents of dist/ to the web root. Nothing else is needed.
const fs = require("fs");
const path = require("path");

const OUT = "dist";
const PUBLIC = ["index.html", "404.html", "favicon.ico", "lodge", "farm", "golf", "kimi", "assets", "sitemap.xml", "robots.txt", ".htaccess"];

// On Vercel (which sets VERCEL=1) .htaccess is not used and would be served as a public file: leave it out.
// Vercel gets the same headers from vercel.json instead.
const items = process.env.VERCEL ? PUBLIC.filter(f => f !== ".htaccess") : PUBLIC;

fs.rmSync(OUT, { recursive: true, force: true });
for (const item of items) fs.cpSync(item, path.join(OUT, item), { recursive: true });

// List what was packaged and make sure nothing internal slipped in
const files = [];
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
  const p = path.join(dir, e.name);
  e.isDirectory() ? walk(p) : files.push({ p, size: fs.statSync(p).size });
});
walk(OUT);
const bad = files.filter(f => /_source-assets|_qa|tools|\.md$/.test(f.p));
const total = files.reduce((s, f) => s + f.size, 0);
console.log(`dist/ ready: ${files.length} files, ${(total / 1048576).toFixed(1)} MB`);
console.log(bad.length ? "WARNING internal files found:\n" + bad.map(f => f.p).join("\n") : "Check passed: no internal files in the package.");
