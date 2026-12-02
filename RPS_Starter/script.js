let playerName = prompt("What is your name?");

if(playerName === "" || playerName === null){
    playerName = "Player"
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = "Welcome, " + playerName + "!";