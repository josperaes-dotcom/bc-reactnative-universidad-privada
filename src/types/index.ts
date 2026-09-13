// src/types/index.ts — Dominio: Universidad Privada

export interface Course {
  id: string;
  name: string;
  program: string;
  creditCost: number;
  availableSeats: number;
  active: boolean;
}

export type CreateCoursePayload = Omit<Course, 'id'>;
