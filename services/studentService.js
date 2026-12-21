let students = [
    { id: 1, name: "gowri", age: 20 },
    { id: 2, name: "vijju", age: 20 },
    { id: 3, name: "lakshmi", age: 20 },
    { id: 4, name: "karthika", age: 24 },
    { id: 5, name: "ravi", age: 21 }
];

const getAllStudents = () => {
    return students;
};

const getStudentById = (id) => {
    return students.find(s => s.id === id);
};

const addStudent = (studentData) => {
    let newStudent = {
        id: students.length + 1,
        name: studentData.name,
        age: studentData.age
    };

    students.push(newStudent);
    return newStudent;
};

module.exports = { getAllStudents, getStudentById, addStudent };