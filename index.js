const express = require("express");
const mongoose = require("mongoose");

var app = express();

app.set("view engine", "ejs");

mongoose.connect("mongodb://localhost:27017/studentDB");

var Schema = mongoose.Schema;

var studentSchema = new Schema({
    name: String,
    marks: Number
});

var Student = mongoose.model("Student", studentSchema);

var data = [
    { name: "Aryan", marks: 80 },
    { name: "Riya", marks: 45 },
    { name: "John", marks: 60 }
];

Student.deleteMany({}).then(function() {
    Student.insertMany(data);
});

app.get("/students", function(req, res) {
    Student.find({}).then(function(list) {
        res.render("data", { students: list });
    });
});

app.listen(3000);
console.log("server started on port 3000");
