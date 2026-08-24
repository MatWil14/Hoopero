import type { TrophyName } from '../types'

export const TROPHY_ICONS: Record<TrophyName, string> = {
  'NBA Championship': '🏆',
  'All-Star': '⭐',
  'All-NBA Team': '🏅',
  MVP: '👑',
  'Finals MVP': '🔥',
  'Scoring Title': '🎯',
  DPOY: '🛡️',
  ROY: '🌟',
  'Olympic Gold': '🥇',
  'Olympic Silver': '🥈',
  'Olympic Bronze': '🥉',
  'FIBA World Cup': '🌍',
  'Hall of Fame': '🎖️',
}

// Trophies dramatic enough to earn a full-screen celebration, in the order
// they should play if several land in the same period (build up to the
// biggest moment last).
export const CELEBRATION_ORDER: TrophyName[] = [
  'ROY',
  'All-Star',
  'All-NBA Team',
  'MVP',
  'NBA Championship',
  'Finals MVP',
]

export interface CelebrationConfig {
  title: string
  firstPhrase: string
  repeatPhrase: string
}

// The celebration overlay renders each trophy through TrophyIcon — the same
// component the progress table uses — so the icon shown mid-game always
// matches the one that ends up in the timeline row. This config only adds
// the copy (title + phrase), never a separate icon.
export const CELEBRATION_CONFIG: Partial<Record<TrophyName, CelebrationConfig>> = {
  ROY: {
    title: 'Rookie del Año',
    firstPhrase: '¡Mejor novato de la liga!',
    repeatPhrase: '¡Mejor novato de la liga!',
  },
  'All-Star': {
    title: 'All-Star',
    firstPhrase: '¡Primera vez en el All-Star Game!',
    repeatPhrase: '¡De nuevo en el All-Star Game!',
  },
  'All-NBA Team': {
    title: 'All-NBA Team',
    firstPhrase: '¡Seleccionado al All-NBA Team!',
    repeatPhrase: '¡Otra vez entre los mejores de la liga!',
  },
  MVP: {
    title: 'MVP de la Liga',
    firstPhrase: '¡El mejor jugador de la NBA!',
    repeatPhrase: '¡MVP de la liga, otra vez!',
  },
  'NBA Championship': {
    title: 'Campeón de la NBA',
    firstPhrase: '¡Primer anillo de tu carrera!',
    repeatPhrase: '¡Campeón de la NBA, otra vez!',
  },
  'Finals MVP': {
    title: 'Finals MVP',
    firstPhrase: '¡MVP de las Finales!',
    repeatPhrase: '¡MVP de las Finales, otra vez!',
  },
}

// Real trophy imagery, used where a verified, reliably-hotlinkable file exists
// (Wikimedia Commons, public domain / CC-licensed). Trophies without an entry
// here fall back to the TROPHY_ICONS emoji — most of the "real photo" URLs
// commonly suggested for these awards (Kia MVP trophy, NBA All-Star logo, etc.)
// turned out to be non-existent or non-hotlinkable when verified, so they were
// left out rather than shipped broken.
export const TROPHY_IMAGES: Partial<Record<TrophyName, string>> = {
  'NBA Championship': 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Larry_O%27Brien_Championship_Trophy_icon.svg',
}
