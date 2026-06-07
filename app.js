
// Q1: Positive Integer - round, floor, ceil
function solveQ1() {
    let num = Number(document.getElementById('q1Input').value);
    
    if (num < 0 || !Number.isInteger(num)) {
        document.getElementById('q1Output').innerHTML = 'Please enter a positive integer';
        return;
    }

    let result = `
        number: ${num}<br>
        round off value: ${Math.round(num)}<br>
        floor value: ${Math.floor(num)}<br>
        ceil value: ${Math.ceil(num)}
    `;
    document.getElementById('q1Output').innerHTML = result;
}

// Q2: Negative Floating Point - round, floor, ceil
function solveQ2() {
    let num = Number(document.getElementById('q2Input').value);

    if (num >= 0) {
        document.getElementById('q2Output').innerHTML = 'Please enter a negative floating point number';
        return;
    }

    let result = `
        number: ${num}<br>
        round off value: ${Math.round(num)}<br>
        floor value: ${Math.floor(num)}<br>
        ceil value: ${Math.ceil(num)}
    `;
    document.getElementById('q2Output').innerHTML = result;
}

// Q3: Absolute Value using Math.abs()
function solveQ3() {
    let num = Number(document.getElementById('q3Input').value);
    
    if (document.getElementById('q3Input').value === '') {
        document.getElementById('q3Output').innerHTML = 'Please enter a number';
        return;
    }

    let absValue = Math.abs(num);
    document.getElementById('q3Output').innerHTML = `The absolute value of ${num} is ${absValue}`;
}

// Q4: Dice Simulation using Math.random() 1 to 6
function solveQ4() {
    let diceValue = Math.floor(Math.random() * 6) + 1;
    document.getElementById('q4Output').innerHTML = `random dice value: ${diceValue}`;
}

// Q5: Coin Toss using Math.random()
function solveQ5() {
    let randomVal = Math.random();
    let coinValue = randomVal < 0.5 ? 'Tails' : 'Heads';
    document.getElementById('q5Output').innerHTML = `random coin value: ${coinValue}`;
}

// Q6: Random Number between 1 and 100
function solveQ6() {
    let randomNum = Math.floor(Math.random() * 100) + 1;
    document.getElementById('q6Output').innerHTML = `random number between 1 and 100: ${randomNum}`;
}

