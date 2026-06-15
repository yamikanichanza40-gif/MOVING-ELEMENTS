const ball = document.getElementById("jsBall");

let position = 0;
let direction = 1;

setInterval(() => {

    position += direction * 4;

    if (position >= 180) {
        direction = -1;
    }

    if (position <= 0) {
        direction = 1;
    }

    ball.style.top = position + "px";

}, 20);