const zones = document.querySelectorAll(".zone");

const keeper = document.getElementById("keeper");
const ball = document.getElementById("ball");

const result = document.getElementById("result");
const celebration = document.getElementById("celebration");

const goalsText = document.getElementById("goals");
const shotsText = document.getElementById("shots");
const roundText = document.getElementById("round");

const restartBtn = document.getElementById("restart");
const crowd = document.getElementById("crowd");

let goals = 0;
let shots = 0;
let round = 1;

let shotHistory = [];

function resetPositions(){
  ball.style.transform = "translate(0,0)";
  keeper.style.transform = "translateX(0)";
}

function getKeeperMove() {

  const difficulty =
    document.getElementById("difficulty").value;

  const positions = [-100, 0, 100];

  if (difficulty === "legend") {

    if (Math.random() < 0.8 && shotHistory.length > 0) {

      const lastShot =
        shotHistory[shotHistory.length - 1];

      if (lastShot < -40) return -100;
      if (lastShot > 40) return 100;
      return 0;
    }

    return positions[Math.floor(Math.random() * 3)];
  }

  const aiDifficulty = 0.35 + round * 0.15;

  if (Math.random() < aiDifficulty &&
      shotHistory.length > 1) {

    const avg =
      shotHistory.reduce((a,b)=>a+b,0) /
      shotHistory.length;

    if (avg < -40) return -100;
    if (avg > 40) return 100;
    return 0;
  }

  return positions[Math.floor(Math.random()*3)];
}

zones.forEach(zone => {

  zone.addEventListener("click", () => {

    if (shots >= 5) return;

    const x = Number(zone.dataset.x);
    const y = Number(zone.dataset.y);

    shotHistory.push(x);
    shots++;

    ball.style.transform =
      `translate(${x}px, ${-150+y}px) scale(.45)`;

    const keeperX = getKeeperMove();

    keeper.style.transform =
      `translateX(${keeperX}px)`;

    const save =
      Math.abs(keeperX - x) < 40;

    setTimeout(() => {

      if (save) {

        result.textContent = "🧤 SAVE!";
        celebration.textContent = "";

      } else {

        goals++;

        result.textContent = "⚽ GOAL!";
        celebration.textContent =
          "🎉 GOOOOAAALLL! 🎉";

        crowd.currentTime = 0;
        crowd.play();

        setTimeout(() => {
          celebration.textContent = "";
        }, 1500);
      }

      goalsText.textContent = goals;
      shotsText.textContent = shots;

      if (shots === 5) {

        setTimeout(() => {

          if (goals >= 3) {

            round++;

            goals = 0;
            shots = 0;
            shotHistory = [];

            goalsText.textContent = 0;
            shotsText.textContent = 0;

            roundText.textContent =
              `Round ${round}`;

            result.textContent =
              `✅ Round ${round - 1} Won!`;

          } else {

            result.textContent =
              "❌ Eliminated! Press Restart.";
          }

        }, 800);
      }

      setTimeout(resetPositions, 600);

    }, 600);

  });

});

restartBtn.addEventListener("click", () => {

  goals = 0;
  shots = 0;
  round = 1;
  shotHistory = [];

  goalsText.textContent = 0;
  shotsText.textContent = 0;

  roundText.textContent = "Round 1";

  result.textContent = "Choose your shot!";
  celebration.textContent = "";

  resetPositions();
});