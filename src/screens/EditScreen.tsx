// src/screens/EditScreen.tsx
// Carga el curso actual con useCourseById y rellena el formulario con
// reset() en un useEffect — el patrón clave de esta semana.

import React, { useEffect } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { courseSchema, type CourseFormData, type CourseFormInput } from '../schemas/courseSchema';
import { useCourseById, useUpdateCourse } from '../hooks/useCourses';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  const { data: course, isLoading } = useCourseById(id);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<CourseFormInput, unknown, CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: { name: '', program: '', creditCost: 0, availableSeats: 0 },
  });

  useEffect(() => {
    if (course) {
      reset({
        name: course.name,
        program: course.program,
        creditCost: course.creditCost,
        availableSeats: course.availableSeats,
      });
    }
  }, [course, reset]);

  const { mutate: updateCourse, isPending } = useUpdateCourse();

  function onSubmit(data: CourseFormData): void {
    updateCourse(
      { id, ...data, active: course?.active ?? true },
      { onSuccess: () => navigation.goBack() },
    );
  }

  const canSubmit = !isSubmitting && !isPending && isDirty;

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.hint}>Los campos se rellenan con los datos actuales del curso. Modifica lo que necesites y guarda.</Text>

        <FormField
          control={control}
          name="name"
          label="Nombre *"
          placeholder="Nombre del curso…"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <FormField
          control={control}
          name="program"
          label="Programa *"
          placeholder="Ej. Ingeniería de Sistemas"
          returnKeyType="next"
          errorMessage={errors.program?.message}
        />

        <FormField
          control={control}
          name="creditCost"
          label="Costo por crédito *"
          placeholder="185000"
          keyboardType="numeric"
          errorMessage={errors.creditCost?.message}
        />

        <FormField
          control={control}
          name="availableSeats"
          label="Cupos disponibles *"
          placeholder="40"
          keyboardType="numeric"
          errorMessage={errors.availableSeats?.message}
        />

        <View style={styles.actions}>
          <Pressable style={[styles.button, !canSubmit && styles.buttonDisabled]} onPress={handleSubmit(onSubmit)} disabled={!canSubmit}>
            {isSubmitting || isPending ? (
              <ActivityIndicator size="small" color={COLORS.background} />
            ) : (
              <Text style={styles.buttonText}>Guardar cambios</Text>
            )}
          </Pressable>

          <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  hint: { ...TYPOGRAPHY.caption, fontStyle: 'italic' },
  actions: { gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700' },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
});
