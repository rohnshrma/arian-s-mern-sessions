import http from "node:http";

const sendHtml = (res, status, html) => {
  res.writeHead(status, { "content-type": "text/html;charset=utf-8" });
  res.end(html);
};
const sendJson = (res, status, data) => {
  res.writeHead(status, { "content-type": "application/json;charset=utf-8" });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const route = `${req.method} ${url.pathname}`;

  switch (route) {
    case "GET /":
      return sendHtml(res, 200, "<h1>Home</h1><a href='/about'>About</a>");
    case "GET /about":
      return sendHtml(res, 200, "<h1>About Webigeeks</h1><a href='/'>Home</a>");
    case "GET /api/time":
      return sendJson(res, 200, { now: new Date().toISOString() });
    case "GET /greet":
      const name = url.searchParams.get("name") ?? "friend";
      const lang = url.searchParams.get("lang");
      const hello = lang === "hi" ? "Namaste" : "hello";
      return sendJson(res, 200, { message: `${hello} , ${name}` });
    default:
      return sendHtml(res, 404, "<h1>404 : Page not found</h1>");
  }
});

server.listen(3001, () => console.log("server started on port : 3001"));
