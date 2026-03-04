import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Route, Upload, TrendingUp, TrendingDown } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const trips = [
  { id: 'T-1042', vehicle: 'MH12AB1234', driver: 'Ramesh Kumar', from: 'Mumbai', to: 'Pune', date: '2026-06-10', distance: '148 km', fuel: '18.0 L', fuelCost: '₹1,620', expenses: '₹2,100', revenue: '₹8,500', pl: '₹6,400', status: 'active' as const },
  { id: 'T-1041', vehicle: 'MH12CD5678', driver: 'Suresh Patil', from: 'Pune', to: 'Nashik', date: '2026-06-10', distance: '212 km', fuel: '24.0 L', fuelCost: '₹2,160', expenses: '₹2,800', revenue: '₹11,200', pl: '₹8,400', status: 'active' as const },
  { id: 'T-1040', vehicle: 'MH12EF9012', driver: 'Vijay Singh', from: 'Mumbai', to: 'Nagpur', date: '2026-06-09', distance: '840 km', fuel: '105.0 L', fuelCost: '₹9,450', expenses: '₹12,000', revenue: '₹38,000', pl: '₹26,000', status: 'inactive' as const },
  { id: 'T-1039', vehicle: 'MH12GH3456', driver: 'Anil Sharma', from: 'Nashik', to: 'Aurangabad', date: '2026-06-09', distance: '185 km', fuel: '22.0 L', fuelCost: '₹1,980', expenses: '₹2,500', revenue: '₹9,800', pl: '₹7,300', status: 'inactive' as const },
  { id: 'T-1038', vehicle: 'MH12KL2345', driver: 'Deepak Nair', from: 'Mumbai', to: 'Goa', date: '2026-06-08', distance: '590 km', fuel: '68.0 L', fuelCost: '₹6,120', expenses: '₹8,200', revenue: '₹28,000', pl: '₹19,800', status: 'inactive' as const },
  { id: 'T-1037', vehicle: 'MH12MN6789', driver: 'Sanjay Gupta', from: 'Pune', to: 'Hyderabad', date: '2026-06-07', distance: '560 km', fuel: '58.0 L', fuelCost: '₹5,220', expenses: '₹7,100', revenue: '₹25,000', pl: '₹17,900', status: 'inactive' as const },
];

type TripRow = typeof trips[0];

const columns = [
  { key: 'id', label: 'Trip ID', render: (row: TripRow) => <span className="font-mono text-xs text-white/60">{row.id}</span> },
  { key: 'vehicle', label: 'Vehicle', render: (row: TripRow) => <span className="font-mono text-xs font-semibold text-white">{row.vehicle}</span> },
  { key: 'driver', label: 'Driver' },
  { key: 'route', label: 'Route', render: (row: TripRow) => <span className="text-xs text-white/70">{row.from} → {row.to}</span> },
  { key: 'distance', label: 'Distance', render: (row: TripRow) => <span className="font-semibold text-white">{row.distance}</span> },
  { key: 'expenses', label: 'Expenses', render: (row: TripRow) => <span className="text-red-400 font-semibold">{row.expenses}</span> },
  { key: 'revenue', label: 'Revenue', render: (row: TripRow) => <span className="text-emerald-400 font-semibold">{row.revenue}</span> },
  { key: 'pl', label: 'P/L', render: (row: TripRow) => (
    <span className="flex items-center gap-1 font-bold text-emerald-400">
      <TrendingUp className="w-3 h-3" />
      {row.pl}
    </span>
  )},
  { key: 'status', label: 'Status', render: (row: TripRow) => <StatusBadge status={row.status} label={row.status === 'active' ? 'Live' : 'Completed'} /> },
];

export default function Trips() {
  return (
    <Layout>
      <PageShell
        title="Trip Management"
        subtitle="Track trips, expenses, revenue, and per-vehicle P&L"
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-white/70 hover:text-white hover:border-white/30 text-sm transition-all duration-200">
              <Upload className="w-4 h-4" />
              Upload Trip Sheet
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
              <Plus className="w-4 h-4" />
              New Trip
            </button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Trips (Jun)', value: '42', color: 'text-blue-400' },
              { label: 'Total Revenue', value: '₹1.2L', color: 'text-emerald-400' },
              { label: 'Total Expenses', value: '₹34.7K', color: 'text-red-400' },
              { label: 'Net P/L', value: '₹85.3K', color: 'text-emerald-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {trips.filter(t => t.status === 'active').map(t => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/8 border border-emerald-500/20 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-white/60">{t.id}</span>
                  <StatusBadge status="active" label="Live" />
                </div>
                <p className="text-sm font-bold text-white">{t.vehicle}</p>
                <p className="text-xs text-white/50 mb-2">{t.driver}</p>
                <div className="flex items-center gap-1 text-xs text-white/60">
                  <Route className="w-3 h-3" />
                  {t.from} → {t.to}
                </div>
              </motion.div>
            ))}
          </div>

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={trips as unknown as Record<string, unknown>[]} />
        </div>
      </PageShell>
    </Layout>
  );
}