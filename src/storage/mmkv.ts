// src/storage/mmkv.ts
// Instancia global de MMKV para toda la app.
// Requiere build nativo (expo run:ios / expo run:android) — no funciona en Expo Go.

import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({ id: 'app-storage' });
