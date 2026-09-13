# Semana 02 — App de Listas con Búsqueda (Universidad Privada)

Entrega semanal para `bc-reactnative`
(ver especificación: [bc-reactnative/bootcamp/week-02-listas_inputs_y_estilos/3-proyecto/README.md](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-02-listas_inputs_y_estilos/3-proyecto/README.md)).

## Dominio asignado

**Universidad privada** — recurso `Course` (curso académico), con 12
elementos en `mockData.ts`: `name`, `program`, `creditCost`,
`availableSeats`, `active`.

## Cómo correr el proyecto

```bash
pnpm install
pnpm start        # abre Expo Dev Tools — escanea el QR con Expo Go
```

## Estructura

```
src/
├── types/index.ts        # interfaz Course
├── data/mockData.ts       # 12 cursos de ejemplo
├── components/CourseCard.tsx  # tarjeta: nombre, programa, costo/cupos, badge activo/inactivo
├── screens/HomeScreen.tsx      # FlatList + búsqueda + KeyboardAvoidingView
└── theme/index.ts               # COLORS, TYPOGRAPHY, SPACING, RADIUS
App.tsx
```

## Requisitos cubiertos

- `FlatList` con los 12 cursos, `keyExtractor` por `course.id` (nunca el índice).
- Búsqueda en tiempo real con `TextInput`, filtrando por `name`
  (case-insensitive) con `useMemo`.
- `renderItem` y el empty state envueltos en `useCallback`.
- Estado vacío personalizado: `Sin resultados para "<query>"`.
- `ItemSeparatorComponent` entre tarjetas.
- `KeyboardAvoidingView` (+ `TouchableWithoutFeedback` para cerrar el
  teclado al tocar fuera del input).
- Todos los estilos usan las constantes de `src/theme/index.ts` — sin
  valores hardcoded.
- TypeScript estricto, sin `any`.

## Decisiones de diseño

- La tarjeta muestra un badge "Activo"/"Inactivo" además de los 3 campos
  mínimos pedidos (programa, costo por crédito, cupos disponibles), para
  reflejar cursos que ya no están vigentes en la oferta.
- El acento de color (`COLORS.accent`) se ajustó a un azul institucional
  (`#58a6ff`) en vez del acento genérico del starter.
