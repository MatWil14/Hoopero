import type { GameEvent } from '../types'

export const GAME_EVENTS: GameEvent[] = [
  {
    id: 'coach-conflict',
    title: 'Conflicto con el entrenador',
    description: 'Tenés diferencias con el coaching staff sobre tu rol en el equipo.',
    options: [
      {
        label: 'Hablar con el head coach',
        consequenceText: '50% +2 OVR próximo período / 50% menos minutos',
        consequenceTone: 'neutral',
        apply: () => {
          if (Math.random() < 0.5) {
            return { nextOvrModifier: 2 }
          }
          return { currentPeriodGpModifier: -0.15 }
        },
      },
      {
        label: 'Pedir el corte',
        consequenceText: 'Próxima decisión con una opción extra de equipo',
        consequenceTone: 'neutral',
        apply: () => ({ extraDraftOption: true }),
      },
    ],
  },
  {
    id: 'injury',
    title: 'Lesión',
    description: 'Una lesión te saca de las canchas por un tiempo.',
    options: [
      {
        label: 'Tomarte el tiempo necesario',
        consequenceText: '-30% PJ en el período actual, sin penalización de OVR',
        consequenceTone: 'negative',
        apply: () => ({ currentPeriodGpModifier: -0.3 }),
      },
      {
        label: 'Apresurarte en volver',
        consequenceText: '+10% PJ ahora, pero -3 OVR próximo período',
        consequenceTone: 'negative',
        apply: () => ({ currentPeriodGpModifier: 0.1, nextOvrModifier: -3 }),
      },
    ],
  },
  {
    id: 'superteam',
    title: 'Propuesta de superequipo',
    description: 'Una estrella NBA te contacta para armar un equipo juntos.',
    options: [
      {
        label: 'Unirte al superequipo',
        consequenceText: 'Próxima decisión: equipo elite forzado, más chance de anillo',
        consequenceTone: 'positive',
        apply: () => ({ forceSuperteam: true }),
      },
      {
        label: 'Quedarte y ser la estrella',
        consequenceText: '+3 OVR próximo período, pero menos chance de anillo',
        consequenceTone: 'neutral',
        apply: () => ({ nextOvrModifier: 3, reducedChampionshipChance: true }),
      },
    ],
  },
  {
    id: 'social-scandal',
    title: 'Escándalo en redes sociales',
    description: 'Un posteo tuyo de hace años resurge y genera polémica.',
    options: [
      {
        label: 'Disculparte públicamente',
        consequenceText: '-1 OVR temporal, imagen recuperada después',
        consequenceTone: 'negative',
        apply: () => ({ nextOvrModifier: -1 }),
      },
      {
        label: 'No dar explicaciones',
        consequenceText: '50% sin efecto / 50% -2 OVR y menos minutos',
        consequenceTone: 'negative',
        apply: () => {
          if (Math.random() < 0.5) return {}
          return { nextOvrModifier: -2, currentPeriodGpModifier: -0.1 }
        },
      },
    ],
  },
  {
    id: 'overseas-offer',
    title: 'Propuesta millonaria del exterior',
    description: 'Un club de Europa ofrece pagarte el doble de lo que ganás en la NBA.',
    options: [
      {
        label: 'Aceptar e irte a Europa',
        consequenceText: 'Próxima decisión en Europa, el OVR crecerá menos',
        consequenceTone: 'neutral',
        apply: () => ({ forceEurope: true }),
      },
      {
        label: 'Rechazar y renovar',
        consequenceText: '+$5M al contrato del siguiente período',
        consequenceTone: 'positive',
        apply: () => ({ contractBonus: 5 }),
      },
    ],
  },
  {
    id: 'long-term-injury-risk',
    title: 'Problemas físicos de largo plazo',
    description: 'Los médicos te recomiendan cambiar tu estilo de juego para prolongar tu carrera.',
    options: [
      {
        label: 'Adaptarte (juego más inteligente)',
        consequenceText: '-4 OVR, pero decadencia más lenta después de los 30',
        consequenceTone: 'neutral',
        apply: () => ({ nextOvrModifier: -4, slowerDecay: true }),
      },
      {
        label: 'Seguir igual',
        consequenceText: 'Sin efecto inmediato, decadencia normal',
        consequenceTone: 'neutral',
        apply: () => ({}),
      },
    ],
  },
  {
    id: 'endorsement',
    title: 'Oferta de publicidad masiva',
    description: 'Una marca global quiere que seas su imagen en comerciales de pretemporada.',
    options: [
      {
        label: 'Aceptar',
        consequenceText: '+$8M al contrato, 70% sin efecto / 30% -1 OVR',
        consequenceTone: 'positive',
        apply: () => {
          const extra = Math.random() < 0.3 ? { nextOvrModifier: -1 } : {}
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
