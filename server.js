const express = require("express");
const mongoose = require("mongoose");

const requestRoutes = require("./routes/requestRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api", require("./routes/requestRoutes"));

app.use("/api", requestRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/workflowDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// 👇 THIS IS UPDATED
app.get("/", (req,res)=>{
res.sendFile(__dirname + "/public/login.html");
});

app.listen(5000, ()=>{
console.log("Server running on port 5000");
});