

 function GenerateDate(){
const date = new Date();
 document.getElementById("date").innerHTML =  date.toDateString();


}

export {GenerateDate};

// import { PomodoroTimerIntervalle,isPomodoroRunning } from "./main";

//show and hide setting menu when clicking to settings icon
export function showSettings(){
const menu = document.querySelector(".settings-items");
const settings_icon  = document.querySelector(".setting-icon");


settings_icon.addEventListener("click",function(){
menu.classList.toggle("show");
console.log("settings function");
    // toggle aria-expanded for accessibility
const expanded = menu.classList.contains("show");
settings_icon.setAttribute("aria-expanded",expanded);
} )


}



    let PomodoroTimerIntervalle = null;
    let isPomodoroRunning = false;
    let remainingTime = 0;

function PomodoroTimer(pomodoroDiv,Pomodorolength,PomodoroNumber=1) {
    document.querySelector("#StartTask-btn").innerHTML = '                 <img src="assets and inspitration/pause_circle_24dp_1E1E1C_FILL0_wght400_GRAD0_opsz24.svg" alt="add.svg">'
    if(remainingTime === 0){
        remainingTime = Pomodorolength;
    }

 // If timer is already running, stop it
  if (isPomodoroRunning) {
    clearInterval(PomodoroTimerIntervalle);
    console.log("Pomodorolength",);
    isPomodoroRunning = false;
    console.log("Pomodoro paused");
    document.querySelector("#StartTask-btn").innerHTML = '                 <img src="assets and inspitration/play_circle_24dp_1E1E1C_FILL0_wght400_GRAD0_opsz24.svg" alt="add.svg">'
    // pomodoroDiv.innerHTML.append +='<p > Focus Time </p>' ;

    return;
  }


  // Otherwise start it
  isPomodoroRunning = true;

         PomodoroTimerIntervalle= setInterval(() =>{
            console.log("pomodoro length",Pomodorolength);
            let minutes = parseInt(remainingTime / 60);
            let seconds=  parseInt(remainingTime % 60);

            minutes = minutes<10 ?`0${minutes}`: minutes;
            seconds = seconds<10 ?`0${seconds}`: seconds;

           pomodoroDiv.innerHTML = `${minutes}:${seconds}`;
           console.log(`${minutes}:${seconds}`);
           remainingTime--;
            if(--remainingTime <0){
                clearInterval(PomodoroTimerIntervalle);
                // PomodoroTimer(30);
                isPomodoroRunning = false;
                remainingTime = 0;
                console.log("pomo fin");
               

            }
            
        }, 1000);
 
    }
    function StopTimer(){
        clearInterval(PomodoroTimerIntervalle);
        document.querySelector("#StartTask-btn").innerHTML = '                 <img src="assets and inspitration/play_circle_24dp_1E1E1C_FILL0_wght400_GRAD0_opsz24.svg" alt="add.svg">'  
        isPomodoroRunning = false;
        remainingTime = 0;
        pomodoroDiv.innerHTML = `25:00`;

    }

    





export{PomodoroTimer,StopTimer};

