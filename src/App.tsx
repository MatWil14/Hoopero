import { useState } from 'react'
import type { Player } from './types'
import { useGameState } from './hooks/useGameState'
import Home from './components/Home'
import Create from './components/Create'
import GameLayout from './components/GameLayout'
import Decision from './components/Decision'
import EventScreen from './components/EventScreen'
import Summary from './components/Summary'

type LocalPhase = 'home' | 'create'

export default function App() {
  const [localPhase, setLocalPhase] = useState<LocalPhase>('home')
  const { state, startGame, chooseOption, resolveEvent, reset } = useGameState()

  if (!state) {
    if (localPhase === 'home') {
      return <Home onStart={() => setLocalPhase('create')} />
    }
    return (
      <Create
        onSubmit={(player: Player) => {
          startGame(player)
        }}
      />
    )
  }

  if (state.phase === 'summary') {
    return (
      <Summary
        state={state}
        onRestart={() => {
          reset()
          setLocalPhase('create')
        }}
      />
    )
  }

  return (
    <GameLayout state={state}>
      {state.phase === 'decision' && state.currentDecision && (
        <Decision
          decision={state.currentDecision}
          onChoose={chooseOption}
          narrative={state.careerHistory[state.careerHistory.length - 1]?.narrative}
        />
      )}
      {state.phase === 'event' && state.currentEvent && (
        <EventScreen event={state.currentEvent} onChoose={resolveEvent} />
      )}
    </GameLayout>
  )
}
