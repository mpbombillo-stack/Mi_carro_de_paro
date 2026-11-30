import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, UserCheck, Shield, CheckCircle2, RotateCcw, Save } from 'lucide-react';
import confetti from 'canvas-confetti';

export const StaffConfigView: React.FC = () => {
  const { auditStaff, updateStaffMember, resetToOfficialData } = useApp();
  
  const [qfName, setQfName] = useState(auditStaff.qf.name);
  const [qfTitle, setQfTitle] = useState(auditStaff.qf.title);
  const [qfId, setQfId] = useState(auditStaff.qf.professionalId);
  const [qfDept, setQfDept] = useState(auditStaff.qf.department);

  const [nurseName, setNurseName] = useState(auditStaff.nurse.name);
  const [nurseTitle, setNurseTitle] = useState(auditStaff.nurse.title);
  const [nurseId, setNurseId] = useState(auditStaff.nurse.professionalId);
  const [nurseDept, setNurseDept] = useState(auditStaff.nurse.department);

  const [coordName, setCoordName] = useState(auditStaff.coordinator?.name || '');
  const [coordTitle, setCoordTitle] = useState(auditStaff.coordinator?.title || '');
  const [coordId, setCoordId] = useState(auditStaff.coordinator?.professionalId || '');
  const [coordDept, setCoordDept] = useState(auditStaff.coordinator?.department || '');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStaffMember('qf', {
      name: qfName,
      title: qfTitle,
      professionalId: qfId,
      department: qfDept,
    });
    updateStaffMember('nurse', {
      name: nurseName,
      title: nurseTitle,
      professionalId: nurseId,
      department: nurseDept,
    });
    updateStaffMember('coordinator', {
      name: coordName,
      title: coordTitle,
      professionalId: coordId,
      department: coordDept,
    });

    confetti({ particleCount: 50, spread: 60 });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-surface-card border border-outline rounded-xl p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-container text-primary rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-headline font-bold text-2xl text-on-surface">
                Parametrización de Profesionales y Cargos de Auditoría
              </h1>
              <p className="text-xs text-on-surface-muted mt-0.5">
                Configura los nombres, cargos, registros profesionales y áreas de quienes firman y ejecutan la auditoría según norma ADT-SRF-FR-025.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (confirm("¿Deseas restaurar los nombres y datos oficiales del documento?")) {
                resetToOfficialData();
                setQfName("Mauricio Alejandro Suaza Gutierrez");
                setQfTitle("Químico Farmacéutico");
                setNurseName("Jefe de Enfermería");
                setNurseTitle("Enfermera Jefe de Servicio");
              }
            }}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-outline text-on-surface hover:bg-surface flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-on-surface-muted" />
            <span>Restaurar Valores Oficiales</span>
          </button>
        </div>

        {savedSuccess && (
          <div className="mt-4 bg-status-green-container text-on-status-green-container border border-emerald-300 p-3.5 rounded-lg flex items-center gap-2.5 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-status-green" />
            <span>Profesionales y cargos actualizados correctamente. Se aplicarán de inmediato a todas las actas y firmas digitales.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="mt-6 space-y-6 text-xs font-body">
          {/* Químico Farmacéutico */}
          <div className="p-4 rounded-xl bg-surface border border-outline space-y-4">
            <div className="flex items-center gap-2 border-b border-outline pb-2">
              <Shield className="w-4 h-4 text-status-green" />
              <h2 className="font-headline font-bold text-sm text-on-surface">
                1. Profesional Químico Farmacéutico (Líder Farmacovigilancia y Auditoría)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Nombre Completo:
                </label>
                <input
                  type="text"
                  required
                  value={qfName}
                  onChange={(e) => setQfName(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Cargo / Título Oficial:
                </label>
                <input
                  type="text"
                  required
                  value={qfTitle}
                  onChange={(e) => setQfTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Tarjeta o Registro Profesional (INVIMA/Rethus):
                </label>
                <input
                  type="text"
                  required
                  value={qfId}
                  onChange={(e) => setQfId(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline font-mono text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Servicio / Departamento Asignado:
                </label>
                <input
                  type="text"
                  required
                  value={qfDept}
                  onChange={(e) => setQfDept(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          {/* Enfermería Superior */}
          <div className="p-4 rounded-xl bg-surface border border-outline space-y-4">
            <div className="flex items-center gap-2 border-b border-outline pb-2">
              <UserCheck className="w-4 h-4 text-primary" />
              <h2 className="font-headline font-bold text-sm text-on-surface">
                2. Profesional de Enfermería (Jefe de Servicio / Delegado)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Nombre Completo:
                </label>
                <input
                  type="text"
                  required
                  value={nurseName}
                  onChange={(e) => setNurseName(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Cargo / Título Oficial:
                </label>
                <input
                  type="text"
                  required
                  value={nurseTitle}
                  onChange={(e) => setNurseTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Tarjeta o Registro Profesional (Rethus):
                </label>
                <input
                  type="text"
                  required
                  value={nurseId}
                  onChange={(e) => setNurseId(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline font-mono text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Servicio / Servicio Clínico a Cargo:
                </label>
                <input
                  type="text"
                  required
                  value={nurseDept}
                  onChange={(e) => setNurseDept(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>

          {/* Coordinador(a) Institucional */}
          <div className="p-4 rounded-xl bg-surface border border-outline space-y-4">
            <div className="flex items-center gap-2 border-b border-outline pb-2">
              <Shield className="w-4 h-4 text-status-amber" />
              <h2 className="font-headline font-bold text-sm text-on-surface">
                3. Coordinación de Calidad / Seguridad del Paciente (Opcional / Comité)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Nombre Completo:
                </label>
                <input
                  type="text"
                  value={coordName}
                  onChange={(e) => setCoordName(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Cargo / Comité:
                </label>
                <input
                  type="text"
                  value={coordTitle}
                  onChange={(e) => setCoordTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-outline text-xs"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-primary text-white font-headline font-bold text-xs hover:bg-primary-hover shadow-xs flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Guardar Parámetros de Auditoría</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
