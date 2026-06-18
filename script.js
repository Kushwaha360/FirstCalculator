let display = document.getElementById('display');

function appendNumber(num) {
    if (display.value === '0') {
        display.value = num;
    } else {
        display.value += num;
    }
}

function appendOperator(op) {
    const lastChar = display.value[display.value.length - 1];
    
    // Prevent multiple operators in a row
    if (['+', '-', '*', '/', '.'].includes(lastChar)) {
        return;
    }
    
    display.value += op;
}

function deleteLastChar() {
    display.value = display.value.slice(0, -1);
    if (display.value === '') {
        display.value = '0';
    }
}

function clearDisplay() {
    display.value = '0';
}

function calculateResult() {
    try {
        // Replace comma with period for calculation
        let expression = display.value.replace(/,/g, '.');
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Display result with limited decimal places
        display.value = Math.round(result * 100000000) / 100000000;
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            display.value = '0';
        }, 1500);
    }
}

// Keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        appendOperator(e.key);
    } else if (e.key === '.') {
        appendOperator('.');
    } else if (e.key === 'Enter') {
        e.preventDefault();
        calculateResult();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLastChar();
    } else if (e.key.toLowerCase() === 'c') {
        clearDisplay();
    }
});