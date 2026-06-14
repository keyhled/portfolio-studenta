// Formularz dodawania nowego projektu.
// Pola sa kontrolowane (przechowywane w stanie), a przed zapisem dane sa walidowane.
// Po poprawnym zapisie projekt trafia do ProjectsContext i jest zapamietywany w AsyncStorage.

import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useProjects } from '../../context/ProjectsContext';
import { colors, spacing, radius } from '../../constants/theme';

export default function NewProjectScreen() {
  const { addProject } = useProjects();
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [year, setYear] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 3) e.name = 'Min. 3 znaki';
    if (description.trim().length < 10) e.description = 'Min. 10 znakow';
    const techs = technologies.split(',').map((t) => t.trim()).filter(Boolean);
    if (techs.length === 0) e.technologies = 'Podaj min. 1 technologie';
    const y = parseInt(year, 10);
    if (isNaN(y) || y < 2000 || y > 2030) e.year = 'Rok z zakresu 2000-2030';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSave = () => {
    if (!validate()) return;
    addProject({
      name: name.trim(),
      description: description.trim(),
      technologies: technologies.split(',').map((t) => t.trim()).filter(Boolean),
      year: parseInt(year, 10),
    });
    Alert.alert('Sukces', 'Projekt dodany!');
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Nowy projekt</Text>

          <Text style={styles.label}>Nazwa projektu</Text>
          <TextInput
            style={[styles.input, errors.name && styles.inputError]}
            value={name}
            onChangeText={setName}
            placeholder="np. Aplikacja do nauki"
          />
          {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}

          <Text style={styles.label}>Opis</Text>
          <TextInput
            style={[styles.input, styles.textArea, errors.description && styles.inputError]}
            value={description}
            onChangeText={setDescription}
            placeholder="Krotki opis projektu"
            multiline
          />
          {errors.description ? <Text style={styles.errorText}>{errors.description}</Text> : null}

          <Text style={styles.label}>Technologie (po przecinku)</Text>
          <TextInput
            style={[styles.input, errors.technologies && styles.inputError]}
            value={technologies}
            onChangeText={setTechnologies}
            placeholder="np. React Native, Expo, TypeScript"
          />
          {errors.technologies ? (
            <Text style={styles.errorText}>{errors.technologies}</Text>
          ) : null}

          <Text style={styles.label}>Rok realizacji</Text>
          <TextInput
            style={[styles.input, errors.year && styles.inputError]}
            value={year}
            onChangeText={setYear}
            placeholder="np. 2025"
            keyboardType="number-pad"
          />
          {errors.year ? <Text style={styles.errorText}>{errors.year}</Text> : null}

          <TouchableOpacity style={styles.primaryButton} onPress={onSave}>
            <Text style={styles.buttonText}>Zapisz projekt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Anuluj</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.xs + 2,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.textPrimary,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  primaryButton: {
    marginTop: spacing.xl,
    backgroundColor: colors.primary,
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
