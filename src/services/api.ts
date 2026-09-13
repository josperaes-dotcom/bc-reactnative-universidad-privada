// src/services/api.ts — Instancia Axios centralizada
//
// La API real de esta semana es un json-server local (ver db.json en la
// raíz del proyecto). Se corre aparte con `pnpm api` en otra terminal.
//
// Nota de plataforma: "localhost" funciona para iOS Simulator y para
// Expo Web. Si pruebas en un emulador de Android usa 10.0.2.2, y si
// pruebas en un celular físico con Expo Go usa la IP de tu compu en la
// red local (ej. 192.168.1.x). Se puede sobreescribir con la variable
// de entorno EXPO_PUBLIC_API_URL sin tocar este archivo.

import axios from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (__DEV__) {
      console.error('[API Error]', error.response?.status, error.config?.url);
    }
    return Promise.reject(error);
  },
);
