import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart3, TrendingUp, AlertTriangle, ShieldCheck, 
  Clock, CheckCircle2, ShieldAlert, Package, Activity, 
  ArrowUpRight, ArrowDownRight, Building2, Download
} from 'lucide-react';

export const KPIsView: React.FC = () => {
  const { carts, medications, sealTraces, auditStaff } = useApp();

  const totalCarts = carts.length;
  const totalMeds = medications.length;
  const totalUnits = carts.reduce((acc, c) => acc + c.totalUnitsCount, 0);

  const redItems = medications.filter(m => m.status === 'red');
  const amberItems = medications.filter(m => m.status === 'amber');
  const expiredItems = medications.filter(m => m.status === 'expired');
  const backorderItems = medications.filter(m => m.status === 'backorder');
  const highRiskItems = medications.filter(m => m.isHighRisk);

  // Cumplimiento Promedio Global
  const avgCompliance = totalCarts > 0 
    ? (carts.reduce((acc, c) => acc + c.statusCompliance, 0) / totalCarts).toFixed(1)
    : '100';

  // Distribución de motivos de apertura de precintos
  const reasonCounts: Record<string, number> = {
    revision_periodica: 0,
    sin_apertura: 0,
    auditoria_externa: 0,
    codigo_azul: 0,
    apertura_rotacion: 0,
  };

  sealTraces.forEach(t => {
    if (reasonCounts[t.reason] !== undefined) {
      reasonCounts[t.reason]++;
    }
  });

  return (
    <div className="space-y-6">
      {/* Banner Superior de KPIs */}
      <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-container text-primary rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-headline font-bold text-2xl text-on-surface">
                Tablero Ejecutivo de Indicadores y KPIs Clínicos
              </h1>
              <p className="text-xs text-on-surface-muted mt-0.5">
                Métricas clave de desempeño de Farmacovigilancia, Oportunidad de Rotación (FEFO) y Seguridad del Paciente · ADT-SRF-FR-025 Versión 2.0.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-outline bg-surface text-on-surface hover:border-primary flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-on-surface-muted" />
              <span>Imprimir Reporte Gerencial</span>
            </button>
          </div>
        </div>
      </section>

      {/* Grid de Métricas Principales (Scorecards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Índice de Cumplimiento Global */}
        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs relative overflow-hidden">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Índice Conformidad</span>
            <span className="p-1 rounded bg-emerald-100 text-status-green">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-status-green tabular-nums">{avgCompliance}%</span>
            <span className="text-xs text-status-green font-semibold flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> Meta: &gt;95%
            </span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            19 carros y kits conformes con estándares de dotación.
          </p>
          <div className="w-full bg-surface-muted h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-status-green h-full rounded-full" style={{ width: `${avgCompliance}%` }} />
          </div>
        </div>

        {/* KPI 2: Riesgo de Vencimiento Próximo */}
        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs relative overflow-hidden">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Riesgo Vencimiento (&lt;6m)</span>
            <span className="p-1 rounded bg-red-100 text-status-red">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-status-red tabular-nums">{redItems.length}</span>
            <span className="text-xs text-on-surface-muted">
              ({((redItems.length / maxOne(totalMeds)) * 100).toFixed(1)}% del inventario)
            </span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            Medicamentos que requieren canje preventivo FEFO inmediato.
          </p>
          <div className="w-full bg-surface-muted h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-status-red h-full rounded-full" style={{ width: `${Math.min(100, redItems.length * 3)}%` }} />
          </div>
        </div>

        {/* KPI 3: Precintos y Cierre Seguro */}
        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs relative overflow-hidden">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Trazabilidad Precintos</span>
            <span className="p-1 rounded bg-primary-container text-primary">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-primary tabular-nums">{sealTraces.length}</span>
            <span className="text-xs text-status-green font-semibold">100% Foliados</span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            Aperturas auditadas y firmadas por QF y Enfermería.
          </p>
          <div className="w-full bg-surface-muted h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-primary h-full rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        {/* KPI 4: Medicamentos de Alto Riesgo */}
        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs relative overflow-hidden">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Alto Riesgo / LASA</span>
            <span className="p-1 rounded bg-purple-100 text-purple-900">
              <Activity className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-on-surface tabular-nums">{highRiskItems.length}</span>
            <span className="text-xs text-purple-900 font-semibold">Supervisados</span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            Electrolitos concentrados, cardioactivos y sedantes auditados.
          </p>
          <div className="w-full bg-surface-muted h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-purple-600 h-full rounded-full" style={{ width: `${Math.min(100, highRiskItems.length * 2)}%` }} />
          </div>
        </div>
      </section>

      {/* Gráficas y Distribuciones Analíticas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Desglose Semafórico Sanitario */}
        <div className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Distribución Semafórica Sanitaria del Inventario</span>
            </h2>
            <span className="text-xs font-mono text-on-surface-muted">Total: {totalMeds} líneas</span>
          </div>

          <div className="space-y-3 text-xs font-body">
            {/* Verde */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-status-green">Verde (&gt; 12 meses vigencia)</span>
                <span className="font-mono font-bold text-on-surface">
                  {medications.filter(m => m.status === 'green').length} ítems ({((medications.filter(m => m.status === 'green').length / maxOne(totalMeds)) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-surface-muted h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-status-green h-full rounded-full transition-all duration-500"
                  style={{ width: `${(medications.filter(m => m.status === 'green').length / maxOne(totalMeds)) * 100}%` }}
                />
              </div>
            </div>

            {/* Amarillo */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-status-amber">Amarillo (6 a 12 meses vigencia)</span>
                <span className="font-mono font-bold text-on-surface">
                  {amberItems.length} ítems ({((amberItems.length / maxOne(totalMeds)) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-surface-muted h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-status-amber h-full rounded-full transition-all duration-500"
                  style={{ width: `${(amberItems.length / maxOne(totalMeds)) * 100}%` }}
                />
              </div>
            </div>

            {/* Rojo */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-status-red">Rojo (&lt; 6 meses - Prioridad Canje)</span>
                <span className="font-mono font-bold text-on-surface">
                  {redItems.length} ítems ({((redItems.length / maxOne(totalMeds)) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-surface-muted h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-status-red h-full rounded-full transition-all duration-500"
                  style={{ width: `${(redItems.length / maxOne(totalMeds)) * 100}%` }}
                />
              </div>
            </div>

            {/* Desabastecidos / Back order */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-status-backorder">Desabastecidos / Contingencia INVIMA</span>
                <span className="font-mono font-bold text-on-surface">
                  {backorderItems.length} ítems ({((backorderItems.length / maxOne(totalMeds)) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-surface-muted h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-status-backorder h-full rounded-full transition-all duration-500"
                  style={{ width: `${(backorderItems.length / maxOne(totalMeds)) * 100}%` }}
                />
              </div>
            </div>

            {/* Vencidos */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-status-expired">Vencidos / Retiro Obligatorio</span>
                <span className="font-mono font-bold text-on-surface">
                  {expiredItems.length} ítems ({((expiredItems.length / maxOne(totalMeds)) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-surface-muted h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-status-expired h-full rounded-full transition-all duration-500"
                  style={{ width: `${(expiredItems.length / maxOne(totalMeds)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Motivos de Reemplazo de Precintos */}
        <div className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>Causas de Apertura y Cambio de Precintos</span>
            </h2>
            <span className="text-xs font-mono text-on-surface-muted">Trazabilidad Total: {sealTraces.length}</span>
          </div>

          <div className="space-y-3 text-xs font-body">
            {[
              { key: 'revision_periodica', label: 'Revisión periódica (Auditoría mensual)', count: reasonCounts.revision_periodica, color: 'bg-primary' },
              { key: 'sin_apertura', label: 'Sin apertura (Precinto intacto confirmado)', count: reasonCounts.sin_apertura, color: 'bg-status-green' },
              { key: 'codigo_azul', label: 'Código azul (Emergencia vital / Paro)', count: reasonCounts.codigo_azul, color: 'bg-status-red' },
              { key: 'apertura_rotacion', label: 'Apertura para rotación y canje', count: reasonCounts.apertura_rotacion, color: 'bg-status-amber' },
              { key: 'auditoria_externa', label: 'Auditoría externa (Secretaría / INVIMA)', count: reasonCounts.auditoria_externa, color: 'bg-purple-600' }
            ].map(item => (
              <div key={item.key}>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-on-surface">{item.label}</span>
                  <span className="font-mono font-bold text-primary">
                    {item.count} ({((item.count / maxOne(sealTraces.length)) * 100).toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full bg-surface-muted h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`${item.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${(item.count / maxOne(sealTraces.length)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabla Resumen de Cumplimiento por Servicio Hospitalario */}
      <section className="bg-surface-card border border-outline rounded-xl shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-outline bg-surface flex items-center justify-between">
          <h2 className="font-headline font-bold text-sm text-on-surface flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" />
            <span>Matriz de Indicadores por Carro y Kit de Paro</span>
          </h2>
          <span className="text-xs font-mono text-on-surface-muted">Clínica Santillana · ADT-SRF-FR-025</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-muted border-b border-outline text-on-surface-muted uppercase text-[10px] tracking-wider font-label">
                <th className="py-2.5 px-4">Código &amp; Nombre</th>
                <th className="py-2.5 px-4">Servicio / Piso</th>
                <th className="py-2.5 px-4 text-center">Precinto Actual</th>
                <th className="py-2.5 px-4 text-center">Líneas Activas</th>
                <th className="py-2.5 px-4 text-center">Rojo (&lt;6m)</th>
                <th className="py-2.5 px-4 text-center">Amarillo (6-12m)</th>
                <th className="py-2.5 px-4 text-center">Cumplimiento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {carts.map(c => (
                <tr key={c.id} className="hover:bg-surface-muted/50 transition-colors">
                  <td className="py-3 px-4 font-body">
                    <span className="font-mono text-[10px] text-primary font-bold">{c.code}</span>
                    <div className="font-bold text-on-surface text-xs">{c.name}</div>
                  </td>
                  <td className="py-3 px-4 text-on-surface-muted">
                    {c.service} ({c.floor})
                  </td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-primary">
                    #{c.installedSeal}
                  </td>
                  <td className="py-3 px-4 text-center font-mono">
                    {c.activeLinesCount}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {c.redCount > 0 ? (
                      <span className="px-2 py-0.5 rounded-full bg-status-red text-white font-mono font-bold text-[10px]">
                        {c.redCount}
                      </span>
                    ) : (
                      <span className="text-on-surface-muted font-mono">0</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {c.amberCount > 0 ? (
                      <span className="px-2 py-0.5 rounded-full bg-status-amber text-white font-mono font-bold text-[10px]">
                        {c.amberCount}
                      </span>
                    ) : (
                      <span className="text-on-surface-muted font-mono">0</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-mono font-bold text-xs text-status-green">
                      {c.statusCompliance}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

function maxOne(val: number) {
  return Math.max(1, val);
}
