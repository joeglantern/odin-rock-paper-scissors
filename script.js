const VERBS = { rock: "blunts", paper: "covers", scissors: "cut" };
const TALLY_MARKS = ["M12 6v36", "M30 6v36", "M48 6v36", "M66 6v36", "M2 38L78 10"];
const SVG = "http://www.w3.org/2000/svg";

const heading = document.querySelector("#result");
const detail = document.querySelector("#detail");
const choices = document.querySelector("#choices");
const picks = [...choices.querySelectorAll(".pick")];
const again = document.querySelector("#again");

let score = game.newScore();

const capitalise = (word) => word[0].toUpperCase() + word.slice(1);
const describeWin = (winner, loser) => `${capitalise(winner)} ${VERBS[winner]} ${loser}`;

function showSide(side, choice, points) {
  const section = document.querySelector(`#${side}`);
  const played = section.querySelector(".played");
  const marks = TALLY_MARKS.slice(0, points).map((shape) => {
    const mark = document.createElementNS(SVG, "path");
    mark.setAttribute("d", shape);
    return mark;
  });
  section.querySelector(".tally").replaceChildren(...marks);
  section.querySelector(".sr").textContent = points ? `${points} ${points === 1 ? "point" : "points"}` : "";
  played.firstElementChild.setAttribute("href", choice ? `#${choice}` : "");
  if (choice && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const from = side === "human" ? -60 : 60;
    played.animate([{ transform: `translateX(${from}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.2)" });
  }
}

function show(title, text, human, computer) {
  heading.textContent = title;
  detail.textContent = text;
  showSide("human", human, score.human);
  showSide("computer", computer, score.computer);
}

function play(human) {
  const computer = game.getComputerChoice();
  const round = game.playRound(score, human, computer);
  score = round.score;
  if (!round.winner) {
    show("Draw", `You both chose ${human}`, human, computer);
    return;
  }
  const humanWon = round.winner === "human";
  const story = humanWon ? describeWin(human, computer) : describeWin(computer, human);
  if (round.gameOver) {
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
