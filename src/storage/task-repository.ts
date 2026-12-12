import type { Task } from '../types/task.ts';

export interface TaskRepository {
    getAll(): Promise<Task[]>;
    save(tasks: Task[]): Promise<void>;
}