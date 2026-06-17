function ResourceMonitor() {
  const services = [
    { name: "Payment", memory: 8 },
    { name: "Analytics", memory: 7 },
    { name: "Auth", memory: 4 },
    { name: "Cart", memory: 2 },
  ];

  const sortedServices = [...services].sort(
    (a, b) => b.memory - a.memory
  );

  return (
    <div>
      <h2>Resource Monitor</h2>

      {sortedServices.map((service) => (
        <p key={service.name}>
          {service.name} - {service.memory} GB
        </p>
      ))}
    </div>
  );
}

export default ResourceMonitor;  