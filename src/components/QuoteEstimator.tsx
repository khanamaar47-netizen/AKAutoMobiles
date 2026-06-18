import React, { useState } from 'react';
import { PenTool as Tool, Check, Clock, ShieldAlert, Sparkles } from 'lucide-react';

interface QuoteEstimatorProps {
  onBookSpecialPackage: (packageId: string) => void;
}

export default function QuoteEstimator({ onBookSpecialPackage }: QuoteEstimatorProps) {
  const [vehicleType, setVehicleType] = useState<'scooter' | 'commuter' | 'cruiser' | 'sports'>('scooter');
  const [services, setServices] = useState<{ [key: string]: boolean }>({
    oil: true,
    brakes: false,
    general: true,
    chain: false,
    electrical: false,
    spark: false,
  });

  const costMultiplier = {
    scooter: 1.0,
    commuter: 1.1,
    cruiser: 1.4,
    sports: 1.6,
  };

  const ITEMS = [
    { id: 'general', name: 'General Service & Wash Labor', basePrice: 400, desc: 'Tuning, washing, tire checks, lubricating' },
    { id: 'oil', name: 'Premium Synthetic Engine Oil', basePrice: 450, desc: 'High-grade 10W-30 viscosity lubrication' },
    { id: 'brakes', name: 'Brake Pads & Caliper Overhaul', basePrice: 350, desc: 'Anti-lock friction pad check & grease' },
    { id: 'chain', name: 'O-Ring Chain Clean & Lubrication', basePrice: 150, desc: 'Precision chain adjustment & heavy tension clean' },
    { id: 'electrical', name: 'Electrical Diagnostics & Relay Checks', basePrice: 300, desc: 'Wiring harness, battery health trace, starter relay' },
    { id: 'spark', name: 'Power Ignition Spark Plug replacement', basePrice: 160, desc: 'High-combustion spark electrodes replacement' },
  ];

  const handleToggle = (id: string) => {
    setServices(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Calculate live cost
  let totalCost = 0;
  let estimatedHours = 0;
  ITEMS.forEach(item => {
    if (services[item.id]) {
      totalCost += Math.round(item.basePrice * costMultiplier[vehicleType]);
      estimatedHours += item.id === 'general' ? 2 : item.id === 'chain' ? 0.5 : 1;
    }
  });

  return (
    <div className="bg-surface border border-outline p-6 rounded-sm shadow-lg max-w-4xl mx-auto my-12" id="estimator">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 bg-secondary/10 text-secondary border border-secondary/25 px-3 py-1 rounded-full mb-3">
          <Sparkles className="w-4 h-4" />
          <span className="font-label-bold text-label-sm uppercase tracking-wider">Live Quotation Estimator</span>
        </div>
        <h3 className="font-headline-lg text-headline-lg text-primary font-bold">Interactive Service Cost Estimator</h3>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto mt-2">
          Pick your vehicle class and choose different issues. Get a live realistic estimate for HSR layout workshop services instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Parameter Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Vehicle Type Choice */}
          <div>
            <label className="block font-label-bold text-label-bold text-primary mb-3 uppercase tracking-wider text-xs">
              1. Select Two-Wheeler Type:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'scooter', label: 'Scooter / Scooty', icon: '🛵' },
                { id: 'commuter', label: 'Commuter Bike', icon: '🏍️' },
                { id: 'cruiser', label: 'Tourer / Bullet', icon: '🦁' },
                { id: 'sports', label: 'Sports Bike', icon: '🚀' },
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVehicleType(opt.id as any)}
                  className={`p-3 rounded-sm border font-label-bold text-label-sm text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    vehicleType === opt.id
                      ? 'border-secondary bg-secondary/10 text-secondary'
                      : 'border-outline hover:border-secondary/40 text-on-surface-variant bg-surface-container'
                  }`}
                >
                  <span className="text-2xl">{opt.icon}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Faults List */}
          <div>
            <label className="block font-label-bold text-label-bold text-primary mb-3 uppercase tracking-wider text-xs">
              2. Select Required Services / Issues:
            </label>
            <div className="space-y-2">
              {ITEMS.map(item => {
                const itemPrice = Math.round(item.basePrice * costMultiplier[vehicleType]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    className={`w-full p-4 rounded-sm border flex items-center justify-between transition-all text-left cursor-pointer ${
                      services[item.id]
                        ? 'bg-surface-container-high border-secondary shadow-md'
                        : 'bg-surface-container/40 border-outline hover:border-secondary/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-sm border flex items-center justify-center ${
                        services[item.id] ? 'bg-secondary border-secondary text-black' : 'border-outline'
                      }`}>
                        {services[item.id] && <Check className="w-3.5 h-3.5 stroke-[3] text-black" />}
                      </div>
                      <div>
                        <p className="font-label-bold text-label-bold text-primary">{item.name}</p>
                        <p className="text-xs text-on-surface-variant line-clamp-1">{item.desc}</p>
                      </div>
                    </div>
                    <span className="font-headline-md text-headline-md text-secondary font-bold">
                      ₹{itemPrice}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Quote Summary Sheet */}
        <div className="lg:col-span-5">
          <div className="bg-surface-container border border-secondary rounded-sm p-6 space-y-6 gold-shadow sticky top-24">
            <div className="text-center pb-4 border-b border-outline">
              <span className="material-symbols-outlined text-[48px] text-secondary mb-2">fact_check</span>
              <h3 className="font-headline-md text-headline-md text-primary font-bold">Estimate Summary</h3>
              <p className="font-label-bold text-label-sm text-on-surface-variant uppercase tracking-wide">AK Automobiles Service Center</p>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-label-sm text-on-surface-variant font-semibold">
                <span>Vehicle multiplier:</span>
                <span className="font-mono text-secondary bg-secondary/10 px-2 py-0.5 rounded-sm">x{costMultiplier[vehicleType]} ({vehicleType.toUpperCase()})</span>
              </div>
              <div className="flex justify-between items-center text-label-sm text-on-surface-variant font-semibold">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-secondary" />
                  Estimated workshop duration:
                </span>
                <span className="text-primary font-bold">{estimatedHours} Hours</span>
              </div>
              <div className="flex justify-between items-center text-label-sm text-on-surface-variant font-semibold">
                <span>Taxes &amp; lubricants:</span>
                <span className="text-green-400 font-bold">Included in estimate</span>
              </div>
            </div>

            <div className="border-t border-outline pt-4 flex flex-col gap-1 text-center">
              <span className="text-label-sm uppercase font-bold text-on-surface-variant">TOTAL ESTIMATED QUOTE</span>
              <span className="font-headline-xl text-headline-xl text-primary font-black">₹{totalCost || 0}</span>
            </div>

            <div className="p-3 bg-secondary/5 rounded-sm border border-secondary/20 flex gap-2">
              <ShieldAlert className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Prices correspond to <strong>HSR Layout</strong> flagship rates. Genuine parts prices are transparent. No extra/hidden charges.
              </p>
            </div>

            {/* Book service for this quote */}
            <button
              onClick={() => onBookSpecialPackage('custom')}
              disabled={totalCost === 0}
              className="w-full bg-secondary text-black py-4 rounded-sm font-label-bold text-label-bold text-center block gold-shadow disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer font-bold uppercase tracking-wider"
            >
              BOOK FOR THIS ESTIMATED RATE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
