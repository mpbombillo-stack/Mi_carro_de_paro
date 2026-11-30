import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Mail, Key, ShieldCheck, AlertCircle, ArrowRight, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LoginView: React.FC = () => {
  const { loginUser, auditStaff } = useApp();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'qf' | 'nurse'>('qf');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const success = await loginUser(email, password, selectedRole);
    setLoading(false);

    if (success) {
      confetti({ particleCount: 50, spread: 60 });
    } else {
      setErrorMsg("Credenciales no válidas o acceso denegado. Verifique su usuario institucional.");
    }
  };

  const handleQuickDemo = (role: 'qf' | 'nurse' | 'superadmin') => {
    if (role === 'superadmin') {
      setSelectedRole('qf');
      setEmail('@mausugu');
      setPassword('Mimo1025@');
    } else if (role === 'qf') {
      setSelectedRole('qf');
      setEmail('farmacovigilanciaccc@gmail.com');
      setPassword('Mimo1025@');
    } else {
      setSelectedRole('nurse');
      setEmail('enfermeria.urgencias@santillana.com');
      setPassword('clinica2026');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center px-4 py-8">
      <div className="max-w-md w-full space-y-6">
        {/* Encabezado Institucional */}
        <div className="text-center space-y-3">
          <img 
            src="/logo-clinica-santillana.png" 
            alt="Clínica Santillana" 
            className="h-14 mx-auto w-auto object-contain bg-white px-3 py-1 rounded-xl border border-outline shadow-xs"
          />
          <div>
            <h1 className="font-headline font-bold text-xl text-primary tracking-tight">
              VERIFICACIÓN STOCK CARRO DE PARO Y KITS
            </h1>
            <p className="font-mono text-xs text-on-surface-muted mt-0.5">
              ADT-SRF-FR-025 · Versión 2.0 · Sistema Clínico Seguro
            </p>
          </div>
        </div>

        {/* Card de Inicio de Sesión */}
        <div className="bg-surface-card border border-outline rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="border-b border-outline pb-3">
            <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              <span>Ingreso Seguro al Sistema</span>
            </h2>
            <p className="text-xs text-on-surface-muted mt-0.5">
              Autenticación bajo estándares de Farmacovigilancia y Habilitación Hospitalaria.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-status-red-container text-on-status-red-container rounded-lg border border-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-status-red" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-body">
            {/* Selección de Rol Profesional */}
            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1.5">
                Perfil de Ingreso:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole('qf')}
                  className={`p-2.5 rounded-lg border text-left transition-colors flex items-center gap-2 ${
                    selectedRole === 'qf'
                      ? 'bg-primary-container border-primary text-primary font-bold shadow-2xs'
                      : 'bg-surface border-outline text-on-surface-muted hover:border-primary/50'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-xs">Químico Farmacéutico</span>
                    <span className="text-[10px] font-normal opacity-80">Auditoría / FEFO</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('nurse')}
                  className={`p-2.5 rounded-lg border text-left transition-colors flex items-center gap-2 ${
                    selectedRole === 'nurse'
                      ? 'bg-primary-container border-primary text-primary font-bold shadow-2xs'
                      : 'bg-surface border-outline text-on-surface-muted hover:border-primary/50'
                  }`}
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-xs">Enfermería</span>
                    <span className="text-[10px] font-normal opacity-80">Revisión Turno</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Correo o Usuario Institucional */}
            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Usuario o Correo Institucional:
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-muted" />
                <input
                  type="text"
                  required
                  placeholder="@mausugu o usuario@clinicasantillana.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-surface text-xs rounded-lg border border-outline focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            {/* Contraseña */}
            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Contraseña de Acceso:
              </label>
              <div className="relative">
                <Key className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-muted" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-surface text-xs rounded-lg border border-outline focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-white font-headline font-bold text-xs hover:bg-primary-hover shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span>Validando credenciales...</span>
              ) : (
                <>
                  <span>Ingresar a la Plataforma</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Accesos rápidos autorizados */}
          <div className="pt-3 border-t border-outline text-center">
            <span className="text-[11px] text-on-surface-muted block mb-2 font-medium">
              Accesos autorizados predeterminados:
            </span>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('superadmin')}
                className="flex-1 py-1.5 px-2 bg-primary-container text-primary rounded border border-primary/30 text-[11px] font-bold hover:bg-primary-container/80 transition-colors"
              >
                Super Admin (@mausugu)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('nurse')}
                className="flex-1 py-1.5 px-2 bg-surface hover:bg-surface-muted rounded border border-outline text-[11px] text-on-surface font-semibold transition-colors"
              >
                Enfermería Turno
              </button>
            </div>
          </div>
        </div>

        <div className="text-center text-[11px] text-on-surface-muted space-y-1.5">
          <div className="p-2.5 rounded-xl bg-surface-card border border-outline shadow-2xs inline-block">
            <span className="text-xs font-bold text-primary font-headline block">
              Desarrollado por Quimera Rx
            </span>
            <span className="text-[11px] text-on-surface font-medium block">
              Q.F. Mauricio Alejandro Suaza Gutierrez
            </span>
            <a 
              href="https://instagram.com/Quimera_Rx" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] text-primary hover:underline font-mono font-bold inline-flex items-center gap-1 mt-0.5"
            >
              Instagram: @Quimera_Rx ↗
            </a>
          </div>
          <p className="text-[10px] text-on-surface-muted">Trazabilidad protegida por Row Level Security (RLS) en Supabase.</p>
          <p className="text-[10px] text-on-surface-muted">© 2026 Clínica Santillana — Manizales, Caldas.</p>
        </div>
      </div>
    </div>
  );
};
