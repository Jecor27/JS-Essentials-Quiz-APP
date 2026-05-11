//console.log("Hello, World!, Just testing");
const quizQuestions = [
    { question: "What is the file extension for JavaScript files?", answer: ".js" },
    { question: "Which keyword is used to declare a block-scoped variable?", answer: "let" },
    { question: "What is the purpose of the 'use strict' directive?", answer: "To enable strict mode" },
    { question: "What is the output of the following code: console.log(typeof null)?", answer: "object" },
    { question: "What do you call a bear with no teeth?", answer: "A gummy bear!" }

];

const askQuestion = (questionObj) => {
    const userAnswer = questionObj && questionObj.question ? questionObj.question : "Question:";

    let answer = null;
    while (true) {
        answer = prompt(promptText);
        if (answer === null) {
            return false;
        }
        if (answer.trim() === "") {
            alert("Please enter a non-empty answer.");
            continue;
        }
        break;
    }

    const userAns = answer.trim().toLowerCase();
    const correctAns = String(questionObj.answer).trim().toLowerCase();
    return userAns === correctAns;

}