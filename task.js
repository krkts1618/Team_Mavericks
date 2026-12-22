const express=require("express");
const app=express();
   let tasks = [
    {
        id: 1,
        title: "Login Page",
        description: "Develop a secure login page for the application",
        status: "pending",
        priority: "high",
        assignedTo: "gowri",
        createdAt: "2026-12-20",
        dueDate: "2026-12-25"
    },
    {
        id: 2,
        title: "Registration Page",
        description: "Create a user registration form with validation",
        status: "in-progress",
        priority: "medium",
        assignedTo: "vijju",
        createdAt: "2026-12-18",
        dueDate: "2026-12-28"
    },
    {
        id: 3,
        title: "Dashboard Design",
        description: "Design the main dashboard with task statistics",
        status: "completed",
        priority: "low",
        assignedTo: "lakshmi",
        createdAt: "2026-12-15",
        dueDate: "2026-12-22"
    },
    {
        id: 4,
        title: "API Integration",
        description: "Integrate backend APIs with the frontend",
        status: "pending",
        priority: "high",
        assignedTo: "karthika",
        createdAt: "2026-12-21",
        dueDate: "2026-12-30"
    },
    {
        id: 5,
        title: "Database Setup",
        description: "Configure database collections and schemas",
        status: "in-progress",
        priority: "medium",
        assignedTo: "manasa",
        createdAt: "2026-12-19",
        dueDate: "2026-12-27"
    }
];
const priorityOrder={
    hign:1,
    medium:2,
    low:3
}
app.get("/tasks",(req,res)=>
{
    res.status(200).json(
        {
            message:"retrived sucesfully",
            data:tasks
        }
    );
});
app.get("/tasks/search",(req,res)=>{
    const search=req.query.search.toLowerCase();
    const result = tasks.filter(t=>t.title.toLowerCase().includes(search)||t.description.toLowerCase().includes(search));
    res.status(200).json({
        message:"ok",
        data:result
    });
});
app.get("/tasks/filter",(req,res)=>
{
    const status=req.query.status;
    const result=tasks.filter(t=>t.status===status);
    res.status(200).json({
        message:"task filterd succesffuly",
        data:result
    });
});
app.get("/tasks/priority",(req,res)=>{
    const priority=req.query.priority;
    const result=tasks.filter(t=>t.priority===priority);
    res.status(200).json({
        message:"priority kept succesfully",
        data:result
    });
});
app.get("/tasks/assigned",(req,res)=>{
    const assignedTo =req.query.assignedTo;
    const result = tasks.filter(t=>t.assignedTo===assignedTo);
    res.status(200).json(
        {
            message:"tasks retrives succesfully",
            data:result
        }
    );
});
app.get("/tasks/sort", (req, res) => {
    const result = [...tasks].sort((a, b) =>
        new Date(a.createdAt) - new Date(b.createdAt)
    );

    res.status(200).json({
        message: "Tasks sorted successfully",
        data: result
    });
});
app.get("/tasks/sort/dueDate", (req, res) => {

    const result = tasks.sort((a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
    );

    res.status(200).json({
        message: "Tasks sorted by due date successfully",
        data: result
    });
});
app.get("/tasks/sort/priority", (req, res) => {

    const result = [...tasks].sort((a, b) =>
        priorityOrder[a.priority] - priorityOrder[b.priority]
    );

    res.status(200).json({
        message: "Tasks sorted by priority successfully",
        data: result
    });
});
// Pagination
app.get("/tasks/pagination", (req, res) => {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 2;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const result = tasks.slice(startIndex, endIndex);

    res.status(200).json({
        message: "Tasks retrieved successfully",
        currentPage: page,
        totalTasks: tasks.length,
        totalPages: Math.ceil(tasks.length / limit),
        data: result
    });

});

app.listen(3001,()=>{
    console.log("server running on port 3001");
});