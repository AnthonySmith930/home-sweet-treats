export type Theme = 'default'

export const CURRENT_THEME: Theme = 'default'

export const THEME_PALETTES: Record<Theme, Record<string, string>> = {
  default: {
    // Backgrounds/Surfaces
    '--bg-main': '#fecaf5',
    '--bg-nav': '#f932c7',
    '--bg-card': '#f76af7',
    '--bg-footer': '#f76af7',

    // Typography/Text
    '--text-heading': '#301874',
    '--text-base': '#5e31d8',
    '--text-muted': '#6a52ac',

    // Accents
    '--color-accent': '#f472b6'
  }
  // Add others here
}
