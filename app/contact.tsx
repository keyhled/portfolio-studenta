// Ekran Kontakt - dane kontaktowe studenta oraz przyciski otwierajace
// klienta poczty i profil GitHub przy pomocy modulu Linking.

import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, radius, cardShadow } from '../constants/theme';

// Dane kontaktowe - wystarczy podmienic na wlasne.
const contact = {
  email: 'ordonj472@gmail.com',
  github: 'https://github.com/jakub-ordon',
  linkedin: 'https://www.linkedin.com/in/jakub-ordon',
  location: 'Krakow, Polska',
};

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Kontakt</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>E-mail</Text>
          <Text style={styles.link}>{contact.email}</Text>

          <Text style={styles.sectionTitle}>GitHub</Text>
          <Text style={styles.link}>{contact.github}</Text>

          <Text style={styles.sectionTitle}>LinkedIn</Text>
          <Text style={styles.link}>{contact.linkedin}</Text>

          <Text style={styles.sectionTitle}>Lokalizacja</Text>
          <Text style={styles.value}>{contact.location}</Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => Linking.openURL(`mailto:${contact.email}`)}
          >
            <Text style={styles.buttonText}>Wyslij e-mail</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => Linking.openURL(contact.github)}
          >
            <Text style={styles.buttonText}>Otworz GitHub</Text>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  link: {
    fontSize: 15,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  value: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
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
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
