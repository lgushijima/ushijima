import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const localMachine = /[\\/]Projetos[\\/]|[\\/]Users[\\/]lgu85[\\/]/i.test(root)

if (localMachine && process.env.SMARTERASP !== "1") {
  console.log("promote-dist: skipped on local machine")
  process.exit(0)
}

if (!fs.existsSync(path.join(dist, "index.html"))) {
  console.error("promote-dist: dist/index.html not found")
  process.exit(1)
}

function copyRecursive(from, to) {
  const stat = fs.statSync(from)
  if (stat.isDirectory()) {
    fs.mkdirSync(to, { recursive: true })
    for (const entry of fs.readdirSync(from)) {
      copyRecursive(path.join(from, entry), path.join(to, entry))
    }
    return
  }
  fs.mkdirSync(path.dirname(to), { recursive: true })
  fs.copyFileSync(from, to)
}

copyRecursive(dist, root)

for (const leftover of ["app_offline.htm", "app_offline.html"]) {
  const leftoverPath = path.join(root, leftover)
  if (fs.existsSync(leftoverPath)) {
    fs.unlinkSync(leftoverPath)
    console.log(`promote-dist: removed ${leftover}`)
  }
}

console.log("promote-dist: copied dist/ to site root")
