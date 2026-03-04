import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Fuel, Thermometer, Clock, Activity } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';

const liveVehicles = [
  { id: 'V001', number: 'MH12AB1234', driver: 'Ramesh Kumar', location: 'Pune-Mumbai Expressway, KM 42', speed: '72 km/h', fuel: '68%', temp: '82°C', idle: '0 min', status: 'active' as const, lat: 18.52, lng: 73.85 },
  { id: 'V002', number: 'MH12CD5678', driver: 'Suresh Patil', location: 'NH-60, Near Nashik', speed: '58 km/h', fuel: '45%', temp: '79°C', idle: '0 min', status: 'active' as const, lat: 19.99, lng: 73.78 },
  { id: 'V003', number: 'MH12EF9012', driver: 'Vijay Singh', location: 'Nagpur Bypass, KM 12', speed: '0 km/h', fuel: '22%', temp: '45°C', idle: '18 min', status: 'warning' as const, lat: 21.14, lng: 79.08 },
  { id: 'V004', number: 'MH12KL2345', driver: 'Deepak Nair', location: 'Mumbai Port Trust Area', speed: '12 km/h', fuel: '81%', temp: '76°C', idle: '5 min', status: 'active' as const, lat: 18.93, lng: 72.83 },
  { id: 'V005', number: 'MH12MN6789', driver: 'Sanjay Gupta', location: 'Aurangabad Industrial Zone', speed: '0 km/h', fuel: '55%', temp: '38°C', idle: '42 min', status: 'inactive' as const, lat: 19.87, lng: 75.34 },
];

export default function GPS() {
  const [selected, setSelected] = useState(liveVehicles[0]);

  return (
    <Layout>
      <PageShell
        title="GPS Live Tracking"
        subtitle="Real-time vehicle locations, fuel sensors, and telemetry data"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'On Road', value: '8', color: 'text-emerald-400' },
              { label: 'Idle > 15 min', value: '3', color: 'text-amber-400' },
              { label: 'Low Fuel', value: '2', color: 'text-red-400' },
              { label: 'Avg Speed', value: '54 km/h', color: 'text-blue-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
                <h2 className="text-base font-semibold text-white font-heading">Live Map View</h2>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  Live
                </span>
              </div>
              <div className="relative bg-[hsl(215,35%,10%)] h-80 flex items-center justify-center">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                  }} />
                </div>
                {liveVehicles.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setSelected(v)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${selected.id === v.id ? 'scale-125 z-10' : 'hover:scale-110'}`}
                    style={{ left: `${15 + i * 17}%`, top: `${25 + (i % 3) * 20}%` }}
                    aria-label={`Select vehicle ${v.number}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                      v.status === 'active' ? 'bg-emerald-500' :
                      v.status === 'warning' ? 'bg-amber-500' : 'bg-gray-500'
                    }`}>
                      <Navigation className="w-4 h-4 text-white" />
                    </div>
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className="text-[9px] text-white/60 bg-black/40 px-1 rounded">{v.number.slice(-4)}</span>
                    </div>
                  </button>
                ))}
                <div className="absolute bottom-4 left-4 text-xs text-white/30">
                  Map integration requires GPS API connection
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-white font-heading">Selected Vehicle</h2>
                  <StatusBadge status={selected.status} />
                </div>
                <p className="text-base font-bold text-white font-mono mb-1">{selected.number}</p>
                <p className="text-xs text-white/50 mb-4">{selected.driver}</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/30 flex-shrink-0" />
                    <span className="text-xs text-white/60">{selected.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-white/30 flex-shrink-0" />
                    <span className="text-xs text-white/60">Speed: <span className="text-white font-semibold">{selected.speed}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-white/30 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-white/60">Fuel</span>
                        <span className="text-xs font-semibold text-white">{selected.fuel}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${parseInt(selected.fuel) < 30 ? 'bg-red-500' : parseInt(selected.fuel) < 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: selected.fuel }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-white/30 flex-shrink-0" />
                    <span className="text-xs text-white/60">Engine Temp: <span className="text-white font-semibold">{selected.temp}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white/30 flex-shrink-0" />
                    <span className="text-xs text-white/60">Idle Time: <span className="text-white font-semibold">{selected.idle}</span></span>
                  </div>
                </div>
              </div>

              <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-5">
                <h2 className="text-sm font-semibold text-white font-heading mb-3">All Vehicles</h2>
                <div className="space-y-2">
                  {liveVehicles.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setSelected(v)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-lg transition-all duration-200 text-left ${
                        selected.id === v.id ? 'bg-[hsl(210,90%,55%)]/15 border border-[hsl(210,90%,55%)]/30' : 'hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-white font-mono">{v.number}</p>
                        <p className="text-[10px] text-white/40">{v.driver}</p>
                      </div>
                      <StatusBadge status={v.status} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}