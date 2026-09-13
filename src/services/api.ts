// src/services/api.ts
// Igual que en las semanas 05 y 06: json-server local (db.json), se
// corre con `pnpm api`. Ver README para notas de plataforma.

import axios from 'axios';
import type { Course } from '../types';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export async function fetchCourses(): Promise<Course[]> {
  const { data } = await api.get<Course[]>('/courses');
  return data;
}

export async function fetchCourseById(id: string): Promise<Course> {
  const { data } = await api.get<Course>(`/courses/${id}`);
  return data;
}

export async function createCourse(payload: Omit<Course, 'id'>): Promise<Course> {
  const { data } = await api.post<Course>('/courses', payload);
  return data;
}
