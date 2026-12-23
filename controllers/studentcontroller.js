const studentService = require("../services/studentservices");
exports.getAllStudents=(req,res)=>{
    const students= studentService.getAllStudents();
    res.json(students);
};
exports.addStudent = (req, res) => {
    const student = studentService.addStudent(req.body);

    res.status(201).json(student);
};
exports.getStudentById=(req,res)=>{
    const id=Number(req.params.id);
    const student=studentService.getStudentById(id);
    if(!student)
    {
        return res.status(404).json(
            {
                message:"student not found"
            });
    }
           res.json(student);
};
exports.updateStudent = (req, res) => {
    const id = Number(req.params.id);

    const updatedStudent = studentService.updateStudent(id, req.body);

    if (!updatedStudent) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(updatedStudent);
};
exports.deleteStudent = (req, res) => {
    const id = Number(req.params.id);

    const deletedStudent = studentService.deleteStudent(id);

    if (!deletedStudent) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent
    });
};