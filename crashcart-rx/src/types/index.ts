export type SemaphoreStatus = 'expired' | 'red' | 'amber' | 'green' | 'backorder';

export type UserRole = 'qf' | 'nurse';

export interface ProfessionalProfile {
  name: string;
  title: string; // ej: "Químico Farmacéutico", "Enfermera Jefe de Servicio"
  role: UserRole;
  professionalId: string; // Registro o Tarjeta Profesional
  department: string;
}

export interface AuditStaffConfig {
  qf: ProfessionalProfile;
  nurse: ProfessionalProfile;
  coordinator?: ProfessionalProfile;
}

export interface MedicationItem {
  id: string;
  cartId: string;
  drawer: number; // Cajón 1 a 4 o sección de Kit
  drawerName: string;
  name: string;
  concentration: string;
  presentation: string;
  lot: string;
  expirationDate: string; // YYYY-MM-DD o 'NA'
  daysRemaining: number;
  status: SemaphoreStatus;
  standardQuantity: number;
  physicalQuantity: number;
  sanitaryRegistry: string; // INVIMA
  registryValidity?: string; // VIGENTE, fecha, etc.
  isHighRisk?: boolean;
  requiresRefrigeration?: boolean;
  notes?: string; // ej: "retirar", "cambiar", "desabastecido"
}

export type SealChangeReason = 
  | 'revision_periodica' 
  | 'sin_apertura' 
  | 'auditoria_externa' 
  | 'codigo_azul' 
  | 'apertura_rotacion';

export interface CrashCart {
  id: string;
  code: string;
  name: string;
  service: string;
  location: string;
  floor: string;
  installedSeal: string;
  installedSealDate: string; // YYYY-MM-DD
  previousSeal: string;
  previousSealDate: string; // YYYY-MM-DD
  lastAuditDate: string;
  category: 'carro' | 'kit';
  responsibleQF: string;
  responsibleNurse: string;
  statusCompliance: number;
  activeLinesCount: number;
  totalUnitsCount: number;
  expiredCount: number;
  redCount: number;
  amberCount: number;
  greenCount: number;
}

export interface SealTraceLog {
  id: string;
  cartId: string;
  cartName: string;
  cartCode: string;
  service: string;
  previousSealNumber: string;
  previousSealDate: string; // YYYY-MM-DD
  newSealNumber: string;
  newSealDate: string; // YYYY-MM-DD
  reason: SealChangeReason;
  reasonLabel: string;
  observations: string;
  responsibleQF: string;
  qfTitle: string;
  responsibleNurse: string;
  nurseTitle: string;
  createdAt: string;
}

export interface SealOpeningLog {
  id: string;
  cartId: string;
  brokenSealNumber: string;
  newSealNumber: string;
  reason: 'blue_code' | 'routine_audit' | 'rotation_replacement' | 'damaged_seal';
  reasonText: string;
  openedAt: string;
  qfSignatureName: string;
  qfTitle: string;
  qfProfessionalId: string;
  qfSignatureTimestamp: string;
  nurseSignatureName: string;
  nurseTitle: string;
  nurseProfessionalId: string;
  nurseSignatureTimestamp: string;
  itemsReplacedCount: number;
  notes: string;
  status: 'draft' | 'sealed';
}
