const express = require("express");

const app = express();

app.use(express.json());

let todos = [];

// Home Route
app.get("/", (req, res) => {
    res.json({
    project: "Todo List Backend API",
    status: "Running Successfully"
});
});

// Get All Todos
app.get("/todos", (req, res) => {
    res.json(todos);
});

// Add Todo
app.post("/todos", (req, res) => {

    const { task } = req.body;

    if (!task || task.trim() === "") {
        return res.status(400).json({
            error: "Task is required"
        });
    }

    const newTodo = {
        id: Date.now(),
        task: task
    };

    todos.push(newTodo);

    res.status(201).json({
        message: "Todo Added Successfully",
        todo: newTodo
    });
});

// Delete Todo by ID

app.delete("/todos/:id", (req, res) => {

    const id = Number(req.params.id);

    todos = todos.filter(todo => todo.id !== id);

    res.json({
        message: "Todo Deleted Successfully"
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});