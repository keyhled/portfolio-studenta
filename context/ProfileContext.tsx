// Globalny stan profilu studenta (imie, kierunek, opis, umiejetnosci).
// Dane edytowane na ekranie Profil sa zapisywane w AsyncStorage.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { saveData, loadData } from '../utils/storage';

export type Profile = {
  name: string;
  course: string;
  bio: string;
  skills: string[];
};

type Ctx = {
  profile: Profile;
  updateProfile: (p: Profile) => void;
};

const STORAGE_KEY = '@profile';

// Dane domyslne - widoczne przy pierwszym uruchomieniu.
const defaultProfile: Profile = {
  name: 'Jakub Ordon',
  course: 'Informatyka Stosowana, II rok',
  bio:
    'Jestem studentem informatyki, ktory najlepiej uczy sie przez praktyke. ' +
    'Interesuje sie tworzeniem aplikacji mobilnych i webowych oraz projektowaniem czytelnych interfejsow.',
  skills: ['TypeScript', 'React Native', 'Node.js', 'Git', 'SQL', 'UI/UX'],
};

const ProfileContext = createContext<Ctx | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await loadData<Profile>(STORAGE_KEY);
      if (stored) setProfile(stored);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (loaded) saveData(STORAGE_KEY, profile);
  }, [profile, loaded]);

  const updateProfile = (p: Profile) => setProfile(p);

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile musi byc uzyty wewnatrz ProfileProvider');
  return ctx;
}
