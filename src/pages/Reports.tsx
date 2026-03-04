import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Mail, Calendar, BarChart3, Filter } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';

const monthlyData = [
  { month: 'Jan', fuel: 42000, maintenance: 18000, toll: 8200, revenue: 185000 },
  { month: 'Feb', fuel: 38000, maintenance: 12000, toll: 7400, revenue: 172000 },
  { month: 'Mar', fuel: 45000, maintenance: 25000, toll: 9100, revenue: 198000 },
  { month: 'Apr', fuel: 36000, maintenance: 9000, toll: 6800, revenue: 165000 },
  { month: 'May', fuel: 41000, maintenance: 15000, toll: 8500, revenue: 188000 },
  { month: 'Jun', fuel: 39000, maintenance: 21000, toll: 9200, revenue: 195000 },
];

const vehiclePL = [
  { vehicle: 'MH12AB', revenue: 48000, expense: 18000, pl: 30000 },
  { vehicle: 'MH12CD', revenue: 52000, expense: 22000, pl: 30000 },
  { vehicle: 'MH12EF', revenue: 38000, expense: 28000, pl: 10000 },
  { vehicle: 'MH12GH', revenue: 44000, expense: 16000, pl: 28000 },
  { vehicle: 'MH12KL', revenue: 35000, expense: 14000, pl: 21000 },
];

const reportTypes = [
  { id: 'fuel', label: 'Fuel Report', icon: '⛽', desc: 'KMPL, cost, vehicle-wise analysis' },
  { id: 'maintenance', label: 'Maintenance Report', icon: '🔧', desc: 'Service history, cost breakdown' },
  { id: 'tyre', label: 'Tyre CPKM Report', icon: '⭕', desc: 'Cost per KM, lifecycle analysis' },
  { id: 'trip', label: 'Trip P&L Report', icon: '🚛', desc: 'Revenue, expense, net profit' },
  { id: 'driver', label: 'Driver Performance', icon: '👤', desc: 'Ratings, trips, compliance' },
  { id: 'document', label: 'Document Expiry', icon: '📄', desc: 'All expiry dates summary' },
];

export default function Reports() {
  const [dateFrom, setDateFrom] = useState('2026-06-01');
  const [dateTo, setDateTo] = useState('2026-06-30');

  return (
    <Layout>
      <PageShell
        title="Reports & Analytics"
        subtitle="Generate, export, and schedule automated reports"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-white/70 hover:text-white hover:border-white/30 text-sm transition-all duration-200">
            <Mail className="w-4 h-4" />
            Schedule Email Report
          </button>
        }
      >
        <div className="space-y-6">
          <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-5">
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="block text-xs text-white/50 mb-1.5" htmlFor="date-from">From Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    id="date-from"
                    type="date"
                    value={dateFrom}
                    onChange={e => setDateFrom(e.target.value)}
                    className="w-full bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs text-white/50 mb-1.5" htmlFor="date-to">To Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    id="date-to"
                    type="date"
                    value={dateTo}
                    onChange={e => setDateTo(e.target.value)}
                    className="w-full bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs text-white/50 mb-1.5" htmlFor="vehicle-filter">Vehicle</label>
                <select
                  id="vehicle-filter"
                  className="w-full bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                >
                  <option value="">All Vehicles</option>
                  <option>MH12AB1234</option>
                  <option>MH12CD5678</option>
                  <option>MH12EF9012</option>
                </select>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[hsl(210,90%,55%)] text-white text-sm font-medium hover:bg-[hsl(210,90%,50%)] transition-all duration-200 hover:scale-105 whitespace-nowrap">
                <Filter className="w-4 h-4" />
                Apply Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {reportTypes.map(r => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-5 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
              >
                <div className="text-2xl mb-3">{r.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-1">{r.label}</h3>
                <p className="text-xs text-white/40 mb-4">{r.desc}</p>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 text-xs text-[hsl(210,90%,65%)] hover:text-[hsl(210,90%,75%)] transition-colors">
                    <Download className="w-3 h-3" />
                    Excel
                  </button>
                  <button className="flex items-center gap-1 text-xs text-white/40 hover:text-white/60 transition-colors">
                    <FileText className="w-3 h-3" />
                    PDF
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
              <h2 className="text-base font-semibold text-white font-heading mb-4">Monthly Cost Breakdown</h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthlyData} barSize={16}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={{ background: 'hsl(215,35%,13%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', fontSize: '11px' }} formatter={(v: number) => [`₹${v.toLocaleString()}`, '']} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }} />
                  <Bar dataKey="fuel" name="Fuel" fill="hsl(210,90%,55%)" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="maintenance" name="Maintenance" fill="hsl(30,90%,55%)" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="toll" name="Toll" fill="hsl(270,70%,60%)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
              <h2 className="text-base font-semibold text-white font-heading mb-4">Vehicle P&L Analysis</h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={vehiclePL} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="vehicle" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={{ background: 'hsl(215,35%,13%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', fontSize: '11px' }} formatter={(v: number) => [`₹${v.toLocaleString()}`, '']} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }} />
                  <Bar dataKey="revenue" name="Revenue" fill="hsl(150,70%,50%)" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="expense" name="Expense" fill="hsl(0,70%,55%)" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="pl" name="Net P/L" fill="hsl(210,90%,55%)" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}