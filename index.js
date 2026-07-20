require("dotenv").config();

require("./backend/config/db");   // 👈 ఈ line add చేయి

const express = require("express");
const app = express();

app.use(express.json());

const studentRoutes = require("./backend/routes/studentRoutes");

app.use("/students", studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});