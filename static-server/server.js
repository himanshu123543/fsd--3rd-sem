const http = require("http");
const os = require("os");

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Query string (?name=abc) hata kar sirf path lena
  const { pathname } = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  // Route 1: GET / -> plain text greeting
  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    });
    res.end("Hello! Welcome to the Node.js HTTP server.");
    return;
  }

  // Route 2: GET /about -> HTML page with custom headers
  if (req.method === "GET" && pathname === "/about") {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>About</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f0f4ff; padding: 40px; }
    h1 { color: #3b3bb3; }
    p { color: #333; font-size: 1.1rem; }
  </style>
</head>
<body>
  <h1>About This Server</h1>
  <p>This page is served by a Node.js server built with the http module.</p>
  <p><a href="/">Go back to home</a></p>
</body>
</html>`;

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "max-age=3600",
      "X-Powered-By": "Node.js http module",
    });
    res.end(html);
    return;
  }

  // Route 3: GET /info -> server and request metadata in JSON
  if (req.method === "GET" && pathname === "/info") {
    const info = {
      server: {
        port: PORT,
        platform: os.platform(),
        nodeVersion: process.version,
        uptimeSeconds: Math.floor(process.uptime()),
      },
      request: {
        method: req.method,
        url: req.url,
        headers: req.headers,
        clientIp: req.socket.remoteAddress,
        timestamp: new Date().toISOString(),
      },
    };

    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(info, null, 2));
    return;
  }

  // Route 4: ANY /* -> 404 Not Found
  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache",
  });
  res.end(`404 Not Found: ${req.method} ${req.url} is not a valid route.`);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Port number: ${PORT}`);
});