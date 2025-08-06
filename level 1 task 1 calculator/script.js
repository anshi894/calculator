const input = document.getElementById("input");
const result = document.getElementById("result");
const buttons = document.querySelectorAll(".buttons button");

let lastAnswer = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let val = button.textContent;

    if (val === "clear") {
      input.value = "";
      result.textContent = "0";
    } else if (val === "del") {
      input.value = input.value.slice(0, -1);
    } else if (val === "ENTER") {
      try {
        let expression = input.value.replace(/x/g, "*").replace(/÷/g, "/").replace(/√/g, "Math.sqrt");
        let ans = eval(expression);
        result.textContent = ans;
        lastAnswer = ans;
      } catch {
        result.textContent = "Error";
      }
    } else if (val === "ans") {
      input.value += lastAnswer;
    } else if (val === "√") {
      input.value += "√(";
    } else {
      input.value += val;
    }
  });
});
