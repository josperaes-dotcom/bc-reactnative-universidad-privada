# Semana 02 - Lista de cursos con buscador

Proyecto de la semana 2 de bc-reactnative. Especificación acá:
[bc-reactnative/bootcamp/week-02-listas_inputs_y_estilos/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-02-listas_inputs_y_estilos/3-proyecto/README.md).

Seguí con el mismo recurso `Course` de la semana pasada, pero ahora en
vez de tarjetas sueltas en un ScrollView es una FlatList con 12 cursos y
un buscador arriba que filtra por nombre mientras vas escribiendo.

## Cómo correrlo

```
pnpm install
pnpm start
```

## Qué tiene

- FlatList con los 12 cursos, `keyExtractor` usando el id del curso (no
  el índice)
- Buscador que filtra por nombre en tiempo real (case-insensitive), con
  `useMemo` para no recalcular de más
- Mensaje de "sin resultados" cuando la búsqueda no encuentra nada
- Separador entre tarjetas
- KeyboardAvoidingView + cerrar el teclado si tocás fuera del input
- Los colores, tamaños de fuente y espaciados están en
  `src/theme/index.ts`, no hardcodeados en cada componente
- Todo en TypeScript, sin usar `any`

La tarjeta (`CourseCard`) muestra nombre, programa, costo por crédito y
cupos, más un badge de Activo/Inactivo que agregué para que se note
cuáles cursos ya no están vigentes.
