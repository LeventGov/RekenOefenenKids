const exerciseNames = {
    'splits': '📦 Splitsen',
    'plus': '➕ Optellen',
    'minus': '➖ Aftrekken',
    'multiply': '✖️ Vermenigvuldigen',
    'divide': '➗ Delen'
};

let selectedType = sessionStorage.getItem('exerciseType');

document.addEventListener('DOMContentLoaded', function() {
    if (!selectedType) {
        window.location.href = '../index.html';
        return;
    }

    document.getElementById('exerciseTitle').innerText = exerciseNames[selectedType];

    // Set default max based on exercise type
    if (selectedType === 'multiply' || selectedType === 'divide') {
        document.getElementById('maxValue').value = 12;
        document.getElementById('minValue').value = 1;
    }
});

function setPreset(difficulty) {
    const presets = {
        'easy': { min: 1, max: 10, count: 10 },
        'medium': { min: 1, max: 20, count: 15 },
        'hard': { min: 10, max: 50, count: 20 }
    };

    if (selectedType === 'multiply' || selectedType === 'divide') {
        presets.easy = { min: 1, max: 10, count: 10 };
        presets.medium = { min: 1, max: 12, count: 15 };
        presets.hard = { min: 6, max: 15, count: 20 };
    }

    const settings = presets[difficulty];
    document.getElementById('minValue').value = settings.min;
    document.getElementById('maxValue').value = settings.max;
    document.getElementById('countValue').value = settings.count;
}

document.getElementById('settingsForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const min = parseInt(document.getElementById('minValue').value) || 1;
    const max = parseInt(document.getElementById('maxValue').value) || 20;
    const count = parseInt(document.getElementById('countValue').value) || 10;

    if (min > max) {
        alert('⚠️ Van getal moet kleiner zijn dan Tot getal!');
        return;
    }

    if (min < 1) {
        alert('⚠️ Het getal moet minimaal 1 zijn!');
        return;
    }

    const settings = {
        type: selectedType,
        min: min,
        max: max,
        count: count
    };

    sessionStorage.setItem('exerciseSettings', JSON.stringify(settings));
    window.location.href = 'game.html';
});
