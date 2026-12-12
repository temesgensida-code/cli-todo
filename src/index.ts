
import { JsonTaskRepository } from "./storage/json-storage.js";
import { TaskService } from "./services/task-service.js";
import { handleCommand } from "./cli/commands.js";

async function main(): Promise<void> {
    const repository = new JsonTaskRepository();
    const service = new TaskService(repository);

    try {
        await handleCommand(process.argv.slice(2), service);
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Error: ${error.message}`);
        } else {
            console.error("An unexpected error occurred.");
        }

        process.exitCode = 1;
    }
}

main();
