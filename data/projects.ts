// Typ pojedynczego projektu oraz startowa lista projektow.
// Te dane sa wczytywane przy pierwszym uruchomieniu aplikacji,
// a pozniej moga byc nadpisane danymi z AsyncStorage.

export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  year: number;
};

export const projects: Project[] = [
  {
    id: '1',
    name: 'Menedzer wydatkow',
    description:
      'Mobilna aplikacja do zapisywania codziennych wydatkow i przychodow. ' +
      'Pozwala dodawac kategorie, podsumowuje saldo miesieca i prezentuje proste wykresy.',
    technologies: ['React Native', 'Expo', 'AsyncStorage', 'TypeScript'],
    year: 2025,
  },
  {
    id: '2',
    name: 'Quizownia',
    description:
      'Aplikacja webowa z quizami z roznych dziedzin. Uzytkownik wybiera kategorie, ' +
      'odpowiada na pytania i na koncu widzi swoj wynik wraz z poprawnymi odpowiedziami.',
    technologies: ['React', 'Vite', 'CSS Modules'],
    year: 2024,
  },
  {
    id: '3',
    name: 'API sklepu zoologicznego',
    description:
      'Backend REST dla sklepu z artykulami dla zwierzat. Obsluguje produkty, koszyk ' +
      'oraz zamowienia, a dane przechowuje w bazie PostgreSQL.',
    technologies: ['Node.js', 'Express', 'PostgreSQL'],
    year: 2025,
  },
  {
    id: '4',
    name: 'Pogromca fiszek',
    description:
      'Program do nauki slowek metoda powtorek. Uzytkownik tworzy wlasne zestawy fiszek, ' +
      'a aplikacja przypomina, ktore slowka warto powtorzyc danego dnia.',
    technologies: ['Python', 'Tkinter', 'SQLite'],
    year: 2023,
  },
  {
    id: '5',
    name: 'Strona portfolio',
    description:
      'Responsywna wizytowka internetowa z opisem, umiejetnosciami i formularzem kontaktowym. ' +
      'Projekt powstal w ramach nauki podstaw front-endu.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    year: 2023,
  },
];
