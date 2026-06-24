const zones = document.querySelectorAll(".zone");

const keeper = document.getElementById("keeper");
const ball = document.getElementById("ball");

const result = document.getElementById("result");
const celebration = document.getElementById("celebration");

const goalsText = document.getElementById("goals");
const shotsText = document.getElementById("shots");
const roundText = document.getElementById("round");

const restartBtn = document.getElementById("restart");
const startBtn = document.getElementById("start");

const crowd = document.getElementById("crowd");

const menu = document.getElementById("menu");
const stadium = document.getElementById("stadium");

const matches = [
  document.getElementById("m1"),
  document.getElementById("m2"),
  document.getElementById("m3")
];

const rounds = ["Quarter Final", "Semi Final", "Final"];

let currentRound = 0;
let goals = 0;
let shots = 0;
let shotHistory = [];
let matchIndex = 0;
let gameStarted = false;

/* START GAME */
startBtn.addEventListener("click", () => {
  gameStarted = true;
  menu.style.display = "none";
  stadium.style.display = "block";

  matches[0].classList.add("active");

  crowd.volume = 0.5;
  crowd.loop = true;
  crowd.play();
});

/* SMART GK */
function getKeeperMove(){

  const difficulty = 0.35 + currentRound * 0.25;
  const positions = [-100, 0, 100];

  if(Math.random() < difficulty && shotHistory.length > 1){
    const avg = shotHistory.reduce((a,b)=>a+b,0) / shotHistory.length;

    if(avg < -40) return -100;
    if(avg > 40) return 100;
    return 0;
  }

  return positions[Math.floor(Math.random()*3)];
}

/* SHOTS */
zones.forEach(zone => {

  zone.addEventListener("click", () => {

    if(shots >= 5 || !gameStarted) return;

    const x = Number(zone.dataset.x);
    const y = Number(zone.dataset.y);

    shotHistory.push(x);
    shots++;

    ball.style.transform =
      `translate(${x}px, ${-150 + y}px) scale(0.45)`;

    const keeperX = getKeeperMove();

    keeper.style.transform =
      `translateX(${keeperX}px) rotate(${keeperX/10}deg)`;

    const save = Math.abs(keeperX - x) < 40;

    setTimeout(() => {

      if(save){
        result.textContent = "🧤 SAVE!";
        celebration.textContent = "";
        crowd.play();
      } else {
        goals++;
        result.textContent = "⚽ GOAL!";
        celebration.textContent = "🎉 GOOOOAAALLL! 🎉";
        crowd.play();

        setTimeout(()=> celebration.textContent="", 2000);
      }

      goalsText.textContent = goals;
      shotsText.textContent = shots;

      if(shots === 5){

        setTimeout(() => {

          if(goals >= 3){

            matches[matchIndex].classList.add("done");
            matches[matchIndex].classList.remove("active");

            matchIndex++;

            if(matches[matchIndex]){
              matches[matchIndex].classList.add("active");
            }

            currentRound++;

            if(currentRound >= rounds.length){

              result.textContent = "🏆 YOU WIN THE TOURNAMENT!";
              stadium.style.display = "none";
              menu.style.display = "block";

            } else {

              result.textContent = "NEXT ROUND!";
              goals = 0;
              shots = 0;

              goalsText.textContent = 0;
              shotsText.textContent = 0;

              roundText.textContent = rounds[currentRound];
            }

          } else {

            result.textContent = "❌ ELIMINATED!";
            stadium.style.display = "none";
            menu.style.display = "block";
          }

        }, 800);
      }

      setTimeout(() => {
        ball.style.transform = "translate(0,0)";
        keeper.style.transform = "translateX(0)";
      }, 600);

    }, 600);

  });

});

/* RESTART */
restartBtn.addEventListener("click", () => {

  currentRound = 0;
  goals = 0;
  shots = 0;
  shotHistory = [];
  matchIndex = 0;

  goalsText.textContent = 0;
  shotsText.textContent = 0;

  roundText.textContent = rounds[0];

  matches.forEach(m => {
    m.classList.remove("done","active");
  });

  result.textContent = "Choose your shot!";
  celebration.textContent = "";

  stadium.style.display = "none";
  menu.style.display = "block";
});