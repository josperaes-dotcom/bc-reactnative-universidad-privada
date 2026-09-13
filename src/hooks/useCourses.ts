// src/hooks/useCourses.ts
// TanStack Query + caché AsyncStorage para soporte offline.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createCourse, fetchCourses } from '../services/api';
import type { Course, CoursesWithSource } from '../types';

const COURSES_QUERY_KEY = ['courses'] as const;
const CACHE_KEY = '@courses_cache';

export function useCourses() {
  return useQuery<CoursesWithSource>({
    queryKey: COURSES_QUERY_KEY,
    queryFn: async (): Promise<CoursesWithSource> => {
      try {
        const data = await fetchCourses();
        // Hubo red — refrescamos la caché para el próximo intento offline
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
        return { items: data, source: 'network' };
      } catch {
        // Sin red: recurrir a la última copia guardada
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          return { items: JSON.parse(cached) as Course[], source: 'cache' };
        }
        throw new Error('Sin red y sin caché disponible');
      }
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<Course, 'id'>) => createCourse(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY });
    },
  });
}
