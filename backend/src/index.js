const express = require("express");
const connectDB  = require("./config/database");
require("dotenv").config();

const app = express();

connectDB().then(() => {
    console.log("DB connected successfully");
    app.listen(5000, () => {
        console.log("Successfully listening on port number 5000")
    })
}).catch((err) => {
    console.log("Cant connect to DB due to "+ err.message);
})