# Semana 04 - Estado global con Zustand

Proyecto de la semana 4 de bc-reactnative. Especificación acá:
[bc-reactnative/bootcamp/week-04-estado_global_zustand/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-04-estado_global_zustand/3-proyecto/README.md).

La idea de esta semana era tener un store compartido entre pantallas
(tipo carrito). Como mi dominio tiene la entidad `enrollments`, en vez de
un "carrito" genérico hice que la segunda pestaña sea la "selección de
inscripción": los cursos que el estudiante quiere inscribir antes de
confirmar la matrícula.

## Cómo quedó

- Store: `useEnrollmentStore` (`src/stores/enrollmentStore.ts`), con
  `addItem`, `removeItem`, `clearAll` e `isCourseSelected`
- En el detalle de un curso hay un botón que dice "Inscribirme" o "En mi
  selección" según si ya está agregado, y lee/escribe el store
  directamente
- La pestaña "Inscripción" muestra todos los cursos seleccionados leyendo
  el store (sin recibir nada por props) y tiene un botón "Limpiar todo"
- El tab de Inscripción tiene un badge con el número de cursos
  seleccionados, se actualiza solo en cuanto cambia el store

## Cómo correrlo

```
pnpm install
pnpm start
```

## Notas técnicas

- El store se creó con `create<EnrollmentStore>()`, sin usar `any` en
  ningún lado
- En los componentes uso selectores específicos
  (`useEnrollmentStore((state) => state.items)`) en vez de traer todo el
  store de una, para que no rerenderice de más
- No implementé el `persist` middleware porque esa parte es del
  ejercicio de clase, no del proyecto semanal — según la rúbrica del
  producto no era requisito
