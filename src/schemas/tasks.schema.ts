import { z } from "zod"
import { TaskStatus } from "../generated/prisma/client.js"

export const createTaskSchema = z.object({
    title: z.string().min(2, "O título precisa ter pelo menos 2 caracteres"),
})

export const updateTaskSchema = z
    .object({
        title: z.string().min(2).optional(),
        status: z.enum(TaskStatus).optional(),
    }).strict();