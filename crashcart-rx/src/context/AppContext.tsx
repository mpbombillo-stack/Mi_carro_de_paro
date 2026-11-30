import React, { createContext, useContext, useState, useEffect } from 'react';
import { CrashCart, MedicationItem, SealOpeningLog, SealTraceLog, AuditStaffConfig, ProfessionalProfile, SealChangeReason } from '../types';
import { INITIAL_CARTS, INITIAL_MEDICATIONS, INITIAL_OPENINGS, INITIAL_SEAL_TRACES, INITIAL_AUDIT_STAFF } from '../data/mockData';

interface AppContextType {
  isAuthenticated: boolean;
  loginUser: (email: string, pass: string, role: 'qf' | 'nurse') => Promise<boolean>;
  logoutUser: () => void;
  auditStaff: AuditStaffConfig;
  updateStaffMember: (type: 'qf' | 'nurse' | 'coordinator', profile: Partial<ProfessionalProfile>) => void;
  currentUserRole: 'qf' | 'nurse';
  toggleRole: () => void;
  carts: CrashCart[];
  medications: MedicationItem[];
  openings: SealOpeningLog[];
  sealTraces: SealTraceLog[];
  selectedCartId: string;
  setSelectedCartId: (id: string) => void;
  activeView: 'dashboard' | 'cart-detail' | 'rotation-planner' | 'seal-audit' | 'seal-trace' | 'kpis' | 'staff-config';
  setActiveView: (view: 'dashboard' | 'cart-detail' | 'rotation-planner' | 'seal-audit' | 'seal-trace' | 'kpis' | 'staff-config') => void;
  updateMedicationQuantity: (medId: string, qty: number) => void;
  rotateMedication: (medId: string, newLot: string, newExpDate: string) => void;
  registerSealBreak: (log: Omit<SealOpeningLog, 'id' | 'openedAt'>) => void;
  registerSealTrace: (data: {
    cartId: string;
    previousSealNumber: string;
    previousSealDate: string;
    newSealNumber: string;
    newSealDate: string;
    reason: SealChangeReason;
    reasonLabel: string;
    observations: string;
  }) => void;
  resetToOfficialData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('crashcart_auth_session') === 'true';
  });

  const [auditStaff, setAuditStaff] = useState<AuditStaffConfig>(() => {
    const saved = localStorage.getItem('crashcart_staff_v2');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_STAFF;
  });

  const [currentUserRole, setCurrentUserRole] = useState<'qf' | 'nurse'>('qf');

  const [carts, setCarts] = useState<CrashCart[]>(() => {
    const saved = localStorage.getItem('crashcart_carts_v2');
    return saved ? JSON.parse(saved) : INITIAL_CARTS;
  });

  const [medications, setMedications] = useState<MedicationItem[]>(() => {
    const saved = localStorage.getItem('crashcart_meds_v2');
    return saved ? JSON.parse(saved) : INITIAL_MEDICATIONS;
  });

  const [openings, setOpenings] = useState<SealOpeningLog[]>(() => {
    const saved = localStorage.getItem('crashcart_openings_v2');
    return saved ? JSON.parse(saved) : INITIAL_OPENINGS;
  });

  const [sealTraces, setSealTraces] = useState<SealTraceLog[]>(() => {
    const saved = localStorage.getItem('crashcart_seal_traces_v2');
    return saved ? JSON.parse(saved) : INITIAL_SEAL_TRACES;
  });

  const [selectedCartId, setSelectedCartId] = useState<string>('cp-urgencias');
  const [activeView, setActiveView] = useState<'dashboard' | 'cart-detail' | 'rotation-planner' | 'seal-audit' | 'seal-trace' | 'kpis' | 'staff-config'>('dashboard');

  useEffect(() => {
    localStorage.setItem('crashcart_staff_v2', JSON.stringify(auditStaff));
  }, [auditStaff]);

  useEffect(() => {
    localStorage.setItem('crashcart_carts_v2', JSON.stringify(carts));
  }, [carts]);

  useEffect(() => {
    localStorage.setItem('crashcart_meds_v2', JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem('crashcart_openings_v2', JSON.stringify(openings));
  }, [openings]);

  useEffect(() => {
    localStorage.setItem('crashcart_seal_traces_v2', JSON.stringify(sealTraces));
  }, [sealTraces]);

  const loginUser = async (identifier: string, pass: string, role: 'qf' | 'nurse'): Promise<boolean> => {
    try {
      const cleanId = identifier.trim().toLowerCase();
      // Credenciales de Super Admin
      if ((cleanId === '@mausugu' || cleanId === 'mausugu' || cleanId === 'mausugu@santillana.com' || cleanId === 'farmacovigilanciaccc@gmail.com') && pass === 'Mimo1025@') {
        setIsAuthenticated(true);
        setCurrentUserRole('qf');
        localStorage.setItem('crashcart_auth_session', 'true');
        return true;
      }

      // Acceso clínico estándar
      if ((cleanId.includes('@') || cleanId.startsWith('@')) && pass.length >= 4) {
        setIsAuthenticated(true);
        setCurrentUserRole(role);
        localStorage.setItem('crashcart_auth_session', 'true');
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('crashcart_auth_session');
  };

  const updateStaffMember = (type: 'qf' | 'nurse' | 'coordinator', profile: Partial<ProfessionalProfile>) => {
    setAuditStaff(prev => {
      const current = prev[type] || {
        name: '',
        title: '',
        role: type === 'nurse' ? 'nurse' : 'qf',
        professionalId: '',
        department: '',
      };
      return {
        ...prev,
        [type]: {
          ...current,
          ...profile,
        },
      };
    });
  };

  const toggleRole = () => {
    setCurrentUserRole(prev => (prev === 'qf' ? 'nurse' : 'qf'));
  };

  const updateMedicationQuantity = (medId: string, qty: number) => {
    setMedications(prev => prev.map(m => m.id === medId ? { ...m, physicalQuantity: qty } : m));
  };

  const rotateMedication = (medId: string, newLot: string, newExpDate: string) => {
    const today = new Date();
    const exp = new Date(newExpDate);
    const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    let status: MedicationItem['status'] = 'green';
    if (diffDays <= 0) status = 'expired';
    else if (diffDays <= 180) status = 'red';
    else if (diffDays <= 365) status = 'amber';

    setMedications(prev => prev.map(m => {
      if (m.id === medId) {
        return {
          ...m,
          lot: newLot,
          expirationDate: newExpDate,
          daysRemaining: diffDays,
          status,
          notes: 'Rotado / Canjeado en auditoría',
        };
      }
      return m;
    }));
  };

  const registerSealBreak = (logData: Omit<SealOpeningLog, 'id' | 'openedAt'>) => {
    const newLog: SealOpeningLog = {
      ...logData,
      id: `log-${Date.now()}`,
      openedAt: new Date().toISOString(),
    };
    setOpenings(prev => [newLog, ...prev]);

    setCarts(prev => prev.map(c => {
      if (c.id === logData.cartId) {
        return {
          ...c,
          previousSeal: c.installedSeal,
          previousSealDate: c.installedSealDate || '2026-10-30',
          installedSeal: logData.newSealNumber,
          installedSealDate: new Date().toISOString().split('T')[0],
          lastAuditDate: new Date().toISOString().split('T')[0],
        };
      }
      return c;
    }));
  };

  const registerSealTrace = (data: {
    cartId: string;
    previousSealNumber: string;
    previousSealDate: string;
    newSealNumber: string;
    newSealDate: string;
    reason: SealChangeReason;
    reasonLabel: string;
    observations: string;
  }) => {
    const targetCart = carts.find(c => c.id === data.cartId);
    const newTrace: SealTraceLog = {
      id: `trace-${Date.now()}`,
      cartId: data.cartId,
      cartName: targetCart?.name || 'Carro / Kit de Paro',
      cartCode: targetCart?.code || 'CP-GEN',
      service: targetCart?.service || 'Servicio Hospitalario',
      previousSealNumber: data.previousSealNumber,
      previousSealDate: data.previousSealDate,
      newSealNumber: data.newSealNumber,
      newSealDate: data.newSealDate,
      reason: data.reason,
      reasonLabel: data.reasonLabel,
      observations: data.observations,
      responsibleQF: auditStaff.qf.name,
      qfTitle: auditStaff.qf.title,
      responsibleNurse: auditStaff.nurse.name,
      nurseTitle: auditStaff.nurse.title,
      createdAt: new Date().toISOString(),
    };

    setSealTraces(prev => [newTrace, ...prev]);

    // Actualizar datos del carro intervenido
    setCarts(prev => prev.map(c => {
      if (c.id === data.cartId) {
        return {
          ...c,
          previousSeal: data.previousSealNumber,
          previousSealDate: data.previousSealDate,
          installedSeal: data.newSealNumber,
          installedSealDate: data.newSealDate,
          lastAuditDate: data.newSealDate,
        };
      }
      return c;
    }));
  };

  const resetToOfficialData = () => {
    localStorage.removeItem('crashcart_staff_v2');
    localStorage.removeItem('crashcart_carts_v2');
    localStorage.removeItem('crashcart_meds_v2');
    localStorage.removeItem('crashcart_openings_v2');
    localStorage.removeItem('crashcart_seal_traces_v2');
    setAuditStaff(INITIAL_AUDIT_STAFF);
    setCarts(INITIAL_CARTS);
    setMedications(INITIAL_MEDICATIONS);
    setOpenings(INITIAL_OPENINGS);
    setSealTraces(INITIAL_SEAL_TRACES);
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated,
      loginUser,
      logoutUser,
      auditStaff,
      updateStaffMember,
      currentUserRole,
      toggleRole,
      carts,
      medications,
      openings,
      sealTraces,
      selectedCartId,
      setSelectedCartId,
      activeView,
      setActiveView,
      updateMedicationQuantity,
      rotateMedication,
      registerSealBreak,
      registerSealTrace,
      resetToOfficialData,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
