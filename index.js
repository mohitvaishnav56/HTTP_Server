const http = require("http");
const url = require("url");

const PORT = 5000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // Set default headers
  res.setHeader("Content-Type", "application/json");

  // ROUTES
  if (path === "/" && method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome to Pure Node HTTP Server 🚀" }));
  }

  else if (path === "/about" && method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "This is About Page" }));
  }

  else if (path === "/users" && method === "GET") {
    const users = [
      { id: 1, name: "Mohit" },
      { id: 2, name: "Rahul" },
    ];

    res.writeHead(200);
    res.end(JSON.stringify(users));
  }

  else if (path === "/users" && method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const parsedBody = JSON.parse(body);

      res.writeHead(201);
      res.end(JSON.stringify({
        message: "User created successfully",
        data: parsedBody
      }));
    });
  }

  else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Route Not Found ❌" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
