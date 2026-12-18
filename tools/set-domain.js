// Set the final domain everywhere in one step.
// Usage (from the project folder):  node tools/set-domain.js https://www.your-domain.com
// It replaces the current domain (read from assets/js/config.js) in every page,
// the sitemap, robots.txt and config.js. Run it again to change the domain later.
const fs = require("fs");
const next = (process.argv[2] || "").replace(/\/$/, "");
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(next)) {
  console.log("Please give the full domain, for example: node tools/set-domain.js https://www.example.com");
  process.exit(1);
}
const config = "assets/js/config.js";
const current = fs.readFileSync(config, "utf8").match(/domain:\s*"([^"]+)"/)[1];
const files = ["index.html", "lodge/index.html", "farm/index.html", "golf/index.html", "kimi/index.html", "sitemap.xml", "robots.txt", config];
for (const f of files) {
  const before = fs.readFileSync(f, "utf8");
  const after = before.split(current).join(next);
  fs.writeFileSync(f, after);
  console.log(`${f}: ${before.split(current).length - 1} replaced`);
}
console.log(`Domain changed from ${current} to ${next}`);
