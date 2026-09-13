# Semana 06 - Formularios con React Hook Form + Zod

Proyecto de la semana 6 de bc-reactnative. Especificación acá:
[bc-reactnative/bootcamp/week-06-formularios_validacion/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-06-formularios_validacion/3-proyecto/README.md).

Seguí con el mismo recurso `Course` y la misma API (json-server local)
de la semana 05. Esta semana era agregar formularios de Crear y Editar
con validación de Zod en vez de manejar el estado del form a mano.

## Cómo correrlo

Dos terminales, igual que la semana pasada:

```bash
# Terminal 1
pnpm install
pnpm api        # json-server en http://localhost:4000/courses

# Terminal 2
pnpm start
```

## Cómo quedó

- `src/schemas/courseSchema.ts` - un solo schema de Zod para el curso
  (nombre, programa, costo por crédito, cupos), reusado en Crear y
  Editar. El tipo `CourseFormData` sale de `z.infer`, no hay una
  interfaz repetida a mano
- `src/components/FormField.tsx` - el campo genérico con `Controller` +
  `TextInput` + mensaje de error, tipado con los generics reales de
  React Hook Form (`Control<T>`, `FieldPath<T>`) en vez de `any` como
  traía el starter
- `CreateScreen` - `useForm` con `zodResolver`, al enviar llama
  `useCreateCourse` y si sale bien vuelve atrás
- `EditScreen` - primero pide el curso con `useCourseById(id)`, y
  cuando llega el dato hace `reset()` dentro de un `useEffect` para
  rellenar el formulario. El botón de guardar se habilita solo si
  `isDirty` (cambiaste algo de verdad)

Nota: usar `z.coerce.number()` en el schema me rompió los tipos al
principio — `useForm<CourseFormData>` no compilaba porque el tipo de
"entrada" del campo (antes de coercionar, que Zod ve como `unknown`) no
es el mismo que el de "salida" (ya convertido a `number`). Lo resolví
usando el `useForm<CourseFormInput, unknown, CourseFormData>` de tres
genéricos que soporta React Hook Form (entrada / contexto / salida), en
vez de forzar un solo tipo para las dos cosas.

## Requisitos cubiertos

- Errores de validación visibles bajo cada campo
- Botón deshabilitado + spinner mientras `isSubmitting`/`isPending`
- Campos numéricos con `z.coerce.number()`
- `FormField` reutilizado en las dos pantallas, no copiado
- TypeScript sin `any` en ningún lado
