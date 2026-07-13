import { Router } from "express";
import { getTasks, getTask, createTask, updateTask, deleteTask } from "../controllers/tasks.controller.js"

const tasksRoutes = Router();

tasksRoutes.get("/", getTasks);

tasksRoutes.get("/:id", getTask)

tasksRoutes.post("/", createTask);

tasksRoutes.patch("/:id", updateTask)

tasksRoutes.delete("/:id", deleteTask)

export { tasksRoutes };