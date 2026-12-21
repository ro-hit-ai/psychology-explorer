// Local Node.js server.
//   npm run dev    -> API + Vite dev server with hot reload, on one port
//   npm start      -> API + the built site from dist/ (run `npm run build` first)
// In production on Netlify the same API runs as a Netlify Function instead.
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { handle } from "../api/core.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const dev = process.argv.includes("--dev");
const port = Number(process.env.PORT) || 8787;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".json": "application/json" };

// Turn a Node request into a web Request, run the API, write the web Response back.
async function api(req, res) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const r = await handle(new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers: req.headers, body: req.method === "GET" ? undefined : body }));
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}

let vite;
if (dev) {
  const { createServer } = await import("vite");
  vite = await createServer({ root, server: { middlewareMode: true }, appType: "spa" });
}

async function serveStatic(req, res) {
  const dist = join(root, "dist");
  let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = join(dist, p);
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  try { if ((await stat(file)).isDirectory()) file = join(file, "index.html"); }
  catch { file = join(dist, "index.html"); }
  try {
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch { res.writeHead(404).end("Run `npm run build` first."); }
}

http.createServer((req, res) => {
  if (req.url === "/api" || req.url.startsWith("/api/")) return api(req, res).catch(() => { res.writeHead(500).end(); });
  if (vite) return vite.middlewares(req, res);
  serveStatic(req, res);
}).listen(port, () => console.log(`Psychology explorer on http://localhost:${port}${dev ? " (dev)" : ""}`));
