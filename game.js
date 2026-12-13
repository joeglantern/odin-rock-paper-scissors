const WINNING_SCORE = 5;
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };

function getComputerChoice(roll = Math.random()) {
  if (roll < 1 / 3) return "rock";
  if (roll < 2 / 3) return "paper";
  return "scissors";
}

const newScore = () => ({ human: 0, computer: 0 });

function playRound(score, humanChoice, computerChoice) {
  if (humanChoice === computerChoice) return { score, winner: null, gameOver: false };
  const winner = BEATS[humanChoice] === computerChoice ? "human" : "computer";
  const next = { ...score, [winner]: score[winner] + 1 };
  return { score: next, winner, gameOver: next[winner] >= WINNING_SCORE };
}

const game = { WINNING_SCORE, getComputerChoice, newScore, playRound };

// The browser has no module object; there the page's script uses the game constant.
if (typeof module !== "undefined") module.exports = game;
