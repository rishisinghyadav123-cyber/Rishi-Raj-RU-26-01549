const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultSpan = document.getElementById("result");

function getValues() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (Number.isNaN(a) || Number.isNaN(b)) {
        resultSpan.textContent = "Please enter both numbers.";
        return null;
    }
    return { a, b };
}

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
        return "Error: Cannot divide by zero";
    }
    return a / b;
}

document.getElementById("addBtn").addEventListener("click", function () {
    const values = getValues();
    if (values) resultSpan.textContent = add(values.a, values.b);
});

document.getElementById("subBtn").addEventListener("click", function () {
    const values = getValues();
    if (values) resultSpan.textContent = subtract(values.a, values.b);
});

document.getElementById("mulBtn").addEventListener("click", function () {
    const values = getValues();
    if (values) resultSpan.textContent = multiply(values.a, values.b);
});

document.getElementById("divBtn").addEventListener("click", function () {
    const values = getValues();
    if (values) resultSpan.textContent = divide(values.a, values.b);
});