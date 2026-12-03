
const express = require("express");
require('dotenv').config();
const connectdb = require("./config/db.config");

const Studentrouter = require("./routes/StudentRoutes");
const TrainerRouter = require("./routes/TrainerRoutes");

const app = express();

app.use(express.json());

connectdb();

app.use("/student", Studentrouter);
app.use("/trainer", TrainerRouter);

app.listen(process.env.PORT, () => {
    console.log("server started port 3000");
});
