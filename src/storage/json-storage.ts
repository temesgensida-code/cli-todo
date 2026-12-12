import {readFile, writeFile,mkdir} from "node:fs/promises";

import path from "node:path";
import { Task } from "../types/task.js";

import { TaskRepository } from "./task-repository.js";

import { TaskStatus } from "../types/task.js";

function isTask(value: unknown): value is Task {
    return (
        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "number" &&
        "title" in value &&
        typeof value.title === "string" &&
        "status" in value &&
        Object.values(TaskStatus).includes(value.status as TaskStatus) &&
        "createdAt" in value &&
        typeof value.createdAt === "string" &&
        "updatedAt" in value &&
        typeof value.updatedAt === "string"
    );
}


export class JsonTaskRepository implements TaskRepository {
    private readonly filePath: string;

    constructor(filepath="../data/tasks.json") {
        this.filePath = path.resolve(filepath);
    }
    async getAll(): Promise<Task[]> {
        try {
            const data = await readFile(this.filePath, { encoding: "utf-8" });
            const tasks:unknown= JSON.parse(data);
            if (!Array.isArray(tasks)) {
                throw new Error("Invalid data format: expected an array of tasks");
            }
            // return tasks as Task[];
            if (!tasks.every(isTask)) {
                throw new Error("Invalid database format: invalid task data");
            }

            return tasks;
        }
        catch (error) {
            if ((error as NodeJS.ErrnoException).code === "ENOENT") {
                await this.save([]);
                return [];
            }
            throw error;
        }



 }

    async save(tasks: Task[]): Promise<void> {
        await mkdir(path.dirname(this.filePath), { recursive: true });
        const data = JSON.stringify(tasks, null, 2);
        await writeFile(this.filePath, data, { encoding: "utf-8" });
    }

}
