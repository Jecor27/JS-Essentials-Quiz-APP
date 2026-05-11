//console.log("Hello, World!, Just testing");
const quizQuestions = [
    { question: "What is the file extension for JavaScript files?", answer: ".js" },
    { question: "Which keyword is used to declare a block-scoped variable?", answer: "let" },
    { question: "What is the purpose of the 'use strict' directive?", answer: "To enable strict mode" },
    { question: "What is the output of the following code: console.log(typeof null)?", answer: "object" },
    { question: "What do you call a bear with no teeth?", answer: "A gummy bear" }

];

const askQuestion = (questionObj) => {
    try {
        const userAnswer = questionObj && questionObj.question ? questionObj.question : "Question:";

        let answer = null;
        while (true) {
            answer = prompt(userAnswer);
            if (answer === null) {
                return false;
            }
            if (answer.trim() === "") {
                console.log("No answer provided.");
                alert("Please enter a non-empty answer.");
                continue;
            }
            break;
        }

        const userAns = answer.trim().toLowerCase();
        //console.log("User Answer:", userAns);
        //onsole.log("Correct Answer:", correctAns);
        //to keep it a string, we use String(), trim() is used for whitespace removal,toLowerCase() is used for case-insensitive comparison.
        //no truly needed but does help. 
        const correctAns = String(questionObj.answer).trim().toLowerCase();
        return userAns == correctAns;

    } catch (err) {
        console.error("Error in askQuestion:", err);
        alert("An unexpected error occurred while asking the question.");
        return false;
    }
};
//askQuestion();

const runQuiz = () => {
    try {
        // Get player name (allow cancel -> default "Player")
        let playerName = "Player";
        while (true) {
            const nameInput = prompt("Enter your name (or Cancel to continue as 'Player'):");
            if (nameInput === null) {
                console.log("No name provided, continuing as 'Player'.");
                break;
            }
            if (nameInput.trim() === "") {
                console.log("No name provided, continuing as 'Player'.");
                alert("Please enter a non-empty name or Cancel to continue as 'Player'.");
                continue;
            }
            playerName = nameInput.trim();
            console.log("Player name set to:", playerName);
            break;
        }

        let playAgain = true;
        do {
            let score = 0;
            for (const q of quizQuestions) {
                const correct = askQuestion(q);
                if (correct) {
                    console.log("score went up!")
                    score++;
                    alert("Correct!");
                } else {
                    alert(`Incorrect. The correct answer was: ${q.answer}`);
                }
            }

            alert(`Great job, ${playerName}! You scored ${score} out of ${quizQuestions.length}.`);
            playAgain = confirm("Would you like to play again?");
        } while (playAgain);
    } catch (err) {
        console.error("Error running quiz:", err);
        alert("An unexpected error occurred while running the quiz.");
    }
};

runQuiz();