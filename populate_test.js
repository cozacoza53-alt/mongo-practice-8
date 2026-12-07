require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");
const Task = require("./models/Task");

async function testPopulate() {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log("Підключення успішне!");

        const user = await User.create({
            name: "Анна",
            email: "anna@example.com"
        });

        await Task.create({
            title: "Перевірити populate",
            description: "Тест зв'язку між користувачем і завданням",
            priority: 5,
            createdBy: user._id
        });

        const tasks = await Task.find()
            .populate("createdBy");

        console.log("\nРезультат populate:");
        console.log(tasks);

    } catch (error) {
        console.log("Помилка:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

testPopulate();