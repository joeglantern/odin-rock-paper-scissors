const VERBS = { rock: "blunts", paper: "covers", scissors: "cut" };

const heading = document.querySelector("#result");
const detail = document.querySelector("#detail");
const roundLabel = document.querySelector("#round");
const standing = document.querySelector("#standing");
const choices = document.querySelector("#choices");
const picks = [...choices.querySelectorAll(".pick")];
const again = document.querySelector("#again");

let score = game.newScore();
let round = 0;

const capitalise = (word) => word[0].toUpperCase() + word.slice(1);
const describeWin = (winner, loser) => `${capitalise(winner)} ${VERBS[winner]} ${loser}`;

function showSide(side, choice, points) {
  const section = document.querySelector(`#${side}`);
  const played = section.querySelector(".played");
  section.querySelector(".score").textContent = points;
  section.querySelectorAll(".tally path").forEach((mark, index) => mark.classList.toggle("scored", index < points));
  played.firstElementChild.setAttribute("href", choice ? `#${choice}` : "");
  if (choice && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const from = side === "human" ? -60 : 60;
    played.animate([{ transform: `translateX(${from}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.2)" });
  }
}

function show(title, text, human, computer) {
  heading.textContent = title;
  detail.textContent = text;
  // Two draws in a row look the same, so the hidden round number makes each one a new announcement.
  roundLabel.textContent = round ? `Round ${round}.` : "";
  standing.textContent = round ? `You ${score.human}, computer ${score.computer}.` : "";
  showSide("human", human, score.human);
  showSide("computer", computer, score.computer);
}

function play(human) {
  const computer = game.getComputerChoice();
  const outcome = game.playRound(score, human, computer);
  score = outcome.score;
  round += 1;
  if (!outcome.winner) {
    show("Draw", `You both chose ${human}`, human, computer);
    return;
  }
  const humanWon = outcome.winner === "human";
  const story = humanWon ? describeWin(human, computer) : describeWin(computer, human);
  if (outcome.gameOver) {
    show(humanWon ? "You win the game" : "Computer wins the game", story, human, computer);
    endGame();
  } else {
    show(story, humanWon ? "Your point" : "Computer’s point", human, computer);
  }
}

function endGame() {
  for (const pick of picks) pick.hidden = true;
  again.hidden = false;
  // A fast second click on a choice must not land on Play again and wipe the result.
  again.disabled = true;
  setTimeout(() => {
    again.disabled = false;
    again.focus({ preventScroll: true });
  }, 500);
}

function startGame() {
  score = game.newScore();
  round = 0;
  for (const pick of picks) pick.hidden = false;
  again.hidden = true;
  show("Pick one to start", `First to ${game.WINNING_SCORE} points wins`, null, null);
}

choices.addEventListener("click", (event) => {
  const pick = event.target.closest(".pick");
  if (pick) play(pick.value);
});

again.addEventListener("click", () => {
  startGame();
  picks[0].focus({ preventScroll: true });
});

startGame();
