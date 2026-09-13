# Semana 05 - Networking con Axios y TanStack Query

Proyecto de la semana 5 de bc-reactnative. Especificación acá:
[bc-reactnative/bootcamp/week-05-networking_tanstack_query/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-05-networking_tanstack_query/3-proyecto/README.md).

La spec sugería usar JSONPlaceholder o MockAPI como API de práctica, pero
esas no dejan tener campos propios de mi dominio ni que la creación se
refleje de verdad en el listado. Así que usé **json-server** corriendo
local con un `db.json` con cursos reales de mi dominio (Universidad
privada) — así el CRUD completo funciona de verdad, no es solo
decorativo.

## Cómo correrlo

Necesitas dos terminales:

```bash
# Terminal 1 — la API falsa con los datos de cursos
pnpm install
pnpm api        # levanta json-server en http://localhost:4000/courses

# Terminal 2 — la app
pnpm start
```

**Nota de plataforma**: `localhost` funciona para iOS Simulator y Expo
Web. Si pruebas en emulador de Android usa `10.0.2.2` en vez de
`localhost`, y si pruebas en tu celular con Expo Go usa la IP de tu
compu en la red local. Se cambia con la variable de entorno
`EXPO_PUBLIC_API_URL` sin tocar código (ver `src/services/api.ts`).

## Cómo quedó

- `src/services/api.ts` - instancia de Axios con la baseURL
- `src/hooks/useCourses.ts` - `useCourses()` (lista), `useCourseById(id)`
  (detalle) y `useCreateCourse()` (mutación)
- `HomeScreen` - `useQuery` con loading/error/vacío, pull-to-refresh, y
  un botón "+" en el header para ir a Crear
- `DetailScreen` - pide el curso individual con `useCourseById`, no
  reusa el de la lista (así se ve una query nueva de verdad)
- `CreateScreen` - formulario con nombre, programa, costo por crédito y
  cupos, manda el POST con `useMutation` y al tener éxito hace
  `queryClient.invalidateQueries(['courses'])` y vuelve al listado

## Requisitos cubiertos

- `QueryClientProvider` envolviendo la app en `App.tsx`
- Loading, error (con botón reintentar) y vacío en `HomeScreen`
- Pull-to-refresh con `onRefresh={refetch}` / `refreshing={isFetching}`
- `useMutation` con `onSuccess` invalidando la query
- Botón de crear deshabilitado mientras `isPending`
- TypeScript sin `any`
