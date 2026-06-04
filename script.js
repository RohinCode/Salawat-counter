const count = document.getElementById("count");
const clicked = document.getElementById("clicked");
const restartBtn = document.getElementById("restart");

let counter = localStorage.getItem("counter");

if (counter === null) {
    counter = 0;
} else {
    counter = Number(counter);
}

count.innerText = counter;

restartBtn.addEventListener("click", function () {
    counter = 0;
    count.innerText = counter;
    localStorage.setItem("counter", counter);
});

clicked.addEventListener("click", clickHandler);

function clickHandler() {
    counter++;
    count.innerText = counter;
    localStorage.setItem("counter", counter);
}
