const message = `💌 Happy Girlfriend Day, My Love ❤️

From the very first day you came into my life, everything became more beautiful.

You are my happiness, my peace, my best friend, and the love of my life.

Thank you for loving me, believing in me, and making every day special.

I promise to always respect you,
support you,
protect you,
and stay beside you no matter what happens.
Every Moment We spend Together becomes a beautifull memory that i will always treasure 

I love your smile.
I love your laugh.
I love your kindness.
I love everything about you.

You are my today,
my tomorrow,
and my forever.

Happy Girlfriend Day ❤️

I Love You Forever ❤️`;

const typingText = document.getElementById("typingText");
const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const music = document.getElementById("bgMusic");

let i = 0;

function typeWriter() {
    if (i < message.length) {
        typingText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    }
}

openBtn.addEventListener("click", function () {

    letter.style.display = "block";

    typingText.innerHTML = "";
    i = 0;

    typeWriter();

    if (music) {
        music.play().catch(() => {});
    }
});

// 🌹 Falling Roses
function createRose() {

    const rose = document.createElement("div");

    rose.className = "rose";

    rose.innerHTML = "🌹";

    rose.style.left = Math.random() * window.innerWidth + "px";

    rose.style.fontSize = (20 + Math.random() * 20) + "px";

    rose.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 10000);
}

setInterval(createRose, 300);

// ❤️ Floating Hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (4 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 500);