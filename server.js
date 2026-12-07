import fs from "node:fs"
import http from "node:http"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, "dist")
const staticRoot = fs.existsSync(path.join(distDir, "index.html")) ? distDir : __dirname

const MIME = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".mjs": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
}

function safeFile(urlPath) {
  const decoded = decodeURIComponent((urlPath || "/").split("?")[0])
  const relative = decoded.replace(/^\/+/, "") || "index.html"
  const candidate = path.normalize(path.join(staticRoot, relative))
  if (!candidate.startsWith(staticRoot)) {
    return path.join(staticRoot, "index.html")
  }
  return candidate
}

const server = http.createServer((req, res) => {
  let filePath = safeFile(req.url === "/" ? "/index.html" : req.url)

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      if (path.extname(filePath)) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
        res.end("Not found")
        return
      }
      filePath = path.join(staticRoot, "index.html")
    }

    const ext = path.extname(filePath).toLowerCase()
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=31536000",
    })
    fs.createReadStream(filePath).pipe(res)
  })
})

server.listen(process.env.PORT || 8080)
