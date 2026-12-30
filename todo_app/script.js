const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const taskCount = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");

const STORAGE_KEY = "learnhub-todo-tasks";

let tasks = loadTasks();

// Load tasks from localStorage
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

    return Array.isArray(parsedTasks)
      ? parsedTasks.filter(
          (task) =>
            task &&
            typeof task.id === "string" &&
            typeof task.text === "string" &&
            typeof task.completed === "boolean",
        )
      : [];
  } catch (error) {
    console.error("Unable to load tasks:", error);
    return [];
  }
}

// Save tasks to localStorage
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("Unable to save tasks:", error);
    return false;
  }
}

// Render all tasks using DOM methods
function renderTasks() {
  todoList.innerHTML = "";

  tasks.forEach((task) => {
    const listItem = document.createElement("li");
    listItem.classList.add("todo-item");

    if (task.completed) {
      listItem.classList.add("completed");
    }

    listItem.dataset.id = task.id;

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.classList.add("complete-btn");
    completeButton.dataset.action = "complete";
    completeButton.textContent = task.completed ? "Undo" : "Complete";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-btn");
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";

    listItem.appendChild(taskText);
    listItem.appendChild(completeButton);
    listItem.appendChild(deleteButton);

    todoList.appendChild(listItem);
  });

  const remainingTasks = tasks.filter((task) => !task.completed).length;

  taskCount.textContent = `${remainingTasks} of ${tasks.length} tasks remaining`;

  emptyMessage.hidden = tasks.length > 0;
}

// Add a new task
function addTask(text) {
  const cleanText = text.trim();

  if (!cleanText) return;

  const newTask = {
    id: crypto.randomUUID(),
    text: cleanText,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

// Handle form submission
todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  addTask(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

// Event delegation for complete and delete buttons
todoList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-action]");

  if (!actionButton || !todoList.contains(actionButton)) return;

  const listItem = actionButton.closest(".todo-item");
  const taskId = listItem?.dataset.id;

  if (!taskId) return;

  if (actionButton.dataset.action === "complete") {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    );
  }

  if (actionButton.dataset.action === "delete") {
    const itemToRemove = actionButton.closest(".todo-item");

    if (itemToRemove) {
      todoList.removeChild(itemToRemove);
    }

    tasks = tasks.filter((task) => task.id !== taskId);
  }

  saveTasks();
  renderTasks();
});

// Restore saved tasks on page load
renderTasks();
