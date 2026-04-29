import React from 'react';
import { TrafficLight } from './TrafficLight';
import { Vehicle } from './Vehicle';
import { Cctv, Car, Bus, Bike } from 'lucide-react';
import '../cctv.css';

export const Intersection = ({ lights, vehicles, densities }) => {
  return (
    <div className="intersection">
      {/* Roads */}
      <div className="road road-v"></div>
      <div className="road road-h"></div>
      <div className="center-box"></div>
      
      {/* Lane Dividers */}
      <div className="solid-divider-v"></div>
      <div className="dashed-divider-v dashed-v-left"></div>
      <div className="dashed-divider-v dashed-v-right"></div>
      
      <div className="solid-divider-h"></div>
      <div className="dashed-divider-h dashed-h-top"></div>
      <div className="dashed-divider-h dashed-h-bottom"></div>
      
      {/* Sensor Zones */}
      <div className={`sensor-zone zone-north ${densities.north > 0 ? 'active' : ''}`}></div>
      <div className={`sensor-zone zone-south ${densities.south > 0 ? 'active' : ''}`}></div>
      <div className={`sensor-zone zone-east ${densities.east > 0 ? 'active' : ''}`}></div>
      <div className={`sensor-zone zone-west ${densities.west > 0 ? 'active' : ''}`}></div>

      {/* CCTV Cameras */}
      <div className="cctv-container cctv-north">
        <Cctv size={16} className="cctv-icon" />
        <div className="cctv-hud">
          <span>N.SCAN [L0:{densities.north.lanes[0]} L1:{densities.north.lanes[1]}]</span>
          <span className="count" style={{fontSize:'10px', fontWeight:'normal'}}>
            <Car size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.north.types.car} &nbsp;
            <Bus size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.north.types.truck} &nbsp;
            <Bike size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.north.types.bike}
          </span>
        </div>
      </div>
      <div className="cctv-container cctv-south">
        <Cctv size={16} className="cctv-icon" />
        <div className="cctv-hud">
          <span>S.SCAN [L0:{densities.south.lanes[0]} L1:{densities.south.lanes[1]}]</span>
          <span className="count" style={{fontSize:'10px', fontWeight:'normal'}}>
            <Car size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.south.types.car} &nbsp;
            <Bus size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.south.types.truck} &nbsp;
            <Bike size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.south.types.bike}
          </span>
        </div>
      </div>
      <div className="cctv-container cctv-east">
        <Cctv size={16} className="cctv-icon" />
        <div className="cctv-hud">
          <span>E.SCAN [L0:{densities.east.lanes[0]} L1:{densities.east.lanes[1]}]</span>
          <span className="count" style={{fontSize:'10px', fontWeight:'normal'}}>
            <Car size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.east.types.car} &nbsp;
            <Bus size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.east.types.truck} &nbsp;
            <Bike size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.east.types.bike}
          </span>
        </div>
      </div>
      <div className="cctv-container cctv-west">
        <Cctv size={16} className="cctv-icon" />
        <div className="cctv-hud">
          <span>W.SCAN [L0:{densities.west.lanes[0]} L1:{densities.west.lanes[1]}]</span>
          <span className="count" style={{fontSize:'10px', fontWeight:'normal'}}>
            <Car size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.west.types.car} &nbsp;
            <Bus size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.west.types.truck} &nbsp;
            <Bike size={10} style={{display:'inline', verticalAlign:'middle'}}/> {densities.west.types.bike}
          </span>
        </div>
      </div>

      {/* Traffic Lights */}
      <TrafficLight direction="north" state={lights.north} />
      <TrafficLight direction="south" state={lights.south} />
      <TrafficLight direction="east" state={lights.east} />
      <TrafficLight direction="west" state={lights.west} />

      {/* Vehicles */}
      {vehicles.north.map(v => <Vehicle key={v.id} {...v} />)}
      {vehicles.south.map(v => <Vehicle key={v.id} {...v} />)}
      {vehicles.east.map(v => <Vehicle key={v.id} {...v} />)}
      {vehicles.west.map(v => <Vehicle key={v.id} {...v} />)}
    </div>
  );
};
