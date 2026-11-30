import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Key, Check, Users, UserCheck } from 'lucide-react';

export const LoginRBACView: React.FC = () => {
  const { auditStaff, currentUserRole, toggleRole } = useApp();
  const currentProfile = currentUserRole === 'qf' ? auditStaff.qf : auditStaff.nurse;

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 bg-primary text-white rounded-xl mx-auto flex items-center justify-center shadow-xs">
          <Key className="w-6 h-6" />
        </div>
        <h1 className="font-headline font-bold text-2xl text-on-surface">
          Control de Acceso Clínico y Roles (RBAC)
        </h1>
        <p className="text-xs text-on-surface-muted max-w-md mx-auto">
          Matriz de permisos estricta bajo resolución de habilitación hospitalaria e INVIMA.
        </p>
      </div>

      <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-2xs space-y-6">
        <div>
          <h2 className="font-headline font-bold text-base text-on-surface mb-3 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-primary" />
            <span>Sesión Activa</span>
          </h2>
          
          <div className="bg-surface p-4 rounded-xl border border-outline flex items-center justify-between">
            <div>
              <div className="font-bold text-base text-on-surface">{currentProfile.name}</div>
              <div className="font-mono text-xs text-primary font-semibold">{currentProfile.professionalId}</div>
              <div className="text-xs text-on-surface-muted mt-1">{currentProfile.department}</div>
            </div>

            <div className="text-right">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                currentUserRole === 'qf' 
                  ? 'bg-emerald-100 text-status-green border border-emerald-300' 
                  : 'bg-blue-100 text-primary border border-blue-300'
              }`}>
                {currentProfile.title}
              </span>
              <div className="mt-2">
                <button
                  onClick={toggleRole}
                  className="text-xs text-primary underline font-semibold hover:text-primary-hover"
                >
                  Cambiar a {currentUserRole === 'qf' ? auditStaff.nurse.title : auditStaff.qf.title}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Matriz RBAC */}
        <div className="space-y-3">
          <h3 className="font-headline font-bold text-sm text-on-surface">
            Matriz de Privilegios por Perfil
          </h3>

          <div className="border border-outline rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead className="bg-surface border-b border-outline font-label uppercase text-[10px] text-on-surface-muted">
                <tr>
                  <th className="p-3">Módulo / Acción</th>
                  <th className="p-3 text-center">Químico Farmacéutico</th>
                  <th className="p-3 text-center">Enfermería Superior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                <tr>
                  <td className="p-3 font-medium">Rotación y Reemplazo de Lotes</td>
                  <td className="p-3 text-center text-status-green font-bold">✓ Total</td>
                  <td className="p-3 text-center text-on-surface-muted">Solo Lectura</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Ruptura y Re-precintado de Candado</td>
                  <td className="p-3 text-center text-status-green font-bold">✓ Obligatorio (Doble)</td>
                  <td className="p-3 text-center text-status-green font-bold">✓ Obligatorio (Doble)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Checklist Físico Diario / Turno</td>
                  <td className="p-3 text-center text-status-green font-bold">✓ Auditoría</td>
                  <td className="p-3 text-center text-status-green font-bold">✓ Operativo</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Modificación de Catálogo Estándar</td>
                  <td className="p-3 text-center text-status-green font-bold">✓ Exclusivo QF</td>
                  <td className="p-3 text-center text-status-red font-bold">✕ Denegado</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
