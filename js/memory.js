const icons = ['🚀', '🛸', '🪐', '👽', '☄️', '🌑', '🚀', '🛸', '🪐', '👽', '☄️', '🌑'];
let flippedCards = [];
let matchedPairsTotal = 0;
let isProcessing = false; // Bloqueo para evitar clicks rápidos

// Variables de Jugadores
let currentPlayer = 1; 
let scoreJ1 = 0;
let scoreJ2 = 0;

// Referencias DOM (Buscamos los elementos una vez)
const grid = document.getElementById('grid');
const modal = new bootstrap.Modal(document.getElementById('winModal'));
const scoreElJ1 = document.getElementById('scoreJ1');
const scoreElJ2 = document.getElementById('scoreJ2');
const panelJ1 = document.getElementById('panelJ1');
const panelJ2 = document.getElementById('panelJ2');
const turnText = document.getElementById('turnText');

function shuffle(array) {
    return array.sort(() => 0.5 - Math.random());
}

function init() {
    grid.innerHTML = '';
    flippedCards = [];
    matchedPairsTotal = 0;
    scoreJ1 = 0;
    scoreJ2 = 0;
    currentPlayer = 1;
    isProcessing = false;
    
    updateScoreUI();
    updateTurnUI();

    shuffle(icons);

    icons.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card'); 
        card.dataset.icon = icon;
        card.dataset.index = index;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    // Si estamos procesando (esperando el segundo que se volteen), no dejar hacer click
    if (isProcessing) return;
    
    // Si ya hay 2 cartas o la carta actual ya está volteada, salir
    if (flippedCards.length >= 2 || this.classList.contains('flipped')) return;

    // Voltear carta visualmente
    this.classList.add('flipped');
    this.innerText = this.dataset.icon; // Poner el icono
    flippedCards.push(this);

    // Si tenemos 2 cartas, verificar
    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    isProcessing = true; // BLOQUEAR CLICKS

    const card1 = flippedCards[0];
    const card2 = flippedCards[1];

    // Verificar si coinciden los iconos
    if (card1.dataset.icon === card2.dataset.icon) {
        // --- COINCIDENCIA ---
        matchedPairsTotal++;
        
        // Sumar puntos
        if (currentPlayer === 1) scoreJ1++;
        else scoreJ2++;
        
        // Efecto visual de borde (Azul o Rojo)
        const color = currentPlayer === 1 ? 'var(--neon-blue)' : 'var(--neon-red)';
        card1.style.borderColor = color;
        card2.style.borderColor = color;
        card1.style.boxShadow = `0 0 15px ${color}`;
        card2.style.boxShadow = `0 0 15px ${color}`;

        updateScoreUI();
        flippedCards = [];
        isProcessing = false; // DESBLOQUEAR INMEDIATAMENTE

        // Verificar victoria
        if (matchedPairsTotal === icons.length / 2) {
            setTimeout(endGame, 500);
        }

    } else {
        // --- NO COINCIDEN (FALLO) ---
        // Esperar 1 segundo y voltearlas de nuevo
        setTimeout(() => {
            // Quitar clase flipped
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            
            // Borrar texto para asegurar que no se vea
            card1.innerText = '';
            card2.innerText = '';

            flippedCards = [];
            
            // Cambiar turno SOLO si falla
            currentPlayer = currentPlayer === 1 ? 2 : 1;
            updateTurnUI();
            
            isProcessing = false; // DESBLOQUEAR CLICKS
        }, 1000);
    }
}

function updateScoreUI() {
    if(scoreElJ1) scoreElJ1.innerText = scoreJ1;
    if(scoreElJ2) scoreElJ2.innerText = scoreJ2;
}

function updateTurnUI() {
    if(!panelJ1 || !panelJ2 || !turnText) return;

    if (currentPlayer === 1) {
        panelJ1.classList.add('active-turn');
        panelJ2.classList.remove('active-turn');
        panelJ1.style.opacity = "1";
        panelJ2.style.opacity = "0.5";
        
        turnText.innerText = "Turno: JUGADOR 1";
        turnText.className = "mb-4 text-neon-blue fw-bold";
    } else {
        panelJ2.classList.add('active-turn');
        panelJ1.classList.remove('active-turn');
        panelJ2.style.opacity = "1";
        panelJ1.style.opacity = "0.5";

        turnText.innerText = "Turno: JUGADOR 2";
        turnText.className = "mb-4 text-neon-red fw-bold";
    }
}

function endGame() {
    const title = document.getElementById('modalTitle');
    const msg = document.getElementById('modalMsg');

    if (scoreJ1 > scoreJ2) {
        title.innerText = "¡JUGADOR 1 GANA!";
        title.className = "fw-bold display-4 mb-3 text-neon-blue";
        msg.innerText = `Dominio total con ${scoreJ1} parejas frente a ${scoreJ2}.`;
    } else if (scoreJ2 > scoreJ1) {
        title.innerText = "¡JUGADOR 2 GANA!";
        title.className = "fw-bold display-4 mb-3 text-neon-red";
        msg.innerText = `Victoria con ${scoreJ2} parejas frente a ${scoreJ1}.`;
    } else {
        title.innerText = "¡EMPATE!";
        title.className = "fw-bold display-4 mb-3 text-white";
        msg.innerText = `Empate técnico a ${scoreJ1} parejas.`;
    }

    modal.show();
}

// Iniciar al cargar
init();