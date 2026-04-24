"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var TodoApp = /** @class */ (function () {
    function TodoApp() {
        this.todos = [];
    }
    TodoApp.prototype.start = function () {
        console.log("\n📝 Welcome to Todo App\n");
        this.menu();
    };
    TodoApp.prototype.menu = function () {
        var _this = this;
        console.log("===== TODO MENU =====");
        console.log("1. View Tasks");
        console.log("2. Add Task");
        console.log("3. Delete Task");
        console.log("4. Exit");
        rl.question("Choose option: ", function (choice) {
            _this.handle(choice);
        });
    };
    TodoApp.prototype.handle = function (choice) {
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
    };
    TodoApp.prototype.viewTasks = function () {
        console.log("\n📋 Your Tasks:");
        if (this.todos.length === 0) {
            console.log("No tasks found.");
        }
        else {
            this.todos.forEach(function (task, index) {
                console.log("".concat(index + 1, ". ").concat(task));
            });
        }
        console.log("");
        this.menu();
    };
    TodoApp.prototype.addTask = function () {
        var _this = this;
        rl.question("Enter new task: ", function (task) {
            if (task.trim() !== "") {
                _this.todos.push(task);
                console.log("✅ Task added\n");
            }
            else {
                console.log("❌ Empty task not allowed\n");
            }
            _this.menu();
        });
    };
    TodoApp.prototype.deleteTask = function () {
        var _this = this;
        if (this.todos.length === 0) {
            console.log("❌ No tasks to delete\n");
            return this.menu();
        }
        this.viewTasks();
        rl.question("Enter task number to delete: ", function (input) {
            var index = Number(input) - 1;
            if (!isNaN(index) && index >= 0 && index < _this.todos.length) {
                _this.todos.splice(index, 1);
                console.log("🗑️ Task deleted\n");
            }
            else {
                console.log("❌ Invalid number\n");
            }
            _this.menu();
        });
    };
    return TodoApp;
}());
new TodoApp().start();
