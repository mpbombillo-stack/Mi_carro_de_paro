import React from 'react';
import { Header } from './Header';
import { DashboardView } from './DashboardView';
import { CartDetailView } from './CartDetailView';
import { RotationPlannerView } from './RotationPlannerView';
import { SealAuditView } from './SealAuditView';
import { SealTraceabilityView } from './SealTraceabilityView';
import { KPIsView } from './KPIsView';
import { StaffConfigView } from './StaffConfigView';
import { LoginView } from './LoginView';
import { useApp } from '../context/AppContext';

export const MainLayout: React.FC = () => {
  const { activeView, isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col font-body">
      <Header />
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6">
        {activeView === 'dashboard' && <DashboardView />}
        {activeView === 'seal-trace' && <SealTraceabilityView />}
        {activeView === 'kpis' && <KPIsView />}
        {activeView === 'cart-detail' && <CartDetailView />}
        {activeView === 'rotation-planner' && <RotationPlannerView />}
        {activeView === 'seal-audit' && <SealAuditView />}
        {activeView === 'staff-config' && <StaffConfigView />}
      </main>

      <footer className="border-t border-outline bg-surface-card py-4 px-6 text-xs text-on-surface-muted font-body">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <img 
              src="/logo-clinica-santillana.png" 
              alt="Clínica Santillana" 
              className="h-6 w-auto object-contain bg-white px-1 py-0.5 rounded border border-outline"
            />
            <span>VERIFICACIÓN STOCK CARRO DE PARO Y KITS © 2026</span>
            <span className="text-on-surface-muted">·</span>
            <span>By <strong>Quimera Rx</strong> (Q.F. Mauricio Alejandro Suaza Gutierrez)</span>
            <a 
              href="https://instagram.com/Quimera_Rx" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-primary hover:underline font-mono font-bold"
            >
              @Quimera_Rx
            </a>
          </div>
          <span className="font-mono text-[11px] shrink-0">ADT-SRF-FR-025 · Versión 2.0</span>
        </div>
      </footer>
    </div>
  );
};
