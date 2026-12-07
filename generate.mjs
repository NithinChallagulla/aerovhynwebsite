import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const pages = JSON.parse(readFileSync("src/meta.json", "utf8"));
const html = readFileSync("dist/index.html", "utf8");
const base = "https://aerovhyn.in";
for (const [path, [title, desc]] of Object.entries(pages)) {
  const dir = "dist" + path;
  mkdirSync(dir, { recursive: true });
  const url = base + path;
  const tags =
    '<title data-rh="true">' +
    title +
    '</title><link data-rh="true" rel="canonical" href="' +
    url +
    '"/><meta data-rh="true" name="description" content="' +
    desc +
    '"/>' +
    Object.entries({
      title,
      description: desc,
      url,
      type: "website",
      image: base + "/flight.webp",
    })
      .map(
        ([k, v]) =>
          '<meta data-rh="true" property="og:' + k + '" content="' + v + '"/>',
      )
      .join("");
  writeFileSync(dir + "/index.html", html.replace("</head>", tags + "</head>"));
}
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.keys(pages)
      .map((p) => "<url><loc>" + base + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml\n",
);
