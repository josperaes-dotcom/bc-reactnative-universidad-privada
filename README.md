# Semana 03 - Navegación (Universidad privada)

Proyecto de la semana 3 de bc-reactnative. Especificación acá:
[bc-reactnative/bootcamp/week-03-react_navigation/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-03-react_navigation/3-proyecto/README.md).

Esta semana era agregar navegación de verdad con React Navigation 7.
Seguí con el mismo recurso `Course` de las semanas anteriores.

Cómo quedó la navegación:

- Tab Navigator abajo con dos pestañas: Cursos y Favoritos
- Adentro de la pestaña Cursos hay un Stack: la lista (`HomeList`) y el
  detalle (`HomeDetail`)
- Al tocar un curso de la lista navega al detalle pasándole todos los
  datos por params (id, name, program, creditCost, availableSeats,
  active), todo tipado con `HomeStackParamList`
- La pestaña Favoritos muestra 3 cursos fijos

## Cómo correrlo

```
pnpm install
pnpm start
```

## Qué tiene

- Tab con íconos de Ionicons (home / heart, cambian según el tab activo)
- `tabBarActiveTintColor` en `#61DAFB` como pedía la spec
- Stack anidado dentro del tab de Cursos, con `goBack` automático del
  header
- Título del header del detalle toma el nombre del curso
  (`route.params.name`)
- Todo tipado, sin usar `any` en ningún lado

Nota: el starter traía referencias a expo-router en el package.json y
app.json que no se usan en este proyecto (la navegación es con
NavigationContainer normal, no con rutas basadas en archivos), así que
las quité para que no genere confusión.
