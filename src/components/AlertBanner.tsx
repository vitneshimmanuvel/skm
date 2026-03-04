import React from 'react';
import { AlertTriangle, X, Info, CheckCircle, XCircle } from 'lucide-react';

type AlertType = 'warning' | 'error' | 'info' | 'success';

interface AlertBannerProps {
  type: AlertType;
  title: string;
  message: string;
  onDismiss?: () => void;
}

const alertConfig: Record<AlertType, { bg: string; border: string; icon: React.ElementType; iconColor: string; titleColor: string }> = {
  warning: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', icon: AlertTriangle, iconColor: 'text-amber-400', titleColor: 'text-amber-300' },
  error: { bg: 'bg-red-500/10', border: 'border-red-500/30', icon: XCircle, iconColor: 'text-red-400', titleColor: 'text-red-300' },
  info: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', icon: Info, iconColor: 'text-blue-400', titleColor: 'text-blue-300' },
  success: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', icon: CheckCircle, iconColor: 'text-emerald-400', titleColor: 'text-emerald-300' },
};

const AlertBanner: React.FC<AlertBannerProps> = ({ type, title, message, onDismiss }) => {
  const config = alertConfig[type];
  const Icon = config.icon;
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${config.bg} ${config.border}`} role="alert">
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${config.iconColor}`} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${config.titleColor}`}>{title}</p>
        <p className="text-xs text-white/50 mt-0.5">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-white/30 hover:text-white/60 transition-colors flex-shrink-0"
          aria-label="Dismiss alert"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default AlertBanner;