// src/hooks/useCourses.ts
// Hooks de TanStack Query — los componentes consumen esto, nunca apiClient directo.

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import type { Course, CreateCoursePayload } from '../types';

export const COURSES_QUERY_KEY = ['courses'] as const;

export function useCourses() {
  return useQuery<Course[]>({
    queryKey: COURSES_QUERY_KEY,
    queryFn: async () => {
      const { data } = await apiClient.get<Course[]>('/courses');
      return data;
    },
  });
}

export function useCourseById(id: string) {
  return useQuery<Course>({
    queryKey: [...COURSES_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await apiClient.get<Course>(`/courses/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation<Course, Error, CreateCoursePayload>({
    mutationFn: async (payload) => {
      const { data } = await apiClient.post<Course>('/courses', payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY });
    },
    onError: (error) => {
      console.error('Failed to create course:', error.message);
    },
  });
}
