function playGame() {
    const choices = ['rock', 'paper', 'scissors'];
    let score = 0;
    let compScore = 0;

    while (score < 5 && compScore < 5) {
        const playerChoice = prompt('Enter your choice (rock, paper, or scissors):').toLowerCase();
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

        alert(`You chose: ${playerChoice}\nComputer chose: ${computerChoice}\n${result}\nYour Score: ${score}\nComputer Score: ${compScore}`);
    }

    if (score === 5) {
        alert('🎉 You won the game!');
    } else {
        alert('💻 Computer won the game!');
    }
}

playGame();
