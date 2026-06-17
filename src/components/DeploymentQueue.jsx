import { useState } from "react";

function DeploymentQueue() {
  const [queue, setQueue] = useState([
    "Auth",
    "Payment",
    "Cart",
  ]);

  const deployNext = () => {
    setQueue(queue.slice(1));
  };

  return (
    <div>
      <h2>Deployment Queue</h2>

      {queue.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      <button onClick={deployNext}>
        Deploy Next
      </button>
    </div>
  );
}

export default DeploymentQueue;  