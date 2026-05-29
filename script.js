function playGame() {
    const rockBtn = document.getElementById('rock');
    const paperBtn = document.getElementById('paper');
    const scissorsBtn = document.getElementById('scissors');
    const resultDisplay = document.getElementById('result');
    const scoreBoard = document.getElementById('scoreboard');
    const choices = ['rock', 'paper', 'scissors'];
    let score = 0;
    let compScore = 0;

    function playRound(playerChoice) {
        if (score >= 5 || compScore >= 5) return; 

        const computerChoice = choices[Math.floor(Math.random() * choices.length)];
        let result = '';

        if (playerChoice === computerChoice) {
            result = 'It\'s a tie!';
        } else if (
            (playerChoice === 'rock' && computerChoice === 'scissors') ||
            (playerChoice === 'paper' && computerChoice === 'rock') ||
            (playerChoice === 'scissors' && computerChoice === 'paper')
        ) {
            result = 'You win this round!';
            score++;
        } else {
            result = 'Computer wins this round!';
            compScore++;
        }

       resultDisplay.innerHTML = 
  `You chose: ${playerChoice}<br>Computer chose: ${computerChoice}<br><b>${result}</b>`;

        scoreBoard.textContent = `Player: ${score} | Computer: ${compScore}`;
        if (score === 5) {
            resultDisplay.innerHTML += '<br>🎉 Congratulations! You won the game!';
        } else if (compScore === 5) {
            resultDisplay.innerHTML += '<br>💻 Game Over! Computer won the game!';
        }
    }

    rockBtn.addEventListener('click', () => playRound('rock'));
    paperBtn.addEventListener('click', () => playRound('paper'));
    scissorsBtn.addEventListener('click', () => playRound('scissors'));
}

playGame();