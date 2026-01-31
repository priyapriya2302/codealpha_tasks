let display = document.getElementById("display");

/* Append Value */
function appendValue(value) {
    display.value += value;
}

/* Clear Display */
function clearDisplay() {
    display.value = "";
}

/* Calculate Result */
function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* Bonus: Keyboard Support */
document.addEventListener("keydown", function(event) {
    if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
        appendValue(event.key);
    } else if (event.key === "Enter") {
        calculateResult();
    } else if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } else if (event.key === "Escape") {
        clearDisplay();
    }
});
