var countDownDate = new Date ("oct 15, 2025 00:00:00").getTime();
var X = setInterval(function(){
var now = new Date().getTime();
var distance= countDownDate - now;

var days = Math.floor(distance / (1000 * 60 * 60 * 24));
var Hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
var seconds = Math.floor((distance % (1000 * 60)) / 1000);

document.getElementById("Days").innerHTML = days;
document.getElementById("Hours").innerHTML = Hours;
document.getElementById("Minutes").innerHTML = minutes;
document.getElementById("Seconds").innerHTML = seconds;

// after time done 

if(distance < 0){
    clearInterval(X);
document.getElementById("Days").innerHTML = "00";
document.getElementById("Hours").innerHTML = "00";
document.getElementById("Minutes").innerHTML = "00";
document.getElementById("Seconds").innerHTML = "00";
}

},1000)