import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Package, AlertTriangle } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';

const inventory = [
  { id: 'INV-001', item: 'Engine Oil 15W40 (5L)', category: 'Oil', stock: 24, unit: 'Cans', minStock: 10, cost: '₹850', status: 'active' as const },
  { id: 'INV-002', item: 'Tyre 295/80 R22.5 MRF', category: 'Tyre', stock: 6, unit: 'Nos', minStock: 4, cost: '₹18,500', status: 'active' as const },
  { id: 'INV-003', item: 'Air Filter (Tata Prima)', category: 'Spare Part', stock: 3, unit: 'Nos', minStock: 5, cost: '₹1,200', status: 'warning' as const },
  { id: 'INV-004', item: 'Brake Pad Set', category: 'Spare Part', stock: 8, unit: 'Sets', minStock: 4, cost: '₹3,400', status: 'active' as const },
  { id: 'INV-005', item: 'Gear Oil 80W90 (1L)', category: 'Oil', stock: 1, unit: 'Cans', minStock: 6, cost: '₹420', status: 'critical' as const },
  { id: 'INV-006', item: 'Coolant (5L)', category: 'Oil', stock: 12, unit: 'Cans', minStock: 6, cost: '₹680', status: 'active' as const },
  { id: 'INV-007', item: 'Headlight Bulb 24V', category: 'Electrical', stock: 2, unit: 'Nos', minStock: 4, cost: '₹380', status: 'warning' as const },
  { id: 'INV-008', item: 'Fan Belt (Universal)', category: 'Spare Part', stock: 5, unit: 'Nos', minStock: 3, cost: '₹650', status: 'active' as const },
];

type InventoryRow = typeof inventory[0];

const columns = [
  { key: 'id', label: 'ID', render: (row: InventoryRow) => <span className="font-mono text-xs text-white/60">{row.id}</span> },
  { key: 'item', label: 'Item Name', render: (row: InventoryRow) => <span className="font-medium text-white">{row.item}</span> },
  { key: 'category', label: 'Category', render: (row: InventoryRow) => (
    <span className="px-2 py-0.5 rounded-full text-xs bg-white/8 text-white/60">{row.category}</span>
  )},
  { key: 'stock', label: 'Stock', render: (row: InventoryRow) => (
    <span className={`font-bold text-sm ${row.stock <= row.minStock ? 'text-red-400' : 'text-white'}`}>{row.stock} {row.unit}</span>
  )},
  { key: 'minStock', label: 'Min Stock', render: (row: InventoryRow) => <span className="text-xs text-white/50">{row.minStock} {row.unit}</span> },
  { key: 'cost', label: 'Unit Cost', render: (row: InventoryRow) => <span className="text-emerald-400 font-semibold">{row.cost}</span> },
  { key: 'status', label: 'Status', render: (row: InventoryRow) => <StatusBadge status={row.status} /> },
];

export default function Inventory() {
  const lowStock = inventory.filter(i => i.stock <= i.minStock);

  return (
    <Layout>
      <PageShell
        title="Inventory Management"
        subtitle="Track tyres, oils, spare parts, and stock levels"
        actions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(210,90%,55%)] hover:bg-[hsl(210,90%,50%)] text-white text-sm font-medium transition-all duration-200 hover:scale-105">
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Items', value: String(inventory.length), color: 'text-blue-400' },
              { label: 'Low Stock', value: String(lowStock.length), color: 'text-amber-400' },
              { label: 'Categories', value: '4', color: 'text-purple-400' },
              { label: 'Total Value', value: '₹2.4L', color: 'text-emerald-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          {lowStock.length > 0 && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-semibold text-amber-300">Low Stock Alert — {lowStock.length} items need reorder</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {lowStock.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                    <div>
                      <p className="text-xs font-semibold text-white">{item.item}</p>
                      <p className="text-xs text-white/40">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-red-400">{item.stock} left</p>
                      <p className="text-xs text-white/30">Min: {item.minStock}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <DataTable columns={columns as Parameters<typeof DataTable>[0]['columns']} data={inventory as unknown as Record<string, unknown>[]} />
        </div>
      </PageShell>
    </Layout>
  );
}