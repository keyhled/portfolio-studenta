// Ekran szczegolow wybranego projektu.
// Identyfikator projektu jest odczytywany z parametru trasy ([id].tsx),
// a dane pobierane z ProjectsContext. Obsluzony jest przypadek braku projektu.

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { useProjects } from '../../context/ProjectsContext';
import { colors, spacing, radius, cardShadow } from '../../constants/theme';

export default function ProjectDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { projects, removeProject } = useProjects();
  const router = useRouter();

  const project = projects.find((p) => p.id === id);

  // Projekt nie zostal znaleziony (np. zostal wczesniej usuniety)
  if (!project) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>Nie znaleziono projektu</Text>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => router.back()}>
              <Text style={styles.buttonText}>Wroc do listy</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const confirmDelete = () => {
    Alert.alert('Usun projekt', `Czy na pewno chcesz usunac projekt "${project.name}"?`, [
      { text: 'Anuluj', style: 'cancel' },
      {
        text: 'Usun',
        style: 'destructive',
        onPress: () => {
          removeProject(project.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.title}>{project.name}</Text>
          <Text style={styles.description}>{project.description}</Text>

          <Text style={styles.sectionTitle}>Technologie</Text>
          {project.technologies.map((tech, index) => (
            <Text key={index} style={styles.listItem}>
              {'•'} {tech}
            </Text>
          ))}

          <Text style={styles.sectionTitle}>Rok realizacji</Text>
          <Text style={styles.listItem}>{project.year}</Text>

          <TouchableOpacity style={styles.dangerButton} onPress={confirmDelete}>
            <Text style={styles.buttonText}>Usun projekt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Wroc do listy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.xl,
    marginTop: spacing.lg,
    ...cardShadow,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  listItem: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  dangerButton: {
    marginTop: spacing.xl,
    backgroundColor: colors.danger,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  secondaryButton: {
    marginTop: spacing.md,
    backgroundColor: colors.secondary,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
