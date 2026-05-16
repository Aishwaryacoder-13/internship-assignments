let display = document.getElementById("display");

// Add values
function appendValue(value) {
    display.value += value;
}

// Clear all
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate safely
function calculate() {
    try {
        let expression = display.value.replace('%', '/100');
        display.value = Function("return " + expression)();
    } catch {
        display.value = "Error";
    }
}

// Square function
function square() {
    try {
        display.value = Math.pow(display.value, 2);
    } catch {
        display.value = "Error";
    }
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("light");
}

// Keyboard support
document.addEventListener("keydown", function(e) {
    if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
        appendValue(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearDisplay();
    }
});