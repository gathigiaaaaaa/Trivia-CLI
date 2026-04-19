const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const questions = [
   {
    question: "Which planet is closest to the Sun?",
    options: ["A. Venus", "B. Earth", "C. Mercury", "D. Mars"],
    answer: "C"
  },
   {
    question: "What does CSS stand for?",
    options: [
      "A. Computer Style Sheets",
      "B. Cascading Style Sheets",
      "C. Creative Style System",
      "D. Colorful Style Sheets"
    ],
    answer: "B"
  },
  {
    question: "What is 5 + 7?",
    options: ["A. 10", "B. 11", "C. 12", "D. 13"],
    answer: "C"
  },
  { question: "What is the largest ocean on Earth?",
    options: [
      "A. Atlantic Ocean",
      "B. Indian Ocean",
      "C. Pacific Ocean",
      "D. Arctic Ocean"
    ],
    answer: "C"
},
];

let score = 0;
let currentIndex = 0;
const TIME_LIMIT = 10000; 


function startGame() {
  console.log("\n Welcome to the Trivia Game!");
  console.log("You have 10 seconds per question.\n");

  askQuestion();
}

async function askQuestion() {
  if (currentIndex >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentIndex];

  console.log(`\nQuestion ${currentIndex + 1}: ${q.question}`);

  q.options.map(option => console.log(option));

  const userAnswer = await getAnswerWithTimeout("Your answer: ");

  checkAnswer(userAnswer, q.answer);

  currentIndex++;
  askQuestion();
}

function getAnswerWithTimeout(prompt) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      console.log("\n⏰ Time's up!");
      resolve(null);
    }, TIME_LIMIT);

    rl.question(prompt, (input) => {
      clearTimeout(timer);
      resolve(input.trim().toUpperCase());
    });
  });
}

function checkAnswer(userAnswer, correctAnswer) {
  if (!userAnswer) {
    console.log("❌ No answer provided.");
    return;
  }

  if (userAnswer === correctAnswer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log(`❌ Incorrect! Correct answer: ${correctAnswer}`);
  }
}

function endGame() {
  console.log("\n🏁 Game Over!");
  console.log(`Your Score: ${score}/${questions.length}`);

  const percentage = (score / questions.length) * 100;

  if (percentage === 100) {
    console.log("🔥 Excellent!");
  } else if (percentage >= 50) {
    console.log("👍 Good job!");
  } else {
    console.log("📚 Keep practicing!");
  }

  rl.close();
}

startGame();