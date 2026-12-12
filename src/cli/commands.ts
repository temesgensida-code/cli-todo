
import { TaskService } from "../services/task-service.js";
import { TaskStatus } from "../types/task.js";

export async function handleCommand(
    args: string[],
    service: TaskService
): Promise<void> {
    const [command, ...params] = args;

    switch (command) {
        case "add": {
            const title = params.join(" ");

            const task = await service.addTask(title);

            console.log(`✓ Task created: [${task.id}] ${task.title}`);
            break;
        }

        case "list": {
            const tasks = await service.getTasks();

            const filter = params[0];

            const filteredTasks = tasks.filter(task => {
                if (filter === "--completed") {
                    return task.status === TaskStatus.COMPLETED;
                }

                if (filter === "--pending") {
                    return task.status === TaskStatus.PENDING;
                }

                return true;
            });

            if (filteredTasks.length === 0) {
                console.log("No tasks found.");
                break;
            }

            for (const task of filteredTasks) {
                const status = task.status === TaskStatus.COMPLETED
                    ? "✓"
                    : " ";

                console.log(`[${task.id}] [${status}] ${task.title}`);
            }

            break;
        }

        case "complete": {
            const id = Number(params[0]);

            if (!Number.isInteger(id) || id <= 0) {
                throw new Error("Please provide a valid task ID.");
            }

            const task = await service.completeTask(id);

            console.log(`✓ Completed: ${task.title}`);
            break;
        }

        case "delete": {
            const id = Number(params[0]);

            if (!Number.isInteger(id) || id <= 0) {
                throw new Error("Please provide a valid task ID.");
            }

            await service.deleteTask(id);

            console.log(`✓ Task ${id} deleted.`);
            break;
        }

        case "update": {
            const id = Number(params[0]);
            const title = params.slice(1).join(" ");

            if (!Number.isInteger(id) || id <= 0) {
                throw new Error("Please provide a valid task ID.");
            }

            if (!title.trim()) {
                throw new Error("Please provide a new task title.");
            }

            const task = await service.updateTask(id, { title });

            console.log(`✓ Updated: ${task.title}`);
            break;
        }

        case "help":
        case undefined: {
            console.log(`
Todo CLI - Available Commands

  add <title>             Add a task
  list                    List all tasks
  list --pending          List pending tasks
  list --completed        List completed tasks
  complete <id>           Complete a task
  update <id> <title>     Update a task
  delete <id>             Delete a task
  help                    Show this help message
            `);
            break;
        }

        default:
            throw new Error(`Unknown command: ${command}. Use "help" for commands.`);
    }
}
