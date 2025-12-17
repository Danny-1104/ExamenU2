let userScore = 0;
let cpuScore = 0;
const modal = new bootstrap.Modal(document.getElementById('endModal'));

function play(userChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const cpuChoice = choices[Math.floor(Math.random() * 3)];
    const msg = document.getElementById('resultMsg');

    if (userChoice === cpuChoice) {
        msg.innerText = `Empate. Ambos eligieron ${emoji(userChoice)}`;
        msg.style.color = "white";
    } else if (
        (userChoice === 'rock' && cpuChoice === 'scissors') ||
        (userChoice === 'paper' && cpuChoice === 'rock') ||
        (userChoice === 'scissors' && cpuChoice === 'paper')
    ) {
        userScore++;
        msg.innerText = `Ganas. ${emoji(userChoice)} vence a ${emoji(cpuChoice)}`;
        msg.style.color = "var(--neon-blue)";
    } else {
        cpuScore++;
        msg.innerText = `Pierdes. ${emoji(cpuChoice)} vence a ${emoji(userChoice)}`;
        msg.style.color = "var(--neon-red)";
    }

    updateScore();
}

function emoji(word) {
    if (word === 'rock') return '🪨';
    if (word === 'paper') return '📄';
    return '✂️';
}

function updateScore() {
    document.getElementById('userScore').innerText = userScore;
    document.getElementById('cpuScore').innerText = cpuScore;

    if (userScore === 5 || cpuScore === 5) {
        document.getElementById('finalResult').innerText = userScore === 5 ? "¡HAS GANADO LA PARTIDA!" : "¡LA CPU GANA!";
        document.getElementById('finalResult').className = userScore === 5 ? "neon-text-blue" : "neon-text-red";
        modal.show();
    }
}