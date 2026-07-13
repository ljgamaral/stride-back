import type { Request, Response } from "express";
import {
    createTaskSchema,
    updateTaskSchema
} from "../schemas/tasks.schema.js";
import {
    findAllTasks,
    findTaskById,
    createTaskService,
    updateTaskService,
    deleteTaskService
} from "../services/tasks.service.js";

export async function getTasks(req: Request, res: Response) {
    const tasks = await findAllTasks();

    return res.json(tasks)
}

export async function getTask(req: Request, res: Response) {
    const { id } = req.params;
    const task = await findTaskById(id);

    return res.json(task)
}

export async function createTask(req: Request, res: Response) {
    const parsedBody = createTaskSchema.safeParse(req.body);

    if(!parsedBody.success) {
        return res.status(400).json({
            message: "Dados inválidos",
            errors: {
                fields: parsedBody.error.flatten().fieldErrors,
                forms: parsedBody.error.flatten().formErrors
            }
        })
    }

    const task = await createTaskService(parsedBody.data);

    return res.status(201).json(task)
}

export async function updateTask(req: Request, res: Response) {
    const { id } = req.params;
    const parsedBody = updateTaskSchema.safeParse(req.body);

    if(!parsedBody.success) {
        return res.status(400).json({
            message: "Dados inválidos",
            errors: {
                fields: parsedBody.error.flatten().fieldErrors,
                forms: parsedBody.error.flatten().formErrors
            }
        })
    }

    const task = await findTaskById(id);

    if(!task) {
        return res.status(404).json({
            message: "Tarefa não encontrada"
        })
    }

    const updatedTask = await updateTaskService(id, parsedBody.data);

    return res.json(updatedTask)
}

export async function deleteTask(req: Request, res: Response) {
    const { id } = req.params;

    const task = await findTaskById(id);

    if(!task) {
        return res.status(404).json({
            message: "Tarefa não encontrada"
        })
    }

    await deleteTaskService(id);

    return res.status(204).send();
}