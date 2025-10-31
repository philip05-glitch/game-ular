// // filepath: snake-apple-game/src/script.js

// const canvas = document.getElementById('gameCanvas');
// const ctx = canvas.getContext('2d');

// let snake = [{ x: 10, y: 10 }];
// let apple = { x: 15, y: 15 };
// let direction = { x: 0, y: 0 };
// let score = 0;
// let gameOver = false;

// function draw() {
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     drawSnake();
//     drawApple();
//     drawScore();
// }

// function drawSnake() {
//     ctx.fillStyle = 'lime';
//     snake.forEach(segment => {
//         ctx.fillRect(segment.x * 20, segment.y * 20, 18, 18);
//     });
// }

// function drawApple() {
//     ctx.fillStyle = 'red';
//     ctx.fillRect(apple.x * 20, apple.y * 20, 18, 18);
// }

// function drawScore() {
//     ctx.fillStyle = 'white';
//     ctx.font = '20px Arial';
//     ctx.fillText(`Score: ${score}`, 10, 20);
// }

// function update() {
//     if (gameOver) return;

//     const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

//     if (head.x === apple.x && head.y === apple.y) {
//         score++;
//         apple = generateApple();
//     } else {
//         snake.pop();
//     }

//     snake.unshift(head);

//     if (checkCollision(head)) {
//         gameOver = true;
//         document.getElementById('gameOver').style.display = 'block';
//     }
// }

// function generateApple() {
//     const x = Math.floor(Math.random() * (canvas.width / 20));
//     const y = Math.floor(Math.random() * (canvas.height / 20));
//     return { x, y };
// }

// function checkCollision(head) {
//     return (
//         head.x < 0 || head.x >= canvas.width / 20 ||
//         head.y < 0 || head.y >= canvas.height / 20 ||
//         snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)
//     );
// }

// function changeDirection(event) {
//     switch (event.key) {
//         case 'ArrowUp':
//             if (direction.y === 0) direction = { x: 0, y: -1 };
//             break;
//         case 'ArrowDown':
//             if (direction.y === 0) direction = { x: 0, y: 1 };
//             break;
//         case 'ArrowLeft':
//             if (direction.x === 0) direction = { x: -1, y: 0 };
//             break;
//         case 'ArrowRight':
//             if (direction.x === 0) direction = { x: 1, y: 0 };
//             break;
//     }
// }

// function restartGame() {
//     snake = [{ x: 10, y: 10 }];
//     apple = generateApple();
//     direction = { x: 0, y: 0 };
//     score = 0;
//     gameOver = false;
//     document.getElementById('gameOver').style.display = 'none';
//     gameLoop();
// }

// function gameLoop() {
//     draw();
//     update();
//     if (!gameOver) {
//         setTimeout(gameLoop, 100);
//     }
// }

// document.addEventListener('keydown', changeDirection);
// restartGame();


// filepath: snake-apple-game/src/script.js

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let snake;
let apple;
let direction;
let nextDirection;
let score;
let gameOver;
let started;

function initGame() {
    snake = [{ x: 10, y: 10 }];
    apple = generateApple();
    direction = { x: 0, y: 0 };
    nextDirection = { x: 0, y: 0 };
    score = 0;
    gameOver = false;
    started = false;

    document.getElementById('gameOver').style.display = 'none';
    drawStartScreen();
}

function drawStartScreen() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    drawApple();
    drawScore();

    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Tekan tombol panah untuk mulai', canvas.width / 2, canvas.height / 2);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawSnake();
    drawApple();
    drawScore();
}

function drawSnake() {
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * 20, segment.y * 20, 18, 18);
    });
}

function drawApple() {
    ctx.beginPath();
    ctx.arc(apple.x * 20 + 9, apple.y * 20 + 9, 9, 0, Math.PI * 2);
    ctx.fillStyle = 'red';
    ctx.fill();
}


function drawScore() {
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Score: ${score}`, 10, 20);
}

function update() {
    if (gameOver || !started) return;

    // Update direction dari input terbaru
    direction = nextDirection;

    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

    // Jika makan apel
    if (head.x === apple.x && head.y === apple.y) {
        score++;
        apple = generateApple();
    } else {
        snake.pop(); // hapus ekor
    }

    snake.unshift(head); // tambah kepala baru di depan

    // Cek tabrakan
    if (checkCollision(head)) {
        gameOver = true;
        document.getElementById('gameOver').style.display = 'block';
    }
}

function generateApple() {
    let newApple;
    const gridX = canvas.width / 20;
    const gridY = canvas.height / 20;

    do {
        newApple = {
            x: Math.floor(Math.random() * gridX),
            y: Math.floor(Math.random() * gridY)
        };
    } while (snake.some(segment => segment.x === newApple.x && segment.y === newApple.y));

    return newApple;
}

function checkCollision(head) {
    return (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width / 20 ||
        head.y >= canvas.height / 20 ||
        snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)
    );
}

function changeDirection(event) {
    switch (event.key) {
        case 'ArrowUp':
            if (direction.y === 0) nextDirection = { x: 0, y: -1 };
            break;
        case 'ArrowDown':
            if (direction.y === 0) nextDirection = { x: 0, y: 1 };
            break;
        case 'ArrowLeft':
            if (direction.x === 0) nextDirection = { x: -1, y: 0 };
            break;
        case 'ArrowRight':
            if (direction.x === 0) nextDirection = { x: 1, y: 0 };
            break;
    }

    // Mulai game saat tombol pertama ditekan
    if (!started && (event.key.startsWith('Arrow'))) {
        started = true;
    }
}

function restartGame() {
    initGame();
    gameLoop();
}

function gameLoop() {
    draw();
    update();

    if (!gameOver) {
        // Semakin tinggi skor, semakin cepat ular
        const speed = Math.max(60, 120 - score * 5);
        setTimeout(gameLoop, speed);
    }
}

document.addEventListener('keydown', changeDirection);
restartGame();
