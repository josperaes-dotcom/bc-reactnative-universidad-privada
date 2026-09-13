// src/navigation/RootNavigator.tsx
// Tab Navigator raíz con Stack anidado en Home.
// El badge de la pestaña "Inscripción" refleja el conteo del store Zustand.

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { DetailScreen } from '../screens/DetailScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { EnrollmentScreen } from '../screens/EnrollmentScreen';
import { COLORS } from '../theme';
import { useEnrollmentStore } from '../stores/enrollmentStore';
import type { HomeStackParamList, RootTabParamList } from './types';

const HomeStack = createNativeStackNavigator<HomeStackParamList>();

function HomeStackNavigator(): React.JSX.Element {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.accent,
        headerTitleStyle: { fontWeight: 'bold' as const },
      }}
    >
      <HomeStack.Screen name="HomeList" component={HomeScreen} options={{ title: 'Oferta académica' }} />
      <HomeStack.Screen
        name="HomeDetail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params.name })}
      />
    </HomeStack.Navigator>
  );
}

const Tab = createBottomTabNavigator<RootTabParamList>();

export function RootNavigator(): React.JSX.Element {
  const selectedCount = useEnrollmentStore((state) => state.items.length);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: { backgroundColor: COLORS.surface },
        tabBarIcon: ({ focused, color, size }) => {
          const iconName: keyof typeof Ionicons.glyphMap =
            route.name === 'Home' ? (focused ? 'home' : 'home-outline') : focused ? 'school' : 'school-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} options={{ tabBarLabel: 'Cursos' }} />
      <Tab.Screen
        name="Enrollment"
        component={EnrollmentScreen}
        options={{
          tabBarLabel: 'Inscripción',
          tabBarBadge: selectedCount > 0 ? selectedCount : undefined,
        }}
      />
    </Tab.Navigator>
  );
}
