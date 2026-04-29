import React from 'react';
import { Car, Bus, Bike, Ambulance } from 'lucide-react';

export const Vehicle = ({ direction, type, position, size, lane = 0 }) => {
  let style = {};
  
  const width = type === 'truck' ? 22 : type === 'ambulance' ? 20 : type === 'bike' ? 10 : 18;
  const length = size;

  const laneOffsetNorth = lane === 0 ? 240 : 280;
  const leftNorth = laneOffsetNorth - (width / 2);

  const laneOffsetSouth = lane === 0 ? 320 : 360;
  const leftSouth = laneOffsetSouth - (width / 2);

  const laneOffsetEast = lane === 0 ? 240 : 280;
  const topEast = laneOffsetEast - (width / 2);

  const laneOffsetWest = lane === 0 ? 320 : 360;
  const topWest = laneOffsetWest - (width / 2);

  if (direction === 'north') {
    style = { top: `${position}px`, left: `${leftNorth}px`, width: `${width}px`, height: `${length}px` };
  } else if (direction === 'south') {
    style = { bottom: `${position}px`, left: `${leftSouth}px`, width: `${width}px`, height: `${length}px` };
  } else if (direction === 'east') {
    style = { right: `${position}px`, top: `${topEast}px`, height: `${width}px`, width: `${length}px` };
  } else if (direction === 'west') {
    style = { left: `${position}px`, top: `${topWest}px`, height: `${width}px`, width: `${length}px` };
  }

  const rotate = direction === 'north' ? 180 : direction === 'south' ? 0 : direction === 'east' ? -90 : 90;

  return (
    <div 
      className={`vehicle ${type} ${type === 'ambulance' ? 'strobe' : ''}`} 
      style={{
        ...style,
        backgroundColor: type === 'truck' ? '#818cf8' : type === 'ambulance' ? '#ef4444' : type === 'bike' ? '#f472b6' : '#38bdf8',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'rgba(255, 255, 255, 0.9)'
      }} 
    >
      <div style={{ transform: `rotate(${rotate}deg)`, display: 'flex' }}>
        {type === 'car' && <Car size={width * 0.8} />}
        {type === 'truck' && <Bus size={width * 0.8} />}
        {type === 'bike' && <Bike size={width * 0.8} />}
        {type === 'ambulance' && <Ambulance size={width * 0.8} />}
      </div>
    </div>
  );
};
