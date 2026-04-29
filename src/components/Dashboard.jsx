import React from 'react';
import { Activity, Clock, Users, Zap } from 'lucide-react';

export const Dashboard = ({ phase, timer, densities, vehicles }) => {
  const totalVehicles = 
    vehicles.north.length + 
    vehicles.south.length + 
    vehicles.east.length + 
    vehicles.west.length;

  const totalWaiting = 
    densities.north.total + 
    densities.south.total + 
    densities.east.total + 
    densities.west.total;

  let activePhaseText = '';
  if (phase === 0) activePhaseText = 'N/S Green';
  else if (phase === 1) activePhaseText = 'N/S Stopping (Yellow)';
  else if (phase === 2) activePhaseText = 'E/W Preparing (Yellow)';
  else if (phase === 3) activePhaseText = 'E/W Green';
  else if (phase === 4) activePhaseText = 'E/W Stopping (Yellow)';
  else if (phase === 5) activePhaseText = 'N/S Preparing (Yellow)';

  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
      <div className="panel-header">
        <Activity size={24} color="#3b82f6" />
        Live Telemetry
      </div>
      
      <div className="metric-grid">
        <div className="metric-card">
          <div className="metric-label">Active Phase</div>
          <div className="metric-value" style={{ fontSize: '16px', color: '#60a5fa' }}>{activePhaseText}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Phase Timer</div>
          <div className="metric-value" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={16} />
            {(timer / 1000).toFixed(1)}s
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Total Vehicles</div>
          <div className="metric-value">{totalVehicles}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Waiting in Zones</div>
          <div className="metric-value" style={{ color: totalWaiting > 5 ? '#f87171' : '#f8fafc' }}>
            {totalWaiting}
          </div>
        </div>
      </div>
    </div>
  );
};
