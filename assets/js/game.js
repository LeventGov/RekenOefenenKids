let settings = {};
let exercises = [];
let currentExerciseIndex = 0;
let userAnswers = [];
let currentAnswer = '';
let startTime = 0;
let exerciseTimes = [];

const correctSound = new Audio('../assets/sounds/correct-sound.mp3');
const wrongSound = new Audio('../assets/sounds/wrong-sound.mp3');
correctSound.preload = 'auto';
wrongSound.preload = 'auto';

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    generateExercises();
    displayExercise();
    startTime = Date.now();

    if (window.__bgMusic) {
        window.__bgMusic.ensurePlaying();
        updateMusicButton();
    }
});

function loadSettings() {
    const saved = sessionStorage.getItem('exerciseSettings');
    if (saved) {
        settings = JSON.parse(saved);
    } else {
        window.location.href = '../index.html';
    }
}

function generateExercises() {
    exercises = [];
    const { type, min, max, count } = settings;

    for (let i = 0; i < count; i++) {
        let exercise = {};

        switch (type) {
            case 'splits':
                exercise = generateSplits(min, max);
                break;
            case 'plus':
                exercise = generatePlus(min, max);
                break;
            case 'minus':
                exercise = generateMinus(min, max);
                break;
            case 'multiply':
                exercise = generateMultiply(min, max);
                break;
            case 'divide':
                exercise = generateDivide(min, max);
                break;
        }

        exercises.push(exercise);
    }
}

function generateSplits(min, max) {
    const total = Math.floor(Math.random() * (max - min + 1)) + min;
    const part1 = Math.floor(Math.random() * (total + 1));
    const part2 = total - part1;

    return {
        type: 'splits',
        total: total,
        part1: part1,
        part2: part2,
        answer: part2
    };
}

function generatePlus(min, max) {
    let num1;
    let num2;
    do {
        num1 = Math.floor(Math.random() * (max - min + 1)) + min;
        num2 = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (num1 + num2 > max);

    return {
        type: 'plus',
        num1: num1,
        num2: num2,
        operator: '+',
        answer: num1 + num2
    };
}

function generateMinus(min, max) {
    const num1 = Math.floor(Math.random() * (max - min + 1)) + min;
    const num2 = Math.floor(Math.random() * (num1 + 1));

    return {
        type: 'minus',
        num1: num1,
        num2: num2,
        operator: '−',
        answer: num1 - num2
    };
}

function generateMultiply(min, max) {
    let num1;
    let num2;
    do {
        num1 = Math.floor(Math.random() * (max - min + 1)) + min;
        num2 = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (num1 * num2 > max);

    return {
        type: 'multiply',
        num1: num1,
        num2: num2,
        operator: '×',
        answer: num1 * num2
    };
}

function generateDivide(min, max) {
    let quotient;
    let num2;
    let num1;
    do {
        quotient = Math.floor(Math.random() * (max - min + 1)) + min;
        num2 = Math.floor(Math.random() * (max - min + 1)) + min + 1;
        num1 = num2 * quotient;
    } while (quotient > max);

    return {
        type: 'divide',
        num1: num1,
        num2: num2,
        operator: '÷',
        answer: num1 / num2
    };
}

function displayExercise() {
    if (currentExerciseIndex >= exercises.length) {
        goToResults();
        return;
    }

    const exercise = exercises[currentExerciseIndex];
    currentAnswer = '';
    resetAnswerStyles();

    const progress = ((currentExerciseIndex + 1) / exercises.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `${currentExerciseIndex + 1}/${exercises.length}`;
    document.getElementById('progressPercent').textContent = `${Math.round(progress)}%`;

    const answerDisplay = document.getElementById('answerDisplay');
    if (answerDisplay) answerDisplay.textContent = '?';

    document.getElementById('errorOverlay').classList.add('hidden');

    if (exercise.type === 'splits') {
        displaySplits(exercise);
    } else {
        displayEquation(exercise);
    }
}

function displaySplits(exercise) {
    document.getElementById('standardContainer').classList.add('hidden');
    document.getElementById('splitsContainer').classList.remove('hidden');

    const svg = document.getElementById('splitsSvg');
    svg.innerHTML = '';
    document.getElementById('splitEquationText').innerHTML = `${exercise.total} − ${exercise.part1} = <span id="splitEquationAnswer" class="answer-highlight">?</span>`;

    const mainCircle = createSVGElement('circle', {
        cx: '140',
        cy: '100',
        r: '58',
        class: 'split-circle'
    });
    svg.appendChild(mainCircle);

    const mainText = createSVGElement('text', {
        x: '140',
        y: '100',
        class: 'split-text'
    });
    mainText.textContent = exercise.total;
    svg.appendChild(mainText);

    const leftCircle = createSVGElement('circle', {
        cx: '60',
        cy: '200',
        r: '46',
        class: 'split-circle'
    });
    svg.appendChild(leftCircle);

    const leftText = createSVGElement('text', {
        x: '60',
        y: '205',
        class: 'split-text'
    });
    leftText.textContent = exercise.part1;
    svg.appendChild(leftText);

    const rightCircle = createSVGElement('circle', {
        cx: '220',
        cy: '200',
        r: '46',
        class: 'split-input'
    });
    svg.appendChild(rightCircle);

    const rightText = createSVGElement('text', {
        x: '220',
        y: '205',
        class: 'split-text',
        id: 'splitInput'
    });
    rightText.textContent = '?';
    svg.appendChild(rightText);

    const line1 = createSVGElement('line', {
        x1: '120',
        y1: '140',
        x2: '80',
        y2: '170',
        class: 'split-line'
    });
    svg.appendChild(line1);

    const line2 = createSVGElement('line', {
        x1: '160',
        y1: '140',
        x2: '200',
        y2: '170',
        class: 'split-line'
    });
    svg.appendChild(line2);
}

function displayEquation(exercise) {
    document.getElementById('splitsContainer').classList.add('hidden');
    document.getElementById('standardContainer').classList.remove('hidden');

    document.getElementById('num1').textContent = exercise.num1;
    document.getElementById('operator').textContent = exercise.operator;
    document.getElementById('num2').textContent = exercise.num2;
    document.getElementById('answerDisplay').textContent = '?';
}

function createSVGElement(type, attributes) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', type);
    Object.keys(attributes).forEach(key => {
        element.setAttribute(key, attributes[key]);
    });
    return element;
}

function inputDigit(digit) {
    if (currentAnswer.length < 5) {
        currentAnswer += digit;
        const display = document.getElementById('answerDisplay');
        if (display) display.textContent = currentAnswer || '?';

        const splitInput = document.getElementById('splitInput');
        if (splitInput) splitInput.textContent = currentAnswer || '?';
    }
}

function deleteDigit() {
    currentAnswer = currentAnswer.slice(0, -1);
    const display = document.getElementById('answerDisplay');
    if (display) display.textContent = currentAnswer || '?';

    const splitInput = document.getElementById('splitInput');
    if (splitInput) splitInput.textContent = currentAnswer || '?';
}

function checkAnswer() {
    const exercise = exercises[currentExerciseIndex];
    const userAnswer = currentAnswer === '' ? null : parseInt(currentAnswer, 10);
    const isCorrect = userAnswer === exercise.answer;

    playFeedbackSound(isCorrect);

    const exerciseTime = Math.round((Date.now() - startTime) / 1000);
    exerciseTimes.push(exerciseTime);

    userAnswers.push({
        exercise: exercise,
        userAnswer: currentAnswer === '' ? '' : userAnswer,
        isCorrect: isCorrect,
        time: exerciseTime
    });

    if (isCorrect) {
        revealCorrectAnswer(exercise, isCorrect);
        showFeedback(exercise, userAnswer, isCorrect);
    } else {
        setTimeout(() => {
            revealCorrectAnswer(exercise, isCorrect);
            showFeedback(exercise, userAnswer, isCorrect);
        }, 1000);
    }
}

function revealCorrectAnswer(exercise, isCorrect) {
    if (exercise.type === 'splits') {
        const splitInput = document.getElementById('splitInput');
        const splitEquationAnswer = document.getElementById('splitEquationAnswer');
        if (splitInput) {
            splitInput.textContent = exercise.answer;
            splitInput.classList.remove('answer-correct', 'answer-wrong');
            splitInput.classList.add(isCorrect ? 'answer-correct' : 'answer-wrong');
        }
        if (splitEquationAnswer) {
            splitEquationAnswer.textContent = exercise.answer;
            splitEquationAnswer.classList.remove('answer-correct', 'answer-wrong');
            splitEquationAnswer.classList.add(isCorrect ? 'answer-correct' : 'answer-wrong');
        }
    } else {
        const answerBox = document.querySelector('.answer-box');
        const answerDisplay = document.getElementById('answerDisplay');
        if (answerDisplay) answerDisplay.textContent = exercise.answer;
        if (answerBox) {
            answerBox.classList.remove('answer-correct', 'answer-wrong', 'answer-highlight');
            answerBox.classList.add('answer-highlight');
            answerBox.classList.add(isCorrect ? 'answer-correct' : 'answer-wrong');
        }
    }
}

function showFeedback(exercise, userAnswer, isCorrect) {
    const overlay = document.getElementById('errorOverlay');
    const title = document.getElementById('feedbackTitle');
    const errorContent = document.getElementById('errorContent');
    const statusClass = isCorrect ? 'text-success' : 'text-danger';
    const emoji = isCorrect ? '🎉' : '😞';

    title.className = `fw-bold mb-3 ${statusClass}`;
    title.textContent = isCorrect ? `${emoji} Mooi zo!` : `${emoji} Helaas!`;

    const userText = userAnswer === null ? '—' : userAnswer;
    const equation = exercise.type === 'splits'
        ? `${exercise.total} − ${exercise.part1} = ${exercise.answer}`
        : `${exercise.num1} ${exercise.operator} ${exercise.num2} = ${exercise.answer}`;

    errorContent.innerHTML = `
        <p class="mb-2">Jouw antwoord: <span class="${statusClass}">${userText}</span></p>
        <p class="mb-0">Oplossing: <span class="${statusClass} fw-bold">${equation}</span></p>
    `;

    overlay.classList.remove('hidden');
}

function nextQuestion() {
    currentExerciseIndex++;
    startTime = Date.now();
    displayExercise();
}

function stopGame() {
    const exitOverlay = document.getElementById('exitOverlay');
    if (exitOverlay) {
        exitOverlay.classList.remove('hidden');
    }
}

function cancelStop() {
    const exitOverlay = document.getElementById('exitOverlay');
    if (exitOverlay) exitOverlay.classList.add('hidden');
}

function confirmStop() {
    sessionStorage.removeItem('exerciseSettings');
    sessionStorage.removeItem('exerciseResults');
    window.location.href = '../index.html';
}

function goToResults() {
    const results = {
        settings: settings,
        answers: userAnswers,
        totalTime: exerciseTimes.reduce((a, b) => a + b, 0)
    };
    sessionStorage.setItem('exerciseResults', JSON.stringify(results));
    window.location.href = 'result.html';
}

function resetAnswerStyles() {
    const answerBox = document.querySelector('.answer-box');
    if (answerBox) {
        answerBox.classList.remove('answer-correct', 'answer-wrong', 'answer-highlight');
    }
    const splitInput = document.getElementById('splitInput');
    if (splitInput) {
        splitInput.classList.remove('answer-correct', 'answer-wrong');
        splitInput.textContent = '?';
    }
    const splitEquationAnswer = document.getElementById('splitEquationAnswer');
    if (splitEquationAnswer) {
        splitEquationAnswer.classList.remove('answer-correct', 'answer-wrong');
        splitEquationAnswer.textContent = '?';
    }
}

function playFeedbackSound(isCorrect) {
    if (isCorrect) {
        correctSound.currentTime = 0;
        correctSound.play().catch(() => {});
    } else {
        wrongSound.currentTime = 0;
        wrongSound.play().catch(() => {});
    }
}

function toggleMusic() {
    if (window.__bgMusic) {
        window.__bgMusic.toggle();
    }
    updateMusicButton();
}

function updateMusicButton() {
    const btn = document.getElementById('musicToggleBtn');
    if (!btn) return;
    if (window.__bgMusic) {
        btn.textContent = window.__bgMusic.isMuted() ? '🔇' : '🔊';
    } else {
        btn.textContent = '🔊';
    }
}
