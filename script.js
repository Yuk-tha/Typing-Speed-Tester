
const sampleTextElement = document.getElementById('sampleText');
const typingInput = document.getElementById('typingInput');
const timerElement = document.getElementById('timer');
const wpmElement = document.getElementById('wpm');
const accuracyElement = document.getElementById('accuracy');

const startButton = document.getElementById('startButton');
const restartButton = document.getElementById('restartButton');
const message = document.getElementById('message');

const resultContainer = document.getElementById('resultContainer');
const finalWpm = document.getElementById('finalWpm');
const finalAccuracy = document.getElementById('finalAccuracy');
const correctChars = document.getElementById('correctChars');
const incorrectChars = document.getElementById('incorrectChars');

const sentences = [
  'Success comes from consistent effort and the willingness to learn something new every day.',
  'Practice makes progress and every small improvement brings you closer to your goals.',
  'Technology continues to transform the world and creates opportunities for creative thinkers.',
  'Focus on your journey instead of comparing your progress with someone else.',
  'Learning new skills requires patience dedication and the courage to try again.',
  'Great things happen when preparation meets opportunity and determination.',
  'Every challenge is an opportunity to improve your knowledge and build confidence.'
];

let timeLeft = 60;
let timer = null;
let isRunning = false;
let currentText = '';

function generateSentence() {
  const randomIndex = Math.floor(Math.random() * sentences.length);
  currentText = sentences[randomIndex];
  sampleTextElement.textContent = currentText;
}

function startTest() {
  if (isRunning) return;

  generateSentence();

  timeLeft = 60;
  isRunning = true;

  timerElement.textContent = timeLeft;
  wpmElement.textContent = '0';
  accuracyElement.textContent = '100%';

  typingInput.value = '';
  typingInput.disabled = false;
  typingInput.focus();

  resultContainer.classList.add('hidden');
  message.textContent = 'Start typing the displayed sentence!';

  startButton.disabled = true;

  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;

    updateStats();

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

function updateStats() {
  const typedText = typingInput.value;

  let correct = 0;
  let incorrect = 0;

  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === currentText[i]) {
      correct++;
    } else {
      incorrect++;
    }
  }

  const elapsedTime = 60 - timeLeft;
  const minutes = Math.max(elapsedTime / 60, 1 / 60);

  const wpm = Math.round((typedText.length / 5) / minutes);

  const accuracy = typedText.length > 0
    ? Math.round((correct / typedText.length) * 100)
    : 100;

  wpmElement.textContent = wpm;
  accuracyElement.textContent = `${accuracy}%`;

  return { wpm, accuracy, correct, incorrect };
}

function finishTest() {
  clearInterval(timer);

  isRunning = false;
  typingInput.disabled = true;
  startButton.disabled = false;

  const results = updateStats();

  finalWpm.textContent = results.wpm;
  finalAccuracy.textContent = `${results.accuracy}%`;
  correctChars.textContent = results.correct;
  incorrectChars.textContent = results.incorrect;

  resultContainer.classList.remove('hidden');
  message.textContent = 'Your typing challenge is complete!';
}

function restartTest() {
  clearInterval(timer);

  isRunning = false;
  timeLeft = 60;

  timerElement.textContent = '60';
  wpmElement.textContent = '0';
  accuracyElement.textContent = '100%';

  typingInput.value = '';
  typingInput.disabled = true;

  startButton.disabled = false;

  resultContainer.classList.add('hidden');

  generateSentence();

  message.textContent = 'Click Start Test to begin your challenge.';
}

typingInput.addEventListener('input', () => {
  if (!isRunning) return;

  const results = updateStats();

  if (typingInput.value.length >= currentText.length) {
    finishTest();
  }
});

startButton.addEventListener('click', startTest);
restartButton.addEventListener('click', restartTest);

generateSentence();
