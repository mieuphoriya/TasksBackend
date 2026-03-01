import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        status: {
            type: String,
            enum: ["todo", "in_progress", "done"],
            default: "todo"
        }
    },
    {
        timestamps: { createdAt: true, updatedAt: false }
    }
);

taskSchema.index({ createdAt: 1 });

export const Task = mongoose.model("Task", taskSchema);