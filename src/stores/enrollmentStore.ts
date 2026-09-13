// src/stores/enrollmentStore.ts
// Store Zustand para los cursos que el estudiante quiere inscribir.
// Se comparte entre HomeScreen/DetailScreen y EnrollmentScreen sin props.

import { create } from 'zustand';
import type { Course } from '../types';

interface EnrollmentStore {
  items: Course[];
  addItem: (course: Course) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  isCourseSelected: (id: string) => boolean;
}

export const useEnrollmentStore = create<EnrollmentStore>((set, get) => ({
  items: [],

  addItem: (course) => {
    const alreadySelected = get().items.some((c) => c.id === course.id);
    if (alreadySelected) return;
    set((state) => ({ items: [...state.items, course] }));
  },

  removeItem: (id) => {
    set((state) => ({ items: state.items.filter((c) => c.id !== id) }));
  },

  clearAll: () => {
    set({ items: [] });
  },

  isCourseSelected: (id) => {
    return get().items.some((c) => c.id === id);
  },
}));
