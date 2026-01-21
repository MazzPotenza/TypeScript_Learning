// src/index.ts
import http, { IncomingMessage, ServerResponse } from "http";

const port = 3000;
const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  res.end("Hello from TypeScript + Node!");
});

server.listen(port, () => {
  console.log("Server running on http://localhost:" + port);
});
