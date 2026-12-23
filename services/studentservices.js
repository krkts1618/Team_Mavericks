
const students = require("../models/studentmodel");
exports.getAllStudents=()=>{
    return students;
};
exports.addStudent=(student)=>{
    students.push(student);
    return student;
};
exports.getStudentById=(id)=>{
    return students.find(student=>student.id===id);
};
exports.updateStudent = (id, updatedData) => {
    const index = students.findIndex(student => student.id === id);
    if (index === -1) {
        return null;
    }
    students[index] = { ...students[index], ...updatedData };
    return students[index];
};
exports.deleteStudent = (id) => {
    const index = students.findIndex(student => student.id === id);
    if (index === -1) {
        return null;
    }
    return students.splice(index, 1)[0];
};