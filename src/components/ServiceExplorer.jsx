import { useState } from "react";

function ServiceExplorer() {
  const services = {
    "Auth-Service": {
      server: "Server-1",
      memory: "4 GB",
      status: "Running",
    },
    "Payment-Service": {
      server: "Server-2",
      memory: "8 GB",
      status: "Running",
    },
  };

  const [service, setService] = useState("");
  const [result, setResult] = useState(null);

  const searchService = () => {
    setResult(services[service] || null);
  };

  return (
    <div>
      <h2>Service Explorer</h2>

      <input
        type="text"
        placeholder="Enter Service Name"
        value={service}
        onChange={(e) => setService(e.target.value)}
      />

      <button onClick={searchService}>
        Search
      </button>

      {result && (
        <div>
          <p>Server: {result.server}</p>
          <p>Status: {result.status}</p>
          <p>Memory: {result.memory}</p>
        </div>
      )}
    </div>
  );
}

export default ServiceExplorer; 