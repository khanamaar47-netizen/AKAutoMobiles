import React, { useState } from 'react';
import { Compass, Navigation2, CheckCircle2, RotateCcw, Map } from 'lucide-react';

export default function InteractiveMap() {
  const [mapLayer, setMapLayer] = useState<'default' | 'satellite' | 'terrain'>('default');
  const [showLocation, setShowLocation] = useState(true);
  const [routed, setRouted] = useState(false);

  const hsrAddress = "13 Hosur road, Service Rd, next to Bommanahalli, HSR Layout, Bengaluru, Karnataka 560068";

  return (
    <div className="bg-surface border border-outline p-1 rounded-sm shadow-xl overflow-hidden relative group">
      {/* Simulation Controls HUD */}
      <div className="absolute top-4 left-4 z-40 bg-surface/95 text-primary p-3 rounded-sm border border-secondary/25 shadow-lg text-xs space-y-2 max-w-[200px]">
        <p className="font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
          Workshop Radar Active
        </p>
        <p className="text-on-surface-variant text-[11px]">Sector 6, outer service road, next to Bommanahalli junction.</p>
        <div className="flex gap-1.5 pt-1">
          <button 
            onClick={() => setVehiclePosition()}
            className="bg-zinc-800 hover:bg-zinc-700 text-white transition-all px-2.5 py-1 text-[10px] rounded-sm font-bold uppercase cursor-pointer"
          >
            Center Pin
          </button>
          <button
            onClick={() => setServicesRoute()}
            className="bg-secondary text-black hover:bg-secondary/90 transition-all px-2.5 py-1 text-[10px] rounded-sm font-bold cursor-pointer"
          >
            {routed ? "Reset" : "Track Route"}
          </button>
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-surface p-3 rounded-sm shadow-md border border-secondary/20 z-40">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">LIVE RADAR STATUS</span>
        </div>
      </div>

      {/* Styled Blueprint/Industrial Map Container */}
      <div className="w-full h-[420px] bg-[#0c0c0c] relative overflow-hidden flex items-center justify-center select-none">
        {/* Radar grids */}
        <div className="absolute inset-0 sophisticated-grid opacity-20"></div>

        {/* Central Map Circles */}
        <div className="absolute w-[350px] h-[350px] border border-dashed border-zinc-800 rounded-full animate-spin-slow"></div>
        <div className="absolute w-[200px] h-[200px] border border-zinc-800/80 rounded-full"></div>
        <div className="absolute w-[100px] h-[100px] border border-zinc-800/60 rounded-full"></div>

        {/* Simulated Road Lines representing Hosur highway and service road */}
        <svg className="absolute inset-0 w-full h-full stroke-zinc-800 fill-none" xmlns="http://www.w3.org/2000/svg">
          {/* Silkboard Flyover / Hosur Main road */}
          <path d="M 0,150 L 500,280 L 1000,410" stroke="#1c1c1e" strokeWidth="18" />
          <path d="M 0,150 L 500,280 L 1000,410" stroke="#D4AF37" strokeWidth="2" strokeDasharray="8,6" opacity="0.3" />
          {/* Service road parallel */}
          <path d="M 0,185 L 500,315 L 1000,445" stroke="#18181b" strokeWidth="8" />
          {/* HSR Interior Roads */}
          <path d="M 450,0 Q 480,150 500,280 Q 520,380 550,500" stroke="#1c1c1e" strokeWidth="6" />
          <path d="M 300,100 L 480,150" stroke="#18181b" strokeWidth="6" />
          {/* Sector 3 Crossing */}
          <path d="M 200,200 L 700,350" stroke="#1c1c1e" strokeWidth="6" />

          {/* User Route path */}
          {routed && (
            <path 
              d="M 150,80 L 300,100 L 485,152 L 498,280" 
              stroke="#D4AF37" 
              strokeWidth="4" 
              strokeDasharray="5,4" 
              className="animate-dash"
              id="route-trace"
            />
          )}
        </svg>

        {/* Simulated Map Pins */}
        {/* User Location pin */}
        {routed && (
          <div className="absolute top-[80px] left-[150px] transform -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
            <span className="px-2 py-1 bg-zinc-900 border border-outline text-[10px] text-white rounded-sm font-bold shadow-md whitespace-nowrap mb-1">
              Your Current Location
            </span>
            <div className="relative">
              <span className="absolute -inset-2 rounded-full bg-blue-500/30 animate-ping"></span>
              <Compass className="w-6 h-6 text-blue-400 fill-blue-500" />
            </div>
          </div>
        )}

        {/* AK Automobiles Main Pin */}
        <div className="absolute top-[280px] left-[500px] transform -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
          <div className="bg-secondary text-black shadow-xl px-3 py-1.5 rounded-sm font-label-bold text-xs flex items-center gap-1.5 whitespace-nowrap mb-1 hover:scale-105 transition-all font-bold">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping inline-block"></span>
            <strong>AK Automobiles (Workshop)</strong>
          </div>
          <div className="relative">
            <span className="absolute -inset-4 rounded-full bg-secondary/30 animate-pulse"></span>
            <Navigation2 className="w-8 h-8 text-secondary fill-secondary transform rotate-[135deg]" />
          </div>
        </div>

        {/* Outer label landmarks */}
        <div className="absolute top-[130px] right-[100px] text-[10px] font-bold text-zinc-600 tracking-wider">
          HSR LAYOUT SECTOR 3
        </div>
        <div className="absolute bottom-[80px] left-[80px] text-[10px] font-bold text-zinc-600 tracking-wider">
          TO SILKBOARD JUNCTION
        </div>
        <div className="absolute bottom-[30px] right-[250px] text-[10px] font-bold text-zinc-600 tracking-wider">
          BOMMANAHALLI SERVICE RD
        </div>

        {/* Watermark Logo */}
        <div className="absolute bottom-4 left-4 opacity-10 text-zinc-800 font-bold text-xs tracking-wider">
          AK AUTOMOBILES MAP SYSTEM v2.0
        </div>
      </div>

      {/* Layer selector bar */}
      <div className="bg-surface-container px-4 py-3 flex justify-between items-center text-xs border-t border-outline">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-secondary" />
          <span className="text-on-surface-variant font-semibold">Mock layer: {mapLayer.toUpperCase()} view</span>
        </div>
        <div className="flex gap-1">
          {['default', 'satellite', 'terrain'].map(type => (
            <button
              key={type}
              onClick={() => setMapLayer(type as any)}
              className={`px-3 py-1 rounded-sm border font-bold uppercase text-[10px] transition-all cursor-pointer ${
                mapLayer === type 
                  ? 'bg-secondary border-secondary text-black' 
                  : 'bg-surface border-outline text-on-surface-variant hover:border-secondary/30'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  function setVehiclePosition() {
    // Zoom and highlight center animations can be done via local notification or simple alert
    alert("Map reset: Centers back to AK Automobiles Workshop situated on outer service road, Hosur highway, Bengaluru.");
  }

  function setServicesRoute() {
    setRouted(prev => !prev);
  }
}
