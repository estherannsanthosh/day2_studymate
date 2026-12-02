
// Display today's date
document.getElementById("date").textContent =
    new Date().toDateString();

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add a new task
function addTask() {
    let input = document.getElementById("taskInput");
    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    input.value = "";
    saveTasks();
}

// Display all tasks
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("done");
        }

        let span = document.createElement("span");
        span.textContent = task.name;

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = task.completed;
        check.style.flex = "none";
        check.addEventListener("change", () => {
            tasks[index].completed = check.checked;
            saveTasks();
        });

        let del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete";

        del.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
        });

        li.append(check, span, del);
        list.appendChild(li);
    });

    updateStats();
}

// Update dashboard numbers
function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;
    let remaining = total - completed;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("remaining").textContent = remaining;

    let percentage = total === 0 ? 0 :
        Math.round((completed / total) * 100);

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% completed";
}

// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Show saved tasks when page opens
displayTasks();
