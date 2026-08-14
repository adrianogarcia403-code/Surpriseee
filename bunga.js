

const namaPacar = "Angelica";


document.getElementById("name").textContent =
    namaPacar;

document.getElementById("name2").textContent =
    namaPacar;



setTimeout(() => {

    document
        .getElementById("intro")
        .classList
        .add("hide");


    document
        .getElementById("main")
        .classList
        .add("show");

}, 3500);



const openBtn =
    document.getElementById("openBtn");

const letter =
    document.getElementById("letter");


openBtn.addEventListener("click", () => {

    letter.classList.add("show");

    letter.scrollIntoView({
        behavior: "smooth"
    });

    createHeartExplosion();

});


function createHeart() {

    const heart =
        document.createElement("div");

    heart.className = "heart";

    heart.innerHTML =
        Math.random() > .5
            ? "♥"
            : "♡";


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        Math.random() * 20 + 10 + "px";


    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";


    document
        .getElementById("hearts")
        .appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 10000);

}


setInterval(
    createHeart,
    700
);



function createHeartExplosion() {

    for (let i = 0; i < 25; i++) {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "♥";

        heart.style.left =
            "50vw";

        heart.style.bottom =
            "45vh";

        heart.style.fontSize =
            Math.random() * 25 + 15 + "px";

        heart.style.animationDuration =
            Math.random() * 2 + 2 + "s";


        document
            .getElementById("hearts")
            .appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 5000);

    }

}