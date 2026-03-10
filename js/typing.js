let timeLeft = 0;
let timer = null;
let currentSentence = "";
let started = false;

function startTest(){

    const input = document.getElementById("inputBox");
    const timeDisplay = document.getElementById("time");

    if(started) return;

    started = true;

    // Pick random sentence
    currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
    document.getElementById("sentence").innerText = currentSentence;

    // Set timer
    timeLeft = parseInt(document.getElementById("timeSelect").value);
    timeDisplay.innerText = timeLeft;

    input.value = "";
    input.focus();

    timer = setInterval(()=>{
        timeLeft--;
        timeDisplay.innerText = timeLeft;

        if(timeLeft <= 0){
            clearInterval(timer);
            finishTest();
        }

    },1000);

    // Listen typing
    input.addEventListener("input", calculateStats);
}

function calculateStats(){

    const typed = document.getElementById("inputBox").value;
    const words = typed.trim().split(/\s+/).length;
    const wpm = Math.round(words / ((parseInt(document.getElementById("timeSelect").value)-timeLeft)/60 || 1));

    document.getElementById("wpm").innerText = wpm;

    // Accuracy
    let correct = 0;
    for(let i=0;i<typed.length;i++){
        if(typed[i] === currentSentence[i]) correct++;
    }

    const accuracy = Math.round((correct / currentSentence.length) * 100) || 0;
    document.getElementById("accuracy").innerText = accuracy;
}

function finishTest(){

    const wpm = document.getElementById("wpm").innerText;
    const acc = document.getElementById("accuracy").innerText;
    const timeUsed = document.getElementById("timeSelect").value;

    localStorage.setItem("wpm", wpm);
    localStorage.setItem("accuracy", acc);
    localStorage.setItem("time", timeUsed);

    window.location.href = "results.html";
}