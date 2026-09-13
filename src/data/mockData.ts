// src/data/mockData.ts — Oferta académica (Universidad Privada)

import type { Course } from '../types';

export const COURSES: Course[] = [
  { id: '1', name: 'Programación I', program: 'Ingeniería de Sistemas', creditCost: 185000, availableSeats: 40, active: true },
  { id: '2', name: 'Estructuras de Datos', program: 'Ingeniería de Sistemas', creditCost: 185000, availableSeats: 35, active: true },
  { id: '3', name: 'Bases de Datos', program: 'Ingeniería de Sistemas', creditCost: 195000, availableSeats: 30, active: true },
  { id: '4', name: 'Cálculo Diferencial', program: 'Ciencias Básicas', creditCost: 150000, availableSeats: 50, active: true },
  { id: '5', name: 'Álgebra Lineal', program: 'Ciencias Básicas', creditCost: 150000, availableSeats: 45, active: true },
  { id: '6', name: 'Física Mecánica', program: 'Ciencias Básicas', creditCost: 160000, availableSeats: 0, active: false },
  { id: '7', name: 'Fundamentos de Administración', program: 'Administración de Empresas', creditCost: 170000, availableSeats: 38, active: true },
  { id: '8', name: 'Derecho Constitucional', program: 'Derecho', creditCost: 210000, availableSeats: 20, active: true },
];

// Subconjunto para la pestaña Favoritos
export const FAVORITES: Course[] = [COURSES[0]!, COURSES[2]!, COURSES[7]!];
