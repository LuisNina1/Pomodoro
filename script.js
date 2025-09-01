let pomodoro = document.getElementById("pomodoro-timer")
let short = document.getElementById("short-timer")
let long = document.getElementById("long-timer")
let timers = document.querySelectorAll(".timer-display")
let session = document.getElementById("pomodoro-session")
let shortBreak = document.getElementById("short-break")
let longBreak = document.getElementById("long-break")
let startBtn = document.getElementById("start")
let stopBtn = document.getElementById("stop")
let timerMsg = document.getElementById("timer-message")
let button = document.querySelector(".button")

let currentTimer = null
let myInterval = null

function showDefaultTimer(){
    pomodoro.style.display = "block"
    short.style.display = "none"
    long.style.display = "none"
}

showDefaultTimer()

function hideAll(){
    timers.forEach((timer) =>{
        timer.style.display = "none"
    })
}

session.addEventListener("click", () => {
    hideAll()
    pomodoro.style.display = "block"
    session.classList.add("active")
    shortBreak.classList.remove("active")
    longBreak.classList.remove("active")
    currentTimer = pomodoro
})

shortBreak.addEventListener("click", () => {
    hideAll()
    short.style.display = "block"
    session.classList.remove("active")
    shortBreak.classList.add("active")
    longBreak.classList.remove("active")
    currentTimer = short
    console.log(currentTimer)
})

longBreak.addEventListener("click", () => {
    hideAll()
    long.style.display = "block"
    session.classList.remove("active")
    shortBreak.classList.remove("active")
    longBreak.classList.add("active")
    currentTimer = long
})

/* Incio con click contador */

function startTimer(timerDisplay){

    if(myInterval){
        clearInterval(myInterval)
    }
    
    const parts = timerDisplay.textContent.split(":");
    const minutes = parseInt(parts[0], 10); // "10" -> 10
    const seconds = parseInt(parts[1], 10); // "30" -> 30
    console.log(parts)



    let durationInMilliseconds = (minutes * 60* 1000) + (seconds * 1000)
    let endTimestamp = Date.now() + durationInMilliseconds

    myInterval = setInterval(()=>{
        const timeRemaining = new Date(endTimestamp - Date.now())

        if(timeRemaining <= 0){
            clearInterval(myInterval)
            timerDisplay.textContent = "00:00"
        }
        else{

            const minutes = Math.floor(timeRemaining / 60000)
            const seconds = ((timeRemaining % 60000) / 1000).toFixed(0)
            const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`   
            timerDisplay.textContent = formattedTime
        }

    }, 1000)


}

startBtn.addEventListener("click", () => {
    if(currentTimer){
        startTimer(currentTimer)
        timerMsg.style.display = "none"
    }
    else{
        timerMsg.style.display = "block"
    }
})

stopBtn.addEventListener("click", () => {
    if(currentTimer){
        clearInterval(myInterval)
    }
})