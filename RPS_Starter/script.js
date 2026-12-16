// Get username to use in site
let playerName = prompt("What is your name?");

if(playerName === "" || playerName === null){
    playerName = "Player"
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = "Welcome, " + playerName + "!";


// Set scoring variables
let playerWins = 0
let computerWins = 0


// Function that plays the game
function playRound(playerChoice){
    console.log("Player has picked: " + playerChoice)


// Get computer choice
let randomNumber = Math.floor(Math.random() * 3)
let computerChoice

if (randomNumber === 0){
    computerChoice = 'Rock';
    } else if ( randomNumber === 1) {
        computerChoice = 'Paper'
    } else {
        computerChoice = 'Scissors'
    }
    
    console.log("Computers choice: " + computerChoice)

//show choices as imgs on screen
    document.getElementById('playerImg').src = "images/" + playerChoice + ".svg"
    document.getElementById('computerImg').src = "images/" + computerChoice + ".svg"
}

//checks round winner
let endResult = determineTheWinner(playerWins, computerWins)
document.getElementById('roundResult').textContent = endResult
if (endResult === 'You Win') {
    computerWins++
} else if (endResult === 'Computer Win') {
    computerWins++
}

document.getElementById('playerScore').textContent = playerWins
document.getElementById('computerScore').textContent = playerWins