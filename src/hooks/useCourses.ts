// src/hooks/useCourses.ts — CRUD de cursos con TanStack Query + Axios

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiClient } from '../services/api';
import type { Course, CreateCoursePayload, UpdateCoursePayload } from '../types';

export const COURSES_QUERY_KEY = ['courses'] as const;

export function useCourses() {
  return useQuery<Course[]>({
    queryKey: COURSES_QUERY_KEY,
    queryFn: () => apiClient.get<Course[]>('/courses').then((r) => r.data),
  });
}

export function useCourseById(id: string) {
  return useQuery<Course>({
    queryKey: [...COURSES_QUERY_KEY, id],
    queryFn: () => apiClient.get<Course>(`/courses/${id}`).then((r) => r.data),
    enabled: !!id,
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();
  return useMutation<Course, Error, CreateCoursePayload>({
    mutationFn: (payload) => apiClient.post<Course>('/courses', payload).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY });
    },
  });
}

export function useUpdateCourse() {
  const queryClient = useQueryClient();
  return useMutation<Course, Error, UpdateCoursePayload>({
    mutationFn: (payload) => apiClient.put<Course>(`/courses/${payload.id}`, payload).then((r) => r.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: COURSES_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: [...COURSES_QUERY_KEY, variables.id] });
    },
  });
}
