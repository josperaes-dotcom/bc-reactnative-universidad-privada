// src/screens/DetailScreen.tsx
// Detalle del curso + botón Inscribirme/Quitar conectado al store Zustand.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { HomeStackParamList } from '../navigation/types';
import { COURSES } from '../data/mockData';
import { useEnrollmentStore } from '../stores/enrollmentStore';

type DetailRouteProp = RouteProp<HomeStackParamList, 'HomeDetail'>;

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailRouteProp>();
  const { id, name } = route.params;

  const course = COURSES.find((c) => c.id === id);

  // Selectores individuales — el componente solo re-renderiza cuando cambia
  // el valor que le interesa, no cuando cambia cualquier parte del store.
  const isCourseSelected = useEnrollmentStore((state) => state.isCourseSelected);
  const addItem = useEnrollmentStore((state) => state.addItem);
  const removeItem = useEnrollmentStore((state) => state.removeItem);

  const isSelected = isCourseSelected(id);

  function handleToggleEnrollment(): void {
    if (isSelected) {
      removeItem(id);
    } else if (course) {
      addItem(course);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroLetter}>{name.charAt(0)}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.id}>ID: {id}</Text>

        {course && (
          <>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Programa</Text>
              <Text style={styles.fieldValue}>{course.program}</Text>
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Costo por crédito</Text>
              <Text style={styles.fieldValue}>${course.creditCost.toLocaleString('es-CO')}</Text>
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Cupos disponibles</Text>
              <Text style={styles.fieldValue}>{course.availableSeats}</Text>
            </View>
          </>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          isSelected && styles.saveButtonActive,
          pressed && styles.saveButtonPressed,
        ]}
        onPress={handleToggleEnrollment}
        testID="enroll-button"
      >
        <Text style={[styles.saveButtonText, isSelected && styles.saveButtonTextActive]}>
          {isSelected ? '★  En mi selección' : '☆  Inscribirme'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  hero: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  heroLetter: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.accent,
  },
  info: {
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.h2,
  },
  id: {
    ...TYPOGRAPHY.label,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  field: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: SPACING.sm,
  },
  fieldLabel: {
    ...TYPOGRAPHY.label,
    textTransform: 'uppercase',
    marginBottom: SPACING.xs,
  },
  fieldValue: {
    ...TYPOGRAPHY.body,
  },
  saveButton: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: 'auto',
  },
  saveButtonActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  saveButtonPressed: {
    opacity: 0.7,
  },
  saveButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  saveButtonTextActive: {
    color: COLORS.background,
  },
});
