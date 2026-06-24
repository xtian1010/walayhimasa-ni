// 🍺 Open envelope
document.getElementById("envelope").addEventListener("click", function () {
    document.querySelector(".envelope-wrapper").style.display = "none";
    document.getElementById("story").classList.add("show");
});


// 🍻 Slider
let index = 0;
const slides = document.querySelectorAll(".slide");

function update() {
    document.querySelector(".slider").style.transform =
        `translateX(${-index * 100}%)`;
}

function nextSlide() {
    index = (index + 1) % slides.length;
    update();
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    update();
}


// 🍻 YES / NO logic
let yesBtn = document.getElementById("yes-btn");
let noBtn = document.getElementById("no-btn");
let size = 20;

function onYesClick() {
    yesBtn.textContent = "MAG IN ME 🍻";
    yesBtn.disabled = true;
    noBtn.disabled = true;

    setTimeout(() => {
        document.body.classList.add("blackout");

        let msg = document.createElement("div");
        msg.innerText = "🍻 MAG IN ME NA TA! 🍻";
        msg.style.position = "absolute";
        msg.style.top = "50%";
        msg.style.left = "50%";
        msg.style.transform = "translate(-50%,-50%)";
        msg.style.color = "white";
        msg.style.fontSize = "30px";

        document.body.appendChild(msg);
    }, 500);
}

function onNoClick() {
    size += 10;
    yesBtn.style.fontSize = size + "px";
}