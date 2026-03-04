import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Truck,
  Users,
  MapPin,
  Fuel,
  CreditCard,
  Wrench,
  Circle,
  Route,
  BarChart3,
  Bell,
  FileSpreadsheet,
  Settings,
  ChevronLeft,
  ChevronRight,
  Package,
  X
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Vehicles', icon: Truck, path: '/vehicles' },
  { label: 'Drivers', icon: Users, path: '/drivers' },
  { label: 'GPS Tracking', icon: MapPin, path: '/gps' },
  { label: 'Fuel Management', icon: Fuel, path: '/fuel' },
  { label: 'FASTag', icon: CreditCard, path: '/fastag' },
  { label: 'Maintenance', icon: Wrench, path: '/maintenance' },
  { label: 'Tyre Management', icon: Circle, path: '/tyres' },
  { label: 'Trip Management', icon: Route, path: '/trips' },
  { label: 'Inventory', icon: Package, path: '/inventory' },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
  { label: 'Alerts', icon: Bell, path: '/alerts' },
  { label: 'SAP Export', icon: FileSpreadsheet, path: '/sap-export' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          bg-[hsl(215,35%,10%)] border-r border-white/10
          transition-all duration-300
          ${collapsed ? 'w-16' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
        aria-label="Main navigation"
      >
        <div className={`flex items-center h-16 px-4 border-b border-white/10 ${collapsed ? 'justify-center' : 'justify-between'}`}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[hsl(210,90%,55%)] flex items-center justify-center flex-shrink-0">
                <Truck className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-heading text-white font-bold text-sm leading-tight block">SKM</span>
                <span className="text-[10px] text-white/50 leading-tight block">Transportation</span>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-[hsl(210,90%,55%)] flex items-center justify-center">
              <Truck className="w-4 h-4 text-white" />
            </div>
          )}
          <button
            onClick={onMobileClose}
            className="lg:hidden text-white/60 hover:text-white transition-colors p-1"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex text-white/40 hover:text-white transition-colors p-1 rounded"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5" aria-label="Primary navigation">
          {navItems.map(({ label, icon: Icon, path }) => {
            const isActive = location.pathname === path;
            return (
              <NavLink
                key={path}
                to={path}
                onClick={onMobileClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
                  ${isActive
                    ? 'bg-[hsl(210,90%,55%)] text-white shadow-lg shadow-blue-500/20'
                    : 'text-white/60 hover:text-white hover:bg-white/8'
                  }
                  ${collapsed ? 'justify-center' : ''}
                `}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed ? label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm font-medium">{label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[hsl(210,90%,55%)/30] flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-[hsl(210,90%,70%)]">SA</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">Super Admin</p>
                <p className="text-[10px] text-white/40 truncate">admin@skm.com</p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;