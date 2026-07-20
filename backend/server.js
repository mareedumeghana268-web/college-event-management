const express = require("express");
const db = require("./config/db");

const app = express();

app.get("/", (req, res) => {
    res.send("Backend is Running Successfully!");
});

app.listen(5000, () => {
    console.log("Server started on http://localhost:5000");
});