const options = ['rock', 'scissors', 'paper'];

const names = {
rock: 'Камень',
scissors: 'Ножницы',
paper: 'Бумага'
};

let playerScore = 0;
let computerScore = 0;
let roundCount = 0;
const winningScore = 5;

const choiceButtons = document.querySelectorAll('.choice-btn');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const roundCountEl = document.getElementById('round-count');
const playerChoiceEl = document.getElementById('player-choice');
const computerChoiceEl = document.getElementById('computer-choice');
const resultEl = document.getElementById('result');
const historyListEl = document.getElementById('history-list');
const restartBtn = document.getElementById('restart-btn');

function getComputerChoice() {
const randomIndex = Math.floor(Math.random() * options.length);
return options[randomIndex];
}

function playRound(playerChoice) {
const computerChoice = getComputerChoice();
roundCount++;

playerChoiceEl.textContent = names[playerChoice];
computerChoiceEl.textContent = names[computerChoice];

resultEl.classList.remove('win', 'lose', 'draw');

let outcomeText = '';

if (playerChoice === computerChoice) {
resultEl.textContent = 'Ничья!';
resultEl.classList.add('draw');
outcomeText = 'ничья';
} else if (
(playerChoice === 'rock' && computerChoice === 'scissors') ||
(playerChoice === 'scissors' && computerChoice === 'paper') ||
(playerChoice === 'paper' && computerChoice === 'rock')
) {
playerScore++;
resultEl.textContent = 'Ты победил!';
resultEl.classList.add('win');
outcomeText = 'победа игрока';
} else {
computerScore++;
resultEl.textContent = 'Компьютер победил!';
resultEl.classList.add('lose');
outcomeText = 'победа компьютера';
}

playerScoreEl.textContent = playerScore;
computerScoreEl.textContent = computerScore;
roundCountEl.textContent = roundCount;

const listItem = document.createElement('li');
listItem.textContent = `Раунд ${roundCount}: ${names[playerChoice]} против ${names[computerChoice]} — ${outcomeText}`;
historyListEl.append(listItem);

if (playerScore === winningScore || computerScore === winningScore) {
if (playerScore === winningScore) {
resultEl.textContent = 'Победил игрок!';
resultEl.classList.remove('lose', 'draw');
resultEl.classList.add('win');
} else {
resultEl.textContent = 'Победил компьютер!';
resultEl.classList.remove('win', 'draw');
resultEl.classList.add('lose');
}
setButtonsDisabled(true);
}
}

function setButtonsDisabled(isDisabled) {
choiceButtons.forEach(button => {
button.disabled = isDisabled;
});
}

function restartGame() {
playerScore = 0;
computerScore = 0;
roundCount = 0;

playerScoreEl.textContent = '0';
computerScoreEl.textContent = '0';
roundCountEl.textContent = '0';
playerChoiceEl.textContent = '';
computerChoiceEl.textContent = '';
resultEl.textContent = '';
resultEl.classList.remove('win', 'lose', 'draw');
historyListEl.innerHTML = '';

setButtonsDisabled(false);
}

choiceButtons.forEach(button => {
button.addEventListener('click', () => {
const playerChoice = button.dataset.choice;
playRound(playerChoice);
});
});

restartBtn.addEventListener('click', restartGame);