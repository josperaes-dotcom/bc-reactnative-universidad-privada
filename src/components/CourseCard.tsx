import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Course } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../theme';

interface CourseCardProps {
  course: Course;
  onPress: (course: Course) => void;
}

export function CourseCard({ course, onPress }: CourseCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(course)}
      accessibilityRole="button"
      accessibilityLabel={course.name}
    >
      <Text style={styles.courseName}>{course.name}</Text>
      <Text style={styles.fieldText}>{course.program}</Text>
      <Text style={styles.fieldText}>
        ${course.creditCost.toLocaleString('es-CO')} por crédito · {course.availableSeats} cupos
      </Text>

      <View style={[styles.badge, !course.active && styles.badgeInactive]}>
        <Text style={[styles.badgeText, !course.active && styles.badgeTextInactive]}>
          {course.active ? 'Activo' : 'Inactivo'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
  },
  courseName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  fieldText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentDim,
  },
  badgeInactive: {
    backgroundColor: COLORS.surfaceAlt,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.accent,
    textTransform: 'capitalize',
  },
  badgeTextInactive: {
    color: COLORS.textMuted,
  },
});
