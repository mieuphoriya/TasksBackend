import express from "express";
import { getTasks, simulateTasks } from "../controllers/taskController.js";

const router = express.Router();

router.get("/tasks", getTasks);
router.post("/simulate", simulateTasks);

export default router;