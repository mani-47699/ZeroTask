const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const API_URL = "http://localhost:3000/tasks";

loadTasks();

async function loadTasks() {
  const response = await fetch(API_URL);
  const tasks = await response.json();

  renderTasks(tasks);
}

function renderTasks(tasks) {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const taskItem = document.createElement("li");
    taskItem.classList.add("task-item");

    const taskTextSpan = document.createElement("span");
    taskTextSpan.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", async function () {
      await deleteTask(task.id);
    });

    taskItem.appendChild(taskTextSpan);
    taskItem.appendChild(deleteBtn);

    taskList.appendChild(taskItem);
  });
}

async function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: taskText
    })
  });

  taskInput.value = "";
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});