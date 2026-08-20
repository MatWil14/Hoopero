import type { Team } from '../types'

function espnLogo(code: string): string {
  return `https://a.espncdn.com/i/teamlogos/nba/500/${code}.png`
}

// Wins are real 2025-26 season records, used by calcChampionshipProb to
// weigh title odds instead of relying on the fixed tier label.
export const NBA_TEAMS: Team[] = [
  // EAST - Atlantic
  { id: 'bos', name: 'Boston Celtics', abbr: 'BOS', conf: 'East', div: 'Atlantic', color: '#007A33', tier: 'elite', wins: 56, type: 'nba', logoUrl: espnLogo('bos') },
  { id: 'bkn', name: 'Brooklyn Nets', abbr: 'BKN', conf: 'East', div: 'Atlantic', color: '#000000', tier: 'mid', wins: 20, type: 'nba', logoUrl: espnLogo('bkn') },
  { id: 'nyk', name: 'New York Knicks', abbr: 'NYK', conf: 'East', div: 'Atlantic', color: '#006BB6', tier: 'mid', wins: 53, type: 'nba', logoUrl: espnLogo('nyk') },
  { id: 'phi', name: 'Philadelphia 76ers', abbr: 'PHI', conf: 'East', div: 'Atlantic', color: '#006BB6', tier: 'elite', wins: 45, type: 'nba', logoUrl: espnLogo('phi') },
  { id: 'tor', name: 'Toronto Raptors', abbr: 'TOR', conf: 'East', div: 'Atlantic', color: '#CE1141', tier: 'mid', wins: 46, type: 'nba', logoUrl: espnLogo('tor') },
  // EAST - Central
  { id: 'chi', name: 'Chicago Bulls', abbr: 'CHI', conf: 'East', div: 'Central', color: '#CE1141', tier: 'mid', wins: 31, type: 'nba', logoUrl: espnLogo('chi') },
  { id: 'cle', name: 'Cleveland Cavaliers', abbr: 'CLE', conf: 'East', div: 'Central', color: '#860038', tier: 'mid', wins: 52, type: 'nba', logoUrl: espnLogo('cle') },
  { id: 'det', name: 'Detroit Pistons', abbr: 'DET', conf: 'East', div: 'Central', color: '#C8102E', tier: 'rebuild', wins: 60, type: 'nba', logoUrl: espnLogo('det') },
  { id: 'ind', name: 'Indiana Pacers', abbr: 'IND', conf: 'East', div: 'Central', color: '#002D62', tier: 'mid', wins: 19, type: 'nba', logoUrl: espnLogo('ind') },
  { id: 'mil', name: 'Milwaukee Bucks', abbr: 'MIL', conf: 'East', div: 'Central', color: '#00471B', tier: 'elite', wins: 32, type: 'nba', logoUrl: espnLogo('mil') },
  // EAST - Southeast
  { id: 'atl', name: 'Atlanta Hawks', abbr: 'ATL', conf: 'East', div: 'Southeast', color: '#E03A3E', tier: 'mid', wins: 46, type: 'nba', logoUrl: espnLogo('atl') },
  { id: 'cha', name: 'Charlotte Hornets', abbr: 'CHA', conf: 'East', div: 'Southeast', color: '#1D1160', tier: 'rebuild', wins: 44, type: 'nba', logoUrl: espnLogo('cha') },
  { id: 'mia', name: 'Miami Heat', abbr: 'MIA', conf: 'East', div: 'Southeast', color: '#98002E', tier: 'elite', wins: 43, type: 'nba', logoUrl: espnLogo('mia') },
  { id: 'orl', name: 'Orlando Magic', abbr: 'ORL', conf: 'East', div: 'Southeast', color: '#0077C0', tier: 'rebuild', wins: 45, type: 'nba', logoUrl: espnLogo('orl') },
  { id: 'was', name: 'Washington Wizards', abbr: 'WAS', conf: 'East', div: 'Southeast', color: '#002B5C', tier: 'rebuild', wins: 17, type: 'nba', logoUrl: espnLogo('wsh') },
  // WEST - Northwest
  { id: 'den', name: 'Denver Nuggets', abbr: 'DEN', conf: 'West', div: 'Northwest', color: '#0E2240', tier: 'elite', wins: 54, type: 'nba', logoUrl: espnLogo('den') },
  { id: 'min', name: 'Minnesota Timberwolves', abbr: 'MIN', conf: 'West', div: 'Northwest', color: '#0C2340', tier: 'mid', wins: 49, type: 'nba', logoUrl: espnLogo('min') },
  { id: 'okc', name: 'Oklahoma City Thunder', abbr: 'OKC', conf: 'West', div: 'Northwest', color: '#007AC1', tier: 'mid', wins: 64, type: 'nba', logoUrl: espnLogo('okc') },
  { id: 'por', name: 'Portland Trail Blazers', abbr: 'POR', conf: 'West', div: 'Northwest', color: '#E03A3E', tier: 'rebuild', wins: 42, type: 'nba', logoUrl: espnLogo('por') },
  { id: 'uth', name: 'Utah Jazz', abbr: 'UTA', conf: 'West', div: 'Northwest', color: '#002B5C', tier: 'mid', wins: 22, type: 'nba', logoUrl: espnLogo('utah') },
  // WEST - Pacific
  { id: 'gsw', name: 'Golden State Warriors', abbr: 'GSW', conf: 'West', div: 'Pacific', color: '#1D428A', tier: 'elite', wins: 37, type: 'nba', logoUrl: espnLogo('gsw') },
  { id: 'lac', name: 'LA Clippers', abbr: 'LAC', conf: 'West', div: 'Pacific', color: '#C8102E', tier: 'mid', wins: 42, type: 'nba', logoUrl: espnLogo('lac') },
  { id: 'lal', name: 'Los Angeles Lakers', abbr: 'LAL', conf: 'West', div: 'Pacific', color: '#552583', tier: 'elite', wins: 53, type: 'nba', logoUrl: espnLogo('lal') },
  { id: 'phx', name: 'Phoenix Suns', abbr: 'PHX', conf: 'West', div: 'Pacific', color: '#1D1160', tier: 'mid', wins: 45, type: 'nba', logoUrl: espnLogo('phx') },
  { id: 'sac', name: 'Sacramento Kings', abbr: 'SAC', conf: 'West', div: 'Pacific', color: '#5A2D81', tier: 'mid', wins: 22, type: 'nba', logoUrl: espnLogo('sac') },
  // WEST - Southwest
  { id: 'dal', name: 'Dallas Mavericks', abbr: 'DAL', conf: 'West', div: 'Southwest', color: '#00538C', tier: 'elite', wins: 26, type: 'nba', logoUrl: espnLogo('dal') },
  { id: 'hou', name: 'Houston Rockets', abbr: 'HOU', conf: 'West', div: 'Southwest', color: '#CE1141', tier: 'rebuild', wins: 52, type: 'nba', logoUrl: espnLogo('hou') },
  { id: 'mem', name: 'Memphis Grizzlies', abbr: 'MEM', conf: 'West', div: 'Southwest', color: '#5D76A9', tier: 'mid', wins: 25, type: 'nba', logoUrl: espnLogo('mem') },
  { id: 'nor', name: 'New Orleans Pelicans', abbr: 'NOP', conf: 'West', div: 'Southwest', color: '#0C2340', tier: 'mid', wins: 26, type: 'nba', logoUrl: espnLogo('no') },
  { id: 'sas', name: 'San Antonio Spurs', abbr: 'SAS', conf: 'West', div: 'Southwest', color: '#C4CED4', tier: 'rebuild', wins: 62, type: 'nba', logoUrl: espnLogo('sas') },
]

export const MINOR_TEAMS: Team[] = [
  { id: 'gleague', name: 'G League Ignite', abbr: 'GLG', conf: null, div: null, color: '#1D1160', tier: 'rebuild', wins: 25, type: 'gleague' },
  { id: 'madrid', name: 'Real Madrid', abbr: 'MAD', conf: null, div: null, color: '#FEBE10', tier: 'mid', wins: 41, type: 'europe' },
  { id: 'barca', name: 'FC Barcelona', abbr: 'BAR', conf: null, div: null, color: '#A50044', tier: 'mid', wins: 41, type: 'europe' },
  { id: 'efes', name: 'Anadolu Efes', abbr: 'EFS', conf: null, div: null, color: '#D4A017', tier: 'mid', wins: 41, type: 'europe' },
  { id: 'cska', name: 'CSKA Moscow', abbr: 'CSK', conf: null, div: null, color: '#C8102E', tier: 'mid', wins: 41, type: 'europe' },
  { id: 'fenerbahce', name: 'Fenerbahçe', abbr: 'FB', conf: null, div: null, color: '#003F87', tier: 'mid', wins: 41, type: 'europe' },
  { id: 'olimpia', name: 'Olimpia Milano', abbr: 'MIL', conf: null, div: null, color: '#CC0000', tier: 'mid', wins: 41, type: 'europe' },
  { id: 'zalgiris', name: 'Žalgiris Kaunas', abbr: 'ZAL', conf: null, div: null, color: '#006400', tier: 'mid', wins: 41, type: 'europe' },
]

export function findTeamById(id: string): Team | undefined {
  return [...NBA_TEAMS, ...MINOR_TEAMS].find((t) => t.id === id)
}
