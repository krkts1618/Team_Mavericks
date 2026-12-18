
const express = require("express");
const app = express();
app.use(express.json());
let tasks = [
    {
        id: 1,
        title: "Learn Express",
        description: "Complete Day 7",
        status: "pending",
        priority: "high",
        assignedTo: "Gowri",
        createdAt: "2026-12-18",
        dueDate: "2026-12-25"
    },
    {
        id: 2,
        title: "Practice JavaScript",
        description: "Revise array concepts",
        status: "completed",
        priority: "medium",
        assignedTo: "Gowri",
        createdAt: "2026-12-17",
        dueDate: "2026-12-20"
    }
];
app.get("/tasks", (req, res) => {
    res.json(tasks);
});
app.get("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            return res.json(tasks[i]);
        }
    }
    res.status(404).json({
        message: "Task not found"
    });
});
app.post("/tasks", (req, res) => {
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || "pending",
        priority: req.body.priority || "medium",
        assignedTo: req.body.assignedTo,
        createdAt: new Date().toISOString().split("T")[0],
        dueDate: req.body.dueDate
    };
    tasks.push(newTask);
    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});
app.put("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            tasks[i] = {
                id: taskId,
                title: req.body.title,
                description: req.body.description,
                status: req.body.status,
                priority: req.body.priority,
                assignedTo: req.body.assignedTo,
                createdAt: tasks[i].createdAt,
                dueDate: req.body.dueDate
            };
            return res.json({
                message: "Task updated successfully",
                task: tasks[i]
            });
        }
    }
    res.status(404).json({
        message: "Task not found"
    });
});
app.patch("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            if (req.body.title !== undefined) {
                tasks[i].title = req.body.title;
            }
            if (req.body.description !== undefined) {
                tasks[i].description = req.body.description;
            }
            if (req.body.status !== undefined) {
                tasks[i].status = req.body.status;
            }
            if (req.body.priority !== undefined) {
                tasks[i].priority = req.body.priority;
            }
            if (req.body.assignedTo !== undefined) {
                tasks[i].assignedTo = req.body.assignedTo;
            }
            if (req.body.dueDate !== undefined) {
                tasks[i].dueDate = req.body.dueDate;
            }
            return res.json({
                message: "Task partially updated",
                task: tasks[i]
            });
        }
    }
    res.status(404).json({
        message: "Task not found"
    });
});
app.delete("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            tasks.splice(i, 1);
            return res.json({
                message: "Task deleted successfully"
            });
        }
    }
    res.status(404).json({
        message: "Task not found"
    });
});
app.get("/search", (req, res) => {
    const searchText = req.query.q;
    if (!searchText) {
        return res.status(400).json({
            message: "Please provide a search value"
        });
    }
    const result = tasks.filter(task =>
        task.title.toLowerCase().includes(searchText.toLowerCase()) ||
        task.description.toLowerCase().includes(searchText.toLowerCase())
    );
    res.json(result);
});
app.get("/filter", (req, res) => {
    let result = tasks;
    if (req.query.status) {
        result = result.filter(task =>
            task.status === req.query.status
        );
    }
    if (req.query.priority) {
        result = result.filter(task =>
            task.priority === req.query.priority
        );
    }
    if (req.query.assignedTo) {
        result = result.filter(task =>
            task.assignedTo.toLowerCase() === req.query.assignedTo.toLowerCase()
        );
    }
    res.json(result);
});
app.get("/sort", (req, res) => {
    const sortBy = req.query.by;

    let result = [...tasks];

    if (sortBy === "createdAt") {
        result.sort((a, b) =>
            new Date(a.createdAt) - new Date(b.createdAt)
        );
    }
    else if (sortBy === "dueDate") {
        result.sort((a, b) =>
            new Date(a.dueDate) - new Date(b.dueDate)
        );
    }
    else if (sortBy === "priority") {
        const priorityOrder = {
            high: 1,
            medium: 2,
            low: 3
        };

        result.sort((a, b) =>
            priorityOrder[a.priority] - priorityOrder[b.priority]
        );
    }
    else {
        return res.status(400).json({
            message: "Invalid sort option"
        });
    }
    res.json(result);
});
app.get("/pagination", (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 2;
    if (page < 1 || limit < 1 || !Number.isInteger(page) || !Number.isInteger(limit)) {
        return res.status(400).json({
            message: "Page and limit must be positive integers"
        });
    }
    const startIndex = (page - 1) * limit;
    const result = tasks.slice(
        startIndex,
        startIndex + limit
    );
    res.json({
        page: page,
        limit: limit,
        totalTasks: tasks.length,
        totalPages: Math.ceil(tasks.length / limit),
        tasks: result
    });
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Task Management API running on port ${PORT}`);
});
