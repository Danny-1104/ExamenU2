let target = Math.floor(Math.random() * 100) + 1;
let currentPlayer = 1; // 1 o 2
let scoreJ1 = 0;
let scoreJ2 = 0;

// Referencias al DOM
const msg = document.getElementById('msg');
const input = document.getElementById('userGuess');
const modal = new bootstrap.Modal(document.getElementById('winModal'));
const turnText = document.getElementById('turnText');
const panelJ1 = document.getElementById('panelJ1');
const panelJ2 = document.getElementById('panelJ2');
const scoreElJ1 = document.getElementById('scoreJ1');
const scoreElJ2 = document.getElementById('scoreJ2');

// Configuración inicial
function init() {
    // Generar nuevo número
    target = Math.floor(Math.random() * 100) + 1;
    console.log("Número secreto (Shh!):", target); // Para pruebas
    
    msg.innerText = "¡Que comience el juego!";
    msg.style.color = "white";
    input.value = '';
    
    // El perdedor o J1 empieza (opcional, aquí reiniciamos a J1 o mantenemos turno)
    updateTurnUI();
}

function checkGuess() {
    const val = parseInt(input.value);
    
    // Validación
    if (isNaN(val) || val < 1 || val > 100) {
        msg.innerText = "⛔ Ingresa un número entre 1 y 100";
        msg.style.color = "orange";
        return;
    }

    // Lógica de Acierto
    if (val === target) {
        handleWin();
    } 
    // Lógica de Fallo (Pistas)
    else {
        if (val < target) {
            msg.innerText = `🔼 ${val} es MUY BAJO.`;
            msg.style.color = "var(--neon-blue)";
        } else {
            msg.innerText = `🔽 ${val} es MUY ALTO.`;
            msg.style.color = "var(--neon-red)";
        }
        
        // Cambiar turno tras fallo
        switchTurn();
    }
    
    // Limpiar input y mantener foco
    input.value = '';
    input.focus();
}

function switchTurn() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateTurnUI();
}

function updateTurnUI() {
    if (currentPlayer === 1) {
        // Visuales J1
        turnText.innerText = "TURNO: JUGADOR 1";
        turnText.className = "mb-2 text-neon-blue"; // Clase CSS azul neón
        
        panelJ1.classList.add('active-turn');
        panelJ2.classList.remove('active-turn');
        panelJ1.style.opacity = "1";
        panelJ2.style.opacity = "0.5";
    } else {
        // Visuales J2
        turnText.innerText = "TURNO: JUGADOR 2";
        turnText.className = "mb-2 text-neon-red"; // Clase CSS rojo neón
        
        panelJ2.classList.add('active-turn');
        panelJ1.classList.remove('active-turn');
        panelJ2.style.opacity = "1";
        panelJ1.style.opacity = "0.5";
    }
}

function handleWin() {
    const title = document.getElementById('modalTitle');
    const message = document.getElementById('modalMsg');
    
    if (currentPlayer === 1) {
        scoreJ1++;
        scoreElJ1.innerText = scoreJ1;
        title.innerText = "¡JUGADOR 1 GANA!";
        title.className = "fw-bold display-4 mb-3 text-neon-blue";
    } else {
        scoreJ2++;
        scoreElJ2.innerText = scoreJ2;
        title.innerText = "¡JUGADOR 2 GANA!";
        title.className = "fw-bold display-4 mb-3 text-neon-red";
    }
    
    message.innerText = `El número secreto era el ${target}.`;
    modal.show();
}

function resetGame() {
    modal.hide();
    init();
}

// Permitir presionar "Enter" para enviar
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

// Arrancar
init();