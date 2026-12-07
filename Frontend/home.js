
// Selecting HTML elements

const addTaskBtn = document.getElementById("add-task");
const modal = document.querySelector(".add-task-ui");

const cancelBtn = document.getElementById("cancel-task");
const saveBtn = document.getElementById("save-task");

const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");

const taskBox = document.querySelector(".task-box");
const emptyMessage = document.querySelector(".empty-message");

const totalTask = document.querySelector(".total-task");
const pendingTask = document.querySelector(".pending-task");
const completeTask = document.querySelector(".complete-task");

// Open Modal

addTaskBtn.addEventListener("click", () => {
    modal.style.display = "flex";
    titleInput.focus();
});


// Close Modal Function

function closeModal() {
    modal.style.display = "none";

    titleInput.value = "";
    descriptionInput.value = "";
}


// Cancel Button

cancelBtn.addEventListener("click", closeModal);


// Close Modal by Clicking Outside

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});


// Update Task Statistics

function updateTaskCount() {

    const tasks = document.querySelectorAll(".task");

    const pending = document.querySelectorAll(
        ".task-status.pending"
    ).length;

    const completed = document.querySelectorAll(
        ".task-status.completed"
    ).length;

    totalTask.textContent = `Total Task : ${tasks.length}`;

    pendingTask.textContent = `Pending Task : ${pending}`;

    completeTask.textContent = `Complete Task : ${completed}`;

    // Show or hide empty message

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}


// Create New Task

function createTask(title, description) {

    // Main task container

    const task = document.createElement("div");
    task.classList.add("task");


    // Task content container

    const taskContent = document.createElement("div");
    taskContent.classList.add("task-content");


    // Task heading

    const taskHeading = document.createElement("h3");
    taskHeading.classList.add("task-heading");
    taskHeading.textContent = title;


    // Task description

    const taskDescription = document.createElement("p");
    taskDescription.classList.add("task-des");
    taskDescription.textContent = description;


    // Task status

    const taskStatus = document.createElement("div");
    taskStatus.classList.add("task-status", "pending");
    taskStatus.textContent = "Pending";


    // Task actions container

    const taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");


    // Complete button

    const completeBtn = document.createElement("button");
    completeBtn.classList.add("complete-btn");
    completeBtn.textContent = "Mark Completed";


    // Delete button

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-task");
    deleteBtn.textContent = "Delete";


    // Mark Completed / Pending

    completeBtn.addEventListener("click", () => {

        const isCompleted = taskStatus.classList.toggle("completed");

        taskStatus.classList.toggle("pending");

        if (isCompleted) {
            taskStatus.textContent = "Completed";
            completeBtn.textContent = "Mark Pending";
        } else {
            taskStatus.textContent = "Pending";
            completeBtn.textContent = "Mark Completed";
        }

        updateTaskCount();
    });


    // Delete Task

    deleteBtn.addEventListener("click", () => {

        task.remove();

        updateTaskCount();

    });


    // Append elements

    taskContent.appendChild(taskHeading);
    taskContent.appendChild(taskDescription);

    taskActions.appendChild(completeBtn);
    taskActions.appendChild(deleteBtn);

    task.appendChild(taskContent);
    task.appendChild(taskStatus);
    task.appendChild(taskActions);

    taskBox.appendChild(task);


    // Update statistics

    updateTaskCount();
}


// Save New Task

saveBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();


    // Input validation

    if (title === "" || description === "") {

        alert("Please enter both title and description");

        return;
    }

    // Create task

    createTask(title, description);

    // Close modal

    closeModal();

});

// Initial statistics

updateTaskCount();
