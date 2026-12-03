const mongoose = require("mongoose")

const TrainerSchema =  new mongoose.Schema(
    {
        name:String,
        phone:String,
        age:Number,
        techstack:String,
        email:String
    }
)

const Trainer = mongoose.model ("Trainer", TrainerSchema)
module.exports = Trainer