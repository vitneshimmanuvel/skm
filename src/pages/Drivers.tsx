import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Phone, Shield, AlertTriangle } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const drivers = [
  { id: 'D001', name: 'Ramesh Kumar', empNo: 'EMP-101', license: 'MH1220180012345', licenseExpiry: '2027-04-15', phone: '+91 98765 43210', vehicle: 'MH12AB1234', status: 'active' as const, trips: 142, rating: '4.8' },
  { id: 'D002', name: 'Suresh Patil', empNo: 'EMP-102', license: 'MH1220190023456', licenseExpiry: '2026-08-20', phone: '+91 98765 43211', vehicle: 'MH12CD5678', status: 'active' as const, trips: 98, rating: '4.6' },
  { id: 'D003', name: 'Vijay Singh', empNo: 'EMP-103', license: 'MH1220170034567', licenseExpiry: '2026-07-05', phone: '+91 98765 43212', vehicle: 'MH12EF9012', status: 'warning' as const, trips: 215, rating: '4.4' },
  { id: 'D004', name: 'Anil Sharma', empNo: 'EMP-104', license: 'MH1220200045678', licenseExpiry: '2028-01-30', phone: '+91 98765 43213', vehicle: 'MH12GH3456', status: 'inactive' as const, trips: 67, rating: '4.7' },
  { id: 'D005', name: 'Mohan Yadav', empNo: 'EMP-105', license: 'MH1220160056789', licenseExpiry: '2026-06-10', phone: '+91 98765 43214', vehicle: 'MH12IJ7890', status: 'critical' as const, trips: 310, rating: '4.2' },
  { id: 'D006', name: 'Deepak Nair', empNo: 'EMP-106', license: 'MH1220210067890', licenseExpiry: '2029-03-22', phone: '+91 98765 43215', vehicle: 'MH12KL2345', status: 'active' as const, trips: 45, rating: '4.9' },
  { id: 'D007', name: 'Sanjay Gupta', empNo: 'EMP-107', license: 'MH1220180078901', licenseExpiry: '2027-09-18', phone: '+91 98765 43216', vehicle: 'MH12MN6789', status: 'active' as const, trips: 178, rating: '4.5' },
];

type DriverRow = typeof drivers[0];

const columns = [
  { key: 'empNo', label: 'Emp No.', render: (row: DriverRow) => <span className="font-mono text-xs text-white/60">{row.empNo}</span> },
  { key: 'name', label: 'Driver Name', render: (row: DriverRow) => <span className="font-semibold text-white">{row.name}</span> },
  { key: 'license', label: 'License No.', render: (row: DriverRow) => <span className="font-mono text-xs">{row.license}</span> },
  { key: 'licenseExpiry', label: 'DL Expiry', render: (row: DriverRow) => {
    const isNear = new Date(row.licenseExpiry) < new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
    return <span className={`text-xs ${isNear ? 'text-amber-400 font-semibold' : 'text-white/60'}`}>{row.licenseExpiry}</span>;
  }},
  { key: 'vehicle', label: 'Vehicle', render: (row: DriverRow) => <span className="font-mono text-xs text-[hsl(210,90%,65%)]">{row.vehicle}</span> },
  { key: 'trips', label: 'Total Trips', render: (row: DriverRow) => <span className="font-semibold text-white">{row.trips}</span> },
  { key: 'rating', label: 'Rating', render: (row: DriverRow) => (
    <span className="text-amber-400 font-semibold text-sm">★ {row.rating}</span>
  )},
  { key: 'status', label: 'Status', render: (row: DriverRow) => <StatusBadge status={row.status} /> },
];

export default function Drivers() {
  const [search, setSearch] = useState('');
  const filtered = drivers.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.empNo.toLowerCase().includes(search.toLowerCase()) ||
    d.license.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <PageShell
        title="Driver Management"
        subtitle="Track drivers, licenses, performance, and compliance"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
            <Plus className="w-4 h-4" />
            Add Driver
          </button>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Drivers', value: '23', color: 'text-blue-400' },
              { label: 'On Duty', value: '8', color: 'text-emerald-400' },
              { label: 'DL Expiry Soon', value: '3', color: 'text-amber-400' },
              { label: 'Avg Rating', value: '4.6★', color: 'text-yellow-400' },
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
                placeholder="Search by name, employee number, or license..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-[hsl(215,35%,13%)] border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                aria-label="Search drivers"
              />
            </div>
          </div>

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={filtered as unknown as Record<string, unknown>[]} emptyMessage="No drivers match your search." />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
              <h2 className="text-base font-semibold text-white font-heading mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                License Expiry Alerts
              </h2>
              <div className="space-y-3">
                {drivers.filter(d => new Date(d.licenseExpiry) < new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)).map(d => (
                  <div key={d.id} className="flex items-center justify-between p-3 bg-amber-500/8 border border-amber-500/20 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-white">{d.name}</p>
                      <p className="text-xs text-white/40">{d.license}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-amber-400">{d.licenseExpiry}</p>
                      <p className="text-xs text-white/40">Expiry date</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
              <h2 className="text-base font-semibold text-white font-heading mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-400" />
                Top Performers
              </h2>
              <div className="space-y-3">
                {[...drivers].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating)).slice(0, 4).map((d, i) => (
                  <div key={d.id} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[hsl(210,90%,55%)]/20 flex items-center justify-center text-xs font-bold text-[hsl(210,90%,65%)]">{i + 1}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">{d.name}</p>
                      <p className="text-xs text-white/40">{d.trips} trips completed</p>
                    </div>
                    <span className="text-amber-400 font-bold text-sm">★ {d.rating}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}