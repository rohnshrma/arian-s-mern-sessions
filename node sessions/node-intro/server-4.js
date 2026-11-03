import http from "node:http";

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/echo") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try {
      const data = JSON.parse(raw || {});
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(
        JSON.stringify({
          youSent: data,
          message: "received",
          receivedAt: Date().now(),
        }),
      );
    } catch {
      res.writeHead(400, { "content-type": "application/json" });
      return res.end(JSON.stringify({ error: "That was not valid JSON" }));
    }
  }

  res.writeHead(404).end();
});

server.listen(5500, () => {
  console.log("server started on port : 5500");
});
