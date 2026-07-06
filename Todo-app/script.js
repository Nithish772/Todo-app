// ==============================
// Select Elements
// ==============================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ==============================
// Save Tasks
// ==============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ==============================
// Render Tasks
// ==============================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

        <div class="task-left">

            <input
            type="checkbox"
            ${task.completed ? "checked" : ""}
            data-id="${task.id}"
            class="complete-checkbox">

            <span>${task.text}</span>

        </div>

        <div class="task-actions">

            <button
            class="edit-btn"
            data-id="${task.id}">
            Edit
            </button>

            <button
            class="delete-btn"
            data-id="${task.id}">
            Delete
            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

// ==============================
// Add Task
// ==============================

addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({

        id: Date.now(),

        text: text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    renderTasks();

});

// ==============================
// Press Enter
// ==============================

taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        addTaskBtn.click();

    }

});

// ==============================
// Event Delegation
// ==============================

taskList.addEventListener("click", function(e){

    const id = Number(e.target.dataset.id);

    // Delete

    if(e.target.classList.contains("delete-btn")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        renderTasks();

    }

    // Edit

    if(e.target.classList.contains("edit-btn")){

        const task = tasks.find(task => task.id === id);

        const updated = prompt("Edit Task", task.text);

        if(updated !== null && updated.trim() !== ""){

            task.text = updated.trim();

            saveTasks();

            renderTasks();

        }

    }

});

// ==============================
// Complete Task
// ==============================

taskList.addEventListener("change", function(e){

    if(e.target.classList.contains("complete-checkbox")){

        const id = Number(e.target.dataset.id);

        const task = tasks.find(task => task.id === id);

        task.completed = e.target.checked;

        saveTasks();

        renderTasks();

    }

});

// ==============================
// Filter Buttons
// ==============================

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// ==============================
// Clear Completed
// ==============================

clearCompleted.addEventListener("click",()=>{

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    renderTasks();

});

// ==============================
// Initial Load
// ==============================

renderTasks();