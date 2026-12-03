const express = require("express")

const router = express.Router()




const {getStudent, postStudent, putStudent, deleteStudent} = require("../Controllers/StudentController")

router.get("/", getStudent);
router.post("/", postStudent);
router.put("/:id", putStudent);
router.delete("/:id", deleteStudent);



module.exports = router;

