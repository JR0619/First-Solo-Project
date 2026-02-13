let currentInput = '';
let previousInput = '';
let currentOperation = '';

function appendToDisplay(value) {
    currentInput += value;
    document.getElementById('display').value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function appendOperation(operation) {
    if (currentInput === '') return;

    if (previousInput !== '') {
        calculateResult();
    }

    currentOperation = operation;
    previousInput = currentInput;
    currentInput = '';

    document.getElementById('display').value = `${previousInput} ${currentOperation}`;
}

function calculateResult() {
    if (previousInput === '' || currentInput === '') return;

    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);
    let result;

    switch (currentOperation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    previousInput = '';
    currentOperation = '';

    document.getElementById('display').value = currentInput;
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    currentOperation = '';
    document.getElementById('display').value = '';
}

function ZeroValidation() {
    while ( previousInput == 0);
        if (currentInput != null) ;
          document.getElementById('display').value = 'error'; 
    
    // if doing 5+055 it returns 5+55 ignoring 0 case, return error 
       
}
