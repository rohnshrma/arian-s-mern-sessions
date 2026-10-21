import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(req.method);
  console.log(req.url);
  console.log(req.headers["user-agent"]);

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(`
        <h1>Hello!</h1>
        <p>you asked for <b>${req.url}</b> using <b>${req.method} method.</b></p>
        `);
});

server.listen(5500, () => {
  console.log("server started on port : 5500");
});
