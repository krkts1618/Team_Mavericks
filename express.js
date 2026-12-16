
const express = require("express");
const app = express();
let students = [
    { 
        id: 1, name: "gowri", age: 20 
    },
    { 
        id: 2, name: "vijju", age: 20
     },
    {
         id: 3, name: "lakshmi", age: 20 
        },
    { 
        id: 4, name: "karthika", age: 24 
    },
    { 
        id: 5, name: "ravi", age: 21
    }
];
app.get("/students", function(req, res) 
{
    res.json(students);
}
);
app.get("/students/:id", function(req, res)
 {
    let id = Number(req.params.id);
    let student = null;
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            student = students[i];
            break;
        }
    }
    if (student == null) {
        res.json({ message: "Student not found" });
    }
    else {
        res.json(student);
    }
}
);
app.use(express.json());
app.post("/students", function(req, res) 
{
    let newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    students.push(newStudent);
    res.json(
        {
        message: "Student added successfully",
        student: newStudent
    }
);
}
);
app.listen(3001, function() 
{
    console.log("Server running on port 3001");
}
);
