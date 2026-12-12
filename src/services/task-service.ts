
import { TaskStatus } from "../types/task.js";

import type {
    Task,
    TaskId,
    TaskUpdate
} from "../types/task.js";

import type { TaskRepository } from "../storage/task-repository.js";

export class TaskService {
    constructor(private readonly repository: TaskRepository) {}

    async getTasks(): Promise<Task[]> {
        return await this.repository.getAll();
    }

    async addTask(title: string): Promise<Task> {
        if (!title.trim()) {
            throw new Error("Task title cannot be empty");
        }

        const tasks = await this.repository.getAll();

        const now = new Date().toISOString();

        const task: Task = {
            id: tasks.length > 0
                ? Math.max(...tasks.map(task => task.id)) + 1
                : 1,
            title: title.trim(),
            status: TaskStatus.PENDING,
            createdAt: now,
            updatedAt: now
        };

        tasks.push(task);
        await this.repository.save(tasks);

        return task;
    }

    async completeTask(id: TaskId): Promise<Task> {
        const tasks = await this.repository.getAll();

        const task = tasks.find(task => task.id === id);

        if (!task) {
            throw new Error(`Task ${id} not found`);
        }

        task.status = TaskStatus.COMPLETED;
        task.updatedAt = new Date().toISOString();

        await this.repository.save(tasks);

        return task;
    }

    async updateTask(
        id: TaskId,
        updates: TaskUpdate
    ): Promise<Task> {
        const tasks = await this.repository.getAll();

        const task = tasks.find(task => task.id === id);

        if (!task) {
            throw new Error(`Task ${id} not found`);
        }

        if (updates.title !== undefined) {
            if (!updates.title.trim()) {
                throw new Error("Task title cannot be empty");
            }

            task.title = updates.title.trim();
        }

        if (updates.status !== undefined) {
            task.status = updates.status;
        }

        task.updatedAt = new Date().toISOString();

        await this.repository.save(tasks);

        return task;
    }

    async deleteTask(id: TaskId): Promise<void> {
        const tasks = await this.repository.getAll();

        const filteredTasks = tasks.filter(task => task.id !== id);

        if (filteredTasks.length === tasks.length) {
            throw new Error(`Task ${id} not found`);
        }

        await this.repository.save(filteredTasks);
    }
}
