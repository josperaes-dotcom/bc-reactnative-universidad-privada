# Semana 07 - Persistencia local (MMKV, AsyncStorage, SecureStore)

Proyecto de la semana 7 de bc-reactnative. Especificación acá:
[bc-reactnative/bootcamp/week-07-persistencia_local/3-proyecto](https://github.com/ergrato-dev/bc-reactnative/blob/main/bootcamp/week-07-persistencia_local/3-proyecto/README.md).

Seguí con el mismo recurso `Course` y la misma API json-server de las
semanas 05 y 06. Esta semana no era sobre la API sino sobre qué tan bien
guardas datos localmente en el celular, así que le metí las tres capas
que pedía la spec.

## ⚠️ Nota importante: esto necesita build nativo

`react-native-mmkv` usa JSI directo (no el bridge normal de RN), así que
**no funciona en Expo Go** — hay que compilar la app:

```bash
pnpm install
pnpm api                 # json-server en otra terminal
pnpm expo run:ios        # o
pnpm expo run:android
```

## Las tres capas de storage

1. **MMKV** (`src/hooks/usePreferences.ts`) — preferencias de la UI:
   orden de la lista (`asc`/`desc`), modo compacto, cursos por página.
   Con `useMMKVString`/`useMMKVBoolean`/`useMMKVNumber` — sincrónico, sin
   `await` en ningún lado, y reactivo (el componente se actualiza solo).

2. **AsyncStorage** (`src/hooks/useCourses.ts`) — caché offline. Cada vez
   que la llamada a la API tiene éxito, guarda la respuesta en
   `AsyncStorage`. Si la llamada falla (sin red), carga la última copia
   guardada y marca `source: 'cache'`, que `HomeScreen` usa para mostrar
   el banner "Sin red — mostrando datos guardados localmente".

3. **SecureStore** (`src/screens/SettingsScreen.tsx`) — el dato sensible
   de mi dominio es el **código de acceso a matrícula** (el código que
   usaría admisiones para habilitar la matrícula de un estudiante). Se
   guarda con `setItemAsync`, se lee con `getItemAsync` y solo se
   muestra enmascarado (primeros y últimos caracteres), nunca completo.

## Cómo probar el modo offline

1. Corre la app normal con `pnpm api` corriendo → carga desde la red
2. Para el `pnpm api` (Ctrl+C) → vuelve a entrar a Home o haz
   pull-to-refresh → debería mostrar el banner y los datos que ya
   estaban en caché

## Bugs que traía el starter

- `SettingsScreen.tsx` (dado) usa `TYPOGRAPHY.subtitle` y `RADIUS.xs`,
  pero `theme/index.ts` no los definía — ninguno de los dos existía en
  el archivo original. Los agregué al theme para que compile.
- `storage/mmkv.ts` (dado, "ya implementado") usaba `new MMKV({...})`,
  que es la API vieja (v3) de la librería. La versión que el
  `package.json` del starter fija es la 4.3.2, que reescribió todo sobre
  Nitro Modules y ahora `MMKV` es solo un tipo — la instancia se crea
  con `createMMKV({...})`. Sin este cambio ni compilaba.
