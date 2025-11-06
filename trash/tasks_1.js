    let btnSubmit = document.querySelector(".addtask-btn");
    let Input = document.querySelector("#task-input");
    let Taskbox = document.querySelector("#tasksBox");


    // let TaskInput = Input.value.trim();

let ArrayofTasks =[] ;
console.log(ArrayofTasks);
 if(localStorage.getItem("tasks")){
    ArrayofTasks = JSON.parse(localStorage.getItem("tasks"));
    addElementToBox(ArrayofTasks,Taskbox);
    console.log("kayn tasks fi local storage");
 }
 else{          
    console.log("mknch");
    


 }

// UpdatelocalStorage(ArrayofTasks,Taskbox);



    // btnSubmit.addEventListener("click",()=>addTask(Input,Taskbox));


btnSubmit.onclick = function (){
let TaskTitle = Input.value.trim();

console.log("rana fi function");
    //Add Task to Array 
    if(TaskTitle ==""){
        alert("please enter a Task");
    }
    else{

    const Task ={
        Id : Date.now(),
        title : TaskTitle,
        done: false,

    };

    ArrayofTasks.push(Task);
    console.log(ArrayofTasks);
    UpdatelocalStorage(ArrayofTasks,Taskbox);
    // console.log(ArrayofTasks);
    //add Task to Taskbox
    console.log(ArrayofTasks);
    //  addElementToBox(ArrayofTasks,Taskbox);



Input.value ="";


    }




}







function addElementToBox(ArrayofTasks,Taskbox){
Taskbox.innerHTML ="";
    ArrayofTasks.forEach(Task => {
        
    
    let Myelement =document.createElement("li");
    Myelement.className= "Task";
    Myelement.setAttribute("TaskID",Task.Id);

    let span = document.createElement("span");
    span.className = "Task-Title";


    span.textContent = Task.title;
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
    // if(checkbox){
    //     Task.done = "true";
    // }
    // console.log(Task);


    /* to mark a task done when clicked on it  */
checkbox.addEventListener("change",()=>{
    Myelement.classList.toggle("done");


    
}); 


//delete function when clicked on delete
deletebtn.addEventListener("click",deleteTask);



     Myelement.appendChild(deletebtn);
    Myelement.prepend(checkbox);




    Taskbox.appendChild(Myelement);
});

function deleteTask(){
Myelement.remove();
}
}



    
    
    
    



function UpdatelocalStorage(ArrayofTasks,Taskbox){
    //add task to localStorage



  let data = localStorage.getItem("tasks");//
  console.log(data);//string

  if(data){
    // console.log("type of the (JSON.parse(data)"+typeof(JSON.parse(data)));
    
    let tasksData = JSON.parse(data);
console.log(tasksData);
    // localStorage.setItem("html",JSON.stringify(addElementToBox(tasksData,TaskInput,Taskbox)));

   localStorage.setItem("tasks",JSON.stringify(tasksData));
}

    localStorage.setItem("tasks",JSON.stringify(ArrayofTasks));

      addElementToBox(ArrayofTasks,Taskbox);
//   localStorage.setItem("tasks",JSON.stringify(TasksArray));


}
