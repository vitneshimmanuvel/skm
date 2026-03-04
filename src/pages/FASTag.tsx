import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, AlertTriangle, Plus, RefreshCw } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const fastagData = [
  { id: 'FT-1001', vehicle: 'MH12AB1234', fastagId: 'ICICI-FT-001', balance: '₹1,850', lastRecharge: '2026-06-01', lastToll: '2026-06-10', monthlyToll: '₹4,200', status: 'active' as const },
  { id: 'FT-1002', vehicle: 'MH12CD5678', fastagId: 'HDFC-FT-002', balance: '₹320', lastRecharge: '2026-05-28', lastToll: '2026-06-09', monthlyToll: '₹5,800', status: 'warning' as const },
  { id: 'FT-1003', vehicle: 'MH12EF9012', fastagId: 'SBI-FT-003', balance: '₹2,400', lastRecharge: '2026-06-05', lastToll: '2026-06-10', monthlyToll: '₹6,100', status: 'active' as const },
  { id: 'FT-1004', vehicle: 'MH12GH3456', fastagId: 'AXIS-FT-004', balance: '₹180', lastRecharge: '2026-05-20', lastToll: '2026-06-08', monthlyToll: '₹3,400', status: 'critical' as const },
  { id: 'FT-1005', vehicle: 'MH12IJ7890', fastagId: 'ICICI-FT-005', balance: '₹3,100', lastRecharge: '2026-06-08', lastToll: '2026-06-10', monthlyToll: '₹7,200', status: 'active' as const },
  { id: 'FT-1006', vehicle: 'MH12KL2345', fastagId: 'HDFC-FT-006', balance: '₹950', lastRecharge: '2026-06-03', lastToll: '2026-06-09', monthlyToll: '₹2,800', status: 'active' as const },
];

type FasTagRow = typeof fastagData[0];

const columns = [
  { key: 'fastagId', label: 'FASTag ID', render: (row: FasTagRow) => <span className="font-mono text-xs text-white/70">{row.fastagId}</span> },
  { key: 'vehicle', label: 'Vehicle', render: (row: FasTagRow) => <span className="font-mono text-xs font-semibold text-white">{row.vehicle}</span> },
  { key: 'balance', label: 'Balance', render: (row: FasTagRow) => {
    const val = parseInt(row.balance.replace(/[₹,]/g, ''));
    return <span className={`font-bold text-sm ${val < 300 ? 'text-red-400' : val < 600 ? 'text-amber-400' : 'text-emerald-400'}`}>{row.balance}</span>;
  }},
  { key: 'lastRecharge', label: 'Last Recharge', render: (row: FasTagRow) => <span className="text-xs text-white/60">{row.lastRecharge}</span> },
  { key: 'lastToll', label: 'Last Toll', render: (row: FasTagRow) => <span className="text-xs text-white/60">{row.lastToll}</span> },
  { key: 'monthlyToll', label: 'Monthly Toll', render: (row: FasTagRow) => <span className="font-semibold text-white">{row.monthlyToll}</span> },
  { key: 'status', label: 'Status', render: (row: FasTagRow) => <StatusBadge status={row.status} /> },
  { key: 'actions', label: '', render: (_row: FasTagRow) => (
    <button className="flex items-center gap-1 text-xs text-[hsl(210,90%,65%)] hover:text-[hsl(210,90%,75%)] transition-colors">
      <RefreshCw className="w-3 h-3" />
      Recharge
    </button>
  )},
];

export default function FASTag() {
  const lowBalance = fastagData.filter(f => parseInt(f.balance.replace(/[₹,]/g, '')) < 500);

  return (
    <Layout>
      <PageShell
        title="FASTag Management"
        subtitle="Monitor balances, toll expenses, and recharge alerts"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
            <Plus className="w-4 h-4" />
            Add FASTag
          </button>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total FASTags', value: '27', color: 'text-blue-400' },
              { label: 'Total Balance', value: '₹12.4K', color: 'text-emerald-400' },
              { label: 'Low Balance', value: '3', color: 'text-amber-400' },
              { label: 'Monthly Toll', value: '₹29.5K', color: 'text-purple-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          {lowBalance.length > 0 && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-semibold text-amber-300">Low Balance Alert — {lowBalance.length} vehicles</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {lowBalance.map(f => (
                  <div key={f.id} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{f.vehicle}</p>
                      <p className="text-xs text-white/40">{f.fastagId}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-red-400">{f.balance}</p>
                      <button className="text-xs text-[hsl(210,90%,65%)] hover:underline">Recharge</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={fastagData as unknown as Record<string, unknown>[]} />
        </div>
      </PageShell>
    </Layout>
  );
}