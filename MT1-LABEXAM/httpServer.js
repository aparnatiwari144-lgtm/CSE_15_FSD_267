import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// In-memory array for employee tasks
const tasks = [
  {
    id: 1,
    taskName: "Develop Login Page",
    assignedTo: "Rahul Sharma",
    status: "Pending"
  },
  {
    id: 2,
    taskName: "Design Database Schema",
    assignedTo: "Priya Verma",
    status: "Completed"
  }
];

const server = http.createServer((req, res) => {
  const { url, method } = req;

  // Route: GET /
  if (url === "/" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h1>Welcome to Employee Task Management Application</h1>
      <p>Built using Node.js Native HTTP & FS Modules.</p>
    `);
  }

  // Route: GET /tasks
  else if (url === "/tasks" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(tasks, null, 2));
  }

  // Route: GET /about
  else if (url === "/about" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <h2>About Employee Task Management</h2>
      <p>This application manages employee tasks, assignments, and statuses using Node.js.</p>
    `);
  }

  // Route: GET /home (Static file serving using FS module)
  else if (url === "/home" && method === "GET") {
    const filePath = path.join(__dirname, "public", "index.html");

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Failed to load index.html" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }

  // Route: POST /add-task
  else if (url === "/add-task" && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const parsedData = JSON.parse(body);
        const { id, taskName, assignedTo, status } = parsedData;

        // Validate required fields
        if (!id || !taskName || !assignedTo || !status) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              error: "Missing required fields: id, taskName, assignedTo, and status are required."
            })
          );
          return;
        }

        const newTask = { id, taskName, assignedTo, status };
        tasks.push(newTask);

        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            message: "Task added successfully",
            task: newTask
          })
        );
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid JSON payload" }));
      }
    });
  }

  // 404 Error Handling for invalid routes
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});