let btnSubmit = document.getElementById("addtask-btn");

btnSubmit.addEventListener("click",()=>addTask("task-input","tasksBox"));


    let TasksArray = [];
function addTask(TaskTitle,box){
    let Input = document.getElementById(TaskTitle);
    let Taskbox = document.getElementById(box);

    let TaskInput = Input.value.trim();
    //Add Task to Array 
    if(TaskInput ==""){
        alert("please enter a Task");
    }
    else{

    let Task ={
        title : TaskInput,
        done: false,

    };

    TasksArray.push(Task);
    //add Task to Taskbox
    // addElementToBox(Task,TaskInput,Taskbox);

    //add task to localStorage
    UpdatelocalStorage(TasksArray,Taskbox,TaskInput);



    }

Input.value = "";


}







function addElementToBox(Task,TaskInput,Taskbox){
    let Myelement =document.createElement("li");
    Myelement.className= "Task";

    let span = document.createElement("span");
    span.className = "Task-Title";

    span.textContent = TaskInput;
    Myelement.appendChild(span);

    

    

    // delete button 
    let deletebtn = document.createElement("button");
    deletebtn.className = "Delete-button";

    let buttonimg = document.createElement("img");
    buttonimg.setAttribute("src","assets and inspitration/delete.svg");

    deletebtn.appendChild(buttonimg);


    // CheckBox to mark a Task completed 

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    if(checkbox){
        Task.done = "true";
    }
    console.log(Task);

    Myelement.appendChild(deletebtn);
    Myelement.prepend(checkbox);




    Taskbox.appendChild(Myelement);
    console.log(Myelement);    
}


function UpdatelocalStorage(TasksArray,Taskbox,TaskInput){
    //add task to localStorage



  let data = localStorage.getItem("tasks");//
  console.log(data);//string

  if(data){
    let tasksData = JSON.parse(data);
    // localStorage.setItem("html",JSON.stringify(addElementToBox(tasksData,TaskInput,Taskbox)));
    addElementToBox(tasksData,TaskInput,Taskbox);
  }
  
  localStorage.setItem("tasks",JSON.stringify(TasksArray));
}
