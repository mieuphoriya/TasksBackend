import { Task } from "../models/Task.js";

export const getTasks = async (req, res) => {
    const { after } = req.query;

    if (!after) {
        const tasks = await Task.find()
            .sort({ createdAt: -1 })
            .limit(20);

        return res.json(tasks.reverse());
    }

    const tasks = await Task.find({
        createdAt: { $gt: new Date(after) }
    }).sort({ createdAt: 1 });

    res.json(tasks);
};

export const simulateTasks = async (req, res) => {
    console.log("SIMULATE endpoint called");

    let counter = 0;

    const interval = setInterval(async () => {
        if (counter === 10) {
            clearInterval(interval);
            return;
        }

        await Task.create({
            title: `Task ${Date.now()}`,
            status: "todo"
        });

        counter++;
    }, 5000);

    res.json({ message: "Simulation started" });
};