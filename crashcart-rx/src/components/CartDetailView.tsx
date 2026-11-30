import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SemaphoreBadge } from './SemaphoreBadge';
import { 
  ArrowLeft, Lock, Unlock, AlertTriangle, 
  Check, AlertCircle, RefreshCw
} from 'lucide-react';

export const CartDetailView: React.FC = () => {
  const { 
    selectedCartId, carts, medications, updateMedicationQuantity, 
    setActiveView, auditStaff 
  } = useApp();

  const [activeDrawer, setActiveDrawer] = useState<number>(0);
  const [filterRisk, setFilterRisk] = useState<boolean>(false);

  const cart = carts.find(c => c.id === selectedCartId) || carts[0];
  const cartMeds = medications.filter(m => m.cartId === cart.id);

  const filteredMeds = cartMeds.filter(m => {
    const matchesDrawer = activeDrawer === 0 || m.drawer === activeDrawer;
    const matchesRisk = !filterRisk || m.isHighRisk;
    return matchesDrawer && matchesRisk;
  });

  // Extraer nombres únicos de cajones o secciones
  const drawersSet = new Set(cartMeds.map(m => m.drawer));
  const drawersList = Array.from(drawersSet).sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      {/* Contextual Cart Banner */}
      <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              onClick={() => setActiveView('dashboard')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Volver al Dashboard Global
            </button>
            <div className="flex items-center gap-3">
              <h1 className="font-headline font-bold text-2xl text-on-surface">
                {cart.name}
              </h1>
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-primary-container text-on-primary-container">
                {cart.code}
              </span>
            </div>
            <p className="text-xs text-on-surface-muted mt-1">
              {cart.service} · {cart.location} ({cart.floor}) · ADT-SRF-FR-025 · Versión 2.0
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('rotation-planner')}
              className="px-3.5 py-2 rounded-lg border border-outline bg-surface text-on-surface text-xs font-semibold hover:border-primary flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-status-amber" />
              <span>Ver Rotaciones</span>
            </button>

            <button
              onClick={() => setActiveView('seal-audit')}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-hover flex items-center gap-2 transition-colors shadow-2xs"
            >
              <Unlock className="w-4 h-4" />
              <span>Registrar Apertura / Auditoría</span>
            </button>
          </div>
        </div>

        {/* Candado & Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-outline">
          <div className="p-3 rounded-lg bg-surface border border-outline">
            <span className="text-[10px] font-label text-on-surface-muted block uppercase">Candado Instalado</span>
            <span className="font-mono text-sm font-bold text-primary flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" /> #{cart.installedSeal}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-surface border border-outline">
            <span className="text-[10px] font-label text-on-surface-muted block uppercase">Candado Anterior</span>
            <span className="font-mono text-sm font-semibold text-on-surface-muted">
              #{cart.previousSeal}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-surface border border-outline">
            <span className="text-[10px] font-label text-on-surface-muted block uppercase">Responsables Registrados</span>
            <span className="text-xs font-semibold text-on-surface block truncate" title={`${auditStaff.qf.name} / ${auditStaff.nurse.name}`}>
              {auditStaff.qf.name.split(' ')[0]} ({auditStaff.qf.title})
            </span>
          </div>
          <div className="p-3 rounded-lg bg-surface border border-outline">
            <span className="text-[10px] font-label text-on-surface-muted block uppercase">Cumplimiento ADT-SRF</span>
            <span className="font-mono text-sm font-bold text-status-green">
              {cart.statusCompliance}% Conforme
            </span>
          </div>
        </div>
      </section>

      {/* Drawer Filter Tabs */}
      <section className="flex flex-wrap items-center justify-between gap-3 bg-surface-card p-3 rounded-xl border border-outline">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setActiveDrawer(0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              activeDrawer === 0
                ? 'bg-primary text-white'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            Todas las Secciones ({cartMeds.length})
          </button>
          {drawersList.map((dNum) => {
            const drawerTitle = cartMeds.find(m => m.drawer === dNum)?.drawerName || `Sección ${dNum}`;
            return (
              <button
                key={dNum}
                onClick={() => setActiveDrawer(dNum)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeDrawer === dNum
                    ? 'bg-primary text-white'
                    : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
                }`}
              >
                {drawerTitle}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setFilterRisk(!filterRisk)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
            filterRisk
              ? 'bg-amber-100 text-amber-900 border-amber-300'
              : 'border-outline text-on-surface-muted hover:bg-surface'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Solo Medicamentos de Alto Riesgo / LASA</span>
        </button>
      </section>

      {/* Checklist Table */}
      <section className="bg-surface-card border border-outline rounded-xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface border-b border-outline text-on-surface-muted font-label uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Medicamento / Dispositivo Médico</th>
                <th className="py-3 px-4">Concentración &amp; Forma</th>
                <th className="py-3 px-4">Lote &amp; Registro INVIMA</th>
                <th className="py-3 px-4">Fecha Vencimiento (Semáforo)</th>
                <th className="py-3 px-4 text-center">Cant. Estándar</th>
                <th className="py-3 px-4 text-center">Físico Verificado</th>
                <th className="py-3 px-4 text-center">Observación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {filteredMeds.map((med) => {
                const isDiscrepant = med.physicalQuantity !== med.standardQuantity;

                return (
                  <tr 
                    key={med.id} 
                    className={`hover:bg-surface-muted/50 transition-colors ${
                      med.status === 'red' ? 'bg-red-50/30' : med.status === 'expired' ? 'bg-purple-50/30' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="font-semibold text-on-surface font-body text-sm flex items-center gap-2">
                        <span>{med.name}</span>
                        {med.isHighRisk && (
                          <span 
                            title="Medicamento de Alto Riesgo"
                            className="px-1.5 py-0.2 rounded bg-red-100 text-status-red text-[9px] font-bold"
                          >
                            ALTO RIESGO
                          </span>
                        )}
                        {med.requiresRefrigeration && (
                          <span 
                            title="Cadena de Frío Nevera (2°C - 8°C)"
                            className="px-1.5 py-0.2 rounded bg-blue-100 text-primary text-[9px] font-bold"
                          >
                            NEVERA
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-on-surface-muted">
                        {med.drawerName}
                      </span>
                    </td>

                    <td className="py-3 px-4 font-body">
                      <div>{med.concentration}</div>
                      <div className="text-[10px] text-on-surface-muted">{med.presentation}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-mono text-xs font-semibold text-on-surface tabular-nums">
                        {med.lot}
                      </div>
                      <div className="font-mono text-[10px] text-on-surface-muted tabular-nums">
                        {med.sanitaryRegistry}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="mb-1 font-mono text-xs font-medium tabular-nums">
                        FV: {med.expirationDate}
                      </div>
                      <SemaphoreBadge 
                        status={med.status} 
                        daysRemaining={med.daysRemaining < 900 ? med.daysRemaining : undefined} 
                      />
                    </td>

                    <td className="py-3 px-4 text-center font-mono font-bold text-sm tabular-nums">
                      {med.standardQuantity}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <div className="inline-flex items-center gap-1 bg-surface px-2 py-1 rounded-lg border border-outline">
                        <button
                          onClick={() => updateMedicationQuantity(med.id, Math.max(0, med.physicalQuantity - 1))}
                          className="w-6 h-6 rounded bg-surface-card hover:bg-surface-muted flex items-center justify-center font-bold text-xs"
                        >
                          -
                        </button>
                        <span className={`w-8 text-center font-mono font-bold text-sm tabular-nums ${
                          isDiscrepant ? 'text-status-red' : 'text-on-surface'
                        }`}>
                          {med.physicalQuantity}
                        </span>
                        <button
                          onClick={() => updateMedicationQuantity(med.id, med.physicalQuantity + 1)}
                          className="w-6 h-6 rounded bg-surface-card hover:bg-surface-muted flex items-center justify-center font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      {med.notes ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-status-amber bg-status-amber-container px-2 py-0.5 rounded-full border border-amber-200 uppercase">
                          {med.notes}
                        </span>
                      ) : isDiscrepant ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-status-red bg-status-red-container px-2 py-0.5 rounded-full border border-red-200">
                          <AlertTriangle className="w-3 h-3" /> Faltante
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-status-green bg-status-green-container px-2 py-0.5 rounded-full border border-emerald-200">
                          <Check className="w-3 h-3" /> OK
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
