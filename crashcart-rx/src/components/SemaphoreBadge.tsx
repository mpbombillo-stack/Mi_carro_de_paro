import React from 'react';
import { SemaphoreStatus } from '../types';

interface SemaphoreBadgeProps {
  status: SemaphoreStatus;
  daysRemaining?: number;
  label?: string;
  showIcon?: boolean;
}

export const SemaphoreBadge: React.FC<SemaphoreBadgeProps> = ({
  status,
  daysRemaining,
  label,
  showIcon = true,
}) => {
  let bg = 'bg-status-green-container text-on-status-green-container border-[#059669]/30';
  let dotBg = 'bg-status-green';
  let defaultLabel = 'Vigente (>12m)';

  if (status === 'expired') {
    bg = 'bg-status-expired-container text-on-status-expired-container border-[#881337]/30';
    dotBg = 'bg-status-expired';
    defaultLabel = 'VENCIDO — Cuarentena';
  } else if (status === 'red') {
    bg = 'bg-status-red-container text-on-status-red-container border-[#DC2626]/30';
    dotBg = 'bg-status-red';
    defaultLabel = 'Rojo (<6 meses)';
  } else if (status === 'amber') {
    bg = 'bg-status-amber-container text-on-status-amber-container border-[#D97706]/30';
    dotBg = 'bg-status-amber';
    defaultLabel = 'Amarillo (6-12m)';
  } else if (status === 'backorder') {
    bg = 'bg-status-backorder-container text-on-status-backorder-container border-[#475569]/30';
    dotBg = 'bg-status-backorder';
    defaultLabel = 'Desabastecido / INVIMA';
  }

  const displayText = label || defaultLabel;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${bg}`}>
      {showIcon && <span className={`w-2 h-2 rounded-full ${dotBg}`} aria-hidden="true" />}
      <span className="font-label">{displayText}</span>
      {daysRemaining !== undefined && (
        <span className="font-mono text-[11px] font-bold opacity-90 tabular-nums">
          ({daysRemaining > 0 ? `${daysRemaining}d` : `${Math.abs(daysRemaining)}d venc.`})
        </span>
      )}
    </span>
  );
};
