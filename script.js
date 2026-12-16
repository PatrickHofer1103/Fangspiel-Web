const game = document.getElementById("game");
const player = document.getElementById("player");
const music = document.getElementById("music");
music.volume = 0.25;

let points = 0;
let lives = 3;
let time = 45;
let running = false;
let timer;

// Steuerung aus dem Prototyp
game.addEventListener("touchmove", event => movePlayer(event.touches[0].clientX));
game.addEventListener("mousemove", event => movePlayer(event.clientX));

function movePlayer(x) {
    if (!running) return;
    x = x - game.getBoundingClientRect().left - player.offsetWidth / 2;
    if (x < 0) x = 0;
    if (x > game.offsetWidth - player.offsetWidth) x = game.offsetWidth - player.offsetWidth;
    player.style.left = x + "px";
}

// Objekte erstellen (Prototyp)
function spawnItem() {
    const item = document.createElement("div");
    item.classList.add("item");
    let random = Math.random();
    if (random < 0.2) item.classList.add("snowball");
    else if (random < 0.35) item.classList.add("golden");

    item.style.left = Math.random() * (game.offsetWidth - 50) + "px";
    item.style.top = "-50px";
    game.appendChild(item);
    moveItem(item);
}

// Fallen und Kollision (Prototyp)
function moveItem(item) {
    let y = -50;
    const interval = setInterval(() => {
        if (!item.isConnected || y > game.offsetHeight) {
            item.remove();
            clearInterval(interval);
            return;
        }
        let speed = 4;
        if (time <= 35) speed = 5;
        if (time <= 25) speed = 6;
        if (time <= 15) speed = 7;
        if (time <= 5) speed = 8;
        y += speed;
        item.style.top = y + "px";

        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if (
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ) {
            let sound = document.getElementById("catchSound");
            if (item.classList.contains("snowball")) {
                lives--;
                item.innerHTML = "-1 Leben";
                sound = document.getElementById("hitSound");
            } else if (item.classList.contains("golden")) {
                points += 3;
                item.innerHTML = "+3";
            } else {
                points++;
                item.innerHTML = "+1";
            }
            sound.currentTime = 0;
            sound.play();
            item.className = "popup";
            clearInterval(interval);
            setTimeout(() => item.remove(), 600);
            updateDisplay();
            if (lives === 0) endGame();
        }
    }, 20);
}

function updateDisplay() {
    document.getElementById("points").innerHTML = points;
    document.getElementById("lives").innerHTML = lives;
    document.getElementById("time").innerHTML = time;
}

function startGame() {
    if (running) return;
    points = 0;
    lives = 3;
    time = 45;
    running = true;
    updateDisplay();
    player.style.left = (game.offsetWidth - player.offsetWidth) / 2 + "px";
    document.getElementById("startScreen").hidden = true;
    document.getElementById("endScreen").hidden = true;
    music.play();

    timer = setInterval(() => {
        time--;
        updateDisplay();
        if (time === 0) endGame();
        else spawnItem();
    }, 1000);
}

function endGame() {
    running = false;
    clearInterval(timer);
    let items = document.querySelectorAll(".item, .popup");
    for (let i = 0; i < items.length; i++) {
        items[i].remove();
    }
    music.pause();
    document.getElementById("finalPoints").innerHTML = points;
    document.getElementById("endScreen").hidden = false;
}

function toggleMusic() {
    music.muted = !music.muted;
    if (music.muted) {
        document.getElementById("musicButton").innerHTML = "Musik: Aus";
    } else {
        document.getElementById("musicButton").innerHTML = "Musik: An";
    }
}
