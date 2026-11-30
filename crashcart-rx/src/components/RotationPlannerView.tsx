import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SemaphoreBadge } from './SemaphoreBadge';
import { RefreshCw, FileSpreadsheet, CheckCircle2, Clock, AlertTriangle, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const RotationPlannerView: React.FC = () => {
  const { medications, rotateMedication, carts, auditStaff, currentUserRole } = useApp();
  const [selectedMedId, setSelectedMedId] = useState<string | null>(null);
  const [newLot, setNewLot] = useState('');
  const [newExpDate, setNewExpDate] = useState('2028-12-31');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const activeOfficer = currentUserRole === 'qf' ? auditStaff.qf : auditStaff.nurse;

  // Filtrar ítems semáforo rojo (< 6 meses) y amarillo (6-12 meses)
  const itemsToRotate = medications.filter(m => m.status === 'red' || m.status === 'expired' || m.status === 'amber');

  const handleRotate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMedId || !newLot || !newExpDate) return;

    rotateMedication(selectedMedId, newLot, newExpDate);
    confetti({ particleCount: 50, spread: 60 });
    setSuccessMessage(`Rotación registrada exitosamente por ${activeOfficer.name} (${activeOfficer.title}). Lote actualizado a ${newLot}.`);
    setSelectedMedId(null);
    setNewLot('');

    setTimeout(() => setSuccessMessage(null), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-status-red-container text-status-red">
                <RefreshCw className="w-5 h-5" />
              </span>
              <h1 className="font-headline font-bold text-2xl text-on-surface">
                Planificador: Para Cambiar y Reemplazar
              </h1>
            </div>
            <p className="text-xs text-on-surface-muted mt-1.5 max-w-2xl">
              Módulo de rotación farmacéutica preventiva. Identifica medicamentos con vencimiento menor a 6 meses (Rojo) y 12 meses (Amarillo) para canje con servicios de alta rotación antes de expirar.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                alert("Orden de alistamiento enviada a Farmacia Central (Consumo PEPS / FEFO)");
              }}
              className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-hover flex items-center gap-2 transition-colors shadow-2xs"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Generar Orden de Alistamiento PEPS</span>
            </button>
          </div>
        </div>
      </section>

      {successMessage && (
        <div className="bg-status-green-container text-on-status-green-container border border-emerald-300 p-4 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-status-green" />
          <span className="text-xs font-semibold">{successMessage}</span>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table of items pending rotation */}
        <section className="lg:col-span-2 bg-surface-card border border-outline rounded-xl shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-outline bg-surface flex items-center justify-between">
            <h2 className="font-headline font-bold text-sm text-on-surface">
              Ítems en Prioridad de Canje ({itemsToRotate.length})
            </h2>
            <span className="text-xs font-mono text-on-surface-muted">
              Regla FEFO: First Expired, First Out
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-surface-muted border-b border-outline text-on-surface-muted uppercase text-[10px] tracking-wider font-label">
                  <th className="py-2.5 px-4">Medicamento / Presentación</th>
                  <th className="py-2.5 px-4">Carro / Cajón</th>
                  <th className="py-2.5 px-4">Lote Actual</th>
                  <th className="py-2.5 px-4">Vencimiento</th>
                  <th className="py-2.5 px-4 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {itemsToRotate.map((med) => {
                  const cart = carts.find(c => c.id === med.cartId);
                  const isSelected = selectedMedId === med.id;

                  return (
                    <tr 
                      key={med.id} 
                      className={`hover:bg-surface-muted/50 transition-colors ${
                        isSelected ? 'bg-primary-container/40' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-body">
                        <div className="font-semibold text-on-surface text-sm">{med.name}</div>
                        <div className="text-[11px] text-on-surface-muted">{med.concentration} · {med.presentation}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-primary">{cart?.name}</div>
                        <div className="text-[11px] text-on-surface-muted font-mono">{med.drawerName.split('—')[0]}</div>
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-xs tabular-nums">
                        {med.lot}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-xs mb-1 tabular-nums">FV: {med.expirationDate}</div>
                        <SemaphoreBadge status={med.status} daysRemaining={med.daysRemaining} />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => {
                            setSelectedMedId(med.id);
                            setNewLot(`ROT-${Date.now().toString().slice(-4)}`);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            isSelected 
                              ? 'bg-primary text-white' 
                              : 'bg-surface border border-outline hover:border-primary text-primary'
                          }`}
                        >
                          {isSelected ? 'Seleccionado' : 'Rotar / Canjear'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Rotation Execution Panel */}
        <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs h-fit space-y-4">
          <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-primary" />
            <span>Registro de Reemplazo / Rotación</span>
          </h2>

          {selectedMedId ? (
            (() => {
              const selectedMed = medications.find(m => m.id === selectedMedId);
              return (
                <form onSubmit={handleRotate} className="space-y-4 text-xs font-body">
                  <div className="bg-surface p-3 rounded-lg border border-outline space-y-1">
                    <span className="text-[11px] font-label text-on-surface-muted uppercase">Ítem Seleccionado</span>
                    <div className="font-bold text-sm text-on-surface">{selectedMed?.name}</div>
                    <div className="text-on-surface-muted">{selectedMed?.concentration} · {selectedMed?.presentation}</div>
                    <div className="font-mono text-[11px] text-status-red font-semibold pt-1">
                      Lote Actual a Retirar: {selectedMed?.lot} (Exp: {selectedMed?.expirationDate})
                    </div>
                  </div>

                  <div>
                    <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                      Nuevo Número de Lote (Reemplazo):
                    </label>
                    <input
                      type="text"
                      required
                      value={newLot}
                      onChange={(e) => setNewLot(e.target.value)}
                      placeholder="Ej: ADR-9901X"
                      className="w-full px-3 py-2 bg-surface rounded-lg border border-outline font-mono text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                      Nueva Fecha de Vencimiento (&gt; 12 meses):
                    </label>
                    <input
                      type="date"
                      required
                      value={newExpDate}
                      onChange={(e) => setNewExpDate(e.target.value)}
                      className="w-full px-3 py-2 bg-surface rounded-lg border border-outline font-mono text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>

                  <div className="p-3 rounded-lg bg-surface-muted text-[11px] text-on-surface-muted space-y-1">
                    <div><strong>Profesional Responsable:</strong> {activeOfficer.name} ({activeOfficer.title})</div>
                    <div><strong>Registro Profesional:</strong> {activeOfficer.professionalId}</div>
                    <div><strong>Trazabilidad:</strong> Se consignará en el acta de canje ADT-SRF.</div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMedId(null)}
                      className="flex-1 py-2 rounded-lg border border-outline text-on-surface font-semibold hover:bg-surface"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-lg bg-primary text-white font-semibold hover:bg-primary-hover shadow-2xs"
                    >
                      Confirmar Rotación
                    </button>
                  </div>
                </form>
              );
            })()
          ) : (
            <div className="text-center py-10 px-4 text-on-surface-muted">
              <Clock className="w-8 h-8 mx-auto text-on-surface-muted/50 mb-2" />
              <p className="text-xs">
                Selecciona un medicamento de la lista para registrar el nuevo lote y su fecha extendida de vencimiento.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
