export enum TaskStatus {
    PENDING = 'PENDING',
    COMPLETED = 'COMPLETED',
}

export type TaskId=number;

export interface Task {
    id: TaskId;
    title: string;
    description?: string;
    status: TaskStatus;
    createdAt: string;
    updatedAt: string;
}

export type TaskUpdate= Partial<
    Pick<Task, 'title' | 'status'>
>;
