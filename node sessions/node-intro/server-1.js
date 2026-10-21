import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  //   res.end("Hello from node!");
});

server.listen(5500, () => {
  console.log("server started on port : 5500");
});
