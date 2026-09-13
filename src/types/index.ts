// src/types/index.ts — Dominio: Universidad Privada

export interface Course {
  id: string;
  name: string;
  program: string;
  creditCost: number;
  availableSeats: number;
  active: boolean;
}

// Estado offline de la lista — de dónde vinieron los datos
export interface CoursesWithSource {
  items: Course[];
  source: 'network' | 'cache';
}
