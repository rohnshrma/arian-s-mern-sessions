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

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Page not found");
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  console.log(new Date().toLocaleTimeString(), req.method, url.pathname);

  try {
    const isApi =
      url.pathname === "/api/students" ||
      url.pathname.startsWith("/api/students/");
    if (isApi) return await studentsRouter(req, res, url);
    if (req.method === "GET") return await serveStatic(res, url);
    sendJson(res, 404, { error: "Route not found" });
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500;
    if (status === 500) console.log(err);
    if (!res.headersSent) {
      sendJson(res, status, {
        error:
          status === 500 ? "Something went wrong on the server" : err.message,
      });
    }
  }
});

server.listen(PORT, () => {
  console.log("Student tracker running on port : ", PORT);
});
