const messages = document.querySelectorAll(".message");
const clouds = document.querySelectorAll(".cloud");
const container = document.querySelector(".container");

/* ===== POSICIÓN SEGURA SIN SUPERPOSICIÓN ===== */

function randomPosition(el) {
    const padding = 20;
    const maxTop = container.clientHeight - 120;
    const maxLeft = container.clientWidth - 200;

    return {
        top: Math.random() * (maxTop - padding),
        left: Math.random() * (maxLeft - padding)
    };
}

function placeRandom(el) {
    const pos = randomPosition(el);
    el.style.top = pos.top + "px";
    el.style.left = pos.left + "px";
}

/* ===== ANIMACIÓN LOOP ===== */

function animateLoop(elements) {
    elements.forEach(el => {
        function loop() {
            placeRandom(el);
            const duration = Math.random() * 3 + 3;
            el.style.animation = `fadeBounce ${duration}s ease-in-out`;

            setTimeout(() => {
                el.style.animation = "none";
                loop();
            }, duration * 1000);
        }
        loop();
    });
}

animateLoop(messages);
animateLoop(clouds);

/* ===== CORAZONES CAYENDO ===== */

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    const duration = Math.random() * 3 + 3;
    heart.style.animationDuration = duration + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 400);

/* ===== EXPLOSIÓN AL HACER CLICK ===== */

document.addEventListener("click", function(e) {

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");
        heart.className = "explosion-heart";
        heart.innerHTML = "💖";

        heart.style.left = e.clientX + "px";
        heart.style.top = e.clientY + "px";

        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 100 + 50;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        heart.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 800,
            easing: "ease-out"
        });

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 800);
    }
});