import React from 'react';
import { useTrafficSystem } from './hooks/useTrafficSystem';
import { Intersection } from './components/Intersection';
import { Dashboard } from './components/Dashboard';
import { Controls } from './components/Controls';
import { GitMerge } from 'lucide-react';
import './index.css';

function App() {
  const system = useTrafficSystem();

  return (
    <div className="app-container">
      {/* Sidebar with Controls and Telemetry */}
      <div className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div className="ring-glow" style={{ background: '#3b82f6', borderRadius: '50%', padding: '8px', color: 'white' }}>
            <GitMerge size={28} />
          </div>
          <div>
            <h1 style={{ fontSize: '24px', letterSpacing: '-0.5px' }}>Nexus AI</h1>
            <div style={{ fontSize: '12px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Smart Traffic System</div>
          </div>
        </div>
        
        <Dashboard 
          phase={system.phase} 
          timer={system.timer} 
          densities={system.densities} 
          vehicles={system.vehicles} 
        />
        
        <Controls 
          isRunning={system.isRunning}
          toggleRunning={system.toggleRunning}
          mode={system.mode}
          changeMode={system.changeMode}
          spawnMultiplier={system.spawnMultiplier}
          setSpawnMultiplier={system.setSpawnMultiplier}
          clearVehicles={system.clearVehicles}
          triggerAmbulance={system.triggerAmbulance}
        />
      </div>

      {/* Main Simulation Area */}
      <div className="simulation-area">
        <Intersection 
          lights={system.lights} 
          vehicles={system.vehicles} 
          densities={system.densities} 
        />
      </div>
    </div>
  );
}

export default App;
