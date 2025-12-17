// Configuración
const numDisks = 3;
const minMovesRequired = Math.pow(2, numDisks) - 1; 

let towers = [[], [], []];
let selectedTower = -1;
let moves = 0;
let currentPlayer = 1; // 1 o 2
let p1Result = null;
let p2Result = null;

const modal = new bootstrap.Modal(document.getElementById('winModal'));

function initGame() {
    // Inicializar torre 0 con discos (3, 2, 1)
    towers = [[], [], []];
    for (let i = numDisks; i >= 1; i--) {
        towers[0].push(i);
    }
    
    selectedTower = -1;
    moves = 0;
    render();
}

function render() {
    const towerIds = ['t0', 't1', 't2'];
    
    towerIds.forEach((id, index) => {
        const el = document.getElementById(id);
        
        // 1. Limpiamos SOLO los discos antiguos, dejamos la varilla (.tower-rod)
        const oldDisks = el.querySelectorAll('.disk');
        oldDisks.forEach(d => d.remove());

        // 2. Renderizar discos
        // Como usamos flex-column-reverse en CSS, el primer elemento en el HTML se ve abajo.
        towers[index].forEach(diskSize => {
            const disk = document.createElement('div');
            disk.className = `disk disk-${diskSize}`;
            el.appendChild(disk);
        });

        // 3. Indicador visual de selección (borde inferior amarillo)
        el.style.borderBottomColor = selectedTower === index ? '#ffc107' : '#444';
    });

    // Actualizar marcadores de texto
    if (currentPlayer === 1) {
        document.getElementById('movesP1').innerText = moves;
    } else {
        document.getElementById('movesP2').innerText = moves;
    }
}

function clickTower(n) {
    if (selectedTower === -1) {
        // Seleccionar origen
        if (towers[n].length > 0) {
            selectedTower = n;
        }
    } else {
        // Mover a destino
        moveDisk(selectedTower, n);
        selectedTower = -1;
    }
    render();
}

function moveDisk(from, to) {
    if (from === to) return;

    const sourceTower = towers[from];
    const destTower = towers[to];

    const diskToMove = sourceTower[sourceTower.length - 1]; // Disco superior origen
    const topDestDisk = destTower.length > 0 ? destTower[destTower.length - 1] : 999;

    if (diskToMove < topDestDisk) {
        destTower.push(sourceTower.pop());
        moves++;
        checkRoundWin();
    } else {
        // Pequeña animación de error o alerta
        alert("Movimiento inválido: No puedes poner un disco grande sobre uno pequeño.");
    }
}

function checkRoundWin() {
    // Ganar significa mover todos los discos a la Torre 2 (índice 2, la de la derecha)
    if (towers[2].length === numDisks) {
        finishRound();
    }
}

function finishRound() {
    if (currentPlayer === 1) {
        p1Result = moves;
        document.getElementById('modalTitle').innerText = "¡JUGADOR 1 TERMINÓ!";
        document.getElementById('modalMsg').innerText = `Hiciste ${moves} movimientos. ¿Podrá superarte el Jugador 2?`;
        
        const btn = `<button class="btn btn-warning w-100" onclick="startPlayer2()">Iniciar Turno Jugador 2</button>`;
        document.getElementById('modalActions').innerHTML = btn;
        
        modal.show();
    } else {
        p2Result = moves;
        determineWinner();
    }
}

function startPlayer2() {
    currentPlayer = 2;
    document.getElementById('currentPlayerTxt').innerText = "Turno: JUGADOR 2";
    document.getElementById('currentPlayerTxt').classList.remove('text-warning');
    document.getElementById('currentPlayerTxt').classList.add('text-danger');
    
    document.getElementById('movesP2').innerText = "0";
    modal.hide();
    initGame();
}

function determineWinner() {
    let msg = "";
    let title = "";
    
    if (p1Result < p2Result) {
        title = "¡GANA EL JUGADOR 1!";
        msg = `J1 (${p1Result}) vs J2 (${p2Result}).`;
    } else if (p2Result < p1Result) {
        title = "¡GANA EL JUGADOR 2!";
        msg = `J2 (${p2Result}) vs J1 (${p1Result}).`;
    } else {
        title = "¡EMPATE!";
        msg = `Ambos hicieron ${p1Result} movimientos.`;
    }

    if (p1Result === minMovesRequired && p2Result === minMovesRequired) {
        msg += `<br><br>🤯 ¡AMBOS HICIERON EL JUEGO PERFECTO!`;
    }

    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalMsg').innerHTML = msg;
    
    const btn = `<button class="btn btn-success w-100" onclick="restartMatch()">Nueva Partida</button>`;
    document.getElementById('modalActions').innerHTML = btn;
    
    modal.show();
}

function restartMatch() {
    currentPlayer = 1;
    p1Result = null;
    p2Result = null;
    document.getElementById('currentPlayerTxt').innerText = "Turno: JUGADOR 1";
    document.getElementById('currentPlayerTxt').classList.add('text-warning');
    document.getElementById('currentPlayerTxt').classList.remove('text-danger');
    document.getElementById('movesP1').innerText = "0";
    document.getElementById('movesP2').innerText = "Esperando...";
    modal.hide();
    initGame();
}

// Iniciar
initGame();