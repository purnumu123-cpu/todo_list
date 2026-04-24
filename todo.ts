import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

class TodoApp {
  private todos: string[] = [];

  start(): void {
    console.log("\n📝 Welcome to Todo App\n");
    this.menu();
  }

  private menu(): void {
    console.log("===== TODO MENU =====");
    console.log("1. View Tasks");
    console.log("2. Add Task");
    console.log("3. Delete Task");
    console.log("4. Exit");

    rl.question("Choose option: ", (choice: string) => {
      this.handle(choice);
    });
  }

  private handle(choice: string): void {
    switch (choice) {
      case "1":
        this.viewTasks();
        break;

      case "2":
        this.addTask();
        break;

      case "3":
        this.deleteTask();
        break;

      case "4":
        console.log("👋 Goodbye!");
        rl.close();
        break;

      default:
        console.log("❌ Invalid option\n");
        this.menu();
    }
  }

  private viewTasks(): void {
    console.log("\n📋 Your Tasks:");

    if (this.todos.length === 0) {
      console.log("No tasks found.");
    } else {
      this.todos.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
      });
    }

    console.log("");
    this.menu();
  }

  private addTask(): void {
    rl.question("Enter new task: ", (task: string) => {
      if (task.trim() !== "") {
        this.todos.push(task);
        console.log("✅ Task added\n");
      } else {
        console.log("❌ Empty task not allowed\n");
      }

      this.menu();
    });
  }

  private deleteTask(): void {
    if (this.todos.length === 0) {
      console.log("❌ No tasks to delete\n");
      return this.menu();
    }

    this.viewTasks();

    rl.question("Enter task number to delete: ", (input: string) => {
      const index = Number(input) - 1;

      if (!isNaN(index) && index >= 0 && index < this.todos.length) {
        this.todos.splice(index, 1);
        console.log("🗑️ Task deleted\n");
      } else {
        console.log("❌ Invalid number\n");
      }

      this.menu();
    });
  }
}

new TodoApp().start();
