# Ex04 Simple Calculator - React Project
## Date:8-12-2026
## Name : Supriya S J
## Reg No : 212224110051

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
Calculator.css
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background: linear-gradient(135deg, #1e3c72, #2a5298);
  font-family: Arial, sans-serif;
}

.calculator {
  width: 100%;
  max-width: 340px;
  padding: 20px;
  border-radius: 16px;
  background: #222;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.calculator h2 {
  color: #fff;
  text-align: center;
  margin-bottom: 16px;
}

.display {
  min-height: 110px;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  background: #e8f0e8;
  font-size: 2rem;
  text-align: right;
  overflow-x: auto;
  white-space: nowrap;
}

.answer {
  min-height: 36px;
  margin-top: 6px;
  color: #1e7e34;
  font-size: 1.6rem;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.btn {
  min-height: 60px;
  border: none;
  border-radius: 8px;
  background: #444;
  color: #fff;
  font-size: 1.4rem;
  cursor: pointer;
}

.btn:hover {
  filter: brightness(1.2);
}

.btn:active {
  transform: scale(0.96);
}

.operator {
  background: #f39c12;
}

.clear {
  background: #e74c3c;
}

.equal {
  background: #27ae60;
  grid-row: span 2;
}

.zero {
  grid-column: span 2;
}
```
Calculator.js
```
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
```
## OUTPUT

<img width="782" height="882" alt="Screenshot 2026-12-08 131114" src="https://github.com/user-attachments/assets/77d1c57e-030c-4be6-9d49-c1aa4c08bd13" />

<img width="1905" height="1021" alt="Screenshot 2026-12-08 131102" src="https://github.com/user-attachments/assets/63742110-98bf-493f-aca0-f7fe032ae294" />

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
