// Ekran Profil - prezentuje dane studenta i pozwala je edytowac.
// W trybie podgladu pokazuje zdjecie, imie, kierunek, opis i umiejetnosci.
// W trybie edycji wyswietla formularz z walidacja, a zmiany zapisuje przez ProfileContext.

import { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useProfile } from '../context/ProfileContext';
import { colors, spacing, radius, cardShadow } from '../constants/theme';

export default function ProfileScreen() {
  const { profile, updateProfile } = useProfile();
  const [editing, setEditing] = useState(false);

  // Pola formularza edycji (umiejetnosci jako tekst rozdzielony przecinkami)
  const [name, setName] = useState(profile.name);
  const [course, setCourse] = useState(profile.course);
  const [bio, setBio] = useState(profile.bio);
  const [skills, setSkills] = useState(profile.skills.join(', '));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const startEdit = () => {
    // Przepisanie aktualnych danych do pol formularza
    setName(profile.name);
    setCourse(profile.course);
    setBio(profile.bio);
    setSkills(profile.skills.join(', '));
    setErrors({});
    setEditing(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = 'Imie i nazwisko - min. 2 znaki';
    if (course.trim().length < 3) e.course = 'Podaj kierunek studiow';
    if (bio.trim().length < 10) e.bio = 'Opis - min. 10 znakow';
    const list = skills.split(',').map((s) => s.trim()).filter(Boolean);
    if (list.length === 0) e.skills = 'Podaj min. 1 umiejetnosc';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSave = () => {
    if (!validate()) return;
    updateProfile({
      name: name.trim(),
      course: course.trim(),
      bio: bio.trim(),
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
    });
    setEditing(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Portfolio Studenta</Text>

          <View style={styles.card}>
            <Image source={require('../assets/profile.png')} style={styles.avatar} />

            {editing ? (
              // ----- TRYB EDYCJI -----
              <View>
                <Text style={styles.label}>Imie i nazwisko</Text>
                <TextInput
                  style={[styles.input, errors.name && styles.inputError]}
                  value={name}
                  onChangeText={setName}
                  placeholder="Imie i nazwisko"
                />
                {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}

                <Text style={styles.label}>Kierunek studiow</Text>
                <TextInput
                  style={[styles.input, errors.course && styles.inputError]}
                  value={course}
                  onChangeText={setCourse}
                  placeholder="np. Informatyka, 2 rok"
                />
                {errors.course ? <Text style={styles.errorText}>{errors.course}</Text> : null}

                <Text style={styles.label}>O mnie</Text>
                <TextInput
                  style={[styles.input, styles.textArea, errors.bio && styles.inputError]}
                  value={bio}
                  onChangeText={setBio}
                  placeholder="Kilka zdan o sobie"
                  multiline
                />
                {errors.bio ? <Text style={styles.errorText}>{errors.bio}</Text> : null}

                <Text style={styles.label}>Umiejetnosci (po przecinku)</Text>
                <TextInput
                  style={[styles.input, errors.skills && styles.inputError]}
                  value={skills}
                  onChangeText={setSkills}
                  placeholder="np. React Native, TypeScript, Git"
                />
                {errors.skills ? <Text style={styles.errorText}>{errors.skills}</Text> : null}

                <TouchableOpacity style={styles.primaryButton} onPress={onSave}>
                  <Text style={styles.primaryButtonText}>Zapisz</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => setEditing(false)}
                >
                  <Text style={styles.primaryButtonText}>Anuluj</Text>
                </TouchableOpacity>
              </View>
            ) : (
              // ----- TRYB PODGLADU -----
              <View>
                <Text style={styles.name}>{profile.name}</Text>
                <Text style={styles.subtitle}>{profile.course}</Text>

                <Text style={styles.sectionTitle}>O mnie</Text>
                <Text style={styles.description}>{profile.bio}</Text>

                <Text style={styles.sectionTitle}>Umiejetnosci</Text>
                {profile.skills.map((skill, index) => (
                  <Text key={index} style={styles.skill}>
                    {'•'} {skill}
                  </Text>
                ))}

                <TouchableOpacity style={styles.primaryButton} onPress={startEdit}>
                  <Text style={styles.primaryButtonText}>Edytuj profil</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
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
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.xl,
    ...cardShadow,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  skill: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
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
    paddingHorizontal: spacing.xl,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  secondaryButton: {
    marginTop: spacing.md,
    backgroundColor: colors.secondary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
