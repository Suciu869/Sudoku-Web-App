
function rezultsFunction(matrix, matrixSolved)
{
    let correct = 0;
    let incomplet = 0;
    let wrong = 0;
    
    for(let row = 0; row < 9; row++)
    {
        for(let col = 0; col < 9; col++)
        {
            if(matrix[row][col] === 0)
            {
                incomplet++;
            }
            else if(matrix[row][col] === matrixSolved[row][col])
            {
                correct++;
            }
            else
            {
                wrong++;
            }
        }
    }

    if(levelPlayer == '1')
    {
        correct = correct - 46;
    }
    if(levelPlayer == '2')
    {
        correct = correct - 26;
    }
    if(levelPlayer == '3')
    {
        correct = correct - 11;
    }

    localStorage.setItem('correct', correct);
    localStorage.setItem('incomplet', incomplet);
    localStorage.setItem('wrong', wrong);
}

