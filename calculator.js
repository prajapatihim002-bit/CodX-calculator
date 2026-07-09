const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let expression = '0';

function updateDisplay() {
    expressionEl.textContent = expression;
    resultEl.textContent = expression === '0' ? '0' : expression;
}

function evaluateExpression() {
    try {
        const safeExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');
        const result = Function(`'use strict'; return (${safeExpression})`)();
        if (!Number.isFinite(result)) {
            throw new Error('Invalid operation');
        }
        expression = String(result);
        updateDisplay();
    } catch (error) {
        expression = '0';
        resultEl.textContent = 'Error';
    }
}

function handleInput(value) {
    if (expression === '0' && value !== '.') {
        expression = value;
    } else if (expression === 'Error') {
        expression = value;
    } else {
        expression += value;
    }
    updateDisplay();
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === 'clear') {
            expression = '0';
            updateDisplay();
            return;
        }

        if (action === 'backspace') {
            expression = expression.length <= 1 ? '0' : expression.slice(0, -1);
            updateDisplay();
            return;
        }

        if (action === 'percent') {
            expression = expression === '0' ? '0' : `${expression}/100`;
            updateDisplay();
            return;
        }

        if (action === 'equals') {
            evaluateExpression();
            return;
        }

        if (value) {
            handleInput(value);
        }
    });
});

window.addEventListener('keydown', (event) => {
    const key = event.key;
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', 'Enter', 'Backspace', 'Escape'];

    if (!allowedKeys.includes(key)) return;

    event.preventDefault();

    if (key === 'Enter') {
        evaluateExpression();
    } else if (key === 'Escape') {
        expression = '0';
        updateDisplay();
    } else if (key === 'Backspace') {
        expression = expression.length <= 1 ? '0' : expression.slice(0, -1);
        updateDisplay();
    } else {
        const mappedKey = key === '*' ? '*' : key;
        handleInput(mappedKey);
    }
});

updateDisplay();
