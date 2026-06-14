// Wspolna paleta kolorow i odstepow dla calej aplikacji.
// Dzieki temu kolory sa w jednym miejscu i latwo je zmienic.

export const colors = {
  background: '#f4efe6', // cieple, piaskowe tlo
  card: '#ffffff',
  primary: '#2a9d8f', // morska zielen - kolor akcji
  primaryDark: '#21867a',
  secondary: '#264653', // ciemny granat-zielen - przyciski drugorzedne
  accent: '#e76f51', // terakota - akcenty
  textPrimary: '#264653',
  textSecondary: '#5f6c75',
  muted: '#8a949c',
  border: '#e2d9ca',
  inputBorder: '#cdd3da',
  danger: '#d62828',
  white: '#ffffff',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
};

// Cien karty (Android: elevation, iOS: shadow*)
export const cardShadow = {
  elevation: 3,
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 2 },
};
