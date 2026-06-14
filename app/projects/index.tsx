// Ekran listy projektow.
// Dane pochodza z ProjectsContext. Mozna dodac nowy projekt, usunac istniejacy,
// a takze wyszukiwac projekty po nazwie i sortowac je wedlug roku realizacji.

import { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useProjects } from '../../context/ProjectsContext';
import { colors, spacing, radius, cardShadow } from '../../constants/theme';

export default function ProjectsScreen() {
  const { projects, removeProject } = useProjects();
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [sortDesc, setSortDesc] = useState(true); // true = od najnowszych

  // Filtrowanie po nazwie + sortowanie po roku
  const visibleProjects = useMemo(() => {
    const filtered = projects.filter((p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase())
    );
    return [...filtered].sort((a, b) => (sortDesc ? b.year - a.year : a.year - b.year));
  }, [projects, query, sortDesc]);

  const confirmDelete = (id: string, name: string) => {
    Alert.alert('Usun projekt', `Czy na pewno chcesz usunac projekt "${name}"?`, [
      { text: 'Anuluj', style: 'cancel' },
      { text: 'Usun', style: 'destructive', onPress: () => removeProject(id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Moje projekty</Text>

      <View style={styles.toolbar}>
        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="Szukaj projektu..."
          placeholderTextColor={colors.muted}
        />
        <TouchableOpacity style={styles.sortButton} onPress={() => setSortDesc((v) => !v)}>
          <Ionicons
            name={sortDesc ? 'arrow-down' : 'arrow-up'}
            size={16}
            color={colors.white}
          />
          <Text style={styles.sortButtonText}>Rok</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/projects/new')}>
        <Ionicons name="add" size={20} color={colors.white} />
        <Text style={styles.addButtonText}>Dodaj projekt</Text>
      </TouchableOpacity>

      <FlatList
        data={visibleProjects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.empty}>Brak projektow do wyswietlenia.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.projectCard}
            onPress={() => router.push({ pathname: '/projects/[id]', params: { id: item.id } })}
          >
            <View style={styles.projectHeader}>
              <Text style={styles.projectName}>{item.name}</Text>
              <TouchableOpacity
                onPress={() => confirmDelete(item.id, item.name)}
                hitSlop={8}
              >
                <Ionicons name="trash-outline" size={20} color={colors.danger} />
              </TouchableOpacity>
            </View>
            <Text style={styles.projectDesc} numberOfLines={2}>
              {item.description}
            </Text>
            <Text style={styles.projectYear}>Rok: {item.year}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.textPrimary,
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  toolbar: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  search: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.textPrimary,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
  },
  sortButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  addButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.sm,
    marginBottom: spacing.lg,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  projectCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...cardShadow,
    shadowOpacity: 0.08,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectName: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  projectDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  projectYear: {
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.sm,
  },
  empty: {
    textAlign: 'center',
    color: colors.muted,
    marginTop: spacing.xl,
    fontSize: 15,
  },
});
