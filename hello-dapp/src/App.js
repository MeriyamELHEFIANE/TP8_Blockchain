import React, { useEffect, useState } from "react";
import { loadBlockchain, getName, setName } from "./contract";
import "./mobile.css";

function App() {
  const [name, setNameState] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    const init = async () => {
      await loadBlockchain();
      const currentName = await getName();
      setNameState(currentName);
    };
    init();
  }, []);

  const handleClick = async () => {
    if (!input.trim()) return;
    await setName(input);
    const updated = await getName();
    setNameState(updated);
    setInput("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Hello {name}</h1>
        <input
          className="input"
          type="text"
          placeholder="Enter a new name..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn" onClick={handleClick}>
          Set Name
        </button>
      </div>
    </div>
  );
}

export default App;
