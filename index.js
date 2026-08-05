let numb1=document.getElementById("num1")
let numb2=document.getElementById("num2")
let pbtn1=document.getElementById("btn1")
let pbtn2=document.getElementById("btn2")
let pbtn3=document.getElementById("btn3")
let ibtn4=document.getElementById("btn4")
let ibtn5=document.getElementById("btn5")
let ibtn6=document.getElementById("btn6")
let pakbtn1=document.getElementById("dbtn1")
let pakbtn2=document.getElementById("dbtn2")
let pakbtn3=document.getElementById("dbtn3")
let indbtn4=document.getElementById("dbtn4")
let indbtn5=document.getElementById("dbtn5")
let indbtn6=document.getElementById("dbtn6")
let resetBtn=document.getElementById("resetBtn")
let startBtn=document.getElementById("startBtn")
let timesUp=document.getElementById("times-up")

let score1=0
let score2=0

resetBtn.addEventListener("click", function(){
    score1 = 0;
    score2 = 0;
    numb1.textContent = score1;
    numb2.textContent = score2;
});

pbtn1.addEventListener("click",function(){
     score1 +=1;
     numb1.textContent=score1

})
pbtn2.addEventListener("click",function(){
     score1 +=2;
     numb1.textContent=score1

})
pbtn3.addEventListener("click",function(){
     score1 +=3;
     numb1.textContent=score1

})
ibtn4.addEventListener("click",function(){
     score2 +=1;
     numb2.textContent=score2

})
ibtn5.addEventListener("click",function(){
     score2 +=2;
     numb2.textContent=score2

})
ibtn6.addEventListener("click",function(){
     score2 +=3;
     numb2.textContent=score2

})

pakbtn1.addEventListener("click",function(){
     score1 -=1;
     numb1.textContent=score1

})
pakbtn2.addEventListener("click",function(){
     score1 -=2;
     numb1.textContent=score1

})
pakbtn3.addEventListener("click",function(){
     score1 -=3;
     numb1.textContent=score1

})
indbtn4.addEventListener("click",function(){
     score2 -=1;
     numb2.textContent=score2

})
indbtn5.addEventListener("click",function(){
     score2 -=2;
     numb2.textContent=score2

})
indbtn6.addEventListener("click",function(){
     score2 -=3;
     numb2.textContent=score2

})

let timeLeft = 60;
let timerDisplay = document.getElementById("timer");
let countdown;

startBtn.addEventListener("click", function() {
  timeLeft = 60;
  clearInterval(countdown);
  timesUp.style.display = "none";

  countdown = setInterval(function() {
    timeLeft = timeLeft - 1;

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    if (seconds < 10) {
      seconds = "0" + seconds;
    }
    timerDisplay.textContent = minutes + ":" + seconds;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      timesUp.style.display = "block";
    }
  }, 1000);
});