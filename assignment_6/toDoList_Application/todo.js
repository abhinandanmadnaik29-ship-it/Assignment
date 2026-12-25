
let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        name: taskName,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        let span = document.createElement("span");

        span.innerText = task.name;

        if (task.completed) {
            span.classList.add("completed");
            completedCount++;
        }

        checkbox.onchange = function() {

            task.completed = checkbox.checked;

            displayTasks();
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";

        deleteBtn.classList.add("delete");

        deleteBtn.onclick = function() {

            tasks.splice(index, 1);

            displayTasks();
        };

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteBtn);

        list.appendChild(li);

    });

    document.getElementById("total").innerText = tasks.length;

    document.getElementById("completed").innerText = completedCount;
}
