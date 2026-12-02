
/* PERSONALIZAÇÃO */

const CONFIG = {
    dogImage: "site.jpg",
    giftImage: "surpresa.svg",
    scratchCaption: "Uma surpresa feita com amor ❤️",
    answerWord: "LAR"
};

/* NAVEGAÇÃO */

const screens = [...document.querySelectorAll(".screen")];

const backBtn = document.getElementById("backBtn");

const progress = document.getElementById("progress");

let current = 0;

let selectedLetters = [];

let spinning = false;

let wheelRotation = 0;

document.getElementById("dogImage").src = CONFIG.dogImage;

document.getElementById("giftImage").src = CONFIG.giftImage;

document.getElementById("scratchCaption").textContent =
    CONFIG.scratchCaption;

function renderProgress() {

    progress.innerHTML = screens.map((_, i) =>

        `<i class="${i <= current ? "done" : ""}"></i>`

    ).join("");

    backBtn.hidden = current === 0;
}

function showScreen(index) {

    current = Math.max(0, Math.min(screens.length - 1, index));

    screens.forEach((s, i) => {

        s.classList.toggle("active", i === current);

    });

    renderProgress();

    if (current === 4) initScratch();

    if (current === 5) initWordGame();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll(".next").forEach(btn => {

    btn.addEventListener("click", () => {

        showScreen(current + 1);

    });

});

backBtn.addEventListener("click", () => {

    showScreen(current - 1);

});

document.getElementById("restartBtn").addEventListener("click", () => {

    showScreen(0);

    selectedLetters = [];

    document.getElementById("wheelResult").textContent =
        "Vamos descobrir! ✨";

});

/* CORAÇÕES */

function burstHearts(amount = 14) {

    const root = document.getElementById("hearts");

    for (let i = 0; i < amount; i++) {

        const h = document.createElement("span");

        h.className = "heart-float";

        h.textContent = Math.random() > .25 ? "❤️" : "💕";

        h.style.left = Math.random() * 100 + "%";

        h.style.fontSize = (15 + Math.random() * 22) + "px";

        h.style.animationDelay = (Math.random() * .8) + "s";

        root.appendChild(h);

        setTimeout(() => h.remove(), 3600);

    }
}

/* RESPOSTAS SOBRE O RELACIONAMENTO */

document.querySelectorAll(".answer-love").forEach(btn => {

    btn.addEventListener("click", () => {

        document.getElementById("loveAnswer").textContent =
            "A resposta certa! Sabia que esse coração era meu. ❤️";

        burstHearts(8);

    });

});

/* PORCENTAGEM DO AMOR */

const range = document.getElementById("loveRange");

range.addEventListener("input", () => {

    const n = Number(range.value);

    document.getElementById("lovePercent").textContent = n + "%";

    document.getElementById("meterMessage").textContent =

        n < 25
            ? "Ei, acho que esse coração precisa de carinho! 🥺"

        : n < 60
            ? "Tem amor crescendo por aqui. 💗"

        : n < 100
            ? "Aí sim! Meu coração está sorrindo. 🥰"

        : "100%? Assim você me deixa todo bobo! ❤️";

    if (n >= 70) {

        burstHearts(Math.max(1, Math.floor(n / 20)));

    }

});

/* RASPADINHA */

let canvas;

let ctx;

let drawing = false;

function initScratch() {

    canvas = document.getElementById("scratchCanvas");

    const rect = canvas.getBoundingClientRect();

    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);

    canvas.height = Math.round(rect.height * dpr);

    ctx = canvas.getContext("2d");

    ctx.scale(dpr, dpr);

    ctx.globalCompositeOperation = "source-over";

    const gradient = ctx.createLinearGradient(
        0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#b7a3aa");

    gradient.addColorStop(.5, "#e1d3d8");

    gradient.addColorStop(1, "#a98e98");

    ctx.fillStyle = gradient;

    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "#6b3045";

    ctx.font = "900 19px Nunito, Arial";

    ctx.textAlign = "center";

    ctx.fillText(
        "RASPE AQUI ✨",
        rect.width / 2,
        rect.height / 2
    );

    ctx.globalCompositeOperation = "destination-out";

    document.getElementById("scratchMessage").textContent =
        "Raspe um pouquinho por toda a área!";
}

function scratchPoint(e) {

    const rect = canvas.getBoundingClientRect();

    return {

        x: e.clientX - rect.left,

        y: e.clientY - rect.top

    };
}

canvas = document.getElementById("scratchCanvas");

canvas.addEventListener("pointerdown", e => {

    drawing = true;

    canvas.setPointerCapture(e.pointerId);

    const p = scratchPoint(e);

    ctx.beginPath();

    ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);

    ctx.fill();

});

canvas.addEventListener("pointermove", e => {

    if (!drawing) return;

    const p = scratchPoint(e);

    ctx.beginPath();

    ctx.arc(p.x, p.y, 23, 0, Math.PI * 2);

    ctx.fill();

    document.getElementById("scratchMessage").textContent =
        "Está aparecendo… ❤️";

});

["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => {

    canvas.addEventListener(ev, () => {

        drawing = false;

    });

});

document.getElementById("resetScratch").addEventListener("click", () => {

    initScratch();

});

/* JOGO DE PALAVRAS */

const target = CONFIG.answerWord.toUpperCase();

function initWordGame() {

    selectedLetters = [];

    const slots = document.getElementById("wordSlots");

    slots.innerHTML = [...target].map((_, i) =>

        `<div class="slot" data-slot="${i}"></div>`

    ).join("");

    const letters = [...target].sort(() => Math.random() - .5);

    const extras = ["A", "E", "O", "S", "M"]
        .filter(x => !letters.includes(x))
        .slice(0, 3);

    const bank = [...letters, ...extras]
        .sort(() => Math.random() - .5);

    document.getElementById("letterBank").innerHTML = bank.map((l, i) =>

        `<button class="letter"
            data-letter="${l}"
            data-index="${i}">${l}</button>`

    ).join("");

    document.querySelectorAll(".letter").forEach(btn => {

        btn.addEventListener("click", () => {

            if (btn.disabled ||
                selectedLetters.length >= target.length) return;

            selectedLetters.push({

                letter: btn.dataset.letter,

                index: btn.dataset.index

            });

            btn.disabled = true;

            updateWord();

        });

    });

    document.getElementById("wordMessage").textContent =
        `Dica: ${target.length} letras. 💗`;

    document.getElementById("wordContinue").disabled = true;

}

function updateWord() {

    document.querySelectorAll(".slot").forEach((slot, i) => {

        slot.textContent = selectedLetters[i]?.letter || "";

    });

    if (selectedLetters.length === target.length) {

        const answer = selectedLetters
            .map(x => x.letter)
            .join("");

        const correct = answer === target;

        document.getElementById("wordMessage").textContent = correct

            ? "Acertou! Meu lugar favorito também é pertinho de você. 💞"

            : "Quase! Tente outra ordem. Você consegue! 💗";

        document.getElementById("wordContinue").disabled = !correct;

        if (correct) {

            burstHearts(18);

        }

    }

}

document.getElementById("clearWord").addEventListener("click", () => {

    initWordGame();

});

/* ROLETA DO AMOR */

const options = [

    "Nos abraçarmos muito",

    "Tudo",

    "Vários beijinhos",

    "O que eu quiser",

    "Ficar de grude"

];

document.getElementById("spinBtn").addEventListener("click", () => {

    if (spinning) return;

    spinning = true;

    const extra = 1800 + Math.random() * 1800;

    wheelRotation += extra;

    document.getElementById("wheel").style.transform =
        `rotate(${wheelRotation}deg)`;

    document.getElementById("wheelResult").textContent =
        "Girando… 💫";

    setTimeout(() => {

        const normalized = ((wheelRotation % 360) + 360) % 360;

        const index = Math.floor(
            ((360 - normalized + 270) % 360) / 72
        ) % 5;

        document.getElementById("wheelResult").textContent =
            `A roleta escolheu: ${options[index]}! 💘`;

        spinning = false;

        burstHearts(12);

    }, 4300);

});

/* PEDIDO DE DESCULPAS */

document.querySelectorAll(".reconcile").forEach(btn => {

    btn.addEventListener("click", () => {

        document.getElementById("reconcileMessage").textContent =

            "Então vem cá receber um abraço bem apertado! Quero cuidar do nosso amor todos os dias. ❤️";

        burstHearts(45);

    });

});

document.querySelector(".no-thanks").addEventListener("click", () => {

    document.getElementById("reconcileMessage").textContent =

        "Tudo bem. Meu carinho continua aqui — sem pressa, com respeito e um abraço quando você quiser. 🥺";

});

/* INICIAR SITE */

showScreen(0);

