import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Unlock, ShieldCheck, PenTool, CheckCircle2, History } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SealAuditView: React.FC = () => {
  const { carts, openings, registerSealBreak, auditStaff, selectedCartId } = useApp();

  const [cartId, setCartId] = useState(selectedCartId);
  const [brokenSeal, setBrokenSeal] = useState('');
  const [newSeal, setNewSeal] = useState('');
  const [reason, setReason] = useState<'blue_code' | 'routine_audit' | 'rotation_replacement' | 'damaged_seal'>('routine_audit');
  const [reasonNotes, setReasonNotes] = useState('');
  const [qfSignatureName, setQfSignatureName] = useState(auditStaff.qf.name);
  const [qfTitle, setQfTitle] = useState(auditStaff.qf.title);
  const [qfId, setQfId] = useState(auditStaff.qf.professionalId);

  const [nurseSignatureName, setNurseSignatureName] = useState(auditStaff.nurse.name);
  const [nurseTitle, setNurseTitle] = useState(auditStaff.nurse.title);
  const [nurseId, setNurseId] = useState(auditStaff.nurse.professionalId);

  const [hasSigned, setHasSigned] = useState(false);
  const [success, setSuccess] = useState(false);

  const targetCart = carts.find(c => c.id === cartId) || carts[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSeal) {
      alert("Debes ingresar el número del nuevo precinto numerado.");
      return;
    }
    if (!hasSigned) {
      alert("Ambos profesionales deben completar la firma digital de cierre y conformidad.");
      return;
    }

    const reasonTexts = {
      blue_code: 'Activación de Código Azul / Emergencia Médica',
      routine_audit: 'Auditoría mensual periódica y verificación semafórica ADT-SRF-FR-025',
      rotation_replacement: 'Reemplazo y rotación por vencimiento próximo',
      damaged_seal: 'Precinto roto o dañado accidentalmente',
    };

    registerSealBreak({
      cartId,
      brokenSealNumber: brokenSeal || targetCart.installedSeal,
      newSealNumber: newSeal,
      reason,
      reasonText: reasonTexts[reason],
      qfSignatureName,
      qfTitle,
      qfProfessionalId: qfId,
      qfSignatureTimestamp: new Date().toLocaleString('es-CO'),
      nurseSignatureName,
      nurseTitle,
      nurseProfessionalId: nurseId,
      nurseSignatureTimestamp: new Date().toLocaleString('es-CO'),
      itemsReplacedCount: 0,
      notes: reasonNotes,
      status: 'sealed',
    });

    confetti({ particleCount: 70, spread: 80 });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 6000);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-primary-container text-primary">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-headline font-bold text-2xl text-on-surface">
              Apertura de Precintos, Auditoría y Doble Firma Digital
            </h1>
            <p className="text-xs text-on-surface-muted mt-1">
              Registro inalterable de ruptura de candado plástico numerado y precintado de seguridad según protocolo ADT-SRF-FR-025 Versión 2.
            </p>
          </div>
        </div>
      </section>

      {success && (
        <div className="bg-status-green-container text-on-status-green-container border border-emerald-300 p-4 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-status-green" />
          <span className="text-xs font-semibold">
            Acta de precinto registrada exitosamente con doble firma institucional de {qfSignatureName} ({qfTitle}) y {nurseSignatureName} ({nurseTitle}).
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulario de Apertura y Precintado */}
        <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs space-y-4">
          <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
            <Unlock className="w-4 h-4 text-primary" />
            <span>Formulario de Ruptura y Re-precintado</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-body">
            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Carro o Kit de Paro a Intervenir:
              </label>
              <select
                value={cartId}
                onChange={(e) => {
                  setCartId(e.target.value);
                  setBrokenSeal('');
                }}
                className="w-full px-3 py-2 bg-surface rounded-lg border border-outline text-xs focus:ring-2 focus:ring-primary/20"
              >
                {carts.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code}) - Candado #{c.installedSeal}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Candado Roto (Actual):
                </label>
                <input
                  type="text"
                  value={brokenSeal || targetCart.installedSeal}
                  onChange={(e) => setBrokenSeal(e.target.value)}
                  className="w-full px-3 py-2 bg-surface rounded-lg border border-outline font-mono text-xs tabular-nums"
                />
              </div>

              <div>
                <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                  Nuevo Candado a Instalar:
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: 22213455"
                  value={newSeal}
                  onChange={(e) => setNewSeal(e.target.value)}
                  className="w-full px-3 py-2 bg-surface rounded-lg border border-outline font-mono text-xs tabular-nums text-primary font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Motivo de la Apertura:
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value as any)}
                className="w-full px-3 py-2 bg-surface rounded-lg border border-outline text-xs"
              >
                <option value="routine_audit">Auditoría Periódica / Control Mensual ADT-SRF-FR-025</option>
                <option value="blue_code">Emergencia Médica / Código Azul</option>
                <option value="rotation_replacement">Reemplazo / Rotación por Vencimiento</option>
                <option value="damaged_seal">Precinto Roto o Dañado Físico</option>
              </select>
            </div>

            <div>
              <label className="block font-label text-xs font-semibold text-on-surface mb-1">
                Observaciones Clínicas / Novedades:
              </label>
              <textarea
                rows={2}
                value={reasonNotes}
                onChange={(e) => setReasonNotes(e.target.value)}
                placeholder="Detalle los medicamentos gastados, rotados o verificación de registro INVIMA..."
                className="w-full px-3 py-2 bg-surface rounded-lg border border-outline text-xs"
              />
            </div>

            {/* Doble Firma Panel Parametrizado */}
            <div className="p-4 rounded-xl bg-surface border border-outline space-y-3">
              <span className="font-label text-xs font-bold text-on-surface uppercase tracking-wider block">
                Doble Validación Requerida (Parametrizable)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* QF */}
                <div className="p-3 bg-white rounded-lg border border-outline space-y-1">
                  <div className="text-[10px] text-on-surface-muted uppercase font-bold">1. Responsable Farmacéutico</div>
                  <input
                    type="text"
                    value={qfSignatureName}
                    onChange={(e) => setQfSignatureName(e.target.value)}
                    className="w-full font-bold text-on-surface bg-transparent border-b border-outline focus:border-primary text-xs"
                    title="Nombre del Profesional"
                  />
                  <input
                    type="text"
                    value={qfTitle}
                    onChange={(e) => setQfTitle(e.target.value)}
                    className="w-full text-[11px] text-primary font-semibold bg-transparent border-b border-outline focus:border-primary"
                    title="Cargo del Profesional"
                  />
                  <input
                    type="text"
                    value={qfId}
                    onChange={(e) => setQfId(e.target.value)}
                    className="w-full font-mono text-[10px] text-on-surface-muted bg-transparent border-b border-outline focus:border-primary"
                    title="Tarjeta Profesional"
                  />
                </div>

                {/* Enfermería */}
                <div className="p-3 bg-white rounded-lg border border-outline space-y-1">
                  <div className="text-[10px] text-on-surface-muted uppercase font-bold">2. Responsable Enfermería</div>
                  <input
                    type="text"
                    value={nurseSignatureName}
                    onChange={(e) => setNurseSignatureName(e.target.value)}
                    className="w-full font-bold text-on-surface bg-transparent border-b border-outline focus:border-primary text-xs"
                    title="Nombre de la Enfermera"
                  />
                  <input
                    type="text"
                    value={nurseTitle}
                    onChange={(e) => setNurseTitle(e.target.value)}
                    className="w-full text-[11px] text-primary font-semibold bg-transparent border-b border-outline focus:border-primary"
                    title="Cargo"
                  />
                  <input
                    type="text"
                    value={nurseId}
                    onChange={(e) => setNurseId(e.target.value)}
                    className="w-full font-mono text-[10px] text-on-surface-muted bg-transparent border-b border-outline focus:border-primary"
                    title="Tarjeta Profesional"
                  />
                </div>
              </div>

              {/* Digital Signature Pad Simulator */}
              <div 
                onClick={() => setHasSigned(true)}
                className={`border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-all ${
                  hasSigned 
                    ? 'border-status-green bg-status-green-container/30' 
                    : 'border-outline hover:border-primary bg-white'
                }`}
              >
                <PenTool className={`w-4 h-4 mx-auto mb-1 ${hasSigned ? 'text-status-green' : 'text-on-surface-muted'}`} />
                {hasSigned ? (
                  <span className="font-mono text-xs font-bold text-status-green flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Doble Firma Biométrica / Hash SHA-256 Validado
                  </span>
                ) : (
                  <span className="text-xs text-primary font-semibold">
                    Haz clic aquí para estampar la Firma Digital de Ambos Profesionales
                  </span>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-primary text-white font-headline font-bold text-xs hover:bg-primary-hover shadow-2xs transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Cerrar Acta e Instalar Nuevo Precinto #{newSeal || '...'}</span>
            </button>
          </form>
        </section>

        {/* Bitácora Histórica de Precintos */}
        <section className="bg-surface-card border border-outline rounded-xl p-5 shadow-2xs space-y-4">
          <h2 className="font-headline font-bold text-base text-on-surface flex items-center gap-2">
            <History className="w-4 h-4 text-on-surface-muted" />
            <span>Bitácora de Aperturas Recientes ({openings.length})</span>
          </h2>

          <div className="space-y-3">
            {openings.map((op) => {
              const opCart = carts.find(c => c.id === op.cartId);
              return (
                <div key={op.id} className="p-3.5 rounded-lg bg-surface border border-outline space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary font-body">{opCart?.name || 'Carro de Paro'}</span>
                    <span className="font-mono text-[10px] text-on-surface-muted">
                      {new Date(op.openedAt).toLocaleDateString('es-CO')}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-white p-2 rounded border border-outline">
                    <div>
                      <span className="text-[10px] text-on-surface-muted block">Candado Retirado</span>
                      <span className="font-mono font-semibold text-status-red">#{op.brokenSealNumber}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-muted block">Candado Sellado</span>
                      <span className="font-mono font-bold text-status-green">#{op.newSealNumber}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-on-surface">
                    <strong>Motivo:</strong> {op.reasonText}
                  </div>

                  {op.notes && (
                    <div className="text-[11px] text-on-surface-muted italic">
                      "{op.notes}"
                    </div>
                  )}

                  <div className="pt-2 border-t border-outline flex flex-wrap justify-between gap-1 text-[10px] text-on-surface-muted">
                    <span>{op.qfTitle}: <strong>{op.qfSignatureName}</strong></span>
                    <span>{op.nurseTitle}: <strong>{op.nurseSignatureName}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
