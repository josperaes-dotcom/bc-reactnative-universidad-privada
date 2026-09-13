// ============================================================
// TYPES — Dominio: Universidad Privada
// ============================================================
// Recurso mostrado en cada tarjeta: Course (curso académico).

export interface Course {
  id: string;
  name: string;
  program: string;
  professor: string;
  credits: number;
  imageUri: string;
}
