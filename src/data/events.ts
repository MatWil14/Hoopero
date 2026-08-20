import type { GameEvent } from '../types'

export const GAME_EVENTS: GameEvent[] = [
  {
    id: 'offseason-regimen',
    title: 'Régimen de offseason',
    description: 'Tu agente te inscribe en un programa de entrenamiento élite durante el verano.',
    options: [
      {
        label: 'Entrenar al límite',
        consequenceText: '60% +5 OVR este período / 40% -3 OVR',
        consequenceTone: 'positive',
        apply: () => (Math.random() < 0.6 ? { ovrChange: 5 } : { ovrChange: -3 }),
      },
      {
        label: 'Descanso activo',
        consequenceText: 'Sin efecto',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'double-sessions',
    title: 'Sesiones dobles',
    description: 'El cuerpo técnico propone prácticas dobles para preparar los playoffs.',
    options: [
      {
        label: 'Aceptarlas',
        consequenceText: '65% +50% chance de anillo / 35% lesión (-55% PJ)',
        consequenceTone: 'neutral',
        apply: () => (Math.random() < 0.65 ? { champProbMultiplier: 1.5 } : { pjMultiplier: 0.45 }),
      },
      {
        label: 'Bajar la carga',
        consequenceText: '-50% PJ este período',
        consequenceTone: 'negative',
        apply: () => ({ pjMultiplier: 0.5 }),
      },
    ],
  },
  {
    id: 'personal-shooting-coach',
    title: 'Trabajo con entrenador personal',
    description: 'Un especialista en tiro de élite se ofrece a trabajar contigo esta offseason.',
    options: [
      {
        label: 'Contratarlo',
        consequenceText: '+4 OVR',
        consequenceTone: 'positive',
        apply: () => ({ ovrChange: 4 }),
      },
      {
        label: 'Trabajo solo',
        consequenceText: 'Sin efecto',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'preseason-injury',
    title: 'Lesión en preseason',
    description: 'Sufrís una lesión menor antes de que arranque la temporada.',
    options: [
      {
        label: 'Forzar y jugar',
        consequenceText: '50% sin efecto / 50% -4 OVR y -60% PJ',
        consequenceTone: 'negative',
        apply: () => (Math.random() < 0.5 ? {} : { ovrChange: -4, pjMultiplier: 0.4 }),
      },
      {
        label: 'Recuperarte bien',
        consequenceText: '-55% PJ, sin riesgo de OVR',
        consequenceTone: 'negative',
        apply: () => ({ pjMultiplier: 0.45 }),
      },
    ],
  },
  {
    id: 'internal-crisis',
    title: 'Crisis interna',
    description: 'El equipo atraviesa una mala racha y la dirigencia empieza a hablar de cambios.',
    options: [
      {
        label: 'Pelearla adentro',
        consequenceText: '-60% chance de campeonato este período',
        consequenceTone: 'negative',
        apply: () => ({ champProbMultiplier: 0.4 }),
      },
      {
        label: 'Pedir el traspaso',
        consequenceText: 'Cambio de equipo automático',
        consequenceTone: 'neutral',
        apply: () => ({ forcedTeamChange: true }),
      },
    ],
  },
  {
    id: 'position-competition',
    title: 'Competencia en el puesto',
    description: 'El GM firma a otro jugador de tu posición. La titularidad no está garantizada.',
    options: [
      {
        label: 'Competir en práctica',
        consequenceText: '50% sin efecto / 50% -55% PJ',
        consequenceTone: 'neutral',
        apply: () => (Math.random() < 0.5 ? {} : { pjMultiplier: 0.45 }),
      },
      {
        label: 'Pedir salida',
        consequenceText: 'Cambio de equipo automático',
        consequenceTone: 'neutral',
        apply: () => ({ forcedTeamChange: true }),
      },
    ],
  },
  {
    id: 'star-conflict',
    title: 'Conflicto con estrella',
    description: 'Tenés fricciones públicas con el mejor jugador del equipo.',
    options: [
      {
        label: 'Hablarlo internamente',
        consequenceText: '60% sin efecto / 40% -50% PJ',
        consequenceTone: 'neutral',
        apply: () => (Math.random() < 0.6 ? {} : { pjMultiplier: 0.5 }),
      },
      {
        label: 'Ignorarlo',
        consequenceText: '-60% chance de campeonato este período',
        consequenceTone: 'negative',
        apply: () => ({ champProbMultiplier: 0.4 }),
      },
    ],
  },
  {
    id: 'role-change',
    title: 'Cambio de rol',
    description: 'El nuevo head coach quiere que cambies tu juego para encajar en su sistema.',
    options: [
      {
        label: 'Adaptarme',
        consequenceText: '-3 OVR mientras te acomodás, sin pérdida de minutos',
        consequenceTone: 'negative',
        apply: () => ({ ovrChange: -3 }),
      },
      {
        label: 'Mantener mi estilo',
        consequenceText: '-50% PJ',
        consequenceTone: 'negative',
        apply: () => ({ pjMultiplier: 0.5 }),
      },
    ],
  },
  {
    id: 'overseas-offer',
    title: 'Oferta del extranjero',
    description: 'Un club europeo de élite te ofrece un contrato millonario.',
    options: [
      {
        label: 'Irme a Europa',
        consequenceText: '+$10M al contrato, -4 OVR',
        consequenceTone: 'neutral',
        apply: () => ({ contractBonus: 10, ovrChange: -4 }),
      },
      {
        label: 'Quedarme en NBA',
        consequenceText: 'Sin efecto',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'early-extension',
    title: 'Extensión anticipada',
    description: 'El equipo te ofrece renovar antes de que termine el contrato.',
    options: [
      {
        label: 'Firmar ya',
        consequenceText: '+$8M al contrato, +40% chance de campeonato',
        consequenceTone: 'positive',
        apply: () => ({ contractBonus: 8, champProbMultiplier: 1.4 }),
      },
      {
        label: 'Esperar al mercado',
        consequenceText: '60% +$10M / 40% -$3M',
        consequenceTone: 'neutral',
        apply: () => (Math.random() < 0.6 ? { contractBonus: 10 } : { contractBonus: -3 }),
      },
    ],
  },
  {
    id: 'rookie-mentor',
    title: 'Mentor de rookies',
    description: 'La franquicia te pide que seas el referente del vestuario para los jóvenes.',
    options: [
      {
        label: 'Aceptar el rol',
        consequenceText: '-3 OVR en tus stats, +40% chance de campeonato',
        consequenceTone: 'neutral',
        apply: () => ({ ovrChange: -3, champProbMultiplier: 1.4 }),
      },
      {
        label: 'Concentrarme en mí',
        consequenceText: 'Sin efecto',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'social-media-scandal',
    title: 'Escándalo en redes',
    description: 'Un tweet tuyo de hace años resurge y genera polémica nacional.',
    options: [
      {
        label: 'Disculparte públicamente',
        consequenceText: '-3 OVR',
        consequenceTone: 'negative',
        apply: () => ({ ovrChange: -3 }),
      },
      {
        label: 'No dar explicaciones',
        consequenceText: '50% sin efecto / 50% -4 OVR y -50% PJ',
        consequenceTone: 'negative',
        apply: () => (Math.random() < 0.5 ? {} : { ovrChange: -4, pjMultiplier: 0.5 }),
      },
    ],
  },
  {
    id: 'front-office-clash',
    title: 'Declaración polémica',
    description: 'Criticás al front office en una entrevista. La relación con el GM se tensó.',
    options: [
      {
        label: 'Retractarte',
        consequenceText: '-50% PJ',
        consequenceTone: 'negative',
        apply: () => ({ pjMultiplier: 0.5 }),
      },
      {
        label: 'Sostenerla',
        consequenceText: '40% cambio de equipo automático / 60% -60% chance de campeonato',
        consequenceTone: 'negative',
        apply: () => (Math.random() < 0.4 ? { forcedTeamChange: true } : { champProbMultiplier: 0.4 }),
      },
    ],
  },
  {
    id: 'netflix-documentary',
    title: 'Documental de Netflix',
    description: 'Netflix quiere grabar una serie sobre vos durante la temporada.',
    options: [
      {
        label: 'Aceptar las cámaras',
        consequenceText: '+$8M al contrato, 30% -50% PJ por la distracción',
        consequenceTone: 'positive',
        apply: () => {
          const extra = Math.random() < 0.3 ? { pjMultiplier: 0.5 } : {}
          return { contractBonus: 8, ...extra }
        },
      },
      {
        label: 'Rechazar',
        consequenceText: 'Sin efecto',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'allstar-snub',
    title: 'All-Star snub',
    description: 'No te seleccionan al All-Star Game a pesar de tener las mejores stats de tu conferencia.',
    isEligible: (state) => state.currentOvr >= 82,
    options: [
      {
        label: 'Usarlo como motivación',
        consequenceText: '70% +5 OVR / 30% sin efecto',
        consequenceTone: 'positive',
        apply: () => (Math.random() < 0.7 ? { ovrChange: 5 } : {}),
      },
      {
        label: 'Ignorar el ruido',
        consequenceText: 'Sin efecto',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'national-team-debut',
    title: 'Debut en selección nacional',
    description: 'La selección nacional te convoca por primera vez.',
    isEligible: (state) => {
      const nbaPeriods = state.careerHistory.filter((p) => p.team.type === 'nba').length
      return nbaPeriods >= 2 && !state.nationalTeam.active && state.currentAge >= 22
    },
    options: [
      {
        label: 'Aceptar la convocatoria',
        consequenceText: 'Se activa el track de selección nacional',
        consequenceTone: 'positive',
        apply: () => ({ activateNationalTeam: true }),
      },
      {
        label: 'Declinar por ahora',
        consequenceText: 'Puede volver a aparecer más adelante',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
]
