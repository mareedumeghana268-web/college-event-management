const express = require('express');
const router = express.Router()
 
 
const studentController = require('../controller/student.controller')
 
 
router.get("/", studentController.getStudents);
router.post("/addStudent", studentController.addStudent);
router.put("/updateStudent/:id", studentController.updateStudent);
router.delete("/deleteStudent/:id", studentController.deleteStudent);
 
module.exports = router;