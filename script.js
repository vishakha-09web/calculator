let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function squareRoot() {
    if (display.value !== "") {
        display.value = Math.sqrt(display.value);
    }
}

function square() {
    if (display.value !== "") {
        display.value = Math.pow(display.value, 2);
    }
}
