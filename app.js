const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentValue = "";

// Button click working
buttons.forEach(button => {

  button.addEventListener("click", () => {

    let value = button.innerText;

    // Clear
    if (value === "C") {
      currentValue = "";
      display.value = "";
    }

    // Delete last
    else if (value === "DEL") {
      currentValue = currentValue.slice(0, -1);
      display.value = currentValue;
    }

    // Equal (=)
    else if (value === "=") {
      try {
        currentValue = eval(currentValue);
        display.value = currentValue;
      } catch {
        display.value = "Error";
        currentValue = "";
      }
    }

    // Normal numbers/operators
    else {
      currentValue += value;
      display.value = currentValue;
    }

  });

});