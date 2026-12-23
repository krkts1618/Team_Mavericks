const express=require("express");
const router=express.Router();
router.use((req, res, next) => {
    console.log("Student router middleware executed");
    next();
});
const studentcontroller=require("../controllers/studentcontroller");
router.get("/", studentcontroller.getAllStudents);
router.post("/", studentcontroller.addStudent);
router.get("/:id", studentcontroller.getStudentById);
router.put("/:id", studentcontroller.updateStudent);
router.delete("/:id", studentcontroller.deleteStudent);
module.exports = router;