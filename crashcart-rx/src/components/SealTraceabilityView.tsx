import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SealChangeReason } from '../types';
import { 
  ShieldCheck, Lock, Unlock, Calendar, History, Search, 
  CheckCircle2, Plus, AlertCircle, FileText, Download
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SealTraceabilityView: React.FC = () => {
  const { carts, sealTraces, registerSealTrace, auditStaff, selectedCartId } = useApp();

  const [cartId, setCartId] = useState(selectedCartId || carts[0]?.id || 'cp-urgencias');
  const [newSealNumber, setNewSealNumber] = useState('');
  const [newSealDate, setNewSealDate] = useState('2026-11-30');
  const [previousSealNumber, setPreviousSealNumber] = useState('');
  const [previousSealDate, setPreviousSealDate] = useState('2026-10-30');
  const [reason, setReason] = useState<SealChangeReason>('revision_periodica');
  const [observations, setObservations] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedReasonFilter, setSelectedReasonFilter] = useState<string>('all');
  const [successMsg, setSuccessMsg] = useState(false);

  const targetCart = carts.find(c => c.id === cartId) || carts[0];

  const reasonLabels: Record<SealChangeReason, string> = {
    revision_periodica: 'Revisión periódica (Auditoría mensual ADT-SRF-FR-025)',
    sin_apertura: 'Sin apertura (Precinto intacto verificado)',
    auditoria_externa: 'Auditoría externa / Ente territorial (Secretaría / INVIMA)',
    codigo_azul: 'Código azul / Reanimación y emergencia vital',
    apertura_rotacion: 'Apertura para rotación y canje de elementos'
  };

  const handleCartChange = (id: string) => {
    setCartId(id);
    const c = carts.find(item => item.id === id);
    if (c) {
      setPreviousSealNumber(c.installedSeal);
      setPreviousSealDate(c.installedSealDate || '2026-10-30');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSealNumber) {
      alert("Por favor ingrese el número del nuevo precinto numerado.");
      return;
    }

    registerSealTrace({
      cartId,
      previousSealNumber: previousSealNumber || targetCart.installedSeal,
      previousSealDate: previousSealDate || '2026-10-30',
      newSealNumber,
      newSealDate,
      reason,
      reasonLabel: reasonLabels[reason],
      observations,
    });

    confetti({ particleCount: 60, spread: 70 });
    setSuccessMsg(true);
    setNewSealNumber('');
    setObservations('');
    setTimeout(() => setSuccessMsg(false), 5000);
  };

  const filteredTraces = sealTraces.filter(t => {
    const matchesSearch = t.cartName.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          t.cartCode.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          t.newSealNumber.includes(searchFilter) ||
                          t.previousSealNumber.includes(searchFilter);
    const matchesReason = selectedReasonFilter === 'all' || t.reason === selectedReasonFilter;
    return matchesSearch && matchesReason;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-container text-primary rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-headline font-bold text-2xl text-on-surface">
                Control y Trazabilidad de Precintos de Seguridad
              </h1>
              <p className="text-xs text-on-surface-muted mt-0.5">
                Bitácora estricta de precintos numerados con fecha de instalación anterior, nuevo precinto y motivos reglamentarios según ADT-SRF-FR-025.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-outline bg-surface text-on-surface hover:border-primary flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-on-surface-muted" />
              <span>Exportar Bitácora</span>
            </button>
          </div>
        </div>
      </section>

      {successMsg && (
        <div className="bg-status-green-container text-on-status-green-container border border-emerald-300 p-4 rounded-xl flex items-center gap-3 text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-status-green" />
          <span>Trazabilidad de precinto registrada exitosamente en la bitácora institucional y carro actualizado.</span>
        </div>
      )}

      {/* Grid Principal: Formulario + Historial de Trazabilidad */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulario de Registro de Precinto */}
        <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs h-fit space-y-4">
          <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2 border-b border-outline pb-3">
            <Plus className="w-4 h-4 text-primary" />
            <span>Registrar Movimiento de Precinto</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-body">
            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Carro de Paro o Kit:
              </label>
              <select
                value={cartId}
                onChange={(e) => handleCartChange(e.target.value)}
                className="w-full px-3 py-2 bg-surface rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
              >
                {carts.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code}) - #{c.installedSeal}
                  </option>
                ))}
              </select>
            </div>

            {/* Precinto Anterior */}
            <div className="p-3 rounded-lg bg-surface border border-outline space-y-2">
              <span className="font-label text-[10px] font-bold text-on-surface-muted uppercase block">
                Datos del Precinto Anterior
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-on-surface-muted">Número:</label>
                  <input
                    type="text"
                    value={previousSealNumber || targetCart.installedSeal}
                    onChange={(e) => setPreviousSealNumber(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white rounded border border-outline font-mono text-xs tabular-nums text-status-red font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-on-surface-muted">Fecha Instalación:</label>
                  <input
                    type="date"
                    value={previousSealDate}
                    onChange={(e) => setPreviousSealDate(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white rounded border border-outline font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Precinto Nuevo */}
            <div className="p-3 rounded-lg bg-primary-container/40 border border-primary/20 space-y-2">
              <span className="font-label text-[10px] font-bold text-primary uppercase block">
                Datos del Precinto Nuevo a Instalar
              </span>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-on-surface-muted">Nuevo Número:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: 22213450"
                    value={newSealNumber}
                    onChange={(e) => setNewSealNumber(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white rounded border border-outline font-mono text-xs font-bold text-primary tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-on-surface-muted">Fecha Instalación:</label>
                  <input
                    type="date"
                    required
                    value={newSealDate}
                    onChange={(e) => setNewSealDate(e.target.value)}
                    className="w-full px-2 py-1.5 bg-white rounded border border-outline font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Motivo de Cambio de Precinto */}
            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Motivo del Cambio de Precinto:
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value as SealChangeReason)}
                className="w-full px-3 py-2 bg-surface rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20 font-medium"
              >
                <option value="revision_periodica">1. Revisión periódica (Auditoría mensual)</option>
                <option value="sin_apertura">2. Sin apertura (Precinto intacto confirmado)</option>
                <option value="auditoria_externa">3. Auditoría externa (Ente territorial / INVIMA)</option>
                <option value="codigo_azul">4. Código azul (Emergencia vital / Paro)</option>
                <option value="apertura_rotacion">5. Apertura rotación de elementos (Canje)</option>
              </select>
            </div>

            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Observaciones y Justificación:
              </label>
              <textarea
                rows={2}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Indique medicamentos administrados o verificados..."
                className="w-full px-3 py-2 bg-surface rounded-lg border border-outline text-xs"
              />
            </div>

            <div className="p-2.5 rounded-lg bg-surface-muted text-[10px] text-on-surface-muted space-y-0.5">
              <div><strong>Firma QF:</strong> {auditStaff.qf.name} ({auditStaff.qf.title})</div>
              <div><strong>Firma Enfermería:</strong> {auditStaff.nurse.name} ({auditStaff.nurse.title})</div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-primary text-white font-headline font-bold text-xs hover:bg-primary-hover shadow-2xs transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Registrar e Instalar Precinto</span>
            </button>
          </form>
        </section>

        {/* Tabla y Bitácora de Trazabilidad */}
        <section className="lg:col-span-2 bg-surface-card border border-outline rounded-xl shadow-2xs overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-4 border-b border-outline bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-primary" />
                <h2 className="font-headline font-bold text-sm text-on-surface">
                  Bitácora de Trazabilidad de Precintos ({filteredTraces.length})
                </h2>
              </div>

              {/* Filtros */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-muted" />
                  <input
                    type="text"
                    placeholder="Buscar carro o precinto..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="pl-8 pr-3 py-1.5 bg-white text-xs rounded-lg border border-outline"
                  />
                </div>

                <select
                  value={selectedReasonFilter}
                  onChange={(e) => setSelectedReasonFilter(e.target.value)}
                  className="px-2.5 py-1.5 bg-white text-xs rounded-lg border border-outline text-on-surface"
                >
                  <option value="all">Todos los Motivos</option>
                  <option value="revision_periodica">Revisión periódica</option>
                  <option value="sin_apertura">Sin apertura</option>
                  <option value="auditoria_externa">Auditoría externa</option>
                  <option value="codigo_azul">Código azul</option>
                  <option value="apertura_rotacion">Apertura rotación</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-surface-muted border-b border-outline text-on-surface-muted uppercase text-[10px] tracking-wider font-label">
                    <th className="py-2.5 px-4">Carro / Kit de Paro</th>
                    <th className="py-2.5 px-4">Precinto Anterior (Fecha)</th>
                    <th className="py-2.5 px-4">Precinto Nuevo (Fecha)</th>
                    <th className="py-2.5 px-4">Motivo de Cambio</th>
                    <th className="py-2.5 px-4">Responsables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {filteredTraces.map((trace) => {
                    const badgeStyles: Record<SealChangeReason, string> = {
                      revision_periodica: 'bg-blue-100 text-primary border-blue-200',
                      sin_apertura: 'bg-emerald-100 text-status-green border-emerald-200',
                      auditoria_externa: 'bg-purple-100 text-purple-900 border-purple-200',
                      codigo_azul: 'bg-red-100 text-status-red border-red-200',
                      apertura_rotacion: 'bg-amber-100 text-amber-900 border-amber-200'
                    };

                    return (
                      <tr key={trace.id} className="hover:bg-surface-muted/50 transition-colors">
                        <td className="py-3 px-4 font-body">
                          <div className="font-bold text-on-surface text-xs">{trace.cartName}</div>
                          <div className="text-[10px] text-primary font-mono">{trace.cartCode} · {trace.service}</div>
                        </td>

                        <td className="py-3 px-4">
                          <div className="font-mono text-xs font-semibold text-status-red tabular-nums">
                            #{trace.previousSealNumber}
                          </div>
                          <div className="text-[10px] font-mono text-on-surface-muted">
                            Instalado: {trace.previousSealDate}
                          </div>
                        </td>

                        <td className="py-3 px-4">
                          <div className="font-mono text-xs font-bold text-status-green tabular-nums">
                            #{trace.newSealNumber}
                          </div>
                          <div className="text-[10px] font-mono text-on-surface-muted">
                            Instalado: {trace.newSealDate}
                          </div>
                        </td>

                        <td className="py-3 px-4">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeStyles[trace.reason]}`}>
                            {trace.reasonLabel.split('(')[0]}
                          </span>
                          {trace.observations && (
                            <p className="text-[10px] text-on-surface-muted italic mt-1 line-clamp-1">
                              "{trace.observations}"
                            </p>
                          )}
                        </td>

                        <td className="py-3 px-4 text-[10px] text-on-surface-muted font-body">
                          <div><strong>QF:</strong> {trace.responsibleQF.split(' ')[0]}</div>
                          <div><strong>Enf:</strong> {trace.responsibleNurse.split(' ')[0]}</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-3 bg-surface border-t border-outline flex items-center justify-between text-[11px] text-on-surface-muted">
            <span>Cumplimiento del estándar de seguridad con precintos plásticos foliados no reutilizables.</span>
            <span className="font-mono text-primary font-bold">Total Registros: {sealTraces.length}</span>
          </div>
        </section>
      </div>
    </div>
  );
};
