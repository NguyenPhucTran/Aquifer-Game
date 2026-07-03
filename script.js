const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const select = document.getElementById("difficulty");

let score = 0;
let time = 60;
let target = 5;

let items = [];

let difficulty = "easy";
select.value = "easy";
let difficultySettings = {
    easy: { time: 60, target: 5, probWater: 0.7, bonusWater: 10, waterR: 18, rockR: 8 },
    medium: { time: 45, target: 8, probWater: 0.5, bonusWater: 5, waterR: 14, rockR: 14 },
    hard: { time: 30, target: 10, probWater: 0.3, bonusWater: 0, waterR: 10, rockR: 12 }
}

select.addEventListener("change", (e) => {
    // Update difficulty
    difficulty = e.target.value;
    const setting = difficultySettings[difficulty];
    time = setting.time;
    target = setting.target;

    console.log(`${e.target.value} difficulty selected`);

    // Apply new difficulty
    spawnItems();
});

function spawnItems() {
    let waterCount = 0;
    items = [];

    const settings = difficultySettings[difficulty];

    while (waterCount < target + settings.bonusWater) {
        const isWater = Math.random() < settings.probWater;

        const item = {
            x: Math.random() * (canvas.width - 100) + 50,
            y: Math.random() * (canvas.height - 200) + 120,
            r: isWater ? settings.waterR : settings.rockR,
            type: isWater ? "water" : "rock",
            taken: false
        };

        items.push(item);

        if (isWater) {
            waterCount++;
        }
    }
}

spawnItems();

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    items.forEach(item => {
        if (item.taken) return;

        ctx.beginPath();
        ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);

        ctx.fillStyle = item.type === "water" ? "#1e90ff" : "#b18106e0";
        ctx.fill();
        ctx.stroke();
    });

    document.getElementById("info").innerText =
        `Score: ${score} | Time: ${time} | Target: ${target}`;
}

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    items.forEach(item => {
        if (item.taken) return;

        const dx = mouseX - item.x;
        const dy = mouseY - item.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < item.r) {
            item.taken = true;

            if (item.type === "water") {
                score += 1;

                if (score >= target) {
                    alert("You Win! 💧");
                    location.reload();
                }
            } else {
                time -= 5; // Lose time
            }
        }
    });

});

function gameLoop() {
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();

setInterval(() => {
    time--;

    if (time <= 0) {
        alert(score >= target ? "You Win! 💧" : "You Lose!");
        location.reload();
    }
}, 1000);