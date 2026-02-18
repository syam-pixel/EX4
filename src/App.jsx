import React, { useState, useRef } from "react";
import "./App.css";

function App() {

  const [text, setText] = useState("");   
  const inputRef = useRef();              

  function showValue() {
    alert(inputRef.current.value);
  }

  return (
    <div className="container">
      <h2>Profile Page</h2>
      <p>Name: SASYA SYAMALA</p>
      <p>Role: Frontend Developer</p>

      <hr />

      <h3>Controlled Input</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here"
      />
      <p>Value: {text}</p>

      <hr />

      <h3>Uncontrolled Input</h3>
      <input
        type="text"
        ref={inputRef}
        placeholder="Type here"
      />
      <button onClick={showValue}>Show Value</button>
    </div>
  );
}

export default App;