import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Wrench, AlertTriangle, CheckCircle, Clock, Upload, Zap } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const maintenanceRecords = [
  { id: 'M-2001', vehicle: 'MH12AB1234', type: 'Major Service', vendor: 'Tata Motors ASC', date: '2026-05-15', cost: '₹18,500', nextDueKm: '1,50,000', currentKm: '1,24,200', status: 'active' as const, gst: '₹3,330', approved: true },
  { id: 'M-2002', vehicle: 'MH12CD5678', type: 'Brake Replacement', vendor: 'Ashok Leyland ASC', date: '2026-05-20', cost: '₹8,200', nextDueKm: '1,20,000', currentKm: '98,450', status: 'active' as const, gst: '₹1,476', approved: true },
  { id: 'M-2003', vehicle: 'MH12EF9012', type: 'Engine Overhaul', vendor: 'Eicher Service', date: '2026-06-01', cost: '₹45,000', nextDueKm: '2,50,000', currentKm: '2,10,800', status: 'warning' as const, gst: '₹8,100', approved: false },
  { id: 'M-2004', vehicle: 'MH12GH3456', type: 'Oil Change', vendor: 'Local Garage', date: '2026-06-05', cost: '₹2,800', nextDueKm: '85,000', currentKm: '75,300', status: 'active' as const, gst: '₹504', approved: true },
  { id: 'M-2005', vehicle: 'MH12IJ7890', type: 'Clutch Replacement', vendor: 'BharatBenz ASC', date: '2026-06-08', cost: '₹22,000', nextDueKm: '3,50,000', currentKm: '3,02,100', status: 'critical' as const, gst: '₹3,960', approved: false },
];

const upcomingService = [
  { vehicle: 'MH12AB1234', type: 'Minor Service', dueKm: '1,30,000', currentKm: '1,24,200', remaining: '5,800 KM', urgency: 'warning' as const },
  { vehicle: 'MH12MN6789', type: 'Major Service', dueKm: '2,00,000', currentKm: '1,88,900', remaining: '11,100 KM', urgency: 'active' as const },
  { vehicle: 'MH12IJ7890', type: 'Tyre Rotation', dueKm: '3,10,000', currentKm: '3,02,100', remaining: '7,900 KM', urgency: 'warning' as const },
];

type MaintenanceRow = typeof maintenanceRecords[0];

const columns = [
  { key: 'id', label: 'ID', render: (row: MaintenanceRow) => <span className="font-mono text-xs text-white/60">{row.id}</span> },
  { key: 'vehicle', label: 'Vehicle', render: (row: MaintenanceRow) => <span className="font-mono text-xs font-semibold text-white">{row.vehicle}</span> },
  { key: 'type', label: 'Service Type', render: (row: MaintenanceRow) => <span className="font-medium text-white">{row.type}</span> },
  { key: 'vendor', label: 'Vendor', render: (row: MaintenanceRow) => <span className="text-xs text-white/60">{row.vendor}</span> },
  { key: 'date', label: 'Date', render: (row: MaintenanceRow) => <span className="text-xs text-white/60">{row.date}</span> },
  { key: 'cost', label: 'Cost', render: (row: MaintenanceRow) => <span className="font-semibold text-emerald-400">{row.cost}</span> },
  { key: 'gst', label: 'GST', render: (row: MaintenanceRow) => <span className="text-xs text-white/50">{row.gst}</span> },
  { key: 'approved', label: 'Approval', render: (row: MaintenanceRow) => (
    row.approved
      ? <span className="flex items-center gap-1 text-xs text-emerald-400"><CheckCircle className="w-3 h-3" />Approved</span>
      : <span className="flex items-center gap-1 text-xs text-amber-400"><Clock className="w-3 h-3" />Pending</span>
  )},
  { key: 'status', label: 'Status', render: (row: MaintenanceRow) => <StatusBadge status={row.status} /> },
];

export default function Maintenance() {
  const [showScanModal, setShowScanModal] = useState(false);

  return (
    <Layout>
      <PageShell
        title="Maintenance Management"
        subtitle="Service schedules, bill scanning, warranty tracking, and cost analysis"
        actions={
          <>
            <button
              onClick={() => setShowScanModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[hsl(210,90%,55%)]/40 text-[hsl(210,90%,65%)] hover:bg-[hsl(210,90%,55%)]/10 text-sm transition-all duration-200"
            >
              <Zap className="w-4 h-4" />
              AI Scan Bill
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
              <Plus className="w-4 h-4" />
              Add Record
            </button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Cost (Jun)', value: '₹96.5K', color: 'text-blue-400' },
              { label: 'Pending Approval', value: '2', color: 'text-amber-400' },
              { label: 'Services Due', value: '3', color: 'text-red-400' },
              { label: 'Avg Cost/Vehicle', value: '₹3,574', color: 'text-emerald-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
            <h2 className="text-base font-semibold text-white font-heading mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Upcoming Service Due
            </h2>
            <div className="space-y-3">
              {upcomingService.map(s => (
                <div key={s.vehicle} className="flex items-center justify-between p-4 bg-white/4 border border-white/8 rounded-xl hover:border-white/15 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[hsl(210,90%,55%)]/15 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-[hsl(210,90%,65%)]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{s.vehicle}</p>
                      <p className="text-xs text-white/40">{s.type}</p>
                    </div>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="text-xs text-white/40">Due at</p>
                    <p className="text-sm font-semibold text-white">{s.dueKm}</p>
                  </div>
                  <div className="text-center hidden sm:block">
                    <p className="text-xs text-white/40">Current</p>
                    <p className="text-sm font-semibold text-white">{s.currentKm}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/40">Remaining</p>
                    <p className={`text-sm font-bold ${s.urgency === 'warning' ? 'text-amber-400' : 'text-emerald-400'}`}>{s.remaining}</p>
                  </div>
                  <StatusBadge status={s.urgency} label={s.urgency === 'warning' ? 'Due Soon' : 'Scheduled'} />
                </div>
              ))}
            </div>
          </div>

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={maintenanceRecords as unknown as Record<string, unknown>[]} />
        </div>
      </PageShell>

      {showScanModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="AI Maintenance Bill Scanner">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[hsl(215,35%,13%)] border border-white/15 rounded-2xl p-8 max-w-md w-full"
          >
            <h2 className="text-lg font-bold text-white font-heading mb-2">AI Maintenance Bill Scanner</h2>
            <p className="text-sm text-white/50 mb-6">Upload a maintenance bill. AI will extract work description, cost, vendor, and GST.</p>
            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center mb-6 hover:border-[hsl(210,90%,55%)]/50 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-white/30 mx-auto mb-3" />
              <p className="text-sm text-white/50">Drop bill image here or click to upload</p>
            </div>
            <div className="bg-[hsl(210,90%,55%)]/10 border border-[hsl(210,90%,55%)]/20 rounded-lg p-4 mb-6">
              <p className="text-xs text-[hsl(210,90%,65%)] font-semibold mb-2">Extracted Fields</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-white/50">
                <span>Work: <span className="text-white">—</span></span>
                <span>Vendor: <span className="text-white">—</span></span>
                <span>Cost: <span className="text-white">—</span></span>
                <span>GST: <span className="text-white">—</span></span>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowScanModal(false)} className="flex-1 px-4 py-2.5 rounded-lg border border-white/15 text-white/70 hover:text-white text-sm transition-all duration-200">Cancel</button>
              <button className="flex-1 px-4 py-2.5 rounded-lg bg-[hsl(210,90%,55%)] text-white text-sm font-medium hover:bg-[hsl(210,90%,50%)] transition-all duration-200">Scan & Extract</button>
            </div>
          </motion.div>
        </div>
      )}
    </Layout>
  );
}