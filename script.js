const envelope = document.getElementById('envelope');
let state = 'closed';

envelope.addEventListener('click', () => {
    if (state === 'opening' || state === 'closing') return;

    if (state === 'closed') {
        state = 'opening';
        envelope.classList.add('open');

        setTimeout(() => {
            envelope.classList.add('reveal');
            startHearts();
            fadeInMusic();
            state = 'opened';
        }, 1000);

    } else if (state === 'opened') {
        state = 'closing';

        const content = document.querySelector('.letter-content');
        content.scrollTo({ top: 0, behavior: 'smooth' });

        envelope.classList.remove('reveal');
        stopHearts();
        fadeOutMusic();

        setTimeout(() => {
            envelope.classList.remove('open');
            state = 'closed';
        }, 1000);
    }
});

/* =====================
   CORAÇÕES EM CASCATA
===================== */

const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');

let hearts = [];
let w, h;

let heartsRunning = false;
let heartsIntensity = 0; // começa desligado

function resizeCanvas() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function random(min, max) {
    return Math.random() * (max - min) + min;
}

class Heart {
    constructor() {
        this.reset();
        this.y = random(-h, 0);
    }

    reset() {
        this.x = random(0, w);
        this.y = random(-100, -20);
        this.size = random(12, 24);
        this.speed = random(0.6, 1.6);
        this.swing = random(-0.6, 0.6);
        this.opacity = random(0.5, 0.9);
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(this.size / 20, this.size / 20);
        ctx.globalAlpha = this.opacity * heartsIntensity;

        ctx.beginPath();
        ctx.moveTo(0, 6);
        ctx.bezierCurveTo(-8, -6, -20, 2, 0, 22);
        ctx.bezierCurveTo(20, 2, 8, -6, 0, 6);
        ctx.fillStyle = '#ff5fa2';
        ctx.fill();

        ctx.restore();
    }

    update() {
        this.y += this.speed;
        this.x += this.swing * 0.3;

        if (this.y > h + 40) {
            this.reset();
        }
    }
}

function createHearts(count = 35) {
    hearts = [];
    for (let i = 0; i < count; i++) {
        hearts.push(new Heart());
    }
}

function animateHearts() {
    ctx.clearRect(0, 0, w, h);

    if (heartsIntensity > 0) {
        hearts.forEach(h => {
            h.update();
            h.draw();
        });
    }

    // Fade in / out suave
    if (heartsRunning && heartsIntensity < 1) {
        heartsIntensity += 0.01;
    } else if (!heartsRunning && heartsIntensity > 0) {
        heartsIntensity -= 0.01;
    }

    heartsIntensity = Math.max(0, Math.min(1, heartsIntensity));

    requestAnimationFrame(animateHearts);
}

function startHearts() {
    heartsRunning = true;
}

function stopHearts() {
    heartsRunning = false;
}

/* =====================
   MÚSICA COM FADE
===================== */

const music = document.getElementById('bg-music');

let musicFadeInterval = null;
const MAX_VOLUME = 0.6; // volume máximo (ajuste fino aqui)
const FADE_SPEED = 0.02; // velocidade do fade

function fadeInMusic() {
    clearInterval(musicFadeInterval);

    music.volume = 0;
    music.play();

    musicFadeInterval = setInterval(() => {
        if (music.volume < MAX_VOLUME) {
            music.volume = Math.min(MAX_VOLUME, music.volume + FADE_SPEED);
        } else {
            clearInterval(musicFadeInterval);
        }
    }, 50);
}

function fadeOutMusic() {
    clearInterval(musicFadeInterval);

    musicFadeInterval = setInterval(() => {
        if (music.volume > 0) {
            music.volume = Math.max(0, music.volume - FADE_SPEED);
        } else {
            music.pause();
            clearInterval(musicFadeInterval);
        }
    }, 50);
}

createHearts();
animateHearts();


