let Taskbox =document.getElementById("tasksBox");


    let tasksArray = [];

    // // Check if Theres Tasks In Local Storage
    if (localStorage.getItem("tasks")) {
      tasksArray = JSON.parse(localStorage.getItem("tasks"));
    }

    // Trigger Get Data From Local Storage Function
    getDataFromLocalStorage(Taskbox);




 export function Addtask(Task){


    let input = document.getElementById(Task);
    
    let TaskInput = input.value.trim();


if(TaskInput == ""){ //if the input is empty 
    alert("Please enter a task");
    return;
}
        //if not 
else if (TaskInput !== "") {
    addTaskToTasksArray(TaskInput);  
    input.value = "";
    }


}

Taskbox.addEventListener("click",(e)=>{
    //Delete btn
    if(e.target.classList.contains("delete-btn")){
            console.log("delete");
        //remove element from page
        e.target.parentElement.remove();
        //remove task from local storage
        deleteTask(e.target.parentElement.getAttribute("taskid"));
    }

})


function addTaskToTasksArray(taskText) {

    //task data 
    const task = {
        id:Date.now(),
        title :taskText,
        done: false,
    }

    tasksArray.push(task);

    //Add Elements to page 
    addElementsToPage(tasksArray,Taskbox);
    //add elements to localstorage

    AddDataFromLocalStorage(tasksArray);

    
}

export function addElementsToPage(tasksArray,Taskbox){

Taskbox.innerHTML = "";

    
    tasksArray.forEach(task => {

    let li = document.createElement("li");

    li.className = "task";
    li.setAttribute("TaskID",task.id);  
    li.setAttribute("TaskDone",task.done); 
    

// Create a checkbox input to mark the task Done 

let checkbox =  document.createElement("input");
checkbox.name = "checkComplete";
checkbox.className = "checkComplete";
checkbox.type = "checkbox";
li.prepend(checkbox);



// Name the element
let span = document.createElement("span");
span.textContent =  task.title;

li.appendChild(span);


// add the task name in the Add section part (section 3 )

 document.getElementById("task-name").innerHTML = task.title;



//Create a delete btn
let deletebutton = document.createElement("span");
deletebutton.className = "delete-btn";
deletebutton.appendChild(document.createTextNode("delete"));

            //check If task is done
        if (task.done) {
    //   li.className = "task done";
    checkbox.style.display = "none";
    deletebutton.style.display = "none";
    li.classList.toggle("done");
    console.log(li.className);


    //   span.classList.toggle("done");
    }
    console.log(task);
    checkbox.addEventListener("change",(e)=>{

            checkbox.style.display = "none";
            deletebutton.style.display = "none";
        //toggle completed for the task
        toggleStatusTask(e.target.parentElement.getAttribute("taskid"));
        // e.target.classList.toggle("done");

        let CompleteTasksArray=[];
        addtasktoCompletedTasksArray(CompleteTasksArray);
console.log(CompleteTasksArray);
    li.classList.toggle("done");
    })


li.appendChild(deletebutton);



Taskbox.appendChild(li);

});
}



function AddDataFromLocalStorage(tasksArray){

 //  Save Task to localstorage
   window.localStorage.setItem("tasks",JSON.stringify(tasksArray));  //stringify : convert Object to String            

}

function getDataFromLocalStorage(){

let data = localStorage.getItem("tasks"); //type :string

if(data){
    let tasks = JSON.parse(data); //convert from JSON string to Object
    addElementsToPage(tasks,Taskbox);
    
}   

}

function deleteTask(taskID){
    tasksArray = tasksArray.filter((task) => task.id != taskID);
    AddDataFromLocalStorage(tasksArray);
}


function toggleStatusTask(taskID){


    //mark the task attribute true
    for (let index = 0; index < tasksArray.length; index++) {
        if(tasksArray[index].id == taskID){

if (tasksArray[index].done == false) {
    tasksArray[index].done = true;
    // console.log(tasksArray[index]);
    

} else {
    tasksArray[index].done = false;

}

        }
AddDataFromLocalStorage(tasksArray);

}

}

function addtasktoCompletedTasksArray(CompleteTasksArray){
        //add the element to Completed array
        for (let index = 0; index < tasksArray.length; index++) {
            if(tasksArray[index].done == true  ){
                CompleteTasksArray.push(tasksArray[index]);
                window.localStorage.setItem("Complete-tasks",JSON.stringify(CompleteTasksArray)); 
            }
            else{
                
            }
   
        }

}
let NotesArea = document.getElementById("Notes");
console.log(NotesArea);
function AddNotes(NotesArea){
    // Listen for input changes
NotesArea.addEventListener("input", (event) => {
    
  console.log("Textarea content changed:", event.target.value);
});


}
AddNotes(NotesArea);