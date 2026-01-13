let results = {};
const cheersSound = new Audio('../assets/sounds/cheers.mp3');
cheersSound.preload = 'auto';

document.addEventListener('DOMContentLoaded', function() {
    loadResults();
    displayResults();
});

function loadResults() {
    const saved = sessionStorage.getItem('exerciseResults');
    if (saved) {
        results = JSON.parse(saved);
    } else {
        window.location.href = '../index.html';
    }
}

function displayResults() {
    const { answers, totalTime } = results;
    
    const correct = answers.filter(a => a.isCorrect).length;
    const total = answers.length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgTime = total > 0 ? Math.round(totalTime / total) : 0;
    
    document.getElementById('scorePercentage').innerText = percentage + '%';
    document.getElementById('scoreCorrect').innerText = `${correct}/${total}`;
    document.getElementById('scoreTime').innerText = avgTime + 's';
    
    const feedbackText = generateFeedback(percentage, correct, total);
    document.getElementById('feedbackText').innerText = feedbackText;

    if (percentage >= 60) {
        cheersSound.currentTime = 0;
        cheersSound.play().catch(() => {});
    }
    
    const answersList = document.getElementById('answersList');
    answersList.innerHTML = '';
    
    answers.forEach((answer, index) => {
        const item = document.createElement('div');
        item.className = `answer-item ${answer.isCorrect ? 'correct' : 'wrong'}`;
        
        const exerciseInfo = formatExercise(answer.exercise);
        const userAnswer = answer.userAnswer === '' ? '—' : answer.userAnswer;
        const correctAnswer = answer.exercise.answer;
        
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-start gap-3">
                <div class="flex-grow-1">
                    <div class="fw-bold mb-2">Vraag ${index + 1}) ${exerciseInfo}</div>
                    <div class="small mb-1">
                        <span class="text-muted">Jouw antwoord:</span>
                        <span class="${answer.isCorrect ? 'text-success' : 'text-danger'} fw-bold">${userAnswer}</span>
                    </div>
                    <div class="small">
                        <span class="text-muted">Juist antwoord:</span>
                        <span class="text-success fw-bold">${correctAnswer}</span>
                    </div>
                </div>
                <div class="answer-status">${answer.isCorrect ? '✓' : '✗'}</div>
            </div>
        `;
        
        answersList.appendChild(item);
    });
    
    displayExerciseSummary(answers);
}

function displayExerciseSummary(answers) {
    const summaryDiv = document.getElementById('exerciseSummary');
    summaryDiv.innerHTML = '';
    
    const grouped = {};

    // Group answers by specific number/value being practiced
    answers.forEach(answer => {
        const type = answer.exercise.type;
        let groupKey = '';
        let groupLabel = '';
        
        if (type === 'splits') {
            groupKey = `splits_${answer.exercise.total}`;
            groupLabel = `Splitsen van ${answer.exercise.total}`;
        } else if (type === 'plus') {
            groupKey = `plus_${answer.exercise.num1}`;
            groupLabel = `Optellen met ${answer.exercise.num1}`;
        } else if (type === 'minus') {
            groupKey = `minus_${answer.exercise.num1}`;
            groupLabel = `Aftrekken met ${answer.exercise.num1}`;
        } else if (type === 'multiply') {
            groupKey = `multiply_${answer.exercise.num1}`;
            groupLabel = `Vermenigvuldigen met ${answer.exercise.num1}`;
        } else if (type === 'divide') {
            groupKey = `divide_${answer.exercise.num1}`;
            groupLabel = `Delen door ${answer.exercise.num1}`;
        }
        
        if (!grouped[groupKey]) {
            grouped[groupKey] = { 
                correct: 0, 
                total: 0, 
                label: groupLabel,
                type: type
            };
        }
        grouped[groupKey].total++;
        if (answer.isCorrect) {
            grouped[groupKey].correct++;
        }
    });
    
    // Create summary cards
    const exerciseEmojis = {
        'plus': '➕',
        'minus': '➖',
        'multiply': '✖️',
        'divide': '➗'
    };
    
    // Sort keys for consistent display
    const sortedKeys = Object.keys(grouped).sort();
    sortedKeys.forEach(groupKey => {
        const stats = grouped[groupKey];
        const percentage = Math.round((stats.correct / stats.total) * 100);
        const emoji = exerciseEmojis[stats.type] || '•';
        
        const barItem = document.createElement('div');
        barItem.className = 'mb-3';
        barItem.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="fs-6 fw-bold">${emoji} ${stats.label}</span>
                <span class="badge bg-light text-dark">${stats.correct}/${stats.total}</span>
            </div>
            <div class="progress" role="progressbar" aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100" style="height: 20px;">
                <div class="progress-bar" style="width: ${percentage}%;">
                    ${percentage > 10 ? `<span style="color: white; font-weight: bold; font-size: 0.85rem;">${percentage}%</span>` : ''}
                </div>
            </div>
        `;
        summaryDiv.appendChild(barItem);
    });
}

function formatExercise(exercise) {
    let text = '';
    
    if (exercise.type === 'splits') {
        text = `Splitsen ${exercise.total} in ${exercise.part1} en...`;
    } else if (exercise.type === 'plus') {
        text = `${exercise.num1} + ${exercise.num2} = ...`;
    } else if (exercise.type === 'minus') {
        text = `${exercise.num1} - ${exercise.num2} = ...`;
    } else if (exercise.type === 'multiply') {
        text = `${exercise.num1} × ${exercise.num2} = ...`;
    } else if (exercise.type === 'divide') {
        text = `${exercise.num1} ÷ ${exercise.num2} = ...`;
    } else {
        text = `${exercise.num1} ${exercise.operator} ${exercise.num2}`;
    }
    
    return text;
}

function generateFeedback(percentage, correct, total) {
    if (percentage === 100) {
        return '🌟 Fantastisch! Je hebt alles goed! Jij bent een echte rekenkampioen!';
    } else if (percentage >= 80) {
        return '👏 Heel goed gedaan! Je bent er bijna! Nog even oefenen en je bent perfect!';
    } else if (percentage >= 60) {
        return '💪 Goed bezig! Je maakt voortgang. Nog wat oefenen helpt!';
    } else if (percentage >= 40) {
        return '📚 Je bent op de goede weg. Zal ik je tips geven voor volgende keer?';
    } else {
        return '🎯 Dit was moeilijk. Probeer volgende keer met kleinere getallen!';
    }
}

function goHome() {
    sessionStorage.removeItem('exerciseSettings');
    sessionStorage.removeItem('exerciseResults');
    window.location.href = '../index.html';
}
