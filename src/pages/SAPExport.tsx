import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Download, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';

const exportModules = [
  { id: 'fuel', label: 'Fuel Expenses', desc: 'All fuel entries with vehicle, driver, cost, KMPL', records: 142, lastExport: '2026-06-01', status: 'success' as const },
  { id: 'maintenance', label: 'Maintenance Costs', desc: 'Service records with vendor, GST, approval status', records: 38, lastExport: '2026-06-01', status: 'success' as const },
  { id: 'toll', label: 'Toll Expenses', desc: 'FASTag toll transactions per vehicle', records: 215, lastExport: '2026-05-31', status: 'pending' as const },
  { id: 'trips', label: 'Trip P&L Summary', desc: 'Revenue, expenses, net profit per trip', records: 42, lastExport: '2026-06-01', status: 'success' as const },
  { id: 'tyre', label: 'Tyre Costs', desc: 'Tyre purchase, replacement, CPKM data', records: 24, lastExport: '2026-05-28', status: 'pending' as const },
  { id: 'pl', label: 'Vehicle P&L Report', desc: 'Monthly P&L summary per vehicle', records: 27, lastExport: '2026-06-01', status: 'success' as const },
];

const statusConfig = {
  success: { icon: CheckCircle, color: 'text-emerald-400', label: 'Exported' },
  pending: { icon: Clock, color: 'text-amber-400', label: 'Pending' },
  error: { icon: AlertCircle, color: 'text-red-400', label: 'Error' },
};

export default function SAPExport() {
  const [exporting, setExporting] = useState<string | null>(null);

  const handleExport = (id: string) => {
    setExporting(id);
    setTimeout(() => setExporting(null), 2000);
  };

  return (
    <Layout>
      <PageShell
        title="SAP Export"
        subtitle="Export fleet data in SAP-compatible Excel format for accounting integration"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
            <Download className="w-4 h-4" />
            Export All Modules
          </button>
        }
      >
        <div className="space-y-6">
          <div className="bg-[hsl(210,90%,55%)]/10 border border-[hsl(210,90%,55%)]/20 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <FileSpreadsheet className="w-5 h-5 text-[hsl(210,90%,65%)] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white mb-1">SAP Integration Format</p>
                <p className="text-xs text-white/50">All exports are generated in SAP-compatible Excel (.xlsx) format with proper cost center codes, GL accounts, and posting dates. Connect your SAP system to enable direct API push.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {exportModules.map(mod => {
              const StatusIcon = statusConfig[mod.status].icon;
              const isExporting = exporting === mod.id;
              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-5 hover:border-white/20 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[hsl(210,90%,55%)]/15 flex items-center justify-center">
                      <FileSpreadsheet className="w-5 h-5 text-[hsl(210,90%,65%)]" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs ${statusConfig[mod.status].color}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      {statusConfig[mod.status].label}
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1">{mod.label}</h3>
                  <p className="text-xs text-white/40 mb-3">{mod.desc}</p>
                  <div className="flex items-center justify-between text-xs text-white/30 mb-4">
                    <span>{mod.records} records</span>
                    <span>Last: {mod.lastExport}</span>
                  </div>
                  <button
                    onClick={() => handleExport(mod.id)}
                    disabled={isExporting}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[hsl(210,90%,55%)]/15 hover:bg-[hsl(210,90%,55%)]/25 text-[hsl(210,90%,65%)] text-xs font-medium transition-all duration-200 disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {isExporting ? 'Generating...' : 'Export Excel'}
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
            <h2 className="text-base font-semibold text-white font-heading mb-4">Export History</h2>
            <div className="space-y-2">
              {[
                { module: 'Fuel Expenses', date: '2026-06-01 09:30', records: 142, by: 'Super Admin', format: 'SAP Excel' },
                { module: 'Trip P&L Summary', date: '2026-06-01 09:28', records: 42, by: 'Accounts', format: 'SAP Excel' },
                { module: 'Maintenance Costs', date: '2026-06-01 09:25', records: 38, by: 'Accounts', format: 'SAP Excel' },
                { module: 'Vehicle P&L Report', date: '2026-06-01 09:20', records: 27, by: 'Super Admin', format: 'SAP Excel' },
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-white">{h.module}</p>
                    <p className="text-xs text-white/30">{h.date} · by {h.by}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40">{h.records} records</span>
                    <span className="text-xs text-emerald-400 font-medium">{h.format}</span>
                    <button className="text-xs text-[hsl(210,90%,65%)] hover:text-[hsl(210,90%,75%)] transition-colors">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}