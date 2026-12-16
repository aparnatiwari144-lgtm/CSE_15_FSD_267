import express from "express";

const app = express();
const PORT = 4000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Initial array with at least three sample employee tasks
let tasks = [
  {
    id: 1,
    taskName: "Develop Login Page",
    assignedTo: "Rahul Sharma",
    status: "Pending",
    priority: "High"
  },
  {
    id: 2,
    taskName: "Setup CI/CD Pipeline",
    assignedTo: "Sneha Gupta",
    status: "In Progress",
    priority: "Medium"
  },
  {
    id: 3,
    taskName: "Write Unit Tests",
    assignedTo: "Vikram Singh",
    status: "Completed",
    priority: "Low"
  }
];

// 1. GET /tasks - Retrieve all employee tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// 2. GET /tasks/:id - Retrieve a task by ID
app.get("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ message: `Task with ID ${taskId} not found` });
  }

  res.status(200).json(task);
});

// 3. POST /tasks - Add a new task
app.post("/tasks", (req, res) => {
  const { id, taskName, assignedTo, status, priority } = req.body;

  if (!id || !taskName || !assignedTo || !status || !priority) {
    return res.status(400).json({
      message: "All fields (id, taskName, assignedTo, status, priority) are required"
    });
  }

  const exists = tasks.some((t) => t.id === id);
  if (exists) {
    return res.status(400).json({ message: `Task with ID ${id} already exists` });
  }

  const newTask = { id, taskName, assignedTo, status, priority };
  tasks.push(newTask);

  res.status(201).json({
    message: "Task added successfully",
    task: newTask
  });
});

// 4. PUT /tasks/:id - Update task details
app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: `Task with ID ${taskId} not found` });
  }

  const { taskName, assignedTo, status, priority } = req.body;

  if (!taskName || !assignedTo || !status || !priority) {
    return res.status(400).json({
      message: "All fields (taskName, assignedTo, status, priority) are required for update"
    });
  }

  tasks[taskIndex] = {
    id: taskId,
    taskName,
    assignedTo,
    status,
    priority
  };

  res.status(200).json({
    message: "Task updated successfully",
    task: tasks[taskIndex]
  });
});

// 5. DELETE /tasks/:id - Delete a task
app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ message: `Task with ID ${taskId} not found` });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.status(200).json({
    message: `Task with ID ${taskId} deleted successfully`,
    task: deletedTask
  });
});

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});