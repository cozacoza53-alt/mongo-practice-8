require("dotenv").config();

const mongoose = require("mongoose");
const {
    createTask,
    getAllTasks,
    getTaskById,
    getTasksByStatus,
    updateTask,
    markAsCompleted,
    deleteTask,
    getTasksSummary
} = require("./controllers/TaskController");

async function testCRUD() {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log("Підключення успішне!\n");

        // CREATE
        const task1 = await createTask({
            title: "Вивчити MongoDB",
            description: "Виконати практичну роботу №8",
            priority: 5
        });
        console.log("CREATE:", task1);

        const task2 = await createTask({
            title: "Виконати домашнє завдання",
            priority: 3
        });
        console.log("CREATE:", task2);

        // READ
        console.log("\nREAD — всі справи:");
        console.log(await getAllTasks());

        console.log("\nREAD — пошук за ID:");
        console.log(await getTaskById(task1._id));

        console.log("\nREAD — справи зі статусом pending:");
        console.log(await getTasksByStatus("pending"));

        // UPDATE
        console.log("\nUPDATE — оновлення:");
        console.log(await updateTask(task1._id, {
            priority: 4
        }));

        console.log("\nUPDATE — завершення справи:");
        console.log(await markAsCompleted(task1._id));

        // AGGREGATION
        console.log("\nAGGREGATION — підрахунок:");
        console.log(await getTasksSummary());

        // DELETE
        console.log("\nDELETE — видалення:");
        console.log(await deleteTask(task2._id));

        console.log("\nУсі операції перевірено!");

    } catch (error) {
        console.log("Помилка:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

testCRUD();
