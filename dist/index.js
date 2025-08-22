"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
let questions = [
    {
        text: "What weighs more, muscle or fat?'",
        correctAnswer: "Muscle",
        help: "One word, starts with 'M'.",
    },
    {
        text: "How many major muscle groups does the human body roughly have?",
        correctAnswer: "6",
        help: "5 + 1",
    },
    {
        text: "What is the process called where muscles grow after training?",
        correctAnswer: "Protein synthesis",
        help: "P____ synthesis",
    },
    {
        text: "Which car brand makes the Mustang?",
        correctAnswer: "Ford",
        help: "Blue and white brand",
    },
    {
        text: "What does ABS stand for in cars?",
        correctAnswer: "Anti-lock Braking System",
        help: "Anti-lock B.... System",
    },
    {
        text: "Which country is Ferrari from?",
        correctAnswer: "Italy",
        help: "In the country with the best pasta and pizza",
    },
    {
        text: "Who was the first president of the United States?",
        correctAnswer: "George Washington",
        help: "G.W",
    },
    {
        text: "Who delivered the famous speech `I Have a Dream`?",
        correctAnswer: "Martin Luther King Jr.",
        help: "M.L King Jr.",
    },
    {
        text: "The Beatles",
        correctAnswer: 4,
        help: "less than 4, more than 2.",
    },
    {
        text: "(Answer: `Ture` or `False`)Harry S. Truman was the U.S. president at the end of World War II in 1945.",
        correctAnswer: true,
        help: "He became president after Franklin D. Roosevelt died in April 1945.",
    },
];
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(question, userAnswer) {
    let correct = false;
    if (typeof question.correctAnswer === "string") {
        correct =
            userAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase();
    }
    else if (typeof question.correctAnswer === "number") {
        correct = Number(userAnswer) === question.correctAnswer;
    }
    else if (typeof question.correctAnswer === "boolean") {
        const normalized = userAnswer.trim().toLowerCase();
        const asBool = normalized === "true" ||
            normalized === "t" ||
            normalized === "yes" ||
            normalized === "y";
        correct = asBool === question.correctAnswer;
    }
    if (correct) {
        console.log("Bravo! +1 points");
        return 1;
    }
    else {
        console.log(`Wrong! -1 point (Correct answer: ${question.correctAnswer})`);
        return -1;
    }
}
async function main() {
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    let score = 0;
    for (const q of questions) {
        console.log(q.text);
        let answer;
        if (q.help) {
            answer = await ask(rl, "(Type 'y' for hint, or answer directly): ");
        }
        else {
            answer = await ask(rl, "Your answer: ");
        }
        if (answer.trim().toLowerCase() === "y" && q.help) {
            console.log("💡 Hint:", q.help);
            answer = await ask(rl, "Your answer: ");
        }
        score += checkAnswer(q, answer);
        console.log();
    }
    console.log(`Your final score is: ${score} of 10 `);
    rl.close();
}
main();
