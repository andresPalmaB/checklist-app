let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const tasksContainer = document.querySelector("#tasks-container");

renderTasks();

/* ========== section to create task ==========*/

const addButton = document.getElementById("add-button");

const submitTask = document.getElementById("submit-task");
let createTask = document.getElementById("create-task");

createTask.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskTitle = document.getElementById("task-title");

  if (taskTitle.value.trim() === "") return;

  const newTask = {
    id: Date.now(),
    title: taskTitle.value,
    completed: false
  };

  tasks.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();

  taskTitle.value = "";

  hiddenAddSection();
});

addButton.addEventListener("click", function () {
  if (createTask.classList.value == "hidden") {
    showAddSection();
  } else {
    hiddenAddSection();
  }
});

function showAddSection() {
  createTask.classList.remove("hidden");
  createTask.classList.add("show");
}

function hiddenAddSection() {
  createTask.classList.remove("show");
  createTask.classList.add("hidden");
}

function renderTasks() {
  let doneCount = document.getElementById("task-done-count");
  let missCount = document.getElementById("task-miss-count");

  if (tasks.length === 0) {
    tasksContainer.innerHTML = "";
    const pNoTask = document.createElement("p");
    pNoTask.textContent = "No tasks yet";
    tasksContainer.appendChild(pNoTask);
    doneCount.textContent = tasks.filter(task => task.completed).length;
    missCount.textContent = tasks.filter(task => !task.completed).length;
  } else {
    tasksContainer.innerHTML = "";
    tasks.forEach((task) => {
      const div = document.createElement("div");
      const h3 = document.createElement("h3");

      const buttonDone = document.createElement("button");
      buttonDone.textContent = "Done";

      const buttonDelete = document.createElement("button");
      buttonDelete.textContent = "Delete";

      buttonDone.dataset.id= task.id;
      buttonDelete.dataset.id = task.id;

      buttonDone.classList.add("buttonTask");

      h3.textContent = task.title;

      if (task.completed) {
        h3.classList.add("cross-out");
      }

      buttonDone.addEventListener("click", () => {
        toggleTask(parseInt(buttonDone.dataset.id));
      })

      buttonDelete.addEventListener("click", () => {
        deleteTask(parseInt(buttonDelete.dataset.id));
      })

      div.appendChild(h3);
      div.appendChild(buttonDone);
      div.appendChild(buttonDelete);

      tasksContainer.appendChild(div);
    });

    doneCount.textContent = tasks.filter(task => task.completed).length;
    missCount.textContent = tasks.filter(task => !task.completed).length;

  }
}

/* behavior of done button*/
function toggleTask(id) {

  tasks = tasks.map((task) => {
    if (task.id == id) {
      return {
        ...task,
        completed: !task.completed,
      };
    }
    return task;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

/* behavior of the delete button */
function deleteTask(id) {
  tasks = tasks.filter( task => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}
