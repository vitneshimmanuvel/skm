import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Upload, Zap, TrendingDown, Search } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const fuelEntries = [
  { id: 'F-1001', vehicle: 'MH12AB1234', driver: 'Ramesh Kumar', date: '2026-06-10', kmBefore: '1,23,800', kmAfter: '1,24,200', litres: '48.5', cost: '₹4,365', kmpl: '8.2', billStatus: 'approved' as const },
  { id: 'F-1002', vehicle: 'MH12CD5678', driver: 'Suresh Patil', date: '2026-06-10', kmBefore: '97,900', kmAfter: '98,450', litres: '62.0', cost: '₹5,580', kmpl: '8.9', billStatus: 'approved' as const },
  { id: 'F-1003', vehicle: 'MH12EF9012', driver: 'Vijay Singh', date: '2026-06-09', kmBefore: '2,10,200', kmAfter: '2,10,800', litres: '75.0', cost: '₹6,750', kmpl: '8.0', billStatus: 'pending' as const },
  { id: 'F-1004', vehicle: 'MH12GH3456', driver: 'Anil Sharma', date: '2026-06-09', kmBefore: '74,800', kmAfter: '75,300', litres: '55.5', cost: '₹4,995', kmpl: '9.0', billStatus: 'approved' as const },
  { id: 'F-1005', vehicle: 'MH12KL2345', driver: 'Deepak Nair', date: '2026-06-08', kmBefore: '55,100', kmAfter: '55,600', litres: '58.0', cost: '₹5,220', kmpl: '8.6', billStatus: 'pending' as const },
  { id: 'F-1006', vehicle: 'MH12MN6789', driver: 'Sanjay Gupta', date: '2026-06-08', kmBefore: '1,88,400', kmAfter: '1,88,900', litres: '52.0', cost: '₹4,680', kmpl: '9.6', billStatus: 'approved' as const },
];

const kmplTrend = [
  { date: 'Jun 1', kmpl: 8.4 }, { date: 'Jun 2', kmpl: 8.1 }, { date: 'Jun 3', kmpl: 8.7 },
  { date: 'Jun 4', kmpl: 9.0 }, { date: 'Jun 5', kmpl: 8.3 }, { date: 'Jun 6', kmpl: 8.8 },
  { date: 'Jun 7', kmpl: 8.5 }, { date: 'Jun 8', kmpl: 9.1 }, { date: 'Jun 9', kmpl: 8.6 }, { date: 'Jun 10', kmpl: 8.9 },
];

const vehicleKmpl = [
  { vehicle: 'MH12AB', kmpl: 8.2 }, { vehicle: 'MH12CD', kmpl: 8.9 }, { vehicle: 'MH12EF', kmpl: 8.0 },
  { vehicle: 'MH12GH', kmpl: 9.0 }, { vehicle: 'MH12KL', kmpl: 8.6 }, { vehicle: 'MH12MN', kmpl: 9.6 },
];

type FuelRow = typeof fuelEntries[0];

const columns = [
  { key: 'id', label: 'Entry ID', render: (row: FuelRow) => <span className="font-mono text-xs text-white/60">{row.id}</span> },
  { key: 'vehicle', label: 'Vehicle', render: (row: FuelRow) => <span className="font-mono text-xs font-semibold text-white">{row.vehicle}</span> },
  { key: 'driver', label: 'Driver' },
  { key: 'date', label: 'Date', render: (row: FuelRow) => <span className="text-xs text-white/60">{row.date}</span> },
  { key: 'litres', label: 'Litres', render: (row: FuelRow) => <span className="font-semibold text-white">{row.litres} L</span> },
  { key: 'cost', label: 'Cost', render: (row: FuelRow) => <span className="font-semibold text-emerald-400">{row.cost}</span> },
  { key: 'kmpl', label: 'KMPL', render: (row: FuelRow) => (
    <span className={`font-bold text-sm ${parseFloat(row.kmpl) >= 9 ? 'text-emerald-400' : parseFloat(row.kmpl) < 8.5 ? 'text-amber-400' : 'text-white'}`}>
      {row.kmpl}
    </span>
  )},
  { key: 'billStatus', label: 'Bill', render: (row: FuelRow) => <StatusBadge status={row.billStatus} /> },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[hsl(215,35%,13%)] border border-white/10 rounded-lg p-3 shadow-xl">
        <p className="text-xs text-white/50 mb-1">{label}</p>
        <p className="text-sm font-semibold text-[hsl(210,90%,65%)]">KMPL: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function Fuel() {
  const [search, setSearch] = useState('');
  const [showAiModal, setShowAiModal] = useState(false);

  const filtered = fuelEntries.filter(f =>
    f.vehicle.toLowerCase().includes(search.toLowerCase()) ||
    f.driver.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <PageShell
        title="Fuel Management"
        subtitle="AI-powered fuel tracking, KMPL analysis, and bill scanning"
        actions={
          <>
            <button
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[hsl(210,90%,55%)]/40 text-[hsl(210,90%,65%)] hover:bg-[hsl(210,90%,55%)]/10 text-sm transition-all duration-200"
            >
              <Zap className="w-4 h-4" />
              AI Scan Bill
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
              <Plus className="w-4 h-4" />
              Add Entry
            </button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Fuel (Jun)', value: '3,512 L', color: 'text-blue-400' },
              { label: 'Total Cost (Jun)', value: '₹3.16L', color: 'text-emerald-400' },
              { label: 'Avg KMPL', value: '8.73', color: 'text-amber-400' },
              { label: 'Anomalies', value: '2', color: 'text-red-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
              <h2 className="text-base font-semibold text-white font-heading mb-4">Daily KMPL Trend</h2>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={kmplTrend}>
                  <defs>
                    <linearGradient id="kmplGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(210,90%,55%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(210,90%,55%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[7.5, 9.5]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="kmpl" stroke="hsl(210,90%,55%)" strokeWidth={2} fill="url(#kmplGrad)" dot={{ fill: 'hsl(210,90%,55%)', r: 3 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
              <h2 className="text-base font-semibold text-white font-heading mb-4">Vehicle-wise KMPL</h2>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={vehicleKmpl} barSize={24}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="vehicle" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[7, 10]} />
                  <Tooltip contentStyle={{ background: 'hsl(215,35%,13%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', fontSize: '12px' }} />
                  <Bar dataKey="kmpl" fill="hsl(210,90%,55%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="search"
              placeholder="Search fuel entries..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[hsl(215,35%,13%)] border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
              aria-label="Search fuel entries"
            />
          </div>

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={filtered as unknown as Record<string, unknown>[]} />
        </div>
      </PageShell>

      {showAiModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="AI Bill Scanner">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[hsl(215,35%,13%)] border border-white/15 rounded-2xl p-8 max-w-md w-full"
          >
            <h2 className="text-lg font-bold text-white font-heading mb-2">AI Bill Scanner</h2>
            <p className="text-sm text-white/50 mb-6">Upload a fuel bill photo. AI will auto-extract KM reading, date, litres, and cost.</p>
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center mb-6 hover:border-[hsl(210,90%,55%)]/50 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-white/30 mx-auto mb-3" />
              <p className="text-sm text-white/50">Drop bill image here or click to upload</p>
              <p className="text-xs text-white/30 mt-1">JPG, PNG, PDF supported</p>
            </div>
            <div className="bg-[hsl(210,90%,55%)]/10 border border-[hsl(210,90%,55%)]/20 rounded-lg p-4 mb-6">
              <p className="text-xs text-[hsl(210,90%,65%)] font-semibold mb-1">AI Extraction Preview</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-white/50">
                <span>KM Reading: <span className="text-white">—</span></span>
                <span>Date: <span className="text-white">—</span></span>
                <span>Litres: <span className="text-white">—</span></span>
                <span>Amount: <span className="text-white">—</span></span>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowAiModal(false)} className="flex-1 px-4 py-2.5 rounded-lg border border-white/15 text-white/70 hover:text-white text-sm transition-all duration-200">Cancel</button>
              <button className="flex-1 px-4 py-2.5 rounded-lg bg-[hsl(210,90%,55%)] text-white text-sm font-medium hover:bg-[hsl(210,90%,50%)] transition-all duration-200">Scan & Extract</button>
            </div>
          </motion.div>
        </div>
      )}
    </Layout>
  );
}