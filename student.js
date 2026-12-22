const express = require("express");
const app=express();
let students=[
    {
        id:1,name:"gowri",age:20
    },
    {
        id:2,name:"vijju",age:20
    },
    {
        id:3,name:"lakshmi",age:20
    },
    {
        id:4,name:"karthika",age:24
    },
    {
        id:5,name:"manasa",age:32
    }
]
app.get("/students/:id",(req,res)=>{
        const id=Number(req.params.id);
        const student = students.find(s=>s.id===id);
        if(!student)
        { 
            return res.status(404).json({
                message:"student not found"
        });
        }
        res.json({
            message:"student found",
            data:student
        });
});
app.listen(3000,()=>{
            console.log("server running at port 3000");
        });
