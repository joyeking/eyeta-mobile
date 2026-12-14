import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
const isFile = (p) => { try { return statSync(p).isFile(); } catch { return false; } };
import { join, extname } from "node:path";
const root = "out";
const types = { ".html": "text/html", ".webp": "image/webp", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "text/xml", ".txt": "text/plain" };
createServer((req, res) => {
  let f = decodeURIComponent((req.url || "/").split("?")[0]);
  if (f.endsWith("/")) f += "index.html";
  let fp = join(root, f);
  if (!isFile(fp) && !extname(f)) fp = join(root, f + ".html");
  if (!isFile(fp) || !fp.startsWith(root)) fp = join(root, "index.html");
  res.setHeader("Content-Type", types[extname(fp)] || "application/octet-stream");
  res.end(readFileSync(fp));
}).listen(Number(process.env.PORT || 3100), "0.0.0.0", () => console.log("serving on " + (process.env.PORT || 3100)));