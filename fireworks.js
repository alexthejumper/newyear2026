// fireworks.js
const fireContainer = document.getElementById('fireworks-container');
let fireworks;

function startFireworks() {
    // Initialize fireworks
    fireworks = new Fireworks.default(fireContainer, {
        rocketsPoint: { min: 50, max: 50 },
        delay: { min: 10, max: 30 },
        hue: { min: 0, max: 360 },
        speed: 2,
        acceleration: 1.05,
        friction: 0.98,
        gravity: 1.5,
        particles: 60,
        traceLength: 3,
        traceSpeed: 10,
        explosion: 5,
        intensity: 30,
        flickering: 50
    });

    fireworks.start();
}
