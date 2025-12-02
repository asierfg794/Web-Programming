// Calculator State
let currentOperand = '0';
let previousOperand = '';
let operation = null;
let shouldResetScreen = false;

// DOM Elements
const currentOperandElement = document.getElementById('current-operand');
const previousOperandElement = document.getElementById('previous-operand');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const deleteButton = document.getElementById('delete');
const percentButton = document.getElementById('percent');

// Basic Math Operations
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return 'Error: Div by 0';
    }
    return a / b;
}

// Operate function
function operate(operator, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);

    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

// Update Display
function updateDisplay() {
    currentOperandElement.textContent = currentOperand;
    
    if (operation != null && previousOperand !== '') {
        previousOperandElement.textContent = `${previousOperand} ${getOperatorSymbol(operation)}`;
    } else {
        previousOperandElement.textContent = '';
    }
}

// Get operator symbol for display
function getOperatorSymbol(op) {
    const symbols = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷'
    };
    return symbols[op] || op;
}

// Append number to display
function appendNumber(number) {
    // If we just calculated a result, start fresh
    if (shouldResetScreen) {
        currentOperand = '0';
        shouldResetScreen = false;
    }

    // Prevent multiple decimal points
    if (number === '.' && currentOperand.includes('.')) {
        return;
    }

    // Replace initial 0 or append number
    if (currentOperand === '0') {
        currentOperand = number === '.' ? '0.' : number;
    } else {
        currentOperand += number;
    }

    updateDisplay();
}

// Set operation
function setOperation(operator) {
    // If there's already an operation and we have both operands, calculate first
    if (operation !== null && !shouldResetScreen) {
        calculate();
    }

    operation = operator;
    
    // Move current to previous
    if (currentOperand !== '') {
        previousOperand = currentOperand;
        shouldResetScreen = true;
    }

    // Update operator button states
    updateOperatorButtons();
    updateDisplay();
}

// Update active operator button
function updateOperatorButtons() {
    operatorButtons.forEach(button => {
        button.classList.remove('active');
        if (operation && button.dataset.operator === operation) {
            button.classList.add('active');
        }
    });
}

// Calculate result
function calculate() {
    if (operation === null || previousOperand === '' || shouldResetScreen) {
        return;
    }

    const result = operate(operation, previousOperand, currentOperand);

    // Handle division by zero error
    if (typeof result === 'string' && result.includes('Error')) {
        showError(result);
        return;
    }

    // Round long decimals
    currentOperand = roundNumber(result).toString();
    operation = null;
    previousOperand = '';
    shouldResetScreen = true;
    
    updateOperatorButtons();
    updateDisplay();
}

// Round numbers to prevent display overflow
function roundNumber(num) {
    // Round to 10 decimal places to avoid floating point errors
    return Math.round(num * 10000000000) / 10000000000;
}

// Show error message
function showError(message) {
    currentOperand = message;
    currentOperandElement.classList.add('error');
    currentOperandElement.parentElement.classList.add('shake');
    
    updateDisplay();

    // Reset after showing error
    setTimeout(() => {
        clear();
        currentOperandElement.classList.remove('error');
        currentOperandElement.parentElement.classList.remove('shake');
    }, 2000);
}

// Clear everything
function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
    shouldResetScreen = false;
    updateOperatorButtons();
    updateDisplay();
}

// Delete last digit
function deleteDigit() {
    if (shouldResetScreen) {
        return;
    }

    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }

    updateDisplay();
}

// Handle percentage
function handlePercent() {
    if (currentOperand === '' || currentOperand === '0') {
        return;
    }

    const num = parseFloat(currentOperand);
    currentOperand = (num / 100).toString();
    updateDisplay();
}

// Event Listeners
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.dataset.number);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        setOperation(button.dataset.operator);
    });
});

equalsButton.addEventListener('click', calculate);
clearButton.addEventListener('click', clear);
deleteButton.addEventListener('click', deleteDigit);
percentButton.addEventListener('click', handlePercent);

// Keyboard Support
document.addEventListener('keydown', (e) => {
    // Numbers and decimal
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
        appendNumber(e.key);
    }

    // Operators
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        setOperation(e.key);
    }

    // Equals
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    }

    // Clear
    if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        clear();
    }

    // Delete/Backspace
    if (e.key === 'Backspace' || e.key === 'Delete') {
        deleteDigit();
    }

    // Percent
    if (e.key === '%') {
        handlePercent();
    }
});

// Initialize display
updateDisplay();

// Console log for debugging
console.log('Calculator initialized!');
console.log('Keyboard shortcuts:');
console.log('  Numbers: 0-9');
console.log('  Operators: + - * /');
console.log('  Equals: Enter or =');
console.log('  Clear: Escape or C');
console.log('  Delete: Backspace or Delete');
console.log('  Percent: %');
