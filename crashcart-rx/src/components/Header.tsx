import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, RefreshCw, FileText, LayoutDashboard, 
  Settings, BarChart3, LockKeyhole, LogOut
} from 'lucide-react';

export const Header: React.FC = () => {
  const { auditStaff, currentUserRole, toggleRole, activeView, setActiveView, medications, logoutUser } = useApp();

  const redCount = medications.filter(m => m.status === 'red' || m.status === 'expired').length;
  const currentProfile = currentUserRole === 'qf' ? auditStaff.qf : auditStaff.nurse;

  return (
    <header className="sticky top-0 z-40 bg-surface-card border-b border-outline px-3 sm:px-6 py-2 shadow-xs">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <button 
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <img 
              src="/logo-clinica-santillana.png" 
              alt="Clínica Santillana" 
              className="h-8 sm:h-9 w-auto object-contain bg-white px-1.5 py-0.5 rounded border border-outline shadow-2xs"
            />
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-headline font-bold text-xs sm:text-sm text-primary tracking-tight">
                  VERIFICACIÓN STOCK CARRO DE PARO Y KITS
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-primary-container text-on-primary-container uppercase">
                  Oficial
                </span>
              </div>
              <span className="font-mono text-[10px] text-on-surface-muted block tabular-nums">
                ADT-SRF-FR-025 · Versión 2.0
              </span>
            </div>
          </button>
        </div>

        {/* Barra de navegación responsiva con scroll horizontal si es necesario */}
        <nav aria-label="Navegación principal" className="flex items-center gap-1 overflow-x-auto py-1 no-scrollbar">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`px-2.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-120 flex items-center gap-1 shrink-0 ${
              activeView === 'dashboard'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Inventario</span> (19)
          </button>

          <button
            onClick={() => setActiveView('seal-trace')}
            className={`px-2.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-120 flex items-center gap-1 shrink-0 ${
              activeView === 'seal-trace'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            <LockKeyhole className="w-3.5 h-3.5 text-primary" />
            <span>Precintos</span>
          </button>

          <button
            onClick={() => setActiveView('kpis')}
            className={`px-2.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-120 flex items-center gap-1 shrink-0 ${
              activeView === 'kpis'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-status-green" />
            <span>KPIs</span>
          </button>

          <button
            onClick={() => setActiveView('cart-detail')}
            className={`px-2.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-120 flex items-center gap-1 shrink-0 ${
              activeView === 'cart-detail'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Checklist</span>
          </button>

          <button
            onClick={() => setActiveView('rotation-planner')}
            className={`px-2.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-120 flex items-center gap-1 shrink-0 ${
              activeView === 'rotation-planner'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-status-amber" />
            <span>Rotación</span>
            {redCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-status-red text-white font-mono text-[9px] font-bold tabular-nums">
                {redCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveView('seal-audit')}
            className={`px-2.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-120 flex items-center gap-1 shrink-0 ${
              activeView === 'seal-audit'
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'text-on-surface-muted hover:bg-surface-muted hover:text-on-surface'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Aperturas</span>
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Pill de Profesional Activo con Cargo */}
          <button
            type="button"
            onClick={toggleRole}
            title="Alternar entre Químico Farmacéutico y Enfermera Jefe"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-surface-muted border border-outline hover:border-primary transition-all duration-120 shadow-2xs"
          >
            <span 
              className={`w-2 h-2 rounded-full ${currentUserRole === 'qf' ? 'bg-status-green' : 'bg-primary'}`} 
              aria-hidden="true" 
            />
            <div className="text-left leading-tight hidden lg:block">
              <span className="font-label text-xs font-bold text-on-surface block">
                {currentProfile.name.split(' ')[0]} {currentProfile.name.split(' ')[1] || ''}
              </span>
              <span className="text-[9px] text-on-surface-muted font-body block truncate max-w-[120px]">
                {currentProfile.title}
              </span>
            </div>
            <span className="text-[9px] text-on-surface-muted font-mono bg-white px-1.5 py-0.5 rounded border border-outline">
              Alternar
            </span>
          </button>

          {/* Botón de Parametrización de Personal */}
          <button
            onClick={() => setActiveView('staff-config')}
            className={`p-2 rounded-lg border transition-colors flex items-center gap-1 text-xs font-semibold ${
              activeView === 'staff-config'
                ? 'bg-primary text-white border-primary'
                : 'text-on-surface-muted hover:text-on-surface bg-surface border-outline'
            }`}
            title="Parametrizar Profesionales y Cargos"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden xl:inline">Personal</span>
          </button>

          {/* Botón de Cerrar Sesión */}
          <button
            onClick={logoutUser}
            className="p-2 rounded-lg border border-outline bg-surface text-status-red hover:bg-red-50 hover:border-red-200 transition-colors"
            title="Cerrar Sesión Segura"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
