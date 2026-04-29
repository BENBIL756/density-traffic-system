import { useState, useEffect, useRef, useCallback } from 'react';

const CONFIG = {
  intersectionSize: 600,
  centerSize: 160,
  stopLine: 220, // where cars must stop
  fps: 30, // simulation frames per second
  defaultSpeed: 3,
  standardGreenDuration: 8000,
  standardYellowDuration: 2000,
  baseSpawnRate: 0.03, // Chance per frame to spawn a car
};

// Phases:
// 0: N/S Green, E/W Red
// 1: N/S Yellow (stopping), E/W Red
// 2: N/S Red, E/W Yellow (preparing)
// 3: N/S Red, E/W Green
// 4: N/S Red, E/W Yellow (stopping)
// 5: N/S Yellow (preparing), E/W Red
const getLightStates = (phase) => {
  return {
    north: phase === 0 ? 'green' : (phase === 1 || phase === 5) ? 'yellow' : 'red',
    south: phase === 0 ? 'green' : (phase === 1 || phase === 5) ? 'yellow' : 'red',
    east: phase === 3 ? 'green' : (phase === 2 || phase === 4) ? 'yellow' : 'red',
    west: phase === 3 ? 'green' : (phase === 2 || phase === 4) ? 'yellow' : 'red',
  };
};

export function useTrafficSystem() {
  const [isRunning, setIsRunning] = useState(true);
  const [mode, setMode] = useState('smart'); // 'smart' or 'standard'
  const [spawnMultiplier, setSpawnMultiplier] = useState(1);
  
  const [phase, setPhase] = useState(0);
  const [lights, setLights] = useState(getLightStates(0));
  const [vehicles, setVehicles] = useState({ north: [], south: [], east: [], west: [] });
  const initialDensities = {
    north: { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
    south: { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
    east:  { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
    west:  { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
  };
  const [densities, setDensities] = useState(initialDensities);
  const [timer, setTimer] = useState(CONFIG.standardGreenDuration);

  const phaseRef = useRef(phase);
  const timerRef = useRef(CONFIG.standardGreenDuration);
  const vehiclesRef = useRef({ north: [], south: [], east: [], west: [] });
  const idCounter = useRef(0);
  const modeRef = useRef(mode);

  // Sync refs
  useEffect(() => { modeRef.current = mode; }, [mode]);
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  const toggleRunning = () => setIsRunning(r => !r);
  
  const changeMode = (newMode) => {
    setMode(newMode);
    // reset timer logic if needed
  };

  const clearVehicles = () => {
    vehiclesRef.current = { north: [], south: [], east: [], west: [] };
    setVehicles(vehiclesRef.current);
    setDensities(initialDensities);
  };

  const spawnVehicle = useCallback((direction, type = 'car', lane = 0) => {
    const size = type === 'truck' ? 48 : type === 'ambulance' ? 36 : type === 'bike' ? 24 : 32;
    const speed = type === 'truck' ? CONFIG.defaultSpeed * 0.8 : 
                  type === 'ambulance' ? CONFIG.defaultSpeed * 1.5 : 
                  type === 'bike' ? CONFIG.defaultSpeed * 1.2 : CONFIG.defaultSpeed;
    const newVehicle = {
      id: idCounter.current++,
      direction,
      type,
      lane,
      position: -50, // start slightly off screen
      size,
      speed,
    };
    vehiclesRef.current[direction].push(newVehicle);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    let lastTime = performance.now();
    let animationFrameId;

    const loop = (time) => {
      const delta = time - lastTime;
      if (delta < 1000 / CONFIG.fps) {
        animationFrameId = requestAnimationFrame(loop);
        return;
      }
      lastTime = time;

      // 1. Spawning Logic
      const currentSpawnRate = CONFIG.baseSpawnRate * spawnMultiplier;
      ['north', 'south', 'east', 'west'].forEach(dir => {
        if (Math.random() < currentSpawnRate) {
          const rand = Math.random();
          const type = rand < 0.1 ? 'truck' : rand < 0.3 ? 'bike' : 'car';
          
          const arr = vehiclesRef.current[dir];
          const lane = Math.random() > 0.5 ? 0 : 1;
          const vehiclesInLane = arr.filter(v => v.lane === lane);
          
          // Only spawn if enough gap at the start of that lane
          if (vehiclesInLane.length === 0 || vehiclesInLane[vehiclesInLane.length-1].position > 50) {
            spawnVehicle(dir, type, lane);
          }
        }
      });

      // 2. Movement & Collision Logic
      const currentLights = getLightStates(phaseRef.current);
      const newDensities = {
        north: { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
        south: { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
        east:  { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
        west:  { total: 0, lanes: [0, 0], types: { car: 0, truck: 0, bike: 0, ambulance: 0 } },
      };

      ['north', 'south', 'east', 'west'].forEach(dir => {
        const arr = vehiclesRef.current[dir];
        for (let i = 0; i < arr.length; i++) {
          const v = arr[i];
          const isRedOrYellow = currentLights[dir] !== 'green';
          let maxPosition = 650; // default off screen
          const stopPosition = CONFIG.stopLine - v.size;

          // Stop at stop line if light is not green
          if (isRedOrYellow && v.position <= stopPosition) {
            maxPosition = stopPosition;
          }

          // Stop behind previous vehicle in the same lane
          let prev = null;
          for (let j = i - 1; j >= 0; j--) {
            if (arr[j].lane === v.lane) {
              prev = arr[j];
              break;
            }
          }
          if (prev) {
            maxPosition = Math.min(maxPosition, prev.position - v.size - 10);
          }

          if (v.position + v.speed <= maxPosition) {
            v.position += v.speed;
          } else {
            v.position = maxPosition;
          }

          // Calculate density (strictly bounded to the visual 0 to 220 box)
          if (v.position >= 0 && v.position <= stopPosition) {
            newDensities[dir].total++;
            newDensities[dir].lanes[v.lane]++;
            newDensities[dir].types[v.type]++;
          }
        }

        // Remove off-screen vehicles
        vehiclesRef.current[dir] = arr.filter(v => v.position < 650);
      });

      // Check for approaching ambulances
      let activeEmergencyDir = null;
      ['north', 'south', 'east', 'west'].forEach(dir => {
        if (vehiclesRef.current[dir].some(v => v.type === 'ambulance' && v.position > -50 && v.position < 350)) {
          activeEmergencyDir = dir;
        }
      });

      // 3. Traffic Light Logic
      let nextTimer = timerRef.current - delta;
      
      // If currently holding an emergency green, make sure it stays green
      if (activeEmergencyDir) {
        const targetPhase = (activeEmergencyDir === 'north' || activeEmergencyDir === 'south') ? 0 : 3;
        if (phaseRef.current !== targetPhase) {
           phaseRef.current = targetPhase;
           setPhase(targetPhase);
           setLights(getLightStates(targetPhase));
           nextTimer = 3000;
        } else {
           nextTimer = Math.max(nextTimer, 1000);
        }
      }

      if (nextTimer <= 0) {
        let nextPhase = (phaseRef.current + 1) % 6;
        let nextDuration = 0;

        if (activeEmergencyDir) {
          const targetPhase = (activeEmergencyDir === 'north' || activeEmergencyDir === 'south') ? 0 : 3;
          if (nextPhase === targetPhase) {
            nextDuration = 3000;
          } else {
            nextDuration = 500;
          }
        } else if (nextPhase === 1 || nextPhase === 4) {
          // Yellow light (stopping)
          nextDuration = CONFIG.standardYellowDuration;
        } else if (nextPhase === 2 || nextPhase === 5) {
          // Yellow light (preparing to go)
          nextDuration = 1500; // 1.5 seconds
        } else {
          // Green light
          if (modeRef.current === 'smart') {
            // Density-based timing
            const nsDensity = newDensities.north.total + newDensities.south.total;
            const ewDensity = newDensities.east.total + newDensities.west.total;
            
            // If going to N/S Green
            if (nextPhase === 0) {
              nextDuration = 4000 + (nsDensity * 1500); // Base 4s + 1.5s per waiting car
            } 
            // If going to E/W Green
            else {
              nextDuration = 4000 + (ewDensity * 1500);
            }
            
            // Cap duration
            nextDuration = Math.min(Math.max(nextDuration, 4000), 15000);
          } else {
            // Standard timing
            nextDuration = CONFIG.standardGreenDuration;
          }
        }

        phaseRef.current = nextPhase;
        timerRef.current = nextDuration;
        setPhase(nextPhase);
        setLights(getLightStates(nextPhase));
      } else {
        timerRef.current = nextTimer;
      }

      setTimer(timerRef.current);
      setDensities(newDensities);
      // Force render by copying
      setVehicles({
        north: [...vehiclesRef.current.north],
        south: [...vehiclesRef.current.south],
        east: [...vehiclesRef.current.east],
        west: [...vehiclesRef.current.west]
      });

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isRunning, spawnMultiplier, spawnVehicle]);

  const triggerAmbulance = useCallback(() => {
    const directions = ['north', 'south', 'east', 'west'];
    const dir = directions[Math.floor(Math.random() * directions.length)];
    const lane = Math.random() > 0.5 ? 0 : 1;
    spawnVehicle(dir, 'ambulance', lane);
  }, [spawnVehicle]);

  return {
    isRunning, toggleRunning,
    mode, changeMode,
    spawnMultiplier, setSpawnMultiplier,
    phase, lights, vehicles, densities, timer,
    clearVehicles, triggerAmbulance
  };
}
