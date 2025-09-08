    //btn submit
    let btnAddTask = document.querySelector(".addtask-btn");
    let btnAddSubTask = document.querySelector(".add-subtask-btn");

    //Inputs
    let Input = document.querySelector("#task-input");
    let InputTask = document.querySelector("#SubTask-input");


    //boxes 
    let Taskbox = document.querySelector("#tasksBox");
    let SubTaskbox = document.querySelector("#SubtasksBox");


let ArrayofTasks =[] ;
let ArrayofSubTasks =[]; 
let selectedTaskId = null;

function updatePage(ArrayofTasks, tasks){

 if(localStorage.getItem(tasks)){
     ArrayofTasks = JSON.parse(localStorage.getItem(tasks));
     addElementToBox(ArrayofTasks,Taskbox);
     console.log("kayn tasks fi local storage");

 }
 else{          
    console.log("mknch tasks in local storage");
 }

}

     // Initialize the page
     updatePage(ArrayofTasks,"tasks");
     updatePage(ArrayofSubTasks,"SubTasks");


     // Event listeners
     btnAddTask.addEventListener("click",()=>addTask(Input,Taskbox,ArrayofTasks,"tasks"));
     btnAddSubTask.addEventListener("click",()=>addSubTask(InputTask,SubTaskbox,ArrayofSubTasks,"SubTasks"));

     // Allow adding tasks with Enter key
     Input.addEventListener("keypress", (e) =>{
          if(e.key === "Enter"){
               addTask(Input,Taskbox,ArrayofTasks,"tasks")
          }
     });
     InputTask.addEventListener("keypress", (e) =>{
          if(e.key === "Enter"){
               addSubTask(InputTask,SubTaskbox,ArrayofSubTasks,"SubTasks")
          }
     });

function addTask(Input,Taskbox,ArrayofTasks,tasks){
let TaskTitle = Input.value.trim();


    //Add Task to Array 
    if(TaskTitle ==""){
        alert("Please enter a Task");
    }
    else{
     addTaskToArray(ArrayofTasks,TaskTitle);
     updateLocalStorage(ArrayofTasks,Taskbox,tasks);


     Input.value ="";
    }

}
function addSubTask(Input,Taskbox,ArrayofSubTasks,tasks){
     if(!selectedTaskId){
          alert("Please select a task first to add subtasks");
          return;
     }
            let TaskTitle = Input.value.trim();
            
            if (TaskTitle === "") {
                alert("Please enter a subtask");
            } else {
                // Add parent task ID to the subtask
                addSubTaskToArray(ArrayofSubTasks, TaskTitle, selectedTaskId);
                updateLocalStorageSubTasks(ArrayofSubTasks,SubTaskbox,"SubTasks");
                Input.value = "";
                
                // Update the task display to show it has subtasks
                updateTaskWithSubtasks(selectedTaskId);     
}
}

        function updateTaskWithSubtasks(taskId) {
            // Update the main task to indicate it has subtasks
            const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            const taskIndex = tasks.findIndex(t => t.Id === taskId);
            
            if (taskIndex !== -1) {
                tasks[taskIndex].hasSubtasks = true;
                localStorage.setItem("tasks", JSON.stringify(tasks));
                
                // Refresh the tasks display
                addElementToBox(tasks, Taskbox);
            }
        }


        function addTaskToArray(ArrayofTasks,TaskTitle){
                const Task ={
                Id : Date.now(),
                title : TaskTitle,
                done: false,
                hasSubtasks :false
                
            };
        ArrayofTasks.push(Task);
        }


   function addSubTaskToArray(ArrayofSubTasks, TaskTitle, parentId) {
       const Task = {
           Id: Date.now(),
           title: TaskTitle,
           done: false,
           parentId: parentId
       };
       ArrayofSubTasks.push(Task);
   }


function addElementToBox(ArrayofTasks,Taskbox){

Taskbox.innerHTML ="";
console.log(Taskbox.id);
console.log(ArrayofTasks);
            // Filter out the heading if we're showing subtasks
            if (Taskbox.id === "SubtasksBox") {
                // Only show subtasks for the selected task
                const subtasksForTask = ArrayofTasks.filter(task => task.parentId === selectedTaskId);
                console.log("subtasksForTask",subtasksForTask);
                subtasksForTask.forEach(Task => {
                    createTaskElement(Task, Taskbox, true);
                });
            }else
    ArrayofTasks.forEach(Task => {
     createTaskElement(Task,Taskbox,false)


});


}
function createTaskElement(Task,container,isSubtask){
    let Myelement =document.createElement("li");
    Myelement.className= "Task";
    Myelement.setAttribute("TaskID",Task.Id);

            if (isSubtask) {
                Myelement.style.marginLeft = "20px";
                Myelement.style.backgroundColor = "#f8f9fa";
            }

    let span = document.createElement("span");
    span.className = "Task-Title";


    span.textContent = Task.title;
    Myelement.appendChild(span);

       // Add subtask indicator for main tasks
       if (!isSubtask && Task.hasSubtasks) {
           let subtaskIndicator = document.createElement("span");
           subtaskIndicator.className = "subtask-indicator";
           subtaskIndicator.textContent = "✓ has subtasks";
           span.after(subtaskIndicator);
       }    

    

    // delete button 
    let deletebtn = document.createElement("button");
    deletebtn.className = "Delete-button";

    let buttonimg = document.createElement("img");
    buttonimg.setAttribute("src","assets and inspitration/delete.svg");

    deletebtn.appendChild(buttonimg);


    // CheckBox to mark a Task completed 

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Task.done;

  if (Task.done) {
      Myelement.classList.add("done");
  }
    /* to mark a task done when clicked on it  */
checkbox.addEventListener("change",()=>{
     Myelement.classList.toggle("done");
     Task.done = checkbox.checked;
     updateLocalStorage(ArrayofTasks, container, isSubtask ? "SubTasks" : "tasks");

    
}); 
            // Select task for adding subtasks (only for main tasks)
            if (!isSubtask) {
                Myelement.addEventListener("click", (e) => {
                    if (e.target !== checkbox && e.target !== deletebtn && e.target !== buttonimg) {
                        // Remove previous selection
                        document.querySelectorAll('.Task').forEach(task => {
                            task.style.border = 'none';
                        });
                        
                        // Highlight selected task
                        Myelement.style.border = "2px solid #4a6fa5";
                        selectedTaskId = Task.Id;
                        
                        // Update subtasks display
                        updateSubTasksDisplay(Task.Id);
                    }
                });
            }


            // Delete function when clicked on delete
            deletebtn.addEventListener("click", () => {
                if (isSubtask) {
                    // Remove from array
                    const index = ArrayofTasks.findIndex(t => t.Id === Task.Id);
                    if (index !== -1) {
                        ArrayofTasks.splice(index, 1);
                    }
                } else {
                    // For main tasks, also remove associated subtasks
                    const index = ArrayofTasks.findIndex(t => t.Id === Task.Id);
                    if (index !== -1) {
                        ArrayofTasks.splice(index, 1);
                    }
                    
                    // Remove associated subtasks
                    const subtasks = JSON.parse(localStorage.getItem("SubTasks") || "[]");
                    const updatedSubtasks = subtasks.filter(st => st.parentId !== Task.Id);
                    localStorage.setItem("SubTasks", JSON.stringify(updatedSubtasks));
                }
                
                Myelement.remove();
                updateLocalStorage(ArrayofTasks, container, isSubtask ? "SubTasks" : "tasks");
            });


     Myelement.appendChild(deletebtn);
     Myelement.prepend(checkbox);
     container.appendChild(Myelement);
}
        
        function updateSubTasksDisplay(taskId) {
            const subtasks = JSON.parse(localStorage.getItem("SubTasks") || "[]");
            const subtasksForTask = subtasks.filter(st => st.parentId === taskId);
            addElementToBox(subtasksForTask, SubTaskbox);
        }

        function updateTaskWithSubtasks(taskId) {
            // Update the main task to indicate it has subtasks
            const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            const taskIndex = tasks.findIndex(t => t.Id === taskId);
            
            if (taskIndex !== -1) {
                tasks[taskIndex].hasSubtasks = true;
                localStorage.setItem("tasks", JSON.stringify(tasks));
                
                // Refresh the tasks display
                addElementToBox(tasks, Taskbox);
            }
        }
    
    
    
    




 

        function updateLocalStorage(ArrayofTasks, Taskbox, tasks) {

            localStorage.setItem(tasks, JSON.stringify(ArrayofTasks));
            addElementToBox(ArrayofTasks, Taskbox);
            console.log("localstorage Updated");
        }
        function updateLocalStorageSubTasks(ArrayofSubTasks, SubTaskbox, SubTasks) {

            localStorage.setItem(SubTasks, JSON.stringify(ArrayofSubTasks));
            addElementToBox(ArrayofSubTasks, SubTaskbox);
            console.log("localstorage Updated");
        }
