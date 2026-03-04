import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  delay?: number;
}

const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor,
  iconBg,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-[hsl(215,35%,13%)] border border-white/8 rounded-xl p-6 hover:border-white/15 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-2">
            {title}
          </p>
          <p className="text-2xl font-bold text-white font-heading">{value}</p>
          {change && (
            <div
              className={`flex items-center gap-1 mt-2 text-xs font-medium ${
                changeType === "up"
                  ? "text-emerald-400"
                  : changeType === "down"
                    ? "text-red-400"
                    : "text-white/40"
              }`}
            >
              {changeType === "up" && <TrendingUp className="w-3 h-3" />}
              {changeType === "down" && <TrendingDown className="w-3 h-3" />}
              <span>{change}</span>
            </div>
          )}
        </div>
        <div
          className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}
        >
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
    </motion.div>
  );
};

export default KpiCard;
