// Referencias a elementos
const board = document.getElementById('board');
const statusTxt = document.getElementById('status');
const modal = new bootstrap.Modal(document.getElementById('winnerModal'));
const winnerText = document.getElementById('winnerText');

// Variables de Juego
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// Variables de Puntuación Globales
let scoreX = 0;
let scoreO = 0;

// Inicializar
function init() {
    board.innerHTML = '';
    gameBoard.forEach((cell, index) => {
        const div = document.createElement('div');
        div.classList.add('cell', 'text-white');
        div.innerText = cell;
        
        // Colorear si estamos redibujando un tablero lleno
        if (cell === 'X') applyColor(div, 'X');
        if (cell === 'O') applyColor(div, 'O');

        div.addEventListener('click', () => handleCellClick(div, index));
        board.appendChild(div);
    });
}

function handleCellClick(div, index) {
    if (gameBoard[index] !== '' || !gameActive) return;

    gameBoard[index] = currentPlayer;
    div.innerText = currentPlayer;
    
    applyColor(div, currentPlayer);
    checkResult();
}

function applyColor(element, player) {
    if (player === 'X') {
        element.style.color = 'var(--neon-red)';
        element.style.textShadow = '0 0 10px var(--neon-red)';
    } else {
        element.style.color = 'var(--neon-blue)';
        element.style.textShadow = '0 0 10px var(--neon-blue)';
    }
}

function checkResult() {
    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    let roundWon = false;

    for (let i = 0; i < winConditions.length; i++) {
        const [a, b, c] = winConditions[i];
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        // --- ZONA DE ACTUALIZACIÓN DEL MARCADOR ---
        
        if (currentPlayer === 'X') {
            scoreX++; // Sumamos 1 a X
            // Actualizamos el HTML buscando el NUEVO ID
            const el = document.getElementById('marcadorJ1');
            if(el) el.innerText = scoreX;
            
            // Estilo del modal
            winnerText.className = "text-neon-red fw-bold display-4";
            
        } else {
            scoreO++; // Sumamos 1 a O
            // Actualizamos el HTML buscando el NUEVO ID
            const el = document.getElementById('marcadorJ2');
            if(el) el.innerText = scoreO;
            
            // Estilo del modal
            winnerText.className = "text-neon-blue fw-bold display-4";
        }
        
        // -------------------------------------------

        winnerText.innerText = `¡JUGADOR ${currentPlayer} GANA!`;
        gameActive = false;
        modal.show();
        return;
    }

    if (!gameBoard.includes('')) {
        winnerText.innerText = '¡EMPATE!';
        winnerText.className = "text-white fw-bold display-4";
        gameActive = false;
        modal.show();
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
}

function updateStatus() {
    statusTxt.innerText = `Turno: ${currentPlayer}`;
    statusTxt.className = currentPlayer === 'X' ? 'mb-0 text-neon-red fs-4' : 'mb-0 text-neon-blue fs-4';
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    updateStatus();
    modal.hide();
    init();
}

function fullReset() {
    scoreX = 0;
    scoreO = 0;
    document.getElementById('marcadorJ1').innerText = '0';
    document.getElementById('marcadorJ2').innerText = '0';
    resetGame();
}

// Arrancar juego
updateStatus();
init();