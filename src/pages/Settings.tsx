import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Database, Mail, Save } from 'lucide-react';
import Layout from '../components/Layout';
import PageShell from '../components/PageShell';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Database },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    docExpiry: true, serviceAlert: true, fastagLow: true, fuelAnomaly: false, emailReport: true, pushNotif: true,
  });

  return (
    <Layout>
      <PageShell title="Settings" subtitle="System configuration, user preferences, and integrations">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <nav className="lg:col-span-1" aria-label="Settings navigation">
            <div className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-2 space-y-1">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-[hsl(210,90%,55%)] text-white font-medium'
                        : 'text-white/60 hover:text-white hover:bg-white/8'
                    }`}
                    aria-current={activeTab === tab.id ? 'page' : undefined}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6 space-y-5">
                <h2 className="text-base font-semibold text-white font-heading">Profile Settings</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', value: 'Super Admin', id: 'full-name' },
                    { label: 'Email', value: 'admin@skm.com', id: 'email' },
                    { label: 'Phone', value: '+91 98765 00000', id: 'phone' },
                    { label: 'Company', value: 'SKM Transportation Pvt. Ltd.', id: 'company' },
                  ].map(field => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-xs text-white/50 mb-1.5">{field.label}</label>
                      <input
                        id={field.id}
                        type="text"
                        defaultValue={field.value}
                        className="w-full bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label htmlFor="role" className="block text-xs text-white/50 mb-1.5">Role</label>
                  <select id="role" className="w-full bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200">
                    <option>Super Admin</option>
                    <option>Fleet Manager</option>
                    <option>Accounts</option>
                    <option>Maintenance</option>
                  </select>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(210,90%,55%)] text-white text-sm font-medium hover:bg-[hsl(210,90%,50%)] transition-all duration-200 hover:scale-105">
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6 space-y-5">
                <h2 className="text-base font-semibold text-white font-heading">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { key: 'docExpiry', label: 'Document Expiry Alerts', desc: 'RC, Insurance, FC, Permit expiry reminders' },
                    { key: 'serviceAlert', label: 'Service Due Alerts', desc: 'KM-based service schedule notifications' },
                    { key: 'fastagLow', label: 'FASTag Low Balance', desc: 'Alert when balance drops below ₹500' },
                    { key: 'fuelAnomaly', label: 'Fuel Anomaly Detection', desc: 'Alert on unusual KMPL drops' },
                    { key: 'emailReport', label: 'Scheduled Email Reports', desc: 'Auto-send monthly reports via email' },
                    { key: 'pushNotif', label: 'Push Notifications', desc: 'Browser and mobile push alerts' },
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-white/4 rounded-xl border border-white/8">
                      <div>
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs text-white/40 mt-0.5">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                        className={`relative w-11 h-6 rounded-full transition-all duration-200 ${notifications[item.key as keyof typeof notifications] ? 'bg-[hsl(210,90%,55%)]' : 'bg-white/15'}`}
                        role="switch"
                        aria-checked={notifications[item.key as keyof typeof notifications]}
                        aria-label={item.label}
                      >
                        <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200 ${notifications[item.key as keyof typeof notifications] ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6 space-y-5">
                <h2 className="text-base font-semibold text-white font-heading">Security Settings</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Current Password', id: 'current-pass' },
                    { label: 'New Password', id: 'new-pass' },
                    { label: 'Confirm New Password', id: 'confirm-pass' },
                  ].map(field => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-xs text-white/50 mb-1.5">{field.label}</label>
                      <input
                        id={field.id}
                        type="password"
                        placeholder="••••••••"
                        className="w-full bg-[hsl(215,35%,18%)] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-[hsl(210,90%,55%)]/50 transition-all duration-200"
                      />
                    </div>
                  ))}
                  <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[hsl(210,90%,55%)] text-white text-sm font-medium hover:bg-[hsl(210,90%,50%)] transition-all duration-200 hover:scale-105">
                    <Shield className="w-4 h-4" />
                    Update Password
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'integrations' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6 space-y-5">
                <h2 className="text-base font-semibold text-white font-heading">System Integrations</h2>
                <div className="space-y-4">
                  {[
                    { label: 'GPS Fleet API', desc: 'Connect external GPS provider for live tracking', connected: false },
                    { label: 'FASTag API', desc: 'Auto-sync FASTag balance and transactions', connected: false },
                    { label: 'SAP ERP', desc: 'Direct push to SAP cost centers and GL accounts', connected: false },
                    { label: 'Email SMTP', desc: 'Configure SMTP for automated report delivery', connected: true },
                    { label: 'AI OCR Engine', desc: 'Google Vision / OpenAI for bill scanning', connected: false },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between p-4 bg-white/4 rounded-xl border border-white/8">
                      <div>
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        <p className="text-xs text-white/40 mt-0.5">{item.desc}</p>
                      </div>
                      <button className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        item.connected
                          ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                          : 'bg-[hsl(210,90%,55%)]/15 text-[hsl(210,90%,65%)] hover:bg-[hsl(210,90%,55%)]/25'
                      }`}>
                        {item.connected ? 'Connected' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </PageShell>
    </Layout>
  );
}