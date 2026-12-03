const mongoose = require("mongoose")

const StudentSchema =  new mongoose.Schema(
    {
        name:String,
        phone:String,
        age:Number,
        qualification:String,
        email:String,
        yearofpassedout:String
    }
)
const Student = mongoose.model("Student", StudentSchema);
module.exports = Student
