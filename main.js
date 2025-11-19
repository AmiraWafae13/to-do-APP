  //main.js  file :
  
  import { GenerateDate, PomodoroTimer,StopTimer, showSettings} from "./util.js";

    import {Addtask,addElementsToPage } from "./task.js";




let btnAddTask = document.getElementById("addtask-btn");
let completedLink = document.querySelector(".Completed");
console.log(completedLink);


btnAddTask.addEventListener("click",() =>Addtask("task-input"));
let btnAddSubTask = document.getElementById("add-subtask-btn").addEventListener("click",() =>Addtask("SubTask-input","SubtasksBox"));


completedLink.addEventListener("click",()=>{
  document.getElementById("tasks").classList.toggle("hide");
  document.querySelector(".dayBox").classList.toggle("hide");


  let heading = document.createElement("h2");
  heading.textContent = "Completed";


 let CompleteTasksArray= JSON.parse(localStorage.getItem("Complete-tasks"));
 let CompleteTaskBox = document.getElementById("Compeleted");
 console.log(CompleteTaskBox);
 console.log(CompleteTasksArray);
  addElementsToPage(CompleteTasksArray,CompleteTaskBox);
  CompleteTaskBox.prepend(heading);
})

    GenerateDate();
    showSettings();
   let pomodoroDiv = document.getElementById("pomodoroDiv");
    // console.log(pomodoroDiv);


    let StartBTN = document.querySelector("#StartTask-btn").onclick =()  => PomodoroTimer(pomodoroDiv,1500);
    let StopBTN = document.querySelector("#Stop_btn").onclick =()  => StopTimer(); 
    