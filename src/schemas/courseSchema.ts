// src/schemas/courseSchema.ts — Dominio: Universidad Privada

import { z } from 'zod';

export const courseSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(150, 'Máx. 150 caracteres'),
  program: z.string().min(1, 'El programa es requerido').max(100, 'Máx. 100 caracteres'),
  creditCost: z.coerce.number().positive('El costo por crédito debe ser mayor a 0'),
  availableSeats: z.coerce.number().int('Debe ser un número entero').nonnegative('No puede ser negativo'),
});

// CourseFormData: tipo YA coercionado (lo que llega a onSubmit).
// CourseFormInput: tipo previo a la coerción (lo que useForm necesita
// como genérico de entrada, porque z.coerce.number() acepta cualquier
// valor de entrada) — mismo patrón que en la semana 06.
export type CourseFormData = z.output<typeof courseSchema>;
export type CourseFormInput = z.input<typeof courseSchema>;
