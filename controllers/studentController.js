const {
    getAllStudents: fetchAllStudents,
    getStudentById: fetchStudentById,
    addStudent
} = require("../services/studentService");

const getAllStudents = (req, res) => {
    const students = fetchAllStudents();
    res.json(students);
};

const getStudentById = (req, res) => {
    let id = Number(req.params.id);
    let student = fetchStudentById(id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
};

const createstudent = (req, res) => {
    let newStudent = addStudent(req.body);

    res.status(201).json({
        message: "student added sucessfully",
        student: newStudent
    });
};
module.exports = {
    getAllStudents,
    getStudentById,
    createstudent,
};