# Portfolio Studenta

Mobilna aplikacja-portfolio napisana w **React Native (Expo)**. Prezentuje profil studenta,
listę projektów wraz ze szczegółami oraz dane kontaktowe. Projekty można dodawać i usuwać,
a wszystkie zmiany (profil i projekty) zapisują się lokalnie na urządzeniu, więc nie znikają
po ponownym uruchomieniu aplikacji.

## Opis projektu

Aplikacja powstała jako projekt semestralny z przedmiotu *Programowanie mobilne*. Składa się
z czterech głównych widoków połączonych nawigacją (dolne zakładki + nawigacja stosowa):

- **Profil** – zdjęcie, imię i nazwisko, kierunek studiów, sekcja „O mnie” i lista umiejętności.
  Dane można edytować bezpośrednio w aplikacji (z walidacją pól).
- **Projekty** – lista projektów w formie kart, z wyszukiwarką i sortowaniem po roku. Z tego
  ekranu dodaje się nowy projekt oraz usuwa istniejące.
- **Szczegóły projektu** – pełny opis, lista technologii i rok realizacji wybranego projektu.
- **Kontakt** – e-mail, GitHub, LinkedIn i lokalizacja oraz przyciski otwierające klienta
  poczty i profil GitHub.

## Funkcjonalności

- ✅ Nawigacja między ekranami (Expo Router – Tabs + zagnieżdżony Stack)
- ✅ Ekran profilu ze zdjęciem, opisem i umiejętnościami
- ✅ Edycja profilu z walidacją danych
- ✅ Lista projektów (FlatList)
- ✅ Ekran szczegółów projektu (routing dynamiczny `[id]`)
- ✅ Dodawanie nowych projektów przez formularz z walidacją
- ✅ Usuwanie projektów z potwierdzeniem
- ✅ Wyszukiwanie projektów po nazwie i sortowanie po roku
- ✅ Trwały zapis danych lokalnie (AsyncStorage) – dane nie znikają po restarcie
- ✅ Ekran kontaktowy z odnośnikami (Linking: `mailto:` i GitHub)
- ✅ Własna kolorystyka i spersonalizowane dane

## Technologie

- React Native 0.85 + Expo SDK 56
- TypeScript
- Expo Router (nawigacja oparta na strukturze plików)
- Context API (globalny stan profilu i projektów)
- AsyncStorage (trwałe przechowywanie danych)
- @expo/vector-icons (ikony zakładek)

## Struktura projektu

```
portfolio-studenta/
├─ app/                      # ekrany i nawigacja (Expo Router)
│  ├─ _layout.tsx            # dolne zakładki (Tabs) + Providery
│  ├─ index.tsx             # ekran Profil (z trybem edycji)
│  ├─ contact.tsx           # ekran Kontakt
│  └─ projects/
│     ├─ _layout.tsx        # nawigacja Stack
│     ├─ index.tsx          # lista projektów
│     ├─ new.tsx            # formularz dodawania projektu
│     └─ [id].tsx           # szczegóły projektu
├─ context/                  # globalny stan (Context API)
│  ├─ ProfileContext.tsx
│  └─ ProjectsContext.tsx
├─ data/projects.ts          # startowa lista projektów
├─ utils/storage.ts          # funkcje pomocnicze do AsyncStorage
├─ constants/theme.ts        # paleta kolorów i odstępy
├─ design/                   # widoki/makiety ekranów (Figma)
└─ assets/                   # obrazy (m.in. zdjęcie profilowe)
```

## Uruchomienie

### Wymagania

- [Node.js](https://nodejs.org/) (zalecana wersja LTS 20+)
- Telefon z zainstalowaną aplikacją **Expo Go** (Android / iOS) w tej samej sieci Wi-Fi
  co komputer

### Kroki

1. Sklonuj repozytorium i wejdź do katalogu projektu:

   ```bash
   git clone <adres-repozytorium>
   cd portfolio-studenta
   ```

2. Zainstaluj zależności:

   ```bash
   npm install
   ```

3. Uruchom serwer deweloperski:

   ```bash
   npx expo start
   ```

4. Zeskanuj kod QR z terminala aplikacją Expo Go (Android: skaner w Expo Go,
   iOS: aplikacja Aparat). Aplikacja załaduje się na telefonie.

   > Jeśli kod QR nie działa w sieci lokalnej, uruchom w trybie tunelowania:
   > `npx expo start --tunnel`

## Widoki (Figma)

Makiety wszystkich ekranów znajdują się w katalogu [`design/`](./design). Zawiera on podgląd
każdego widoku (Profil, Projekty, Szczegóły projektu, Kontakt) w formacie SVG/PNG.

Projekt w Figmie: <!-- TODO: wklej tutaj link do udostępnionego projektu Figma -->

## Personalizacja

Aby podstawić własne dane:

- **Profil** – domyślne dane w `context/ProfileContext.tsx` (`defaultProfile`) lub po prostu
  edytuj profil bezpośrednio w aplikacji.
- **Projekty startowe** – `data/projects.ts`.
- **Dane kontaktowe** – `app/contact.tsx` (obiekt `contact`).
- **Kolory** – `constants/theme.ts`.
- **Zdjęcie profilowe** – podmień plik `assets/profile.png`.
