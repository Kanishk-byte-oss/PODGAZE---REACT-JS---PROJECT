function NetworkTopology() {
  return (
    <div>
      <h2>Network Topology</h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          fontSize: "20px",
        }}
      >
        <div>Auth Service</div>
        <div>→</div>
        <div>Payment Service</div>
        <div>→</div>
        <div>Database</div>
      </div>
    </div>
  );
}

export default NetworkTopology;  