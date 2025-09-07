// Configurações do jogo
const BOARD_WIDTH = 12;
const BOARD_HEIGHT = 24;
const BLOCK_SIZE = 20;

// Canvas e contexto
const canvas = document.getElementById('tetrisCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const startButton = document.getElementById('startButton');

// Estado do jogo
let board = [];
let currentPiece = null;
let nextPiece = null;
let score = 0;
let gameRunning = false;
let dropTime = 0;
let dropInterval = 1000; // 1 segundo

// Cores das peças
const COLORS = [
    '#000000', // vazio
    '#FF0000', // I - vermelho
    '#00FF00', // O - verde
    '#0000FF', // T - azul
    '#FFFF00', // S - amarelo
    '#FF00FF', // Z - magenta
    '#00FFFF', // J - ciano
    '#FFA500'  // L - laranja
];

// Definição das peças (tetrominós)
const PIECES = [
    // I
    [
        [0,0,0,0],
        [1,1,1,1],
        [0,0,0,0],
        [0,0,0,0]
    ],
    // O
    [
        [2,2],
        [2,2]
    ],
    // T
    [
        [0,3,0],
        [3,3,3],
        [0,0,0]
    ],
    // S
    [
        [0,4,4],
        [4,4,0],
        [0,0,0]
    ],
    // Z
    [
        [5,5,0],
        [0,5,5],
        [0,0,0]
    ],
    // J
    [
        [6,0,0],
        [6,6,6],
        [0,0,0]
    ],
    // L
    [
        [0,0,7],
        [7,7,7],
        [0,0,0]
    ]
];

// Classe para representar uma peça
class Piece {
    constructor(shape, x, y) {
        this.shape = shape;
        this.x = x;
        this.y = y;
    }

    // Rotacionar peça 90 graus no sentido horário
    rotate() {
        const rotated = [];
        const size = this.shape.length;
        
        for (let i = 0; i < size; i++) {
            rotated[i] = [];
            for (let j = 0; j < size; j++) {
                rotated[i][j] = this.shape[size - 1 - j][i];
            }
        }
        
        return rotated;
    }
}

// Inicializar o tabuleiro
function initBoard() {
    board = [];
    for (let y = 0; y < BOARD_HEIGHT; y++) {
        board[y] = [];
        for (let x = 0; x < BOARD_WIDTH; x++) {
            board[y][x] = 0;
        }
    }
}

// Gerar uma nova peça aleatória
function generatePiece() {
    const pieceIndex = Math.floor(Math.random() * PIECES.length);
    const shape = PIECES[pieceIndex];
    return new Piece(shape, Math.floor(BOARD_WIDTH / 2) - Math.floor(shape[0].length / 2), 0);
}

// Verificar se a posição é válida
function isValidPosition(piece, offsetX = 0, offsetY = 0, shape = piece.shape) {
    for (let y = 0; y < shape.length; y++) {
        for (let x = 0; x < shape[y].length; x++) {
            if (shape[y][x] !== 0) {
                const newX = piece.x + x + offsetX;
                const newY = piece.y + y + offsetY;
                
                if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
                    return false;
                }
                
                if (newY >= 0 && board[newY][newX] !== 0) {
                    return false;
                }
            }
        }
    }
    return true;
}

// Colocar peça no tabuleiro
function placePiece(piece) {
    for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
            if (piece.shape[y][x] !== 0) {
                const boardY = piece.y + y;
                const boardX = piece.x + x;
                if (boardY >= 0) {
                    board[boardY][boardX] = piece.shape[y][x];
                }
            }
        }
    }
}

// Verificar e remover linhas completas
function clearLines() {
    let linesCleared = 0;
    
    for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
        let isLineFull = true;
        
        for (let x = 0; x < BOARD_WIDTH; x++) {
            if (board[y][x] === 0) {
                isLineFull = false;
                break;
            }
        }
        
        if (isLineFull) {
            // Remover linha e mover todas as linhas acima para baixo
            board.splice(y, 1);
            board.unshift(new Array(BOARD_WIDTH).fill(0));
            linesCleared++;
            y++; // Verificar a mesma linha novamente
        }
    }
    
    // Atualizar pontuação
    if (linesCleared > 0) {
        score += linesCleared * 100 * linesCleared; // Pontuação exponencial
        scoreElement.textContent = `Pontuação: ${score}`;
        
        // Aumentar velocidade gradualmente
        dropInterval = Math.max(100, dropInterval - linesCleared * 10);
    }
}

// Mover peça
function movePiece(direction) {
    if (!currentPiece) return;
    
    let offsetX = 0;
    let offsetY = 0;
    
    switch (direction) {
        case 'left':
            offsetX = -1;
            break;
        case 'right':
            offsetX = 1;
            break;
        case 'down':
            offsetY = 1;
            break;
    }
    
    if (isValidPosition(currentPiece, offsetX, offsetY)) {
        currentPiece.x += offsetX;
        currentPiece.y += offsetY;
        return true;
    }
    
    return false;
}

// Rotacionar peça
function rotatePiece() {
    if (!currentPiece) return;
    
    const rotatedShape = currentPiece.rotate();
    
    if (isValidPosition(currentPiece, 0, 0, rotatedShape)) {
        currentPiece.shape = rotatedShape;
    }
}

// Queda rápida
function hardDrop() {
    if (!currentPiece) return;
    
    while (movePiece('down')) {
        // Continue movendo para baixo até não conseguir mais
    }
}

// Desenhar um bloco
function drawBlock(x, y, colorIndex) {
    ctx.fillStyle = COLORS[colorIndex];
    ctx.fillRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    
    if (colorIndex !== 0) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1;
        ctx.strokeRect(x * BLOCK_SIZE, y * BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    }
}

// Desenhar o tabuleiro
function drawBoard() {
    for (let y = 0; y < BOARD_HEIGHT; y++) {
        for (let x = 0; x < BOARD_WIDTH; x++) {
            drawBlock(x, y, board[y][x]);
        }
    }
}

// Desenhar a peça atual
function drawCurrentPiece() {
    if (!currentPiece) return;
    
    for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
            if (currentPiece.shape[y][x] !== 0) {
                drawBlock(
                    currentPiece.x + x,
                    currentPiece.y + y,
                    currentPiece.shape[y][x]
                );
            }
        }
    }
}

// Renderizar o jogo
function render() {
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar tabuleiro e peça atual
    drawBoard();
    drawCurrentPiece();
}

// Verificar fim de jogo
function isGameOver() {
    return currentPiece && !isValidPosition(currentPiece);
}

// Atualizar jogo
function update(deltaTime) {
    if (!gameRunning) return;
    
    dropTime += deltaTime;
    
    if (dropTime >= dropInterval) {
        if (!movePiece('down')) {
            // Peça não pode mais descer
            placePiece(currentPiece);
            clearLines();
            
            // Gerar nova peça
            currentPiece = generatePiece();
            
            // Verificar fim de jogo
            if (isGameOver()) {
                gameRunning = false;
                alert(`Fim de jogo! Pontuação final: ${score}`);
                startButton.textContent = 'Reiniciar Jogo';
                return;
            }
        }
        dropTime = 0;
    }
}

// Loop principal do jogo
let lastTime = 0;
function gameLoop(currentTime) {
    const deltaTime = currentTime - lastTime;
    lastTime = currentTime;
    
    update(deltaTime);
    render();
    
    requestAnimationFrame(gameLoop);
}

// Iniciar jogo
function startGame() {
    initBoard();
    currentPiece = generatePiece();
    score = 0;
    dropTime = 0;
    dropInterval = 1000;
    gameRunning = true;
    
    scoreElement.textContent = `Pontuação: ${score}`;
    startButton.textContent = 'Jogo em Andamento';
    
    requestAnimationFrame(gameLoop);
}

// Controles do teclado
document.addEventListener('keydown', (event) => {
    if (!gameRunning) return;
    
    switch (event.code) {
        case 'ArrowLeft':
            movePiece('left');
            break;
        case 'ArrowRight':
            movePiece('right');
            break;
        case 'ArrowDown':
            movePiece('down');
            break;
        case 'ArrowUp':
        case 'Space':
            rotatePiece();
            break;
        case 'KeyS':
            hardDrop();
            break;
    }
    
    event.preventDefault();
});

// Event listener para o botão de início
startButton.addEventListener('click', startGame);

// Inicializar o canvas
render();

