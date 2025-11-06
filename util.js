

 function GenerateDate(){
const date = new Date();
 document.getElementById("date").innerHTML =  date.toDateString();


}

export {GenerateDate};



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
