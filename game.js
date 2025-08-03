const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 600;

let jet = { x: 200, y: 500, width: 40, height: 40 };
let obstacles = [];
let score = 0;

let jetImg = new Image();
jetImg.src = "assets/jet.png";

let obsImg = new Image();
obsImg.src = "assets/obstacle.png";

function drawJet() {
  ctx.drawImage(jetImg, jet.x, jet.y, jet.width, jet.height);
}

function drawObstacles() {
  obstacles.forEach((obs, i) => {
    obs.y += 4;
    ctx.drawImage(obsImg, obs.x, obs.y, 40, 40);
    if (obs.y > canvas.height) {
      obstacles.splice(i, 1);
      score++;
    }
    if (
      jet.x < obs.x + 40 &&
      jet.x + jet.width > obs.x &&
      jet.y < obs.y + 40 &&
      jet.y + jet.height > obs.y
    ) {
      alert("Game Over! Score: " + score);
      document.location.reload();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && jet.x > 0) jet.x -= 20;
  if (e.key === "ArrowRight" && jet.x < canvas.width - jet.width) jet.x += 20;
});

function spawnObstacle() {
  obstacles.push({ x: Math.random() * 360, y: -40 });
}

setInterval(spawnObstacle, 1000);

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawJet();
  drawObstacles();
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 30);
  requestAnimationFrame(gameLoop);
}
gameLoop();
