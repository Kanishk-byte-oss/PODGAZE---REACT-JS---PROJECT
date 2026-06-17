import "./App.css";

import ServiceExplorer from "./components/ServiceExplorer";
import ConfigHistory from "./components/ConfigHistory";
import DeploymentQueue from "./components/DeploymentQueue";
import ResourceMonitor from "./components/ResourceMonitor";
import WorkloadBalancer from "./components/WorkloadBalancer";
import NetworkTopology from "./components/NetworkTopology";

function App() {
  return (
    <div className="container">
      <h1>🚀 PodGaze Dashboard</h1> 

      <div className="card">
        <ServiceExplorer />
      </div>

      <div className="card">
        <ConfigHistory />
      </div>

      <div className="card">
        <DeploymentQueue />
      </div>

      <div className="card">
        <ResourceMonitor />
      </div>

      <div className="card">
        <WorkloadBalancer />
      </div>

      <div className="card">
        <NetworkTopology />
      </div>
    </div>
  );
}

export default App; 