// Nawigacja zagniezdzona (Stack) wewnatrz zakladki "Projekty".
// Dzieki temu z listy mozna przejsc do szczegolow projektu i wrocic przyciskiem wstecz.

import { Stack } from 'expo-router';

export default function ProjectsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
