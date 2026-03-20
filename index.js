let score = 0;

let firstAnswerInput = prompt(`
        Which language are we learning for this lesson?
        1. HTML
        2. JS
        3. CSS
    `);

let firstAnswer = Number(firstAnswerInput);

if(Number.isNaN(firstAnswer)|| firstAnswer < 1 || firstAnswer > 3) {
    firstAnswerInput = prompt(`
        Please enter a valid option.

        Which language are we learning for this lesson?
        1. HTML
        2. JS
        3. CSS
    `);
    firstAnswer = Number(firstAnswerInput);
} 

if(firstAnswer != 2) {
    console.log("(Q1) Incorrect: Correct answer was 2: JS");
} else {
    score++;
    console.log(`Correct! Current Score: ${score}`);
}

let secondAnswerInput = prompt(`
        Which language has this in its syntax? <body></body>
        1. HTML
        2. JS
        3. CSS
    `);

let secondAnswer = Number(secondAnswerInput);

if(Number.isNaN(secondAnswer)|| secondAnswer < 1 || secondAnswer > 3) {
    secondAnswerInput = prompt(`
        Please enter a valid option.

        Which language has this in its syntax? <body></body>
        1. HTML
        2. JS
        3. CSS
    `);
    secondAnswer = Number(secondAnswerInput);
} 

if(secondAnswer != 1) {
    console.log("(Q2) Incorrect: Correct answer was 2: HTML");
} else {
    score++;
    console.log(`Correct! Current Score: ${score}`);
}

let thirdAnswerInput = prompt(`
        Which language has this in its syntax? .my-class{}
        1. HTML
        2. JS
        3. CSS
    `);

let thirdAnswer = Number(thirdAnswerInput);

if(Number.isNaN(thirdAnswer)|| thirdAnswer < 1 || thirdAnswer > 3) {
    thirdAnswerInput = prompt(`
        Please enter a valid option.

        Which language has this in its syntax? .my-class{}
        1. HTML
        2. JS
        3. CSS
    `);
    thirdAnswer = Number(thirdAnswerInput);
} 

if(thirdAnswer != 3) {
    console.log("(Q3) Incorrect: Correct answer was 2: CSS");
} else {
    score++;
    console.log(`Correct! Current Score: ${score}`);
}

if(score == 0) {
    console.log("Quiz completed: You got 0 correct.");
} 
if(score == 1) {
    console.log("Quiz completed: You got 1 correct.");
} 
if(score == 2) {
    console.log("Quiz completed: You got 2 correct. Nice Work.");
} 
if(score == 3) {
    console.log("Quiz completed: You got 3 correct. Great Job!");
} 