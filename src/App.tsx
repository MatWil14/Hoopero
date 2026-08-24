import { useState } from 'react'
import type { Player } from './types'
import { useGameState } from './hooks/useGameState'
import Home from './components/Home'
import Create from './components/Create'
import GameLayout from './components/GameLayout'
import Decision from './components/Decision'
import EventScreen from './components/EventScreen'
import Summary from './components/Summary'
import AwardCelebration from './components/AwardCelebration'

type LocalPhase = 'home' | 'create'

export default function App() {
  const [localPhase, setLocalPhase] = useState<LocalPhase>('home')
  const [lastPlayer, setLastPlayer] = useState<Player | null>(null)
  const { state, startGame, chooseOption, resolveEvent, dismissCelebration, reset } = useGameState()

  let content
  if (!state) {
    content =
      localPhase === 'home' ? (
        <Home onStart={() => setLocalPhase('create')} />
      ) : (
        <Create
          initialPlayer={lastPlayer}
          onSubmit={(player: Player) => {
            setLastPlayer(player)
            startGame(player)
          }}
        />
      )
  } else if (state.phase === 'summary') {
    content = (
      <Summary
        state={state}
        onRestart={() => {
          reset()
          setLocalPhase('create')
        }}
      />
    )
  } else {
    content = (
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

  const celebrationGroup = state?.pendingCelebrations[0]

  return (
    <>
      {content}
      {celebrationGroup && (
        <AwardCelebration
          key={celebrationGroup.id}
          celebrations={celebrationGroup.items}
          onDismiss={dismissCelebration}
        />
      )}
    </>
  )
}
