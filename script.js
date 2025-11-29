const choices = ["🪨", "📃", "✂️"];
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
const scoreComment = document.getElementById("scoreComment");
const playerPointsDisplay = document.getElementById("playerPoints");
const computerPointsDisplay = document.getElementById("computerPoints");

let playerPoints = 0;
let computerPoints = 0;

// Centralized win/loss logic: playerChoice beats the value in the object
const winConditions = {
    "🪨": "✂️", // Rock beats Scissors
    "📃": "🪨", // Paper beats Rock
    "✂️": "📃"  // Scissors beats Paper
};

function updateDisplay(resultClass = 'comment-tie') {
    playerScoreDisplay.textContent = `You chose: ${playerChoice}`;
    computerScoreDisplay.textContent = `Computer chose: ${computerChoice}`;
    
    playerPointsDisplay.textContent = playerPoints;
    computerPointsDisplay.textContent = computerPoints;
    
    scoreComment.className = 'comment-message ' + resultClass;
}

function play(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result = "";
    let resultClass = "";

    if (playerChoice === computerChoice) {
        result = "It's a Tie!";
        resultClass = "comment-tie";
    } else if (winConditions[playerChoice] === computerChoice) {
        // Player wins if their choice beats the computer's choice according to winConditions
        result = "You Win!";
        playerPoints++;
        resultClass = "comment-win";
    } else {
        // Otherwise, the computer wins
        result = "You Lose!";
        computerPoints++;
        resultClass = "comment-lose";
    }

    playerScoreDisplay.textContent = `You chose: ${playerChoice}`;
    computerScoreDisplay.textContent = `Computer chose: ${computerChoice}`;
    scoreComment.textContent = result;
    
    // Update score displays and comment style
    playerPointsDisplay.textContent = playerPoints;
    computerPointsDisplay.textContent = computerPoints;
    scoreComment.className = 'comment-message ' + resultClass;
}

function resetGame() {
    playerPoints = 0;
    computerPoints = 0;
    playerPointsDisplay.textContent = '0';
    computerPointsDisplay.textContent = '0';
    playerScoreDisplay.textContent = 'You chose: ?';
    computerScoreDisplay.textContent = 'Computer chose: ?';
    scoreComment.textContent = 'Choose your weapon to start!';
    scoreComment.className = 'comment-message';
}

// Initial setup to run when the script loads
(function init() {
    resetGame(); // Ensure initial scores are 0
})();