const exprEl = document.getElementById('expr');
const resultEl = document.getElementById('result');
const keypad = document.getElementById('keypad');

// internal state
let firstOperand = null;
let operator = null;
let secondOperand = '';
let currentInput = '0';
let justEvaluated = false;
let hasError = false;

const opSymbolToJs = { '÷': '/', '×': '*', '−': '-', '+': '+' };

function formatNumber(numStr) {
    if (numStr === '' || numStr === undefined || numStr === null) return '0';
    const num = Number(numStr);
    if (Number.isNaN(num)) return numStr;
    if (!isFinite(num)) return num.toString();
    // limit displayed precision without breaking typing of decimals
    let str = numStr.toString();
    if (str.length > 14) {
        str = parseFloat(num.toPrecision(10)).toString();
    }
    return str;
}

function updateExprLine() {
    if (operator === null) {
        exprEl.innerHTML = '&nbsp;';
    } else {
        const a = formatNumber(firstOperand);
        exprEl.textContent = `${a} ${operator}`;
    }
}

function updateResultLine() {
    resultEl.classList.remove('error');
    resultEl.textContent = formatNumber(currentInput);
}

function refresh() {
    updateExprLine();
    updateResultLine();
}

function inputDigit(d) {
    if (hasError) resetAll();
    if (justEvaluated) {
        currentInput = d;
        justEvaluated = false;
    } else {
        currentInput = currentInput === '0' ? d : currentInput + d;
    }
    refresh();
}

function inputDecimal() {
    if (hasError) resetAll();
    if (justEvaluated) {
        currentInput = '0.';
        justEvaluated = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    refresh();
}

function chooseOperator(sym) {
    if (hasError) resetAll();
    if (operator !== null && !justEvaluated) {
        // chain: evaluate first, then continue
        evaluate(false);
    }
    firstOperand = currentInput;
    operator = sym;
    currentInput = '0';
    justEvaluated = false;
    refresh();
}

function backspace() {
    if (hasError) { resetAll(); return; }
    if (justEvaluated) return;
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
    refresh();
}

function percent() {
    if (hasError) resetAll();
    const val = parseFloat(currentInput);
    if (Number.isNaN(val)) return;
    currentInput = (val / 100).toString();
    refresh();
}

function evaluate(finalPress = true) {
    if (operator === null || hasError) return;
    const a = parseFloat(firstOperand);
    const b = parseFloat(currentInput);
    let res;
    switch (opSymbolToJs[operator]) {
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/':
            if (b === 0) {
                showError('Sıfıra bölmək olmaz');
                return;
            }
            res = a / b;
            break;
    }
    currentInput = res.toString();
    if (finalPress) {
        operator = null;
        firstOperand = null;
    } else {
        firstOperand = currentInput;
    }
    justEvaluated = finalPress;
    refresh();
}

function showError(msg) {
    hasError = true;
    resultEl.classList.add('error');
    resultEl.textContent = msg;
    exprEl.innerHTML = '&nbsp;';
}

function resetAll() {
    firstOperand = null;
    operator = null;
    secondOperand = '';
    currentInput = '0';
    justEvaluated = false;
    hasError = false;
    refresh();
}

function flashKey(el) {
    if (!el) return;
    el.classList.add('pressed');
    setTimeout(() => el.classList.remove('pressed'), 120);
}

keypad.addEventListener('click', (e) => {
    const btn = e.target.closest('.key');
    if (!btn) return;
    flashKey(btn);
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'digit') inputDigit(value);
    else if (action === 'decimal') inputDecimal();
    else if (action === 'operator') chooseOperator(value);
    else if (action === 'equals') evaluate(true);
    else if (action === 'clear') resetAll();
    else if (action === 'backspace') backspace();
    else if (action === 'percent') percent();
});

// ---- Keyboard support ----
const keyMap = {
    '+': () => triggerOp('+'),
    '-': () => triggerOp('−'),
    '*': () => triggerOp('×'),
    '/': () => triggerOp('÷'),
    'Enter': () => triggerAction('equals'),
    '=': () => triggerAction('equals'),
    'Backspace': () => triggerAction('backspace'),
    'Escape': () => triggerAction('clear'),
    'c': () => triggerAction('clear'),
    'C': () => triggerAction('clear'),
    '.': () => triggerAction('decimal'),
    ',': () => triggerAction('decimal'),
    '%': () => triggerAction('percent'),
};

function findButton(selectorFn) {
    return Array.from(keypad.querySelectorAll('.key')).find(selectorFn);
}

function triggerOp(sym) {
    const btn = findButton(b => b.dataset.action === 'operator' && b.dataset.value === sym);
    flashKey(btn);
    chooseOperator(sym);
}

function triggerAction(action) {
    const btn = findButton(b => b.dataset.action === action);
    flashKey(btn);
    if (action === 'equals') evaluate(true);
    else if (action === 'backspace') backspace();
    else if (action === 'clear') resetAll();
    else if (action === 'decimal') inputDecimal();
    else if (action === 'percent') percent();
}

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        const btn = findButton(b => b.dataset.action === 'digit' && b.dataset.value === e.key);
        flashKey(btn);
        inputDigit(e.key);
        return;
    }
    if (keyMap[e.key]) {
        e.preventDefault();
        keyMap[e.key]();
    }
});

refresh();