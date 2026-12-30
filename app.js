const express = require("express");
const Todo = require("./models/Todo");

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send("Lab 10 API is running"));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/todos", async (req, res) => {
  try {
    res.json(await Todo.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/todos", async (req, res) => {
  try {
    const todo = await Todo.create({ title: req.body.title });
    res.status(201).json(todo);
  } catch (err) {
    const status = err.name === "ValidationError" ? 400 : 500;
    res.status(status).json({ error: err.message });
  }
});

module.exports = app;
