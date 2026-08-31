const express = require("express");
const { getStudents, addStudent, updateStudent, deleteStudent } = require("../controllers/student");
const studentRouter = express.Router();

studentRouter.get("/",getStudents)
studentRouter.post("/",addStudent);
studentRouter.put("/:id",updateStudent);
studentRouter.delete("/:id",deleteStudent)

module.exports = studentRouter;
