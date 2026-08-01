const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

function addTask() {
    if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = input.value;

    span.onclick = function () {
        span.classList.toggle("completed");
    };

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = function () {
        const newTask = prompt("Edit Task", span.innerText);
        if (newTask) {
            span.innerText = newTask;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        if (confirm("Are you sure you want to delete this task?")) {
            span.classList.add("completed");
            setTimeout(() => {
                li.remove();
            }, 500);
        }
    };
        actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    list.appendChild(li);

    input.value = "";
}
       


    


    
   
