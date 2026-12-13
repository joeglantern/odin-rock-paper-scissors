const ROUNDS = 5;
const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };

function getComputerChoice() {
  const roll = Math.random();
  if (roll < 1 / 3) return "rock";
  if (roll < 2 / 3) return "paper";
  return "scissors";
}

function getHumanChoice() {
  return prompt("Rock, paper or scissors?");
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    const human = humanChoice.trim().toLowerCase();
    if (human === computerChoice) {
      console.log(`Draw. You both chose ${human}.`);
    } else if (BEATS[human] === computerChoice) {
      humanScore += 1;
      console.log(`You win. ${human} beats ${computerChoice}.`);
    } else {
      computerScore += 1;
      console.log(`You lose. ${computerChoice} beats ${human}.`);
    }
  }

  for (let round = 1; round <= ROUNDS; round++) {
    playRound(getHumanChoice(), getComputerChoice());
  }

  const result = humanScore === computerScore ? "The game is a draw" : humanScore > computerScore ? "You win the game" : "You lose the game";
  console.log(`${result}, ${humanScore} to ${computerScore}.`);
  return { humanScore, computerScore };
}

playGame();
