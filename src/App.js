import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const maxValue = 20;
  const minValue = 0;

  const increase = () => {
    if (count < maxValue) {
      setCount(count + 1);
    }
  };

  const decrease = () => {
    if (count > minValue) {
      setCount(count - 1);
    }
  };

  const increaseBy5 = () => {
    if (count + 5 <= maxValue) {
      setCount(count + 5);
    } else {
      setCount(maxValue); // cap at max  
    }
  };

  const reset = () => setCount(0);

  return (
    <div className="App">
      <h1>Extended Counter App</h1>
      <h2>{count}</h2>

      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={increaseBy5}>Increase by 5</button>
      <button onClick={reset}>Reset</button>

      {/* Show warnings */}
      {count === maxValue && <p style={{ color: "red" }}>Reached Maximum Value!</p>}
      {count === minValue && <p style={{ color: "blue" }}>Reached Minimum Value!</p>}
    </div>
  );
}

export default App;
