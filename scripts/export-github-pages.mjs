import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const docsDir = `${root}/docs`;
const clientDir = `${root}/dist/client`;
const workerPath = `${root}/dist/server/index.js`;

await mkdir(docsDir, { recursive: true });
await cp(clientDir, docsDir, { recursive: true, force: true });

const workerUrl = pathToFileURL(workerPath);
workerUrl.searchParams.set("github-pages-export", `${process.pid}-${Date.now()}`);
const worker = await import(workerUrl.href);

const response = await worker.default.fetch(
  new Request("https://example.com/"),
  {},
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static render failed with status ${response.status}`);
}

let html = await response.text();

html = html
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g, "")
  .replace(/<script\b[\s\S]*?<\/script>/g, "")
  .replace(/\sdata-rsc-css-href="[^"]*"/g, "")
  .replace(/\sdata-precedence="[^"]*"/g, "")
  .replace(/(href|src)="\/([^"#?]+)([#?][^"]*)?"/g, '$1="./$2$3"')
  .replace(/<meta name="codex-preview" content="development"\/>/g, "");

await writeFile(`${docsDir}/index.html`, html);
await writeFile(`${docsDir}/.nojekyll`, "");

const cssPath = `${docsDir}/assets/index-K-23yQt-.css`;
let css = await readFile(cssPath, "utf8");
css = css
  .replace(/url\(["']?\/assets\//g, "url(./")
  .replace(/url\(["']?\//g, "url(../");
await writeFile(cssPath, css);

console.log("Exported GitHub Pages site to docs/.");
