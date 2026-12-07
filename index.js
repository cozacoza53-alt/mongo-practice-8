require("dotenv").config();

const mongoose = require("mongoose");

mongoose.connect(process.env.DB_URI)
    .then(() => {
        console.log("Успішне підключення до MongoDB Atlas!");
    })
    .catch((error) => {
        console.log("Помилка підключення:", error.message);
    });
