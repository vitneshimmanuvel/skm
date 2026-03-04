import React from 'react';

type StatusType = 'active' | 'inactive' | 'warning' | 'critical' | 'pending' | 'approved' | 'expired';

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
}

const statusConfig: Record<StatusType, { bg: string; text: string; dot: string }> = {
  active: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  inactive: { bg: 'bg-white/8', text: 'text-white/50', dot: 'bg-white/30' },
  warning: { bg: 'bg-amber-500/15', text: 'text-amber-400', dot: 'bg-amber-400' },
  critical: { bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
  pending: { bg: 'bg-blue-500/15', text: 'text-blue-400', dot: 'bg-blue-400' },
  approved: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  expired: { bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {label || status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default StatusBadge;