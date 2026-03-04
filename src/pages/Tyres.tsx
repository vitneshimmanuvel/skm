import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Circle, BarChart2 } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const tyreRecords = [
  { id: 'TY-001', vehicle: 'MH12AB1234', tyreNo: 'MRF-2024-001', position: 'Front LHS', size: '295/80 R22.5', changeDate: '2025-08-10', changeKm: '1,00,000', currentKm: '1,24,200', mileage: '24,200', cost: '₹18,500', cpkm: '₹0.76', status: 'active' as const },
  { id: 'TY-002', vehicle: 'MH12AB1234', tyreNo: 'MRF-2024-002', position: 'Front RHS', size: '295/80 R22.5', changeDate: '2025-08-10', changeKm: '1,00,000', currentKm: '1,24,200', mileage: '24,200', cost: '₹18,500', cpkm: '₹0.76', status: 'active' as const },
  { id: 'TY-003', vehicle: 'MH12AB1234', tyreNo: 'CEAT-2024-003', position: 'Axle LHS Inner', size: '295/80 R22.5', changeDate: '2025-08-10', changeKm: '1,00,000', currentKm: '1,24,200', mileage: '24,200', cost: '₹16,800', cpkm: '₹0.69', status: 'active' as const },
  { id: 'TY-004', vehicle: 'MH12EF9012', tyreNo: 'APOLLO-2023-010', position: 'Front LHS', size: '295/80 R22.5', changeDate: '2024-06-01', changeKm: '1,80,000', currentKm: '2,10,800', mileage: '30,800', cost: '₹17,200', cpkm: '₹0.56', status: 'warning' as const },
  { id: 'TY-005', vehicle: 'MH12IJ7890', tyreNo: 'BRIDGESTONE-2022-020', position: 'Axle RHS Outer', size: '295/80 R22.5', changeDate: '2023-01-15', changeKm: '2,50,000', currentKm: '3,02,100', mileage: '52,100', cost: '₹19,000', cpkm: '₹0.36', status: 'critical' as const },
  { id: 'TY-006', vehicle: 'MH12CD5678', tyreNo: 'MRF-2025-030', position: 'Dummy', size: '295/80 R22.5', changeDate: '2026-01-20', changeKm: '80,000', currentKm: '98,450', mileage: '18,450', cost: '₹18,500', cpkm: '₹1.00', status: 'active' as const },
];

const tyrePositions = ['Front LHS', 'Front RHS', 'Axle LHS Inner', 'Axle LHS Outer', 'Axle RHS Inner', 'Axle RHS Outer', 'Dummy'];

type TyreRow = typeof tyreRecords[0];

const columns = [
  { key: 'id', label: 'ID', render: (row: TyreRow) => <span className="font-mono text-xs text-white/60">{row.id}</span> },
  { key: 'vehicle', label: 'Vehicle', render: (row: TyreRow) => <span className="font-mono text-xs font-semibold text-white">{row.vehicle}</span> },
  { key: 'tyreNo', label: 'Tyre No.', render: (row: TyreRow) => <span className="font-mono text-xs">{row.tyreNo}</span> },
  { key: 'position', label: 'Position', render: (row: TyreRow) => <span className="text-xs text-white/70">{row.position}</span> },
  { key: 'size', label: 'Size', render: (row: TyreRow) => <span className="font-mono text-xs text-white/60">{row.size}</span> },
  { key: 'mileage', label: 'Mileage', render: (row: TyreRow) => <span className="font-semibold text-white">{row.mileage} KM</span> },
  { key: 'cost', label: 'Cost', render: (row: TyreRow) => <span className="text-emerald-400 font-semibold">{row.cost}</span> },
  { key: 'cpkm', label: 'CPKM', render: (row: TyreRow) => (
    <span className={`font-bold text-sm ${parseFloat(row.cpkm.replace('₹', '')) < 0.5 ? 'text-emerald-400' : parseFloat(row.cpkm.replace('₹', '')) > 0.8 ? 'text-red-400' : 'text-amber-400'}`}>
      {row.cpkm}
    </span>
  )},
  { key: 'status', label: 'Status', render: (row: TyreRow) => <StatusBadge status={row.status} /> },
];

export default function Tyres() {
  const [selectedVehicle, setSelectedVehicle] = useState('MH12AB1234');

  const vehicleTyres = tyreRecords.filter(t => t.vehicle === selectedVehicle);
  const positionMap = Object.fromEntries(vehicleTyres.map(t => [t.position, t]));

  return (
    <Layout>
      <PageShell
        title="Tyre Management"
        subtitle="Tyre lifecycle tracking, CPKM analysis, and position mapping"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
            <Plus className="w-4 h-4" />
            Add Tyre Entry
          </button>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Tyres Tracked', value: '162', color: 'text-blue-400' },
              { label: 'Avg CPKM', value: '₹0.69', color: 'text-emerald-400' },
              { label: 'Replacement Due', value: '4', color: 'text-amber-400' },
              { label: 'Critical Wear', value: '2', color: 'text-red-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-white font-heading flex items-center gap-2">
                <Circle className="w-4 h-4 text-[hsl(210,90%,65%)]" />
                Tyre Position Map
              </h2>
              <select
                value={selectedVehicle}
                onChange={e => setSelectedVehicle(e.target.value)}
                className="bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                aria-label="Select vehicle"
              >
                {['MH12AB1234', 'MH12CD5678', 'MH12EF9012', 'MH12IJ7890'].map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div className="relative bg-[hsl(215,35%,10%)] rounded-xl p-8 border border-white/5">
              <div className="max-w-sm mx-auto">
                <div className="bg-white/5 rounded-xl h-32 flex items-center justify-center mb-4 border border-white/10">
                  <span className="text-white/30 text-sm">Vehicle Body — {selectedVehicle}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {['Front LHS', 'Front RHS', 'Axle LHS Inner', 'Axle RHS Inner', 'Axle LHS Outer', 'Axle RHS Outer'].map(pos => {
                    const tyre = positionMap[pos];
                    return (
                      <div key={pos} className={`p-3 rounded-lg border text-center ${
                        tyre
                          ? tyre.status === 'critical' ? 'bg-red-500/10 border-red-500/30'
                          : tyre.status === 'warning' ? 'bg-amber-500/10 border-amber-500/30'
                          : 'bg-emerald-500/10 border-emerald-500/30'
                          : 'bg-white/4 border-white/10'
                      }`}>
                        <p className="text-xs text-white/40 mb-1">{pos}</p>
                        {tyre ? (
                          <>
                            <p className="text-xs font-semibold text-white truncate">{tyre.tyreNo.split('-').slice(-1)[0]}</p>
                            <p className="text-xs text-white/50">{tyre.mileage} KM</p>
                          </>
                        ) : (
                          <p className="text-xs text-white/20">No data</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={tyreRecords as unknown as Record<string, unknown>[]} />
        </div>
      </PageShell>
    </Layout>
  );
}