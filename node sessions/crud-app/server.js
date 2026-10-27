import http from "node:http";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { studentsRouter } from "./routes/students.js";
import { sendJson, HttpError } from "./lib/http-helpers.js";

const PORT = process.env.PORT ?? 3000;

const PUBLIC_DIR = path.join(import.meta.dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8", // web pages
  ".css": "text/css; charset=utf-8", // stylesheets
  ".js": "text/javascript; charset=utf-8", // browser JavaScript
  ".json": "application/json; charset=utf-8", // JSON data
  ".png": "image/png", // PNG images
  ".svg": "image/svg+xml", // SVG vector images
  ".ico": "image/x-icon", // favicon (browser tab icon)
};

async function serveStatic(res, url) {
  const relative =
    url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname);
  const filePath = path.join(PUBLIC_DIR, relative);

  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return sendJson(res, 403, { error: "Not Allowed" });
  }

  try {
    const content = await readFile(filePath);

    const type =
      MIME_TYPES[path.extname(filePath)] ?? "application/octet-stream";

    res.writeHead(200, { "Content-Type": type });
    res.end(content);
  } catch (err) {
    if (err.code !== "ENOENT" && err.code !== "EISDIR") throw err;

    res.writeHead(404, { "Content-Type": "text/plain:charset=utf-8" });
    res.end("Page not found");
  }
}
