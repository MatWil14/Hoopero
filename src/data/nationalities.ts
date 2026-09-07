export interface Nationality {
  name: string
  flag: string
  code: string
  colors: { primary: string; secondary: string }
}

export const NATIONALITIES: Nationality[] = [
  { name: 'Estados Unidos', flag: '🇺🇸', code: 'US', colors: { primary: '#0A3161', secondary: '#FFFFFF' } },
  { name: 'Argentina', flag: '🇦🇷', code: 'AR', colors: { primary: '#75AADB', secondary: '#FFFFFF' } },
  { name: 'Canadá', flag: '🇨🇦', code: 'CA', colors: { primary: '#FF0000', secondary: '#FFFFFF' } },
  { name: 'Brasil', flag: '🇧🇷', code: 'BR', colors: { primary: '#FFDF00', secondary: '#009739' } },
  { name: 'España', flag: '🇪🇸', code: 'ES', colors: { primary: '#C60B1E', secondary: '#FFC400' } },
  { name: 'Francia', flag: '🇫🇷', code: 'FR', colors: { primary: '#0055A4', secondary: '#FFFFFF' } },
  { name: 'Alemania', flag: '🇩🇪', code: 'DE', colors: { primary: '#000000', secondary: '#FFCE00' } },
  { name: 'Australia', flag: '🇦🇺', code: 'AU', colors: { primary: '#00843D', secondary: '#FFCD00' } },
  { name: 'Eslovenia', flag: '🇸🇮', code: 'SI', colors: { primary: '#007A3D', secondary: '#FFFFFF' } },
  { name: 'Grecia', flag: '🇬🇷', code: 'GR', colors: { primary: '#0D5EAF', secondary: '#FFFFFF' } },
  { name: 'Serbia', flag: '🇷🇸', code: 'RS', colors: { primary: '#C6363C', secondary: '#FFFFFF' } },
  { name: 'Letonia', flag: '🇱🇻', code: 'LV', colors: { primary: '#9E3039', secondary: '#FFFFFF' } },
  { name: 'Montenegro', flag: '🇲🇪', code: 'ME', colors: { primary: '#C40308', secondary: '#D4AF37' } },
  { name: 'Lituania', flag: '🇱🇹', code: 'LT', colors: { primary: '#046A38', secondary: '#FDB913' } },
  { name: 'Turquía', flag: '🇹🇷', code: 'TR', colors: { primary: '#E30A17', secondary: '#FFFFFF' } },
  { name: 'Nigeria', flag: '🇳🇬', code: 'NG', colors: { primary: '#008751', secondary: '#FFFFFF' } },
  { name: 'Camerún', flag: '🇨🇲', code: 'CM', colors: { primary: '#007A33', secondary: '#FCD116' } },
  { name: 'República Dominicana', flag: '🇩🇴', code: 'DO', colors: { primary: '#002D62', secondary: '#CE1126' } },
  { name: 'Puerto Rico', flag: '🇵🇷', code: 'PR', colors: { primary: '#D21034', secondary: '#0038A8' } },
  { name: 'México', flag: '🇲🇽', code: 'MX', colors: { primary: '#006847', secondary: '#FFFFFF' } },
  { name: 'Croacia', flag: '🇭🇷', code: 'HR', colors: { primary: '#ED1C24', secondary: '#FFFFFF' } },
  { name: 'Bosnia', flag: '🇧🇦', code: 'BA', colors: { primary: '#002395', secondary: '#FECB00' } },
  { name: 'China', flag: '🇨🇳', code: 'CN', colors: { primary: '#DE2910', secondary: '#FFDE00' } },
  { name: 'Reino Unido', flag: '🇬🇧', code: 'GB', colors: { primary: '#00247D', secondary: '#CF142B' } },
  { name: 'Italia', flag: '🇮🇹', code: 'IT', colors: { primary: '#0066CC', secondary: '#FFFFFF' } },
  { name: 'Sudán del Sur', flag: '🇸🇸', code: 'SS', colors: { primary: '#000000', secondary: '#FCDD09' } },
]
