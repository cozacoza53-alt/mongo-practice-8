const Task = require("../models/Task");

async function createTask(data) {
    return await Task.create(data);
}

async function getAllTasks() {
    return await Task.find()
        .populate("createdBy")
        .sort({ createdAt: -1 });
}

async function getTaskById(id) {
    return await Task.findById(id);
}

async function getTasksByStatus(status) {
    return await Task.find({ status: status });
}

async function updateTask(id, updateData) {
    return await Task.findByIdAndUpdate(
        id,
        updateData,
        { returnDocument: "after", runValidators: true }
    );
}

async function markAsCompleted(id) {
    return await Task.findByIdAndUpdate(
        id,
        { status: "completed" },
        { returnDocument: "after" }
    );
}

async function deleteTask(id) {
    return await Task.findByIdAndDelete(id);
}

async function getTasksSummary() {
    return await Task.aggregate([
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 }
            }
        }
    ]);
}

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    getTasksByStatus,
    updateTask,
    markAsCompleted,
    deleteTask,
    getTasksSummary
};