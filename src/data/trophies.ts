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

// Real trophy imagery, used where a verified, reliably-hotlinkable file exists
// (Wikimedia Commons, public domain / CC-licensed). Trophies without an entry
// here fall back to the TROPHY_ICONS emoji — most of the "real photo" URLs
// commonly suggested for these awards (Kia MVP trophy, NBA All-Star logo, etc.)
// turned out to be non-existent or non-hotlinkable when verified, so they were
// left out rather than shipped broken.
export const TROPHY_IMAGES: Partial<Record<TrophyName, string>> = {
  'NBA Championship': 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Larry_O%27Brien_Championship_Trophy_icon.svg',
}
