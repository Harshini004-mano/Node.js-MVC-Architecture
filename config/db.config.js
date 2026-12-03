const mongoose = require("mongoose")

const connectdb = async() => {

    try{
        await mongoose.connect(process.env.DB_URL); // MyDatabase is database name
        console.log("db connected")
         
    }catch(error){
        console.log(error, "db error");
    }
}

module.exports = connectdb