/**
 * Production build for Tomcat: npm run build:production
 *
 * Writes dist-production/, the folder to upload to the production webapp
 * root. The repository itself stays as the Netlify staging build (noindex).
 *
 *   1. Copies only the files the live site serves: pages, css, js, images,
 *      icons, video, robots.txt, sitemap.xml, llms.txt, favicon and WEB-INF
 *      (web.xml + compiled filters; Java sources are left out). Build scripts,
 *      client source copies, docs and Netlify files are not copied.
 *   2. Switches the copy to production indexing (index,follow; thank-you and
 *      404 pages stay noindex; Tomcat X-Robots-Tag header off).
 *   3. Minifies first-party CSS and JS with esbuild.
 *   4. Recomputes the ?v= content versions from the minified files.
 *   5. Writes .br and .gz copies of HTML, CSS, JS, SVG, XML, TXT and JSON.
 *      WEB-INF/web.xml tells Tomcat's DefaultServlet to serve them
 *      (precompressed=br=.br,gzip=.gz) to browsers that accept them.
 *
 * Upload the whole folder; keep the previous production copy as the rollback.
 */
import fs from "node:fs"
import path from "node:path"
import zlib from "node:zlib"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import { transform } from "esbuild"

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const out = path.join(repo, "dist-production")

const COPY_DIRS = ["css", "js", "images", "icons", "video", "services"]
const COPY_ROOT_FILES = ["robots.txt", "sitemap.xml", "llms.txt", "favicon.svg"]
// Root .html files that are build inputs, not pages.
const SKIP_HTML = new Set(["faq-accordion-fragment.html"])
const COMPRESS_EXT = /\.(html|css|js|svg|xml|txt|json)$/i

function copy(rel) {
  const src = path.join(repo, rel)
  if (!fs.existsSync(src)) return
  fs.cpSync(src, path.join(out, rel), { recursive: true })
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p) : [p]
  })
}

const node = process.execPath
function run(script, ...args) {
  execFileSync(node, [path.join(repo, "scripts", script), ...args, "--root", out], { stdio: "inherit" })
}

// 1) Copy
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out)
for (const f of fs.readdirSync(repo)) {
  if (f.endsWith(".html") && !SKIP_HTML.has(f)) copy(f)
}
COPY_ROOT_FILES.forEach(copy)
COPY_DIRS.forEach(copy)
fs.mkdirSync(path.join(out, "WEB-INF"))
copy("WEB-INF/web.xml")
copy("WEB-INF/classes")

// 2) Production indexing
run("set-indexing.mjs", "index")

// 3) Minify first-party CSS and JS
let before = 0
let after = 0
for (const file of walk(out).filter((f) => /\.(css|js)$/i.test(f) && !/\.min\.(css|js)$/i.test(f))) {
  const src = fs.readFileSync(file, "utf8")
  const loader = file.endsWith(".css") ? "css" : "js"
  const { code } = await transform(src, { loader, minify: true, legalComments: "none", charset: "utf8" })
  fs.writeFileSync(file, code)
  before += Buffer.byteLength(src)
  after += Buffer.byteLength(code)
}
console.log(`minified CSS/JS: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`)

// 4) Versions from the minified files
run("cache-bust.mjs")

// 5) Pre-compressed copies
let raw = 0
let br = 0
let count = 0
for (const file of walk(out).filter((f) => COMPRESS_EXT.test(f) && !f.includes(`${path.sep}WEB-INF${path.sep}`))) {
  const data = fs.readFileSync(file)
  if (data.length < 1024) continue
  const brotli = zlib.brotliCompressSync(data, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: data.length },
  })
  const gzip = zlib.gzipSync(data, { level: 9 })
  fs.writeFileSync(file + ".br", brotli)
  fs.writeFileSync(file + ".gz", gzip)
  raw += data.length
  br += brotli.length
  count++
}
console.log(`pre-compressed ${count} files: ${(raw / 1024).toFixed(0)} KB -> ${(br / 1024).toFixed(0)} KB (brotli)`)
console.log(`\nProduction build ready: ${path.relative(repo, out)}/`)
