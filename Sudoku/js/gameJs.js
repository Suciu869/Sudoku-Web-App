const gridContainer = document.querySelector('#game-grid');


let sudokuMatrix = Array.from({ length: 9 }, () => Array(9).fill(0));


const createMatrice = () => {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const cell = document.createElement('div');
            cell.classList.add('main-grid-cell');

            if (col % 3 === 0) cell.classList.add('border-left-bold');
            if (row % 3 === 0) cell.classList.add('border-top-bold');
            if (col === 8) cell.classList.add('border-right-bold');
            if (row === 8) cell.classList.add('border-bottom-bold');


            cell.setAttribute('data-row', row);
            cell.setAttribute('data-col', col);
            cell.setAttribute('data-value', sudokuMatrix[row][col]);
            cell.textContent = ''; // sau sudokuMatrix[row][col] dacă vrei să afișezi valoarea
            gridContainer.appendChild(cell);
        }
    }
};

function isValid(grid, row, col, num) {
    // Verifică rândul și coloana
    for (let i = 0; i < 9; i++) {
        if (grid[row][i] === num || grid[i][col] === num) return false;
    }

    // Verifică subgrila 3x3
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[boxRow + i][boxCol + j] === num) return false;
        }
    }

    return true;
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function sudokuCreate(grid, row = 0, col = 0) {
    if (row === 9) return true;
    if (col === 9) return sudokuCreate(grid, row + 1, 0);
    if (grid[row][col] !== 0) return sudokuCreate(grid, row, col + 1);

    const nums = shuffleArray([1,2,3,4,5,6,7,8,9]);

    for (let num of nums) {
        if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (sudokuCreate(grid, row, col + 1)) return true;
            grid[row][col] = 0; // backtrack
        }
    }

    return false;
}


function box3x3(grid) {
      

}


function afiseazaMatrice() {
    const cells = document.querySelectorAll('.main-grid-cell');
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const index = row * 9 + col;
            cells[index].textContent = sudokuMatrix[row][col] !== 0 ? sudokuMatrix[row][col] : '';
        }
    }
}


function removeValues(level) 
    {
        let cellsToRemove = 0;
        if(level == '1')
        {
            cellsToRemove = 35;
            
            while (cellsToRemove > 0) {
                {
                    const row = Math.floor(Math.random() * 9);
                    const col = Math.floor(Math.random() * 9);
                    if (sudokuMatrix[row][col] !== 0) {
                        sudokuMatrix[row][col] = 0; // Elimină valoarea
                        cellsToRemove--;
                    }
                }
            }
        }
    


      if(level == '2')
        {
            cellsToRemove = 55;
            
            while (cellsToRemove > 0) {
                {
                    const row = Math.floor(Math.random() * 9);
                    const col = Math.floor(Math.random() * 9);
                    if (sudokuMatrix[row][col] !== 0) {
                        sudokuMatrix[row][col] = 0; // Elimină valoarea
                        cellsToRemove--;
                    }
                }
            }
        }
    

        if(level == '3')
            {
                cellsToRemove = 70;
                
                while (cellsToRemove > 0) {
                    {
                        const row = Math.floor(Math.random() * 9);
                        const col = Math.floor(Math.random() * 9);
                        if (sudokuMatrix[row][col] !== 0) {
                            sudokuMatrix[row][col] = 0; // Elimină valoarea
                            cellsToRemove--;
                        }
                    }
                }
            }
    
        }
    


        function addClassForAnMarktedCells()
        {
            for(let row = 0; row < 9; row++)
            {
                for(let col = 0; col < 9; col++)
                {
                    if(sudokuMatrix[row][col] === 0)
                    {
                        const cell = document.querySelector(`.main-grid-cell[data-row="${row}"][data-col="${col}"]`);
                        if (cell) {
                            cell.classList.add('marked-cell'); 
                            const input = document.createElement('input');
                            input.setAttribute('type', 'text');
                            input.setAttribute('maxlength', '1');
                            input.classList.add('sudoku-input');

                            input.addEventListener('input', function() {
                                const value = parseInt(input.value);
                                // Curăță toate clasele de stare
                                

                           

                                console.log(input.value);
                                if(input.value ==='') 
                                {
                                    sudokuMatrix[row][col] = 0;
                                    cell.classList.remove('wrong-input', 'correct-input');
                                    cell.classList.add('marked-cell');
                                    return;
                                }

                                cell.classList.remove('marked-cell', 'wrong-input', 'correct-input');
                                if (value >= 1 && value <= 9 ) {
                                    if(isValid(sudokuMatrix, row, col, value) === false) {
                                        sudokuMatrix[row][col] = value;
                                        cell.classList.add('wrong-input');
                                    } else {
                                        sudokuMatrix[row][col] = value;
                                        cell.classList.add('correct-input');
                                    }
                                } else if(value > 9 || value < 1) {
                                    sudokuMatrix[row][col] = -1;
                                    alert('Please enter a number between 1 and 9');
                                }
                            });
                             cell.appendChild(input);


                        }


                    }
                    
                }
            }

        }

    
        function levelDisplay(value)
        {
            if(value == '1')
            {
                document.getElementById('game-level').innerText = 'Level: Easy';
            }
           else  if(value == '2')
            {
                document.getElementById('game-level').innerText = 'Level: Medium';
            }
            else  if(value == '3')
            {
                document.getElementById('game-level').innerText = 'Level: Hard';
            }
            else 
            {
                document.getElementById('game-level').innerText = 'Level: Free Play';
            }

        }

  function playerDisplay(value)

  {
    if(value == '0') document.getElementById('player_name').innerText = 'Player: Guest';
    else 
    {
        document.getElementById('player_name').innerText = 'Player: ' + value;
    }

  }
   

  function viewResults()
{
    window.location.href = 'rezults.html';
}




createMatrice();
sudokuCreate(sudokuMatrix, 0,0);
let sudokuMatrixSolved = sudokuMatrix.map(row => row.slice()); 
removeValues(localStorage.getItem('level_index'));
box3x3(sudokuMatrix);
afiseazaMatrice();
addClassForAnMarktedCells();
 const playerName = localStorage.getItem('player_name');
playerDisplay(playerName);
    const levelPlayer = localStorage.getItem('level_index');
levelDisplay(levelPlayer)







