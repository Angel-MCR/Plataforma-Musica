import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { TRACKS, type Track } from '../domain/tracks'

export type RepeatMode = 'off' | 'all' | 'one'

type PlayerState = {
  current: Track | null
  isPlaying: boolean
  shuffle: boolean
  repeatMode: RepeatMode
  favorites: ReadonlySet<string>
}

type PlayerApi = {
  state: PlayerState
  play: (track?: Track) => void
  pause: () => void
  toggle: () => void
  setTrack: (track: Track) => void
  playNext: () => void
  playPrev: () => void
  toggleShuffle: () => void
  cycleRepeat: () => void
  toggleFavorite: (trackId: string) => void
}

const PlayerContext = createContext<PlayerApi | null>(null)

function indexOfTrack(track: Track | null): number {
  if (!track) return -1
  return TRACKS.findIndex((t) => t.id === track.id)
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const playNext = useCallback(() => {
    if (TRACKS.length === 0) return
    const i = indexOfTrack(current)
    if (shuffle) {
      let j = Math.floor(Math.random() * TRACKS.length)
      if (TRACKS.length > 1) {
        while (j === i) j = Math.floor(Math.random() * TRACKS.length)
      }
      setCurrent(TRACKS[j])
      setIsPlaying(true)
      return
    }
    if (i < 0) {
      setCurrent(TRACKS[0])
      setIsPlaying(true)
      return
    }
    const next = TRACKS[(i + 1) % TRACKS.length]
    setCurrent(next)
    setIsPlaying(true)
  }, [current, shuffle])

  const playPrev = useCallback(() => {
    if (TRACKS.length === 0) return
    const i = indexOfTrack(current)
    if (shuffle) {
      let j = Math.floor(Math.random() * TRACKS.length)
      if (TRACKS.length > 1) {
        while (j === i) j = Math.floor(Math.random() * TRACKS.length)
      }
      setCurrent(TRACKS[j])
      setIsPlaying(true)
      return
    }
    if (i < 0) {
      setCurrent(TRACKS[TRACKS.length - 1])
      setIsPlaying(true)
      return
    }
    const prev = TRACKS[(i - 1 + TRACKS.length) % TRACKS.length]
    setCurrent(prev)
    setIsPlaying(true)
  }, [current, shuffle])

  const toggleFavorite = useCallback((trackId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(trackId)) next.delete(trackId)
      else next.add(trackId)
      return next
    })
  }, [])

  const cycleRepeat = useCallback(() => {
    setRepeatMode((m) => (m === 'off' ? 'all' : m === 'all' ? 'one' : 'off'))
  }, [])

  const api = useMemo<PlayerApi>(() => {
    return {
      state: { current, isPlaying, shuffle, repeatMode, favorites },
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
      playNext,
      playPrev,
      toggleShuffle: () => setShuffle((s) => !s),
      cycleRepeat,
      toggleFavorite,
    }
  }, [
    current,
    isPlaying,
    shuffle,
    repeatMode,
    favorites,
    playNext,
    playPrev,
    cycleRepeat,
    toggleFavorite,
  ])

  return <PlayerContext.Provider value={api}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}

