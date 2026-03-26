

function displayResults() {
    const correctCount = localStorage.getItem('correct');
    const incompleteCount = localStorage.getItem('incomplet');
    const wrongCount = localStorage.getItem('wrong');

    console.log(correctCount, incompleteCount, wrongCount);

    correct.innerText = `Correct: ${correctCount}`;
    incomplete.innerText = `Incomplete: ${incompleteCount}`;
    wrong.innerText = `Wrong: ${wrongCount}`;
}

const correct = document.getElementById('correct');
const incomplete = document.getElementById('incomplet');
const wrong = document.getElementById('wrong');

displayResults();


const time = localStorage.getItem('time');
    const timeDisplay = document.getElementById('timeDisplay');
    timeDisplay.innerText = time;
    console.log(time);