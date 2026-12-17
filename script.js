
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
let currentFilter = "All";

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        priority: priority,
        dueDate: dueDate,
        completed: false
    });

    input.value = "";
    document.getElementById("dueDate").value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "Pending") {
            return !task.completed;
        }

        if (currentFilter === "Completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task";

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.name;

        if (task.completed) {
            title.classList.add("completed-task");
        }

        const details = document.createElement("p");
        details.textContent =
            "Priority: " + task.priority +
            " | Due: " + (task.dueDate || "No date");

        const priority = document.createElement("span");
        priority.className = "priority " + task.priority.toLowerCase();
        priority.textContent = task.priority;

        info.appendChild(title);
        info.appendChild(details);
        info.appendChild(priority);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            const newName = prompt("Edit your task:", task.name);

            if (newName && newName.trim() !== "") {
                task.name = newName.trim();
                saveTasks();
                displayTasks();
            }
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            if (confirm("Do you want to delete this task?")) {
                tasks = tasks.filter(item => item.id !== task.id);
                saveTasks();
                displayTasks();
            }
        });

        actions.appendChild(checkbox);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        div.appendChild(info);
        div.appendChild(actions);

        taskList.appendChild(div);
    });

    document.getElementById("total").textContent = tasks.length;

    document.getElementById("completed").textContent =
        tasks.filter(task => task.completed).length;

    document.getElementById("pending").textContent =
        tasks.filter(task => !task.completed).length;
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

displayTasks();
