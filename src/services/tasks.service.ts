import { prisma } from "../lib/prisma.js"
import { TaskStatus } from "../generated/prisma/client.js"

type CreateTaskData = {
    title: string;
}

type UpdateTaskData = {
    title?: string;
    status?: TaskStatus;
}

export async function findAllTasks() {
    return prisma.task.findMany({
        orderBy: {
            createdAt: "desc",
        }
    })
}

export async function findTaskById(id: string) {
    return prisma.task.findUnique({
        where: {
            id,
        }
    })
}

export async function createTaskService(data: CreateTaskData) {
    return prisma.task.create({
        data,
    })
}

export async function updateTaskService(id: string, data: UpdateTaskData) {
    return prisma.task.update({
        where: { id },
        data,
    })
}

export async function deleteTaskService(id: string) {
    return prisma.task.delete({
        where: { id },
    })
}