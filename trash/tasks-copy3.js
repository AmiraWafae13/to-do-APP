// ==============================
// DOM ELEMENTS
// ==============================

// Buttons
let btnAddMainTask = document.querySelector(".addtask-btn");
let btnAddSubtask = document.querySelector(".add-subtask-btn");

// Input fields
let mainTaskInput = document.querySelector("#task-input");
let subTaskInput = document.querySelector("#SubTask-input");

// Containers (Boxes)
let mainTaskBox = document.querySelector("#tasksBox");
let subTaskBox = document.querySelector("#SubtasksBox");

// ==============================
// DATA STORAGE
// ==============================

let mainTasks =[];        // Stores main tasks
let subTasks =[];         // Stores subtasks
let selectedTaskId = null; // Stores ID of the currently selected main task

// ==============================
// INITIALIZATION
// ==============================

/**
 * Load tasks/subtasks from localStorage and render them
 * @param {Array} arrayReference - Array to update (mainTasks or subTasks)
 * @param {String} storageKey - localStorage key
 */
function loadFromLocalStorage(arrayReference, storageKey) {
    if (localStorage.getItem(storageKey)) {
        arrayReference = JSON.parse(localStorage.getItem(storageKey));
        renderTasks(arrayReference, storageKey === "tasks" ? mainTaskBox : subTaskBox);
        console.log(`Found ${storageKey} in localStorage`);
        console.log(arrayReference);
    } else {
        console.log(`No ${storageKey} found in localStorage`);
    }
}

// Initialize page
loadFromLocalStorage(mainTasks, "tasks");
loadFromLocalStorage(subTasks, "SubTasks");

// ==============================
// EVENT LISTENERS
// ==============================

// Add a main task
btnAddMainTask.addEventListener("click", () => {
    addMainTask(mainTaskInput, mainTaskBox, mainTasks, "tasks");
});

// Add a subtask
btnAddSubtask.addEventListener("click", () => {
    addSubtask(subTaskInput, subTaskBox, subTasks, "SubTasks");
});

// Allow adding with Enter key
mainTaskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addMainTask(mainTaskInput, mainTaskBox, mainTasks, "tasks");
});
subTaskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addSubtask(subTaskInput, subTaskBox, subTasks, "SubTasks");
});

// ==============================
// MAIN TASK FUNCTIONS
// ==============================

/**
 * Add a new main task
 */
function addMainTask(inputField, container, tasksArray, storageKey) {
    let taskTitle = inputField.value.trim();

    if (taskTitle === "") {
        alert("Please enter a Task");
    } else {
        pushMainTask(tasksArray, taskTitle);
        updateLocalStorage(tasksArray, container, storageKey);
        inputField.value = "";
    }
}

/**
 * Push a main task object into the array
 */
function pushMainTask(tasksArray, title) {
    const task = {
        Id: Date.now(),
        title: title,
        done: false,
        hasSubtasks: false
    };
    tasksArray.push(task);
}

// ==============================
// SUBTASK FUNCTIONS
// ==============================

/**
 * Add a subtask to a selected main task
 */
function addSubtask(inputField, container, subTasksArray, storageKey) {
    if (!selectedTaskId) {
        alert("Please select a task first to add subtasks");
        return;
    }

    let subTaskTitle = inputField.value.trim();
    if (subTaskTitle === "") {
        alert("Please enter a subtask");
    } else {
        pushSubtask(subTasksArray, subTaskTitle, selectedTaskId);
        updateLocalStorageSubtasks(subTasksArray, container, storageKey);
        inputField.value = "";

        // Update main task to show it has subtasks
        markTaskHasSubtasks(selectedTaskId);
    }
}

/**
 * Push a subtask object into the array
 */
function pushSubtask(subTasksArray, title, parentId) {
    const subtask = {
        Id: Date.now(),
        title: title,
        done: false,
        parentId: parentId
    };
    subTasksArray.push(subtask);
}

// ==============================
// RENDERING FUNCTIONS
// ==============================

/**
 * Render tasks or subtasks in the given container
 */
function renderTasks(tasksArray, container) {
    container.innerHTML = "";
    console.log("Rendering box:", container.id);
    console.log("Rendering array:", tasksArray);

    if (container.id === "SubtasksBox") {
        // Only show subtasks of the selected task
        const filteredSubtasks = tasksArray.filter(task => task.parentId === selectedTaskId);
        console.log("Filtered subtasks:", filteredSubtasks);
        filteredSubtasks.forEach(task => createTaskElement(task, container, true));
    } else {
        tasksArray.forEach(task => createTaskElement(task, container, false));
    }
}

/**
 * Create a single <li> task element
 */
function createTaskElement(task, container, isSubtask) {
    let taskElement = document.createElement("li");
    taskElement.className = "Task";
    taskElement.setAttribute("TaskID", task.Id);

    // Visual style for subtasks
    if (isSubtask) {
        taskElement.style.marginLeft = "20px";
        taskElement.style.backgroundColor = "#f8f9fa";
    }

    // Task title
    let titleSpan = document.createElement("span");
    titleSpan.className = "Task-Title";
    titleSpan.textContent = task.title;
    taskElement.appendChild(titleSpan);

    // Indicator if main task has subtasks
    if (!isSubtask && task.hasSubtasks) {
        let subtaskIndicator = document.createElement("span");
        subtaskIndicator.className = "subtask-indicator";
        subtaskIndicator.textContent = "✓ has subtasks";
        titleSpan.after(subtaskIndicator);
    }

    // Checkbox for marking task as done
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    if (task.done) taskElement.classList.add("done");

    checkbox.addEventListener("change", () => {
        taskElement.classList.toggle("done");
        task.done = checkbox.checked;
        updateLocalStorage(
            container.id === "SubtasksBox" ? subTasks : mainTasks,
            container,
            isSubtask ? "SubTasks" : "tasks"
        );
    });

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.className = "Delete-button";
    let deleteIcon = document.createElement("img");
    deleteIcon.setAttribute("src", "assets and inspitration/delete.svg");
    deleteBtn.appendChild(deleteIcon);

    deleteBtn.addEventListener("click", () => {
        if (isSubtask) {
            // Remove a single subtask
            const index = subTasks.findIndex(t => t.Id === task.Id);
            if (index !== -1) subTasks.splice(index, 1);
        } else {
            // Remove main task and all its subtasks
            const index = mainTasks.findIndex(t => t.Id === task.Id);
            if (index !== -1) mainTasks.splice(index, 1);

            const storedSubtasks = JSON.parse(localStorage.getItem("SubTasks") || "[]");
            const filtered = storedSubtasks.filter(st => st.parentId !== task.Id);
            localStorage.setItem("SubTasks", JSON.stringify(filtered));
        }

        taskElement.remove();
        updateLocalStorage(
            container.id === "SubtasksBox" ? subTasks : mainTasks,
            container,
            isSubtask ? "SubTasks" : "tasks"
        );
    });

    // Click to select a main task for adding subtasks
    if (!isSubtask) {
        taskElement.addEventListener("click", (e) => {
            if (e.target !== checkbox && e.target !== deleteBtn && e.target !== deleteIcon) {
                // Remove previous highlights
                document.querySelectorAll(".Task").forEach(t => t.style.border = "none");

                // Highlight selected task
                taskElement.style.border = "2px solid #4a6fa5";
                selectedTaskId = task.Id;

                // Refresh subtasks for this task
                refreshSubtasks(task.Id);
            }
        });
    }

    taskElement.prepend(checkbox);
    taskElement.appendChild(deleteBtn);
    container.appendChild(taskElement);
}

// ==============================
// HELPER FUNCTIONS
// ==============================

/**
 * Refresh subtasks display for a given task
 */
function refreshSubtasks(taskId) {
    const allSubtasks = JSON.parse(localStorage.getItem("SubTasks") || "[]");
    const filtered = allSubtasks.filter(st => st.parentId === taskId);
    renderTasks(filtered, subTaskBox);
}

/**
 * Mark a main task as having subtasks
 */
function markTaskHasSubtasks(taskId) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const index = tasks.findIndex(t => t.Id === taskId);

    if (index !== -1) {
        tasks[index].hasSubtasks = true;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks(tasks, mainTaskBox);
    }
}

// ==============================
// LOCAL STORAGE UPDATES
// ==============================

function updateLocalStorage(tasksArray, container, storageKey) {
    localStorage.setItem(storageKey, JSON.stringify(tasksArray));
    renderTasks(tasksArray, container);
    console.log("localStorage updated:", storageKey);
}

function updateLocalStorageSubtasks(subTasksArray, container, storageKey) {
    localStorage.setItem(storageKey, JSON.stringify(subTasksArray));
    renderTasks(subTasksArray, container);
    console.log("localStorage updated:", storageKey);
}

// ==============================
// COMMENTED DUPLICATES / UNUSED
// ==============================

// function updateTaskWithSubtasks(taskId) {
//     // Duplicate of markTaskHasSubtasks() – kept for reference
//     const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
//     const taskIndex = tasks.findIndex(t => t.Id === taskId);
//     if (taskIndex !== -1) {
//         tasks[taskIndex].hasSubtasks = true;
//         localStorage.setItem("tasks", JSON.stringify(tasks));
//         renderTasks(tasks, mainTaskBox);
//     }
// }
