const addBtn = document.querySelector(".add-btn");
const removeBtn = document.querySelector(".remove-btn");
const input = document.querySelector(".todo-input");
const todoList = document.querySelector(".todo-list");
const themeToggleBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  themeToggleBtn.textContent = "☀️";
} else {
  themeToggleBtn.textContent = "🌙";
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("theme", "dark");
    themeToggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggleBtn.textContent = "🌙";
  }
});

function createTask(text, completed = false) {
  const li = document.createElement("li");
  li.classList.add("todo-item");
  li.textContent = text;

  if (completed) {
    li.classList.add("completed");
  }

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  return li;
}

function addTask() {
  const taskText = input.value.trim();
  const currentTasks = document.querySelectorAll(".todo-item");

  if (taskText !== "" && currentTasks.length < 10) {
    const newTask = createTask(taskText);
    todoList.appendChild(newTask);
    input.value = "";
    saveTasks();
  } else if (currentTasks.length >= 10) {
    alert("Osiągnięto maksymalną liczbę 10 zadań.");
  }
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

removeBtn.addEventListener("click", () => {
  const completedTasks = document.querySelectorAll(".todo-item.completed");
  completedTasks.forEach((task) => task.remove());
  saveTasks();
});

function saveTasks() {
  const tasks = [];
  document.querySelectorAll(".todo-item").forEach((taskEl) => {
    tasks.push({
      text: taskEl.textContent,
      completed: taskEl.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (!saved) return;

  const tasks = JSON.parse(saved);
  tasks.forEach(({ text, completed }) => {
    const task = createTask(text, completed);
    todoList.appendChild(task);
  });
}

loadTasks();
