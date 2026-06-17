function WorkloadBalancer() {
  const servers = [
    { name: "Server-1", load: 70 },
    { name: "Server-2", load: 30 },
    { name: "Server-3", load: 45 },
    { name: "Server-4", load: 20 },
  ];

  const bestServer = servers.reduce(
    (min, current) =>
      current.load < min.load
        ? current
        : min
  );

  return (
    <div>
      <h2>Workload Balancer</h2>

      {servers.map((server) => (
        <p key={server.name}>
          {server.name} - {server.load}%
        </p>
      ))}

      <h3>
        Recommended Server: {bestServer.name}
      </h3>
    </div>
  );
}

export default WorkloadBalancer;  