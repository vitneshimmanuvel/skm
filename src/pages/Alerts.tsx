import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, AlertTriangle, XCircle, Info, CheckCircle, Filter, Check } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';

type AlertSeverity = 'critical' | 'warning' | 'info' | 'success';

interface Alert {
  id: number;
  severity: AlertSeverity;
  category: string;
  title: string;
  message: string;
  vehicle?: string;
  driver?: string;
  time: string;
  read: boolean;
}

const allAlerts: Alert[] = [
  { id: 1, severity: 'critical', category: 'Insurance', title: 'Insurance Expired', message: 'Vehicle MH12IJ7890 insurance expired on 2026-05-01. Immediate renewal required.', vehicle: 'MH12IJ7890', time: '2 hours ago', read: false },
  { id: 2, severity: 'critical', category: 'FASTag', title: 'FASTag Balance Critical', message: 'MH12GH3456 FASTag balance is ₹180. Vehicle may be blocked at toll.', vehicle: 'MH12GH3456', time: '3 hours ago', read: false },
  { id: 3, severity: 'warning', category: 'License', title: 'Driver License Expiry', message: 'Vijay Singh (EMP-103) driving license expires on 2026-07-05. Renewal in 25 days.', driver: 'Vijay Singh', time: '5 hours ago', read: false },
  { id: 4, severity: 'warning', category: 'Service', title: 'Service Due Soon', message: 'MH12AB1234 minor service due at 1,30,000 KM. Current: 1,24,200 KM (5,800 KM remaining).', vehicle: 'MH12AB1234', time: '6 hours ago', read: true },
  { id: 5, severity: 'warning', category: 'Insurance', title: 'Insurance Expiry Alert', message: 'MH12CD5678 insurance expires on 2026-07-10. Renew within 30 days.', vehicle: 'MH12CD5678', time: '8 hours ago', read: true },
  { id: 6, severity: 'info', category: 'Fuel', title: 'Fuel Anomaly Detected', message: 'MH12EF9012 KMPL dropped to 6.8 on last trip. Possible fuel theft or engine issue.', vehicle: 'MH12EF9012', time: '1 day ago', read: true },
  { id: 7, severity: 'info', category: 'Tyre', title: 'Tyre Wear Alert', message: 'BRIDGESTONE-2022-020 on MH12IJ7890 has covered 52,100 KM. Inspection recommended.', vehicle: 'MH12IJ7890', time: '1 day ago', read: true },
  { id: 8, severity: 'success', category: 'Service', title: 'Service Completed', message: 'MH12GH3456 oil change completed at Local Garage. Next due at 85,000 KM.', vehicle: 'MH12GH3456', time: '2 days ago', read: true },
];

const severityConfig: Record<AlertSeverity, { icon: React.ElementType; iconColor: string; bg: string; border: string; label: string }> = {
  critical: { icon: XCircle, iconColor: 'text-red-400', bg: 'bg-red-500/8', border: 'border-red-500/20', label: 'Critical' },
  warning: { icon: AlertTriangle, iconColor: 'text-amber-400', bg: 'bg-amber-500/8', border: 'border-amber-500/20', label: 'Warning' },
  info: { icon: Info, iconColor: 'text-blue-400', bg: 'bg-blue-500/8', border: 'border-blue-500/20', label: 'Info' },
  success: { icon: CheckCircle, iconColor: 'text-emerald-400', bg: 'bg-emerald-500/8', border: 'border-emerald-500/20', label: 'Success' },
};

export default function Alerts() {
  const [filter, setFilter] = useState<'all' | AlertSeverity>('all');
  const [readIds, setReadIds] = useState<number[]>(allAlerts.filter(a => a.read).map(a => a.id));

  const filtered = allAlerts.filter(a => filter === 'all' || a.severity === filter);
  const unreadCount = allAlerts.filter(a => !readIds.includes(a.id)).length;

  return (
    <Layout>
      <PageShell
        title="Alerts & Notifications"
        subtitle="System-wide alerts for documents, service, fuel, and compliance"
        actions={
          <button
            onClick={() => setReadIds(allAlerts.map(a => a.id))}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-white/70 hover:text-white hover:border-white/30 text-sm transition-all duration-200"
          >
            <Check className="w-4 h-4" />
            Mark All Read
          </button>
        }
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Total Alerts', value: String(allAlerts.length), color: 'text-blue-400' },
              { label: 'Unread', value: String(unreadCount), color: 'text-white' },
              { label: 'Critical', value: String(allAlerts.filter(a => a.severity === 'critical').length), color: 'text-red-400' },
              { label: 'Warnings', value: String(allAlerts.filter(a => a.severity === 'warning').length), color: 'text-amber-400' },
            ].map(item => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-1">{item.label}</p>
                <p className={`text-2xl font-bold font-heading ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-2 flex-wrap">
            {(['all', 'critical', 'warning', 'info', 'success'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  filter === f
                    ? 'bg-[hsl(210,90%,55%)] text-white'
                    : 'bg-white/8 text-white/50 hover:text-white hover:bg-white/12'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map(alert => {
              const config = severityConfig[alert.severity];
              const Icon = config.icon;
              const isRead = readIds.includes(alert.id);
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-200 ${config.bg} ${config.border} ${!isRead ? 'ring-1 ring-white/10' : 'opacity-70'}`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${config.iconColor}`} aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">{alert.category}</span>
                      {!isRead && <span className="w-1.5 h-1.5 rounded-full bg-[hsl(210,90%,55%)]" aria-label="Unread" />}
                    </div>
                    <p className="text-sm font-semibold text-white mb-1">{alert.title}</p>
                    <p className="text-xs text-white/50">{alert.message}</p>
                    <div className="flex items-center gap-3 mt-2">
                      {alert.vehicle && <span className="text-xs text-white/30 font-mono">{alert.vehicle}</span>}
                      {alert.driver && <span className="text-xs text-white/30">{alert.driver}</span>}
                      <span className="text-xs text-white/20">{alert.time}</span>
                    </div>
                  </div>
                  {!isRead && (
                    <button
                      onClick={() => setReadIds(prev => [...prev, alert.id])}
                      className="text-white/30 hover:text-white/60 transition-colors flex-shrink-0"
                      aria-label="Mark as read"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}