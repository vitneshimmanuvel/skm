import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Download, Upload, FileText, AlertTriangle } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const vehicles = [
  { id: 'V001', number: 'MH12AB1234', model: 'Tata Prima 4928.S', driver: 'Ramesh Kumar', gpsId: 'GPS-001', fastagId: 'FT-1001', insurance: '2026-08-15', fc: '2026-12-01', status: 'active' as const, kmReading: '1,24,200' },
  { id: 'V002', number: 'MH12CD5678', model: 'Ashok Leyland 3518', driver: 'Suresh Patil', gpsId: 'GPS-002', fastagId: 'FT-1002', insurance: '2026-07-10', fc: '2026-09-20', status: 'active' as const, kmReading: '98,450' },
  { id: 'V003', number: 'MH12EF9012', model: 'Eicher Pro 6031', driver: 'Vijay Singh', gpsId: 'GPS-003', fastagId: 'FT-1003', insurance: '2026-06-28', fc: '2027-01-15', status: 'warning' as const, kmReading: '2,10,800' },
  { id: 'V004', number: 'MH12GH3456', model: 'Tata LPT 3118', driver: 'Anil Sharma', gpsId: 'GPS-004', fastagId: 'FT-1004', insurance: '2027-02-14', fc: '2026-11-30', status: 'inactive' as const, kmReading: '75,300' },
  { id: 'V005', number: 'MH12IJ7890', model: 'BharatBenz 3523R', driver: 'Mohan Yadav', gpsId: 'GPS-005', fastagId: 'FT-1005', insurance: '2026-05-01', fc: '2026-08-10', status: 'critical' as const, kmReading: '3,02,100' },
  { id: 'V006', number: 'MH12KL2345', model: 'Volvo FH 440', driver: 'Deepak Nair', gpsId: 'GPS-006', fastagId: 'FT-1006', insurance: '2027-03-22', fc: '2027-04-05', status: 'active' as const, kmReading: '55,600' },
  { id: 'V007', number: 'MH12MN6789', model: 'Tata Prima 4928.S', driver: 'Sanjay Gupta', gpsId: 'GPS-007', fastagId: 'FT-1007', insurance: '2026-10-18', fc: '2026-12-28', status: 'active' as const, kmReading: '1,88,900' },
  { id: 'V008', number: 'MH12OP0123', model: 'Ashok Leyland 4923', driver: 'Ravi Verma', gpsId: 'GPS-008', fastagId: 'FT-1008', insurance: '2026-09-05', fc: '2027-02-20', status: 'active' as const, kmReading: '1,42,700' },
];

type VehicleRow = typeof vehicles[0];

const columns = [
  { key: 'number', label: 'Vehicle No.', render: (row: VehicleRow) => <span className="font-semibold text-white font-mono text-xs">{row.number}</span> },
  { key: 'model', label: 'Model' },
  { key: 'driver', label: 'Assigned Driver' },
  { key: 'kmReading', label: 'KM Reading', render: (row: VehicleRow) => <span className="font-mono text-xs">{row.kmReading}</span> },
  { key: 'insurance', label: 'Insurance Expiry', render: (row: VehicleRow) => {
    const isNear = new Date(row.insurance) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    return <span className={`text-xs ${isNear ? 'text-amber-400 font-semibold' : 'text-white/60'}`}>{row.insurance}</span>;
  }},
  { key: 'fc', label: 'FC Expiry', render: (row: VehicleRow) => <span className="text-xs text-white/60">{row.fc}</span> },
  { key: 'status', label: 'Status', render: (row: VehicleRow) => <StatusBadge status={row.status} /> },
  { key: 'actions', label: '', render: (_row: VehicleRow) => (
    <div className="flex items-center gap-2">
      <button className="text-xs text-[hsl(210,90%,65%)] hover:text-[hsl(210,90%,75%)] transition-colors">View</button>
      <button className="text-xs text-white/30 hover:text-white/60 transition-colors">Edit</button>
    </div>
  )},
];

export default function Vehicles() {
  const [search, setSearch] = useState('');
  const filtered = vehicles.filter(v =>
    v.number.toLowerCase().includes(search.toLowerCase()) ||
    v.model.toLowerCase().includes(search.toLowerCase()) ||
    v.driver.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <PageShell
        title="Vehicle Management"
        subtitle="Manage fleet vehicles, documents, and compliance"
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-white/70 hover:text-white hover:border-white/30 text-sm transition-all duration-200">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
              <Plus className="w-4 h-4" />
              Add Vehicle
            </button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Fleet', value: '27', color: 'text-blue-400' },
              { label: 'Active', value: '18', color: 'text-emerald-400' },
              { label: 'Expiry Alerts', value: '5', color: 'text-amber-400' },
              { label: 'Critical', value: '2', color: 'text-red-400' },
            ].map(item => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4"
              >
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="search"
                placeholder="Search by vehicle number, model, or driver..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-[hsl(215,35%,13%)] border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                aria-label="Search vehicles"
              />
            </div>
            <select className="bg-[hsl(215,35%,13%)] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white/70 focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200">
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={filtered as unknown as Record<string, unknown>[]} emptyMessage="No vehicles match your search." />

          <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
            <h2 className="text-base font-semibold text-white font-heading mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Document Expiry Tracker
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8">
                    {['Vehicle', 'RC', 'Insurance', 'FC', 'Permit', 'PUC', 'Road Tax'].map(h => (
                      <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vehicles.slice(0, 5).map(v => (
                    <tr key={v.id} className="border-b border-white/5 hover:bg-white/4 transition-colors">
                      <td className="px-3 py-2.5 font-mono text-xs text-white font-semibold">{v.number}</td>
                      <td className="px-3 py-2.5"><span className="text-xs text-emerald-400">Valid</span></td>
                      <td className="px-3 py-2.5"><StatusBadge status={v.status === 'critical' ? 'expired' : v.status === 'warning' ? 'warning' : 'active'} label={v.insurance} /></td>
                      <td className="px-3 py-2.5"><span className="text-xs text-white/60">{v.fc}</span></td>
                      <td className="px-3 py-2.5"><span className="text-xs text-emerald-400">Valid</span></td>
                      <td className="px-3 py-2.5"><span className="text-xs text-emerald-400">Valid</span></td>
                      <td className="px-3 py-2.5"><span className="text-xs text-white/60">2027-01-01</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}