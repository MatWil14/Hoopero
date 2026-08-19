import type { Position } from '../types'

export interface PositionInfo {
  id: Position
  name: string
  fullName: string
  description: string
  stats: string
  x: number
  y: number
}

export const POSITIONS: PositionInfo[] = [
  { id: 'PG', name: 'Base', fullName: 'Point Guard', description: 'Director de juego, visión y pases', stats: 'Alto APG, puntos medios', x: 150, y: 280 },
  { id: 'SG', name: 'Escolta', fullName: 'Shooting Guard', description: 'Anotador de perímetro', stats: 'Máximo PPG, RPG bajo', x: 60, y: 200 },
  { id: 'SF', name: 'Alero', fullName: 'Small Forward', description: 'Jugador versátil, ataca y defiende', stats: 'PPG y RPG equilibrados', x: 220, y: 110 },
  { id: 'PF', name: 'Ala-pívot', fullName: 'Power Forward', description: 'Músculo en la pintura', stats: 'Alto RPG, puntos moderados', x: 80, y: 110 },
  { id: 'C', name: 'Pívot', fullName: 'Center', description: 'Dominador del área', stats: 'Máximo RPG, PPG interior', x: 150, y: 60 },
]

export const POSITION_COLORS: Record<Position, { primary: string; secondary: string }> = {
  PG: { primary: '#1D4ED8', secondary: '#BFDBFE' },
  SG: { primary: '#EA580C', secondary: '#FED7AA' },
  SF: { primary: '#15803D', secondary: '#BBF7D0' },
  PF: { primary: '#B91C1C', secondary: '#FECACA' },
  C: { primary: '#6B7280', secondary: '#E5E7EB' },
}

export const BASE_STATS: Record<Position, { ppg: [number, number]; rpg: [number, number]; apg: [number, number] }> = {
  PG: { ppg: [6, 32], rpg: [2, 7], apg: [5, 13] },
  SG: { ppg: [7, 34], rpg: [2, 6], apg: [2, 7] },
  SF: { ppg: [6, 30], rpg: [3, 9], apg: [2, 6] },
  PF: { ppg: [5, 26], rpg: [5, 13], apg: [1, 4] },
  C: { ppg: [4, 22], rpg: [6, 15], apg: [1, 3] },
}
