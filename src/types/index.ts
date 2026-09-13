// ============================================
// TYPES — Dominio: Universidad Privada
// ============================================

export interface Course {
  id: string;
  /** Nombre del curso */
  name: string;
  /** Programa académico al que pertenece */
  program: string;
  /** Costo por crédito académico (COP) */
  creditCost: number;
  /** Cupos disponibles */
  availableSeats: number;
  /** Si el curso está vigente en la oferta actual */
  active: boolean;
}
