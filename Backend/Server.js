const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Connect to SQLite database file
const db = new sqlite3.Database("./zerotask.db", function (err) {
  if (err) {
    console.error("Database connection failed:", err.message);
    return;
  }

  console.log("Connected to SQLite database.");
});

// Create tasks table if it does not already exist
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL
  )
`);

app.get("/", function (req, res) {
  res.send("ZeroTask backend is running with SQLite.");
});

// GET all tasks
app.get("/tasks", function (req, res) {
  db.all("SELECT * FROM tasks ORDER BY id DESC", function (err, rows) {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch tasks." });
    }

    res.json(rows);
  });
});

// CREATE new task
app.post("/tasks", function (req, res) {
  const taskText = req.body.text;

  if (!taskText || taskText.trim() === "") {
    return res.status(400).json({ error: "Task text is required." });
  }

  const sql = "INSERT INTO tasks (text) VALUES (?)";

  db.run(sql, [taskText.trim()], function (err) {
    if (err) {
      return res.status(500).json({ error: "Failed to create task." });
    }

    res.status(201).json({
      id: this.lastID,
      text: taskText.trim()
    });
  });
});

// DELETE task by id
app.delete("/tasks/:id", function (req, res) {
  const taskId = Number(req.params.id);

  const sql = "DELETE FROM tasks WHERE id = ?";

  db.run(sql, [taskId], function (err) {
    if (err) {
      return res.status(500).json({ error: "Failed to delete task." });
    }

    res.json({ message: "Task deleted." });
  });
});

app.listen(PORT, function () {
  console.log(`Server running on http://localhost:${PORT}`);
});