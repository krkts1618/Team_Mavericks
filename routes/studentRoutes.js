const express = require("express");
const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    createstudent,
    testError
} = require("../controllers/studentController");

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", createstudent);
router.use((req, res, next) => {
    console.log("Student router middleware executed");
    next();
});
module.exports = router;