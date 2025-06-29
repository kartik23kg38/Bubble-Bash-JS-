function makeBubble() {
    var clutter = "";
    for (var i = 1; i <= 132; i++) {
        var rn = Math.floor(Math.random() * 10) + 1;
        clutter += `<div class="bubble">${rn}</div>`;
    }

    document.querySelector("#pbottom").innerHTML = clutter;
}
makeBubble();


var timer = 30;
function runTimer() {
    var timerInt = setInterval(function () {
        if (timer) {
            timer--;
            document.querySelector("#timerVal").textContent = timer;
        }
        else{
            document.querySelector("#pbottom").innerHTML = `<h1> Game Over </h1>`;
            clearInterval(timerInt);
        }
    }, 1000)
}
runTimer();


var rnVal = 0;
function getNewHit() {
    rnVal = Math.floor(Math.random() * 10) + 1;
    document.querySelector("#hit_id").textContent = rnVal;
}
getNewHit();


var score = 0;
function incScoreBy10(){
    score += 10;
    document.querySelector("#score_id").textContent = score;
}

document.querySelector("#pbottom")
.addEventListener("click" , function(dets){
    var clickedNum = Number(dets.target.textContent);
    if(clickedNum === rnVal){   
        incScoreBy10();
        getNewHit();
        makeBubble();
    }
});

