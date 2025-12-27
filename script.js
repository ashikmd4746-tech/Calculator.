const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");
    const action = button.getAttribute("data-action");

    if (action === "clear") {
      display.value = "";
      return;
    }

    if (action === "back") {
      display.value = display.value.slice(0, -1);
      return;
    }

    if (action === "equal") {
      try {
        let exp = display.value;
        exp = exp.replace(/×/g, "*").replace(/÷/g, "/");
        display.value = eval(exp);
      } catch {
        display.value = "Error";
      }
      return;
    }

    if (value) {
      display.value += value;
    }
  });
});