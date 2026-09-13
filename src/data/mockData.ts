// ============================================================
// MOCK DATA — Oferta académica de ejemplo (Universidad Privada)
// ============================================================

import { Course } from '../types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    name: 'Programación I',
    program: 'Ingeniería de Sistemas',
    professor: 'Ing. Laura Méndez',
    credits: 4,
    imageUri: 'https://picsum.photos/seed/programacion1/300/200',
  },
  {
    id: '2',
    name: 'Cálculo Diferencial',
    program: 'Ciencias Básicas',
    professor: 'Mg. Andrés Rojas',
    credits: 3,
    imageUri: 'https://picsum.photos/seed/calculo1/300/200',
  },
  {
    id: '3',
    name: 'Fundamentos de Administración',
    program: 'Administración de Empresas',
    professor: 'Esp. Camila Torres',
    credits: 3,
    imageUri: 'https://picsum.photos/seed/administracion1/300/200',
  },
  {
    id: '4',
    name: 'Derecho Constitucional',
    program: 'Derecho',
    professor: 'Dr. Felipe Castaño',
    credits: 4,
    imageUri: 'https://picsum.photos/seed/derecho1/300/200',
  },
  {
    id: '5',
    name: 'Psicología General',
    program: 'Psicología',
    professor: 'Mg. Diana Ospina',
    credits: 3,
    imageUri: 'https://picsum.photos/seed/psicologia1/300/200',
  },
];
