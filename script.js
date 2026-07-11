// Sections
const hero = document.querySelector(".hero");
const giftSection = document.getElementById("giftSection");
const messageSection = document.getElementById("messageSection");
const cakeSection = document.getElementById("cakeSection");
const letterSection = document.getElementById("letterSection");
const finalSection = document.getElementById("finalSection");

// Buttons
const startBtn = document.getElementById("startBtn");
const giftBox = document.getElementById("giftBox");
const next1 = document.getElementById("next1");
const cakeBtn = document.getElementById("cakeBtn");
const next2 = document.getElementById("next2");
const fireworksBtn = document.getElementById("fireworksBtn");

// Helper function
function showSection(current, next) {
    current.classList.add("hidden");
    next.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Start Journey
startBtn.addEventListener("click", () => {
    showSection(hero, giftSection);

    confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
    });
});

// Gift Click
giftBox.addEventListener("click", () => {

    giftBox.style.transform = "scale(1.4) rotate(15deg)";
    giftBox.innerHTML = "💖";

    confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.6 }
    });

    setTimeout(() => {
        showSection(giftSection, messageSection);
    }, 1500);

});

// Continue
next1.addEventListener("click", () => {
    showSection(messageSection, cakeSection);
});

// Blow Candle
cakeBtn.addEventListener("click", () => {

    document.querySelector(".cake").innerHTML = "🍰";

    cakeBtn.innerHTML = "Wish Granted ✨";

    confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.6 }
    });

    setTimeout(() => {
        showSection(cakeSection, letterSection);
    }, 1800);

});

// Letter
next2.addEventListener("click", () => {
    showSection(letterSection, finalSection);
});

// Fireworks
fireworksBtn.addEventListener("click", () => {

    let duration = 6000;
    let end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 8,
            angle: 60,
            spread: 80,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 8,
            angle: 120,
            spread: 80,
            origin: { x: 1 }
        });

        confetti({
            particleCount: 10,
            spread: 360,
            startVelocity: 35
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();

    fireworksBtn.innerHTML = "💜 Happy Birthday Aman 💜";

});