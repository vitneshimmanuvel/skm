import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  Truck, Users, Fuel, Wrench, AlertTriangle, TrendingUp,
  MapPin, CreditCard, Circle, Route, CheckCircle, Clock
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import Layout from '../components/Layout';
import KpiCard from '../components/KpiCard';
import AlertBanner from '../components/AlertBanner';
import StatusBadge from '../components/StatusBadge';

const fuelData = [
  { month: 'Jan', kmpl: 8.2, cost: 42000 },
  { month: 'Feb', kmpl: 8.5, cost: 38000 },
  { month: 'Mar', kmpl: 7.9, cost: 45000 },
  { month: 'Apr', kmpl: 8.8, cost: 36000 },
  { month: 'May', kmpl: 9.1, cost: 34000 },
  { month: 'Jun', kmpl: 8.6, cost: 39000 },
];

const maintenanceData = [
  { month: 'Jan', cost: 18000 },
  { month: 'Feb', cost: 12000 },
  { month: 'Mar', cost: 25000 },
  { month: 'Apr', cost: 9000 },
  { month: 'May', cost: 15000 },
  { month: 'Jun', cost: 21000 },
];

const vehicleStatusData = [
  { name: 'Active', value: 18, color: '#10b981' },
  { name: 'In Service', value: 4, color: '#f59e0b' },
  { name: 'Idle', value: 3, color: '#6b7280' },
  { name: 'Critical', value: 2, color: '#ef4444' },
];

const recentAlerts = [
  { id: 1, type: 'warning' as const, title: 'Insurance Expiry – MH12AB1234', message: 'Vehicle insurance expires in 7 days. Renew immediately.' },
  { id: 2, type: 'error' as const, title: 'FASTag Low Balance – MH12CD5678', message: 'FASTag balance below ₹200. Recharge required.' },
  { id: 3, type: 'info' as const, title: 'Service Due – MH12EF9012', message: 'Scheduled service due at 1,25,000 KM. Current: 1,24,200 KM.' },
];

const recentTrips = [
  { id: 'T-1042', vehicle: 'MH12AB1234', driver: 'Ramesh Kumar', route: 'Mumbai → Pune', status: 'active' as const, distance: '148 km' },
  { id: 'T-1041', vehicle: 'MH12CD5678', driver: 'Suresh Patil', route: 'Pune → Nashik', status: 'active' as const, distance: '212 km' },
  { id: 'T-1040', vehicle: 'MH12EF9012', driver: 'Vijay Singh', route: 'Mumbai → Nagpur', status: 'inactive' as const, distance: '840 km' },
  { id: 'T-1039', vehicle: 'MH12GH3456', driver: 'Anil Sharma', route: 'Nashik → Aurangabad', status: 'inactive' as const, distance: '185 km' },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[hsl(215,35%,13%)] border border-white/10 rounded-lg p-3 shadow-xl">
        <p className="text-xs text-white/50 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
            {p.name}: {typeof p.value === 'number' && p.name === 'cost' ? `₹${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Home() {
  const [dismissedAlerts, setDismissedAlerts] = React.useState<number[]>([]);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-white font-heading">Fleet Overview</h1>
          <p className="text-sm text-white/40 mt-1">Real-time fleet intelligence — June 2026</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Total Vehicles" value="27" change="+2 this month" changeType="up" icon={Truck} iconColor="text-blue-400" iconBg="bg-blue-500/15" delay={0} />
          <KpiCard title="Active Drivers" value="23" change="+1 this week" changeType="up" icon={Users} iconColor="text-emerald-400" iconBg="bg-emerald-500/15" delay={0.05} />
          <KpiCard title="Fuel Cost (Jun)" value="₹3.9L" change="-8% vs May" changeType="up" icon={Fuel} iconColor="text-amber-400" iconBg="bg-amber-500/15" delay={0.1} />
          <KpiCard title="Maintenance (Jun)" value="₹21K" change="+40% vs May" changeType="down" icon={Wrench} iconColor="text-red-400" iconBg="bg-red-500/15" delay={0.15} />
          <KpiCard title="Active Trips" value="8" change="Live now" changeType="neutral" icon={Route} iconColor="text-purple-400" iconBg="bg-purple-500/15" delay={0.2} />
          <KpiCard title="Avg KMPL" value="8.6" change="+0.5 vs last month" changeType="up" icon={TrendingUp} iconColor="text-cyan-400" iconBg="bg-cyan-500/15" delay={0.25} />
          <KpiCard title="FASTag Balance" value="₹12.4K" change="3 low alerts" changeType="down" icon={CreditCard} iconColor="text-orange-400" iconBg="bg-orange-500/15" delay={0.3} />
          <KpiCard title="Pending Alerts" value="7" change="2 critical" changeType="down" icon={AlertTriangle} iconColor="text-red-400" iconBg="bg-red-500/15" delay={0.35} />
        </div>

        <div className="space-y-3">
          {recentAlerts
            .filter(a => !dismissedAlerts.includes(a.id))
            .map(alert => (
              <AlertBanner
                key={alert.id}
                type={alert.type}
                title={alert.title}
                message={alert.message}
                onDismiss={() => setDismissedAlerts(prev => [...prev, alert.id])}
              />
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-2 bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white font-heading">Fuel KMPL Trend</h2>
                <p className="text-xs text-white/40 mt-0.5">Monthly average fuel efficiency</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[hsl(210,90%,55%)]" aria-hidden="true" />
                <span className="text-xs text-white/40">KMPL</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={fuelData}>
                <defs>
                  <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(210,90%,55%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(210,90%,55%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[7, 10]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="kmpl" name="KMPL" stroke="hsl(210,90%,55%)" strokeWidth={2} fill="url(#fuelGrad)" dot={{ fill: 'hsl(210,90%,55%)', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6"
          >
            <h2 className="text-base font-semibold text-white font-heading mb-1">Vehicle Status</h2>
            <p className="text-xs text-white/40 mb-4">Fleet distribution</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={vehicleStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {vehicleStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(215,35%,13%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {vehicleStatusData.map(item => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} aria-hidden="true" />
                    <span className="text-xs text-white/60">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-white font-heading">Maintenance Cost</h2>
              <p className="text-xs text-white/40 mt-0.5">Monthly spend in ₹</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={maintenanceData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="cost" name="cost" fill="hsl(210,90%,55%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
            <h2 className="text-base font-semibold text-white font-heading">Recent Trips</h2>
            <a href="/trips" className="text-xs text-[hsl(210,90%,65%)] hover:text-[hsl(210,90%,75%)] transition-colors">View all →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Trip ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Vehicle</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Driver</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Route</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Distance</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTrips.map(trip => (
                  <tr key={trip.id} className="border-b border-white/5 hover:bg-white/4 transition-colors">
                    <td className="px-6 py-3 text-white/80 font-mono text-xs">{trip.id}</td>
                    <td className="px-6 py-3 text-white/80 font-medium">{trip.vehicle}</td>
                    <td className="px-6 py-3 text-white/60">{trip.driver}</td>
                    <td className="px-6 py-3 text-white/60">{trip.route}</td>
                    <td className="px-6 py-3 text-white/60">{trip.distance}</td>
                    <td className="px-6 py-3">
                      <StatusBadge status={trip.status} label={trip.status === 'active' ? 'Live' : 'Completed'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: MapPin, label: 'Live Vehicles', value: '8 on road', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            { icon: Clock, label: 'Avg Idle Time', value: '2h 14m today', color: 'text-amber-400', bg: 'bg-amber-500/10' },
            { icon: CheckCircle, label: 'Docs Compliant', value: '22 / 27', color: 'text-blue-400', bg: 'bg-blue-500/10' },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-5 flex items-center gap-4"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div>
                <p className="text-xs text-white/40">{label}</p>
                <p className="text-sm font-semibold text-white mt-0.5">{value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}