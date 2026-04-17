let year = 2026
var countDownDate = new Date(`May 25, ${year} 00:00:00`).getTime();
let message = document.querySelector(".message");
let maintainanceMsg = document.querySelector(".maintainance-msg");
let rocket = document.querySelector(".rocket");

var x = setInterval(function () { 
    var now = new Date().getTime();
    var distance = countDownDate - now;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (days < 10) {
        document.getElementById("days").innerHTML = "0" + days;
    }
    else {
        document.getElementById("days").innerHTML = days; 
    }

    if (hours < 10) {
        document.getElementById("hours").innerHTML = "0" + hours;
    }
    else {
        document.getElementById("hours").innerHTML = hours;
    }

    if (minutes < 10) {
        document.getElementById("mins").innerHTML = "0" + minutes;
    }
    else {
        document.getElementById("mins").innerHTML = minutes; 
    }
    
    if (seconds < 10) {
        document.getElementById("secs").innerHTML = "0" + seconds;
    }
    else {
        document.getElementById("secs").innerHTML = seconds; 
    }
    
    
    if (distance < 0) {
        clearInterval(x);
        document.querySelector(".launch-time").style.display = "none";
        maintainanceMsg.style.display = "none";
        message.innerHTML = "Wish You a Very <br>Happy Birthday <br>Rudra!🎉";
        message.classList.add("new-msg");
        rocket.style.animation = "rocket 2s linear infinite"
    }



}, 1000);