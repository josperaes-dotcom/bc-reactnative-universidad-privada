// src/screens/CreateScreen.tsx — formulario de creación con RHF + Zod

import React from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { courseSchema, type CourseFormData, type CourseFormInput } from '../schemas/courseSchema';
import { useCreateCourse } from '../hooks/useCourses';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CourseFormInput, unknown, CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: { name: '', program: '', creditCost: 0, availableSeats: 0 },
  });

  const { mutate: createCourse, isPending } = useCreateCourse();

  function onSubmit(data: CourseFormData): void {
    createCourse({ ...data, active: true }, { onSuccess: () => navigation.goBack() });
  }

  const canSubmit = !isSubmitting && !isPending;

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.hint}>Datos del nuevo curso de la oferta académica.</Text>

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
              <Text style={styles.buttonText}>Crear curso</Text>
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
