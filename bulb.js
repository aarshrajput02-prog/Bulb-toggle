let container = document.querySelector(".container");
let imageOne = document.getElementById("bulb-img");
let imageTwo = document.getElementById("bulb-img1");
let statustext = document.getElementById("status");
let button = document.getElementById("btn");
let title = document.getElementById("title");
let isOn = false;

function turn_On_And_Off(){
    isOn=!isOn;
    if(isOn){
        container.style.backgroundColor = "#e7dcd0";
        container.style.color = "#000";
        imageOne.style.display = "none";
        imageTwo.style.display = "block";
        statustext.textContent = "Status:ON";
        button.value = "Turn OFF";
        button.style.backgroundColor = "#218442";
        title.style.color = "#000";
        statustext.style.color = "#000";
    }
    else {
        container.style.backgroundColor = "#17181d";
        container.style.color = "#fff";
        imageOne.style.display = "block";
        imageTwo.style.display = "none";
        statustext.textContent = "Status:OFF";
        button.style.backgroundColor = "red";
        statustext.style.color = "#fff";
        button.value = "Turn ON";
        title.style.color= "#fff";
    }
}
button.addEventListener("click", turn_On_And_Off);