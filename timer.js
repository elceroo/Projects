let hours = 0;
let minutes = 0;
let seconds = 0;
let timerInterval = null;

const timerElement = document.getElementById("timer");

function updateTimerDisplay(){
    const displayHours = String(hours).padStart(2, "0");
    const displayMinutes = String(minutes).padStart(2, "0");
    const displaySeconds = String(seconds).padStart(2, "0");

    timerElement.textContent = `${displayHours}:${displayMinutes}:${displaySeconds}`;

}

function countdownStep(){
    if(hours === 0 && minutes === 0 && seconds === 0){
        clearInterval(timerInterval);
        timerInterval = null;
        alert("Time's up");
        return;
    }

    if (seconds === 0){
        if(minutes === 0){
            if(hours > 0){
                hours--;
                minutes = 59;
                seconds = 59;
            }
        }else{
            minutes--;
            seconds = 59;
        }
    }else{
        seconds--;
    }
    updateTimerDisplay();
}

function startStopwatch(){
    if(timerInterval !== null) return;

    const inputHours = parseInt(document.getElementById("inputHours").value) || 0;
    const inputMinutes = parseInt(document.getElementById("inputMinutes").value) || 0;
    const inputSeconds = parseInt(document.getElementById("inputSeconds").value) || 0;

    if(hours === 0 && minutes === 0 && seconds === 0){
        if(inputHours === 0 && inputMinutes === 0 && inputSeconds === 0){
            alert("Please enter a time.")
            return;
        }
        hours = inputHours;
        minutes = inputMinutes;
        seconds = inputSeconds;
    }
    timerInterval = setInterval(countdownStep, 1000);
    updateTimerDisplay();
}

function pauseStopwatch(){
    if(timerInterval !== null){
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetStopwatch(){
    clearInterval(timerInterval);
    timerInterval = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    updateTimerDisplay();

    document.getElementById("inputHours").value = "";
    document.getElementById("inputMinutes").value = "";
    document.getElementById("inputSeconds").value = "";
    
}

updateTimerDisplay();