import { useState } from "react";

function ConfigHistory() {
  const [history, setHistory] = useState([]);
  const [change, setChange] = useState("");

  const addChange = () => {
    if (change.trim() === "") return;

    setHistory([...history, change]);
    setChange("");
  };

  const undoChange = () => {
    setHistory(history.slice(0, -1));
  };

  return (
    <div>
      <h2>Configuration History</h2>

      <input
        type="text"
        placeholder="Enter Config Change"
        value={change}
        onChange={(e) => setChange(e.target.value)}
      />

      <button onClick={addChange}>
        Add Change
      </button>

      <button onClick={undoChange}>
        Undo
      </button>

      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ConfigHistory; 