const cells = [...document.querySelectorAll('.cell')];
const statusText = document.getElementById('status');
const restartButton = document.getElementById('restart');

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function play(index) {
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  const winner = winningLines.find(line =>
    line.every(i => board[i] === currentPlayer)
  );

  if (winner) {
    gameOver = true;
    statusText.textContent = `الفائز هو ${currentPlayer}!`;
    winner.forEach(i => cells[i].style.background = '#065f46');
    return;
  }

  if (board.every(Boolean)) {
    gameOver = true;
    statusText.textContent = 'تعادل!';
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `دور اللاعب ${currentPlayer}`;
}

function restart() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  statusText.textContent = 'دور اللاعب X';
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
    cell.style.background = '';
  });
}

cells.forEach(cell => {
  cell.addEventListener('click', () => play(Number(cell.dataset.index)));
});
restartButton.addEventListener('click', restart);
