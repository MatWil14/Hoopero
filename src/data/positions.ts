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
  { id: 'PG', name: 'Base', fullName: 'Point Guard', description: 'Director de juego, visión y pases', stats: 'Alto APG, puntos medios', x: 50, y: 82 },
  { id: 'SG', name: 'Escolta', fullName: 'Shooting Guard', description: 'Anotador de perímetro', stats: 'Máximo PPG, RPG bajo', x: 18, y: 58 },
  { id: 'SF', name: 'Alero', fullName: 'Small Forward', description: 'Jugador versátil, ataca y defiende', stats: 'PPG y RPG equilibrados', x: 82, y: 58 },
  { id: 'PF', name: 'Ala-pívot', fullName: 'Power Forward', description: 'Músculo en la pintura', stats: 'Alto RPG, puntos moderados', x: 30, y: 24 },
  { id: 'C', name: 'Pívot', fullName: 'Center', description: 'Dominador del área', stats: 'Máximo RPG, PPG interior', x: 70, y: 24 },
]

export const BASE_STATS: Record<Position, { ppg: [number, number]; rpg: [number, number]; apg: [number, number] }> = {
  PG: { ppg: [14, 28], rpg: [3, 6], apg: [6, 12] },
  SG: { ppg: [16, 30], rpg: [3, 5], apg: [3, 6] },
  SF: { ppg: [14, 26], rpg: [5, 9], apg: [3, 6] },
  PF: { ppg: [12, 22], rpg: [8, 13], apg: [2, 4] },
  C: { ppg: [10, 20], rpg: [9, 15], apg: [1, 3] },
}
