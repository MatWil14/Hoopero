import type { Team } from '../types'

export const NBA_TEAMS: Team[] = [
  // EAST - Atlantic
  { id: 'bos', name: 'Boston Celtics', abbr: 'BOS', conf: 'East', div: 'Atlantic', color: '#007A33', tier: 'elite', type: 'nba' },
  { id: 'bkn', name: 'Brooklyn Nets', abbr: 'BKN', conf: 'East', div: 'Atlantic', color: '#000000', tier: 'mid', type: 'nba' },
  { id: 'nyk', name: 'New York Knicks', abbr: 'NYK', conf: 'East', div: 'Atlantic', color: '#006BB6', tier: 'mid', type: 'nba' },
  { id: 'phi', name: 'Philadelphia 76ers', abbr: 'PHI', conf: 'East', div: 'Atlantic', color: '#006BB6', tier: 'elite', type: 'nba' },
  { id: 'tor', name: 'Toronto Raptors', abbr: 'TOR', conf: 'East', div: 'Atlantic', color: '#CE1141', tier: 'mid', type: 'nba' },
  // EAST - Central
  { id: 'chi', name: 'Chicago Bulls', abbr: 'CHI', conf: 'East', div: 'Central', color: '#CE1141', tier: 'mid', type: 'nba' },
  { id: 'cle', name: 'Cleveland Cavaliers', abbr: 'CLE', conf: 'East', div: 'Central', color: '#860038', tier: 'mid', type: 'nba' },
  { id: 'det', name: 'Detroit Pistons', abbr: 'DET', conf: 'East', div: 'Central', color: '#C8102E', tier: 'rebuild', type: 'nba' },
  { id: 'ind', name: 'Indiana Pacers', abbr: 'IND', conf: 'East', div: 'Central', color: '#002D62', tier: 'mid', type: 'nba' },
  { id: 'mil', name: 'Milwaukee Bucks', abbr: 'MIL', conf: 'East', div: 'Central', color: '#00471B', tier: 'elite', type: 'nba' },
  // EAST - Southeast
  { id: 'atl', name: 'Atlanta Hawks', abbr: 'ATL', conf: 'East', div: 'Southeast', color: '#E03A3E', tier: 'mid', type: 'nba' },
  { id: 'cha', name: 'Charlotte Hornets', abbr: 'CHA', conf: 'East', div: 'Southeast', color: '#1D1160', tier: 'rebuild', type: 'nba' },
  { id: 'mia', name: 'Miami Heat', abbr: 'MIA', conf: 'East', div: 'Southeast', color: '#98002E', tier: 'elite', type: 'nba' },
  { id: 'orl', name: 'Orlando Magic', abbr: 'ORL', conf: 'East', div: 'Southeast', color: '#0077C0', tier: 'rebuild', type: 'nba' },
  { id: 'was', name: 'Washington Wizards', abbr: 'WAS', conf: 'East', div: 'Southeast', color: '#002B5C', tier: 'rebuild', type: 'nba' },
  // WEST - Northwest
  { id: 'den', name: 'Denver Nuggets', abbr: 'DEN', conf: 'West', div: 'Northwest', color: '#0E2240', tier: 'elite', type: 'nba' },
  { id: 'min', name: 'Minnesota Timberwolves', abbr: 'MIN', conf: 'West', div: 'Northwest', color: '#0C2340', tier: 'mid', type: 'nba' },
  { id: 'okc', name: 'Oklahoma City Thunder', abbr: 'OKC', conf: 'West', div: 'Northwest', color: '#007AC1', tier: 'mid', type: 'nba' },
  { id: 'por', name: 'Portland Trail Blazers', abbr: 'POR', conf: 'West', div: 'Northwest', color: '#E03A3E', tier: 'rebuild', type: 'nba' },
  { id: 'uth', name: 'Utah Jazz', abbr: 'UTA', conf: 'West', div: 'Northwest', color: '#002B5C', tier: 'mid', type: 'nba' },
  // WEST - Pacific
  { id: 'gsw', name: 'Golden State Warriors', abbr: 'GSW', conf: 'West', div: 'Pacific', color: '#1D428A', tier: 'elite', type: 'nba' },
  { id: 'lac', name: 'LA Clippers', abbr: 'LAC', conf: 'West', div: 'Pacific', color: '#C8102E', tier: 'mid', type: 'nba' },
  { id: 'lal', name: 'Los Angeles Lakers', abbr: 'LAL', conf: 'West', div: 'Pacific', color: '#552583', tier: 'elite', type: 'nba' },
  { id: 'phx', name: 'Phoenix Suns', abbr: 'PHX', conf: 'West', div: 'Pacific', color: '#1D1160', tier: 'mid', type: 'nba' },
  { id: 'sac', name: 'Sacramento Kings', abbr: 'SAC', conf: 'West', div: 'Pacific', color: '#5A2D81', tier: 'mid', type: 'nba' },
  // WEST - Southwest
  { id: 'dal', name: 'Dallas Mavericks', abbr: 'DAL', conf: 'West', div: 'Southwest', color: '#00538C', tier: 'elite', type: 'nba' },
  { id: 'hou', name: 'Houston Rockets', abbr: 'HOU', conf: 'West', div: 'Southwest', color: '#CE1141', tier: 'rebuild', type: 'nba' },
  { id: 'mem', name: 'Memphis Grizzlies', abbr: 'MEM', conf: 'West', div: 'Southwest', color: '#5D76A9', tier: 'mid', type: 'nba' },
  { id: 'nor', name: 'New Orleans Pelicans', abbr: 'NOP', conf: 'West', div: 'Southwest', color: '#0C2340', tier: 'mid', type: 'nba' },
  { id: 'sas', name: 'San Antonio Spurs', abbr: 'SAS', conf: 'West', div: 'Southwest', color: '#C4CED4', tier: 'rebuild', type: 'nba' },
]

export const MINOR_TEAMS: Team[] = [
  { id: 'gleague', name: 'G League Ignite', abbr: 'GLG', conf: null, div: null, color: '#1D1160', tier: 'rebuild', type: 'gleague' },
  { id: 'madrid', name: 'Real Madrid', abbr: 'MAD', conf: null, div: null, color: '#FEBE10', tier: 'mid', type: 'europe' },
  { id: 'barca', name: 'FC Barcelona', abbr: 'BAR', conf: null, div: null, color: '#A50044', tier: 'mid', type: 'europe' },
  { id: 'efes', name: 'Anadolu Efes', abbr: 'EFS', conf: null, div: null, color: '#D4A017', tier: 'mid', type: 'europe' },
  { id: 'cska', name: 'CSKA Moscow', abbr: 'CSK', conf: null, div: null, color: '#C8102E', tier: 'mid', type: 'europe' },
  { id: 'fenerbahce', name: 'Fenerbahçe', abbr: 'FB', conf: null, div: null, color: '#003F87', tier: 'mid', type: 'europe' },
  { id: 'olimpia', name: 'Olimpia Milano', abbr: 'MIL', conf: null, div: null, color: '#CC0000', tier: 'mid', type: 'europe' },
  { id: 'zalgiris', name: 'Žalgiris Kaunas', abbr: 'ZAL', conf: null, div: null, color: '#006400', tier: 'mid', type: 'europe' },
]

export function findTeamById(id: string): Team | undefined {
  return [...NBA_TEAMS, ...MINOR_TEAMS].find((t) => t.id === id)
}
