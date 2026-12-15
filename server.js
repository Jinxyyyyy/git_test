const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const assets = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
};

function createServer() {
  let tasks = [
    { id: 1, title: "Make your first commit", done: false },
    { id: 2, title: "Try creating a branch", done: false },
  ];
  let nextId = 3;

  function send(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
  }

  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");

      if (req.method === "GET" && assets[url.pathname]) {
        const [file, type] = assets[url.pathname];
        const content = await fs.readFile(path.join(__dirname, file));
        res.writeHead(200, { "Content-Type": type });
        res.end(content);
        return;
      }

      if (url.pathname === "/api/tasks" && req.method === "GET") {
        send(res, 200, tasks);
        return;
      }

      if (url.pathname === "/api/tasks" && req.method === "POST") {
        let body = "";
        for await (const chunk of req) {
          body += chunk;
          if (Buffer.byteLength(body) > 16384) {
            send(res, 413, { error: "Request is too large." });
            return;
          }
        }

        let input;
        try {
          input = JSON.parse(body);
        } catch {
          send(res, 400, { error: "Please send valid JSON." });
          return;
        }
        if (!input || typeof input.title !== "string" || !input.title.trim() || input.title.trim().length > 100) {
          send(res, 400, { error: "Task title must be between 1 and 100 characters." });
          return;
        }
        const task = { id: nextId++, title: input.title.trim(), done: false };
        tasks.push(task);
        send(res, 201, task);
        return;
      }

      const match = url.pathname.match(/^\/api\/tasks\/(\d+)$/);
      if (match && (req.method === "PATCH" || req.method === "DELETE")) {
        const task = tasks.find((item) => item.id === Number(match[1]));
        if (!task) {
          send(res, 404, { error: "Task not found." });
          return;
        }
        if (req.method === "PATCH") {
          task.done = !task.done;
          send(res, 200, task);
        } else {
          tasks = tasks.filter((item) => item.id !== task.id);
          send(res, 200, task);
        }
        return;
      }

      send(res, 404, { error: "Not found." });
    } catch (error) {
      console.error("Request failed:", error);
      if (!res.headersSent) send(res, 500, { error: "Something went wrong." });
      else res.destroy();
    }
  });
}

if (require.main === module) {
  createServer().listen(3000, "127.0.0.1", () => {
    console.log("Open http://localhost:3000");
  });
}

module.exports = { createServer };
