import { useState } from "react";
import "./Calculator.css";

const OPERATORS = ["+", "-", "*", "/"];

const BUTTONS = [
  "C", "⌫", "/", "*",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", ".",
];

// Evaluates the expression without using eval()
function calculate(expression) {
  const tokens = expression.match(/\d+\.?\d*(e[+-]?\d+)?|\.\d+|[+\-*/]/g);
  if (!tokens) return "";
  if (tokens[0] === "-") tokens.unshift("0");
  if (OPERATORS.includes(tokens[tokens.length - 1])) tokens.pop();

  // First pass: multiplication and division
  const stack = [Number(tokens[0])];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const num = Number(tokens[i + 1]);
    if (op === "*") stack.push(stack.pop() * num);
    else if (op === "/") stack.push(stack.pop() / num);
    else stack.push(op, num);
  }

  // Second pass: addition and subtraction
  let result = stack[0];
  for (let i = 1; i < stack.length; i += 2) {
    result = stack[i] === "+" ? result + stack[i + 1] : result - stack[i + 1];
  }

  return Number.isFinite(result) ? String(Number(result.toPrecision(12))) : "Error";
}

function Calculator() {
  const [input, setInput] = useState("");
  const [done, setDone] = useState(false);

  const handleClick = (value) => {
    // After "=", keep typing from the answer
    const result = done ? calculate(input) : input;
    const current = result === "Error" ? "" : result;

    if (value === "C") {
      setInput("");
      setDone(false);
      return;
    }

    if (value === "=") {
      if (input) setDone(true);
      return;
    }

    setDone(false);

    if (value === "⌫") {
      setInput(done ? "" : current.slice(0, -1));
    } else if (OPERATORS.includes(value)) {
      if (current === "" || current === "-") {
        setInput(value === "-" ? "-" : "");
      } else if (OPERATORS.includes(current.slice(-1))) {
        setInput(current.slice(0, -1) + value);
      } else {
        setInput(current + value);
      }
    } else {
      // Digit or decimal point; start fresh after a result
      const base = done ? "" : current;
      if (value === ".") {
        const lastNumber = base.split(/[+\-*/]/).pop();
        if (lastNumber.includes(".")) return;
        setInput(base + (lastNumber === "" ? "0." : "."));
      } else {
        setInput(base + value);
      }
    }
  };

  // Show the answer once there is a calculation to do
  const showAnswer = done || /[\d.][+\-*/]\.?\d/.test(input);

  const getClass = (btn) => {
    if (btn === "C" || btn === "⌫") return "btn clear";
    if (btn === "=") return "btn equal";
    if (btn === "0") return "btn zero";
    if (OPERATORS.includes(btn)) return "btn operator";
    return "btn";
  };

  return (
    <div className="container">
      <div className="calculator">
        <h2>Simple Calculator</h2>
        <div className="display">
          <div>{input || "0"}</div>
          <div className="answer">{showAnswer ? "= " + calculate(input) : ""}</div>
        </div>
        <div className="buttons">
          {BUTTONS.map((btn) => (
            <button key={btn} className={getClass(btn)} onClick={() => handleClick(btn)}>
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculator;