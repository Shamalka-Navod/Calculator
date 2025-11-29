/*import { useRef, useState } from "react";
import "./App.css";

function Cal() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  // Append numbers when clicking keypad buttons
  const handleNumberClick = (num) => {
    inputRef.current.value = (inputRef.current.value || "") + num;
  };

  const plus = (e) => {
    e.preventDefault();
    setResult((result) => result + Number(inputRef.current.value));
  };

  const minus = (e) => {
    e.preventDefault();
    setResult((result) => result - Number(inputRef.current.value));
  };

  const times = (e) => {
    e.preventDefault();
    setResult((result) => result * Number(inputRef.current.value));
  };

  const divide = (e) => {
    e.preventDefault();
    setResult((result) => result / Number(inputRef.current.value));
  };

  const resetInput = (e) => {
    e.preventDefault();
    inputRef.current.value = "";
  };

  const resetResult = (e) => {
    e.preventDefault();
    setResult(0);
  };

  return (
    <div className="App">
      <div>
        <h1>Simplest Working Calculator</h1>
      </div>
      <form>
        <p ref={resultRef}>{result}</p>

        <input
          ref={inputRef}
          type="text"
          placeholder="Type a number"
        />

        
        <div style={{ marginTop: "10px" }}>
          {[1,2,3,4,5,6,7,8,9,0].map((n) => (
            <button
              key={n}
              onClick={(e) => {
                e.preventDefault();
                handleNumberClick(n);
              }}
            >
              {n}
            </button>
          ))}
        </div>

        <div style={{ marginTop: "10px" }}>
          <button onClick={plus}>+</button>
          <button onClick={minus}>-</button>
          <button onClick={times}>*</button>
          <button onClick={divide}>/</button>
          <button onClick={resetInput}>Reset Input</button>
          <button onClick={resetResult}>Reset Result</button>
        </div>
      </form>
    </div>
  );
}

export default Cal;*/