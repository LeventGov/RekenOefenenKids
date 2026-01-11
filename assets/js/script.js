let currentInput = "";
let currentExercise = null;
let exercises = [];
let currentIndex = 0;
let results = [];
let exerciseStartTime = 0;
let selectedType = null;

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('startGameBtn').addEventListener('click', startGame);
    document.getElementById('stopBtn').addEventListener('click', stopGame);
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('restartBtn').addEventListener('click', goHome);
});

function selectExerciseType(type) {
    selectedType = type;
    document.getElementById('startScreen').classList.remove('active');
    
    const configSection = document.getElementById('configSection');
    configSection.classList.remove('hidden');

    let defaultMax = 20;
    if (type === 'plus' || type === 'minus') defaultMax = 20;
    if (type === 'multiply' || type === 'divide') defaultMax = 12;
    if (type === 'splits') defaultMax = 20;

    document.getElementById('rangeMax').value = defaultMax;

    setTimeout(() => {
        document.getElementById('startScreen').classList.add('active');
    }, 10);
}

function startGame() {
    if (!selectedType) {
        alert("Kies eerst een soort oefening!");
        return;
    }

    const min = parseInt(document.getElementById('rangeMin').value) || 1;
    const max = parseInt(document.getElementById('rangeMax').value) || 20;
    const count = parseInt(document.getElementById('questionCount').value) || 10;

    if (min > max) {
        alert("Van getal moet kleiner zijn dan Tot getal!");
        return;
    }

    generateExercises(selectedType, min, max, count);
    showScreen('gameScreen');
    loadQuestion(0);
}

function generateExercises(type, min, max, count) {
    exercises = [];

    for (let i = 0; i < count; i++) {
        let ex = { type: type };

        const a = Math.floor(Math.random() * (max - min + 1)) + min;
        const b = Math.floor(Math.random() * (max - min + 1)) + min;

        switch (type) {
            case 'splits':
                ex.total = a;
                ex.part1 = Math.floor(Math.random() * a);
                ex.part2 = a - ex.part1;
                ex.missing = Math.random() < 0.5 ? 'part1' : 'part2';
                ex.answer = ex.missing === 'part1' ? ex.part1 : ex.part2;
                ex.display = `${a} splitsen`;
                break;

            case 'plus':
                ex.num1 = a;
                ex.num2 = b;
                ex.answer = a + b;
                ex.symbol = '+';
                ex.display = `${a} + ${b}`;
                break;

            case 'minus':
                ex.num1 = Math.max(a, b);
                ex.num2 = Math.min(a, b);
                ex.answer = ex.num1 - ex.num2;
                ex.symbol = '-';
                ex.display = `${ex.num1} - ${ex.num2}`;
                break;

            case 'multiply':
                const m1 = Math.min(a, 12);
                const m2 = Math.min(b, 12);
                ex.num1 = m1;
                ex.num2 = m2;
                ex.answer = m1 * m2;
                ex.symbol = '×';
                ex.display = `${m1} × ${m2}`;
                break;

            case 'divide':
                const d1 = Math.min(a, 12);
                const d2 = Math.min(b, 12);
                ex.num1 = d1 * d2;
                ex.num2 = d2;
                ex.answer = d1;
                ex.symbol = ':';
                ex.display = `${d1 * d2} : ${d2}`;
                break;
        }

        exercises.push(ex);
    }
}

function loadQuestion(index) {
    currentIndex = index;
    currentExercise = exercises[index];
    currentInput = "";
    exerciseStartTime = Date.now();

    document.getElementById('progressText').textContent = `${index + 1}/${exercises.length}`;
    document.getElementById('progressFill').style.width = `${(index / exercises.length) * 100}%`;
    document.getElementById('answerText').textContent = "?";
    document.getElementById('errorFeedback').classList.add('hidden');

    const splitDiv = document.getElementById('splitsDisplay');
    const standardDiv = document.getElementById('standardDisplay');

    if (currentExercise.type === 'splits') {
        splitDiv.classList.remove('hidden');
        standardDiv.classList.add('hidden');
        drawSplits(currentExercise);
    } else {
        splitDiv.classList.add('hidden');
        standardDiv.classList.remove('hidden');
        document.getElementById('num1').textContent = currentExercise.num1;
        document.getElementById('num2').textContent = currentExercise.num2;
        document.getElementById('operator').textContent = currentExercise.symbol;
    }
}

function drawSplits(ex) {
    const showPart1 = ex.missing === 'part2';
    const showPart2 = ex.missing === 'part1';

    const svg = document.getElementById('splitsSvg');
    svg.innerHTML = `
        <line x1="140" y1="50" x2="70" y2="140" class="split-line" />
        <line x1="140" y1="50" x2="210" y2="140" class="split-line" />
        
        <circle cx="140" cy="50" r="38" class="split-circle" />
        <text x="140" y="58" class="split-text">${ex.total}</text>
        
        <circle cx="70" cy="160" r="32" class="split-circle ${!showPart1 ? 'split-input' : ''}" />
        <text x="70" y="168" class="split-text" id="split-left">${showPart1 ? ex.part1 : '?'}</text>
        
        <circle cx="210" cy="160" r="32" class="split-circle ${!showPart2 ? 'split-input' : ''}" />
        <text x="210" y="168" class="split-text" id="split-right">${showPart2 ? ex.part2 : '?'}</text>
    `;
}

function inputNumber(num) {
    if (currentInput.length < 5) {
        currentInput += num;
        updateDisplay();
    }
}

function deleteNumber() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    const text = currentInput || "?";
    document.getElementById('answerText').textContent = text;

    if (currentExercise.type === 'splits') {
        const missingId = currentExercise.missing === 'part1' ? 'split-left' : 'split-right';
        const el = document.getElementById(missingId);
        if (el) el.textContent = text;
    }
}

function submitAnswer() {
    if (!currentInput) return;

    const answer = parseInt(currentInput);
    const correct = answer === currentExercise.answer;
    const timeTaken = (Date.now() - exerciseStartTime) / 1000;

    results.push({
        question: currentExercise.display,
        userAnswer: answer,
        correctAnswer: currentExercise.answer,
        isCorrect: correct,
        time: timeTaken
    });

    if (correct) {
        if (currentIndex < exercises.length - 1) {
            currentIndex++;
            setTimeout(() => loadQuestion(currentIndex), 800);
        } else {
            showResults();
        }
    } else {
        showError(currentExercise, answer);
    }
}

function showError(ex, userAnswer) {
    const msg = document.getElementById('errorMessage');

    if (ex.type === 'splits') {
        msg.innerHTML = `
            <div><strong>${ex.total} splitsen is ${ex.part1} en ${ex.part2}</strong></div>
            <div style="margin-top: 12px; font-size: 0.95rem;">
                Jij zei: <span style="color: #ff6b6b; font-weight: bold;">${userAnswer}</span><br>
                Goed was: <span style="color: #00b894; font-weight: bold;">${ex.answer}</span>
            </div>
        `;
    } else {
        msg.innerHTML = `
            <div><strong>${ex.num1} ${ex.symbol} ${ex.num2} = ${ex.answer}</strong></div>
            <div style="margin-top: 12px; font-size: 0.95rem;">
                Jij zei: <span style="color: #ff6b6b; font-weight: bold;">${userAnswer}</span><br>
                Goed was: <span style="color: #00b894; font-weight: bold;">${ex.answer}</span>
            </div>
        `;
    }

    document.getElementById('errorFeedback').classList.remove('hidden');
}

function nextQuestion() {
    document.getElementById('errorFeedback').classList.add('hidden');

    if (currentIndex < exercises.length - 1) {
        currentIndex++;
        loadQuestion(currentIndex);
    } else {
        showResults();
    }
}

function stopGame() {
    if (confirm("Wil je het spel echt stoppen?")) {
        goHome();
    }
}

function showResults() {
    const correct = results.filter(r => r.isCorrect).length;
    const total = results.length;
    const percentage = Math.round((correct / total) * 100);
    const avgTime = Math.round(results.reduce((sum, r) => sum + r.time, 0) / total);

    document.getElementById('scorePercent').textContent = percentage + '%';
    document.getElementById('correctCount').textContent = `${correct}/${total}`;
    document.getElementById('avgTime').textContent = avgTime + 's';

    let analysis = '';
    if (percentage === 100) {
        analysis = '🏆 Wow! Alles goed! Jij bent echt een rekencampioen!';
    } else if (percentage >= 80) {
        analysis = '👍 Heel goed gedaan! Bijna alles correct! Top!';
    } else if (percentage >= 60) {
        analysis = '💪 Fijne oefening! Je maakt voortgang. Volgende keer nog beter!';
    } else {
        analysis = '📚 Goed geoefend! Kijk hieronder naar je antwoorden en leer ervan.';
    }

    document.getElementById('analysis').textContent = analysis;

    const list = document.getElementById('detailsList');
    list.innerHTML = '';

    results.forEach(r => {
        const div = document.createElement('div');
        div.className = `detail-item ${r.isCorrect ? 'correct' : 'wrong'}`;

        const statusIcon = r.isCorrect ? '✓' : '✗';
        const statusClass = r.isCorrect ? 'detail-status' : 'detail-status';

        let answerHTML = '';
        if (r.isCorrect) {
            answerHTML = `<span class="detail-status" style="color: #00b894; font-size: 1.4rem;">✓</span>`;
        } else {
            answerHTML = `
                <div class="detail-answer">
                    <span class="detail-status" style="color: #ff6b6b; font-size: 1.4rem;">✗</span>
                    <div style="text-align: left; font-size: 0.9rem;">
                        <div>Jij: <span style="color: #ff6b6b; font-weight: bold;">${r.userAnswer}</span></div>
                        <div>Goed: <span style="color: #00b894; font-weight: bold;">${r.correctAnswer}</span></div>
                    </div>
                </div>
            `;
        }

        div.innerHTML = `
            <span class="detail-question">${r.question}</span>
            ${answerHTML}
            <span class="detail-time">${Math.round(r.time)}s</span>
        `;

        list.appendChild(div);
    });

    showScreen('resultsScreen');
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function goHome() {
    currentInput = "";
    currentIndex = 0;
    exercises = [];
    results = [];
    selectedType = null;

    document.getElementById('configSection').classList.add('hidden');
    document.getElementById('rangeMin').value = 1;
    document.getElementById('rangeMax').value = 20;
    document.getElementById('questionCount').value = 10;

    showScreen('startScreen');
}
