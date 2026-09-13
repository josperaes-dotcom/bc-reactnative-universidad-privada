// ============================================================
// COMPONENT: CourseCard
// ============================================================
// Tarjeta reutilizable para mostrar un curso de la oferta académica.

import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onPress: (course: Course) => void;
}

export function CourseCard({ course, onPress }: CourseCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(course)}
    >
      <Image source={{ uri: course.imageUri }} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{course.name}</Text>
        <Text style={styles.cardSubtitle}>{course.program}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardProfessor}>{course.professor}</Text>
          <View style={styles.creditsBadge}>
            <Text style={styles.creditsBadgeText}>{course.credits} créditos</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },
  cardPressed: {
    opacity: 0.7,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 16,
    gap: 4,
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#8b949e',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  cardProfessor: {
    fontSize: 13,
    color: '#58a6ff',
  },
  creditsBadge: {
    backgroundColor: '#1f6feb',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  creditsBadgeText: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
  },
});
