const express = require("express");
const mongoose = require("mongoose");

const app = express()

mongoose.connect(
    "mongodb+srv://list:list1234@cluster0.dxldefh.mongodb.net/?appName=Cluster0"
).then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
})
}).catch((err) => {
    console.log("Error connecting to MongoDB:", err);
})
//mongodb+srv://<db_username>:<db_password>@cluster0.dxldefh.mongodb.net/?appName=Cluster0
//mongodb+srv://rowahhassan888_db_user:<db_password>@cluster0.dxldefh.mongodb.net/?appName=Cluster0

app.get('/hello',(req,res) => {
    res.send("Hello World");
})

app.get('/hi',(req,res) => {
    res.send("Hi");
})

//WylJpI1eppodoLT0
