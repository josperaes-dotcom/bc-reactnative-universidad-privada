// src/schemas/courseSchema.ts — Dominio: Universidad Privada

import { z } from 'zod';

export const courseSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(150, 'Máx. 150 caracteres'),
  program: z.string().min(1, 'El programa es requerido').max(100, 'Máx. 100 caracteres'),
  creditCost: z.coerce.number().positive('El costo por crédito debe ser mayor a 0'),
  availableSeats: z.coerce.number().int('Debe ser un número entero').nonnegative('No puede ser negativo'),
});

// El tipo TypeScript se infiere del schema — sin interfaz duplicada.
// CourseFormData es el tipo YA coercionado (creditCost/availableSeats
// como number) que llega a onSubmit. CourseFormInput es el tipo previo
// a la coerción (lo que useForm necesita para el genérico de entrada,
// porque z.coerce.number() acepta cualquier valor como input).
export type CourseFormData = z.output<typeof courseSchema>;
export type CourseFormInput = z.input<typeof courseSchema>;
