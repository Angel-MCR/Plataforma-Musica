import React, { createContext, useContext, useMemo, useState } from 'react'
import type { Track } from '../domain/tracks'

type PlayerState = {
  current: Track | null
  isPlaying: boolean
}

type PlayerApi = {
  state: PlayerState
  play: (track?: Track) => void
  pause: () => void
  toggle: () => void
  setTrack: (track: Track) => void
}

const PlayerContext = createContext<PlayerApi | null>(null)

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const api = useMemo<PlayerApi>(() => {
    return {
      state: { current, isPlaying },
      play: (track?: Track) => {
        if (track) setCurrent(track)
        setIsPlaying(true)
      },
      pause: () => setIsPlaying(false),
      toggle: () => setIsPlaying((v) => !v),
      setTrack: (track: Track) => {
        setCurrent(track)
        setIsPlaying(true)
      },
    }
  }, [current, isPlaying])

  return <PlayerContext.Provider value={api}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}

