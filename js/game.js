const GRID_SIZE = 8;
const FRUIT_TYPES = 5;
let selected = null;
let score = 0;
let gameBoard = [];

function initGame() {
    score = 0;
    document.getElementById('score').textContent = score;
    createGameBoard();
}

function createGameBoard() {
    const board = document.getElementById('gameBoard');
    board.innerHTML = '';
    gameBoard = [];
    
    // 初始化游戏网格
    for(let row = 0; row < GRID_SIZE; row++) {
        gameBoard[row] = [];
        for(let col = 0; col < GRID_SIZE; col++) {
            const fruitType = Math.floor(Math.random() * FRUIT_TYPES) + 1;
            gameBoard[row][col] = fruitType;
            
            const fruit = document.createElement('div');
            fruit.className = `fruit-item fruit-${fruitType}`;
            fruit.dataset.row = row;
            fruit.dataset.col = col;
            fruit.addEventListener('click', handleFruitClick);
            board.appendChild(fruit);
        }
    }
}

function handleFruitClick(e) {
    const current = e.target;
    
    if(!selected) {
        selected = current;
        current.style.opacity = '0.7';
        return;
    }

    if(isAdjacent(selected, current) && current.className === selected.className) {
        const row1 = parseInt(selected.dataset.row);
        const col1 = parseInt(selected.dataset.col);
        const row2 = parseInt(current.dataset.row);
        const col2 = parseInt(current.dataset.col);
        
        // 执行消除动画
        [selected, current].forEach(el => {
            el.style.transform = 'scale(0)';
            el.style.opacity = '0';
            setTimeout(() => {
                const newFruitType = Math.floor(Math.random() * FRUIT_TYPES) + 1;
                const row = parseInt(el.dataset.row);
                const col = parseInt(el.dataset.col);
                gameBoard[row][col] = newFruitType;
                
                el.className = `fruit-item fruit-${newFruitType}`;
                el.style.transform = 'scale(1)';
                el.style.opacity = '1';
            }, 300);
        });
        
        // 更新得分
        score += 100;
        document.getElementById('score').textContent = score;
    }
    
    // 重置选择状态
    if(selected) {
        selected.style.opacity = '1';
        selected = null;
    }
}

function isAdjacent(a, b) {
    const rowA = parseInt(a.dataset.row);
    const colA = parseInt(a.dataset.col);
    const rowB = parseInt(b.dataset.row);
    const colB = parseInt(b.dataset.col);
    
    // 检查是否相邻（上下左右）
    return (Math.abs(rowA - rowB) === 1 && colA === colB) || 
           (Math.abs(colA - colB) === 1 && rowA === rowB);
}

// 添加重新开始按钮事件
document.getElementById('restart').addEventListener('click', initGame);

// 初始化游戏
initGame();