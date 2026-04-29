import React from 'react';

export const TrafficLight = ({ direction, state }) => {
  // Hang N/S lights horizontally over the road, E/W lights vertically
  const isHorizontal = direction === 'north' || direction === 'south';
  
  return (
    <div className={`traffic-light-container light-${direction} ${isHorizontal ? 'horizontal' : 'vertical'}`}>
      <div className={`bulb ${state === 'red' ? 'red' : ''}`}></div>
      <div className={`bulb ${state === 'yellow' ? 'yellow' : ''}`}></div>
      <div className={`bulb ${state === 'green' ? 'green' : ''}`}></div>
    </div>
  );
};
