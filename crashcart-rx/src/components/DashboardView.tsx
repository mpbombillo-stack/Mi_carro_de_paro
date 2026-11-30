import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SemaphoreBadge } from './SemaphoreBadge';
import { Search, ShieldAlert, CheckCircle2, Clock, AlertTriangle, ArrowRight, Lock, Building2, Package } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { carts, medications, setSelectedCartId, setActiveView, auditStaff } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'carro' | 'kit'>('all');

  const filteredCarts = carts.filter(c => {
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesService = selectedService === 'all' || c.service.toLowerCase().includes(selectedService.toLowerCase());
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesService && matchesSearch;
  });

  const totalExpired = medications.filter(m => m.status === 'expired').length;
  const totalRed = medications.filter(m => m.status === 'red').length;
  const totalAmber = medications.filter(m => m.status === 'amber').length;
  const totalBackorder = medications.filter(m => m.status === 'backorder').length;

  return (
    <div className="space-y-6">
      {/* Banner de Auditoría Institucional */}
      <div className="bg-primary-container/60 border border-primary/20 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div>
          <span className="font-bold text-primary font-headline uppercase text-[11px] tracking-wider block">
            Auditoría Farmacéutica Hospitalaria — ADT-SRF-FR-025 · Versión 2.0
          </span>
          <p className="text-on-primary-container mt-0.5">
            Responsable QF: <strong>{auditStaff.qf.name}</strong> ({auditStaff.qf.title}) · Responsable Enfermería: <strong>{auditStaff.nurse.name}</strong> ({auditStaff.nurse.title})
          </p>
        </div>
        <button
          onClick={() => setActiveView('staff-config')}
          className="text-primary hover:underline font-bold self-start md:self-auto whitespace-nowrap"
        >
          Editar Profesionales y Cargos →
        </button>
      </div>

      {/* Top Banner KPI Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Unidades y Carros</span>
            <CheckCircle2 className="w-5 h-5 text-status-green" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-on-surface tabular-nums">{carts.length}</span>
            <span className="text-xs text-status-green font-semibold">100% Importados</span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            {carts.filter(c => c.category === 'carro').length} Carros de Paro y {carts.filter(c => c.category === 'kit').length} Kits de Emergencia.
          </p>
        </div>

        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Para Rotar (&lt; 6 meses)</span>
            <AlertTriangle className="w-5 h-5 text-status-red" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-status-red tabular-nums">{totalRed}</span>
            <span className="text-xs text-on-surface-muted">ítems en semáforo rojo</span>
          </div>
          <button 
            onClick={() => setActiveView('rotation-planner')}
            className="text-xs text-primary font-semibold hover:underline mt-2 inline-flex items-center gap-1"
          >
            Ver planificador de rotación <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">En Observación (6-12 m)</span>
            <Clock className="w-5 h-5 text-status-amber" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-status-amber tabular-nums">{totalAmber}</span>
            <span className="text-xs text-on-surface-muted">ítems semáforo amarillo</span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            En seguimiento para canje con Farmacia Central.
          </p>
        </div>

        <div className="bg-surface-card p-5 rounded-xl border border-outline shadow-2xs">
          <div className="flex items-center justify-between text-on-surface-muted mb-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider">Vencidos / Desabastecidos</span>
            <ShieldAlert className="w-5 h-5 text-status-expired" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-status-expired tabular-nums">{totalExpired}</span>
            <span className="text-xs text-on-surface-muted">vencidos · {totalBackorder} desabast.</span>
          </div>
          <p className="text-xs text-on-surface-muted mt-2">
            Marcados con actas y observaciones de contingencia INVIMA.
          </p>
        </div>
      </section>

      {/* Omnibox Clinical Search & Filters */}
      <section className="bg-surface-card p-4 rounded-xl border border-outline shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-muted" />
          <input
            type="text"
            placeholder="Buscar por carro, kit, servicio o ubicación..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface text-sm rounded-lg border border-outline focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-body"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <span className="text-xs font-bold text-on-surface-muted uppercase whitespace-nowrap">Tipo:</span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'all' ? 'bg-primary text-white' : 'bg-surface text-on-surface-muted border border-outline'
            }`}
          >
            Todos ({carts.length})
          </button>
          <button
            onClick={() => setSelectedCategory('carro')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'carro' ? 'bg-primary text-white' : 'bg-surface text-on-surface-muted border border-outline'
            }`}
          >
            Carros de Paro ({carts.filter(c => c.category === 'carro').length})
          </button>
          <button
            onClick={() => setSelectedCategory('kit')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'kit' ? 'bg-primary text-white' : 'bg-surface text-on-surface-muted border border-outline'
            }`}
          >
            Kits Especiales ({carts.filter(c => c.category === 'kit').length})
          </button>
        </div>
      </section>

      {/* Grid of Hospital Crash Carts & Kits */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline font-bold text-lg text-on-surface">
            Inventario Oficial de Carros y Kits de Paro ({filteredCarts.length})
          </h2>
          <span className="text-xs text-on-surface-muted font-mono">
            ADT-SRF-FR-025 · Versión 2.0
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCarts.map((cart) => (
            <div
              key={cart.id}
              className="bg-surface-card border border-outline hover:border-primary/50 transition-all duration-120 rounded-xl p-4 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-primary bg-primary-container px-2 py-0.5 rounded">
                        {cart.code}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-surface border border-outline uppercase text-on-surface-muted">
                        {cart.category === 'carro' ? 'Carro' : 'Kit'}
                      </span>
                    </div>
                    <h3 className="font-headline font-bold text-base text-on-surface mt-1 leading-snug">
                      {cart.name}
                    </h3>
                    <p className="text-[11px] text-on-surface-muted flex items-center gap-1 mt-0.5">
                      <Building2 className="w-3 h-3 text-on-surface-muted shrink-0" />
                      <span>{cart.service} ({cart.floor})</span>
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-status-green block">
                      {cart.statusCompliance}%
                    </span>
                    <span className="text-[10px] font-mono text-on-surface-muted">
                      {cart.activeLinesCount} líneas
                    </span>
                  </div>
                </div>

                {/* Candado / Precinto Info */}
                <div className="grid grid-cols-2 gap-2 my-3 bg-surface p-2.5 rounded-lg border border-outline text-xs">
                  <div>
                    <span className="text-[10px] font-label text-on-surface-muted block">Candado Instalado</span>
                    <span className="font-mono font-bold text-primary flex items-center gap-1">
                      <Lock className="w-3 h-3" /> #{cart.installedSeal}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-label text-on-surface-muted block">Candado Anterior</span>
                    <span className="font-mono text-on-surface-muted">
                      #{cart.previousSeal}
                    </span>
                  </div>
                </div>

                {/* Semáforo Breakdown */}
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  {cart.redCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-status-red text-white text-[10px] font-bold">
                      {cart.redCount} &lt;6m
                    </span>
                  )}
                  {cart.amberCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-status-amber text-white text-[10px] font-bold">
                      {cart.amberCount} (6-12m)
                    </span>
                  )}
                  {cart.expiredCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-status-expired text-white text-[10px] font-bold">
                      {cart.expiredCount} Vencidos
                    </span>
                  )}
                  {cart.redCount === 0 && cart.expiredCount === 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-status-green text-[10px] font-bold border border-emerald-300">
                      Conforme
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-outline">
                <span className="text-[11px] text-on-surface-muted font-body">
                  Ubicación: <strong>{cart.location.split('/')[0]}</strong>
                </span>

                <button
                  onClick={() => {
                    setSelectedCartId(cart.id);
                    setActiveView('cart-detail');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-hover transition-colors flex items-center gap-1"
                >
                  Abrir Checklist <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
