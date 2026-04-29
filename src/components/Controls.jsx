import React from 'react';
import { Play, Pause, RefreshCw, Settings, BrainCircuit, Timer, Siren } from 'lucide-react';

export const Controls = ({ 
  isRunning, toggleRunning, 
  mode, changeMode, 
  spawnMultiplier, setSpawnMultiplier,
  clearVehicles,
  triggerAmbulance
}) => {
  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      <div className="panel-header">
        <Settings size={24} color="#10b981" />
        System Controls
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <button 
          className={`button ${isRunning ? 'active' : ''}`} 
          onClick={toggleRunning}
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
          {isRunning ? 'Pause Simulation' : 'Start Simulation'}
        </button>

        <button 
          className="button" 
          onClick={triggerAmbulance} 
          style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)', color: '#ef4444' }}
        >
          <Siren size={18} />
          Dispatch Ambulance
        </button>

        <button className="button" onClick={clearVehicles} style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }}>
          <RefreshCw size={18} />
          Clear Traffic
        </button>
        
        <div style={{ marginTop: '8px' }}>
          <div className="metric-label" style={{ marginBottom: '8px' }}>Traffic Density (Spawn Rate)</div>
          <input 
            type="range" 
            min="0" max="3" step="0.1" 
            value={spawnMultiplier} 
            onChange={(e) => setSpawnMultiplier(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: '#3b82f6' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
            <span>Low</span>
            <span>Normal</span>
            <span>High</span>
          </div>
        </div>

        <div style={{ marginTop: '8px' }}>
          <div className="metric-label" style={{ marginBottom: '8px' }}>Operating Mode</div>
          <div className="mode-toggle">
            <div 
              className={`mode-btn ${mode === 'standard' ? 'active' : ''}`}
              onClick={() => changeMode('standard')}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <Timer size={14} /> Fixed Timer
              </div>
            </div>
            <div 
              className={`mode-btn ${mode === 'smart' ? 'active' : ''}`}
              onClick={() => changeMode('smart')}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <BrainCircuit size={14} color={mode === 'smart' ? '#10b981' : undefined} /> Smart AI
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
