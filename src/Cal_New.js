import { useState } from "react";
import "./App.css";

function New() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(0);
  const [operation, setOperation] = useState(null);

  const handleNumberClick = (num) => {
    setInput((prev) => prev + num);
  };

  const decimal = () => {
    if (!input.includes(".")) {
      setInput((prev) => prev + ".");
    }
  };

  const applyOperation = () => {
    const val = Number(input);
    if (operation === "+") setResult((r) => r + val);
    if (operation === "-") setResult((r) => r - val);
    if (operation === "*") setResult((r) => r * val);
    if (operation === "/") setResult((r) => (val === 0 ? r : r / val));
  };

  const chooseOperation = (op) => {
    if (input !== "") {
      if (operation) applyOperation();
      else setResult(Number(input));
    }
    setOperation(op);
    setInput("");
  };

  const resetInput = () => setInput("");
  const resetResult = () => {
    setResult(0);
    setInput("");
    setOperation(null);
  };

  return (
    <div className="App">
      <div className="calc-container">
        <h1 className="title">Calculator</h1>

        <div className="display">
          <div className="result">{result}</div>
          <input className="input" value={input} readOnly />
        </div>

        <div className="keypad">
          {[1,2,3,4,5,6,7,8,9,0].map((n) => (
            <button key={n} className="key number" onClick={() => handleNumberClick(n)}>
              {n}
            </button>
          ))}
        </div>

        <div className="ops">
          <button className="key op" onClick={() => chooseOperation("+")}>+</button>
          <button className="key op" onClick={() => chooseOperation("-")}>-</button>
          <button className="key op" onClick={() => chooseOperation("*")}>*</button>
          <button className="key op" onClick={() => chooseOperation("/")}>/</button>
          <button className="key op" onClick={decimal}>.</button> 
          <button className="key op1" onClick={() => chooseOperation("=")}>=</button>
        </div>

        <div className="controls">
          <button className="key1 ctrl" onClick={resetInput}>Reset Input</button>
          <button className="key1 ctrl" onClick={resetResult}>Reset Result</button>
        </div>
      </div>
    </div>
  );
}

export default New;