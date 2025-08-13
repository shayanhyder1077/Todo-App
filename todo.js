let todo = [];

while (true) {
    let req = prompt("Please enter your request (add, list, delete, quit):");

    if (req === "quit") {
        console.log("Quitting the app");
        break;
    } 
    else if (req === "list") {
        console.log("--------------");
        for (let i = 0; i < todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("--------------");
    } 
    else if (req === "add") {
        let task = prompt("Please enter the task to add:");
        todo.push(task);
        console.log("Task added");
    } 
    else if (req === "delete") {
        let idx = parseInt(prompt("Please enter the index of the task to delete:"), 10);
        if (!isNaN(idx) && idx >= 0 && idx < todo.length) {
            todo.splice(idx, 1);
            console.log("Task deleted");
        } else {
            console.log("Invalid index");
        }
    } 
    else {
        console.log("Unknown command");
    }
}
