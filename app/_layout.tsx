// Glowny layout aplikacji - dolna nawigacja (Tabs) z trzema zakladkami.
// Cala nawigacja jest opakowana w Providery, ktore udostepniaja
// globalny stan profilu i projektow wszystkim ekranom.

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { ProjectsProvider } from '../context/ProjectsContext';
import { ProfileProvider } from '../context/ProfileContext';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProfileProvider>
          <ProjectsProvider>
            <StatusBar style="dark" />
            <Tabs
              screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.muted,
                tabBarStyle: { backgroundColor: colors.card },
              }}
            >
              <Tabs.Screen
                name="index"
                options={{
                  title: 'Profil',
                  tabBarIcon: ({ color, size }) => (
                    <Ionicons name="person" size={size} color={color} />
                  ),
                }}
              />
              <Tabs.Screen
                name="projects"
                options={{
                  title: 'Projekty',
                  tabBarIcon: ({ color, size }) => (
                    <Ionicons name="code-slash" size={size} color={color} />
                  ),
                }}
              />
              <Tabs.Screen
                name="contact"
                options={{
                  title: 'Kontakt',
                  tabBarIcon: ({ color, size }) => (
                    <Ionicons name="mail" size={size} color={color} />
                  ),
                }}
              />
            </Tabs>
          </ProjectsProvider>
        </ProfileProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
