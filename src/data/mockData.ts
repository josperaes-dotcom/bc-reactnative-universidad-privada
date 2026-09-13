import { Course } from '../types';

// ============================================
// MOCK DATA — Oferta académica (Universidad Privada)
// ============================================

export const COURSES: Course[] = [
  { id: '1', name: 'Programación I', program: 'Ingeniería de Sistemas', creditCost: 185000, availableSeats: 40, active: true },
  { id: '2', name: 'Estructuras de Datos', program: 'Ingeniería de Sistemas', creditCost: 185000, availableSeats: 35, active: true },
  { id: '3', name: 'Bases de Datos', program: 'Ingeniería de Sistemas', creditCost: 195000, availableSeats: 30, active: true },
  { id: '4', name: 'Cálculo Diferencial', program: 'Ciencias Básicas', creditCost: 150000, availableSeats: 50, active: true },
  { id: '5', name: 'Álgebra Lineal', program: 'Ciencias Básicas', creditCost: 150000, availableSeats: 45, active: true },
  { id: '6', name: 'Física Mecánica', program: 'Ciencias Básicas', creditCost: 160000, availableSeats: 0, active: false },
  { id: '7', name: 'Fundamentos de Administración', program: 'Administración de Empresas', creditCost: 170000, availableSeats: 38, active: true },
  { id: '8', name: 'Mercadeo Estratégico', program: 'Administración de Empresas', creditCost: 175000, availableSeats: 25, active: true },
  { id: '9', name: 'Derecho Constitucional', program: 'Derecho', creditCost: 210000, availableSeats: 20, active: true },
  { id: '10', name: 'Derecho Civil I', program: 'Derecho', creditCost: 210000, availableSeats: 0, active: false },
  { id: '11', name: 'Psicología General', program: 'Psicología', creditCost: 165000, availableSeats: 42, active: true },
  { id: '12', name: 'Contabilidad Financiera', program: 'Contaduría Pública', creditCost: 180000, availableSeats: 33, active: true },
];
