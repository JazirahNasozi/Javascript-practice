let display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

// ✅ Keyboard Support
document.addEventListener("keydown", function(event) {
  const key = event.key;

  // If key is a number or operator
  if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
    appendValue(key);
  }

  // Enter = calculate
  if (key === "Enter") {
    calculateResult();
  }

  // Backspace = delete last character
  if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }

  // Escape = clear display
  if (key === "Escape") {
    clearDisplay();
  }
});
