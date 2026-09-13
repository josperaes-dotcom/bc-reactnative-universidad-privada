// src/services/api.ts — Instancia centralizada de Axios
//
// Igual que en la semana 05: la API es un json-server local (db.json en
// la raíz), se corre con `pnpm api` en otra terminal. Ver README para
// las notas de plataforma (localhost vs 10.0.2.2 vs IP de la red local).

import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000',
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (__DEV__) {
      console.error('[API error]', error.response?.status, error.config?.url);
    }
    return Promise.reject(error);
  },
);
