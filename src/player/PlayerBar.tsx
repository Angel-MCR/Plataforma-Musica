import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TRACKS } from '../domain/tracks'
import { usePlayer } from './PlayerContext'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function PlayerBar() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.9)
  const {
    state: { current, isPlaying, shuffle, repeatMode, favorites },
    play,
    pause,
    playNext,
    playPrev,
    toggleShuffle,
    cycleRepeat,
    toggleFavorite,
  } = usePlayer()

  const track = current ?? TRACKS[0]
  const isFavorite = favorites.has(track.id)

  const label = useMemo(() => {
    return `${track.title} — ${track.artist}`
  }, [track.artist, track.title])

  const thumbStyle = useMemo(() => {
    let h = 0
    for (let i = 0; i < track.id.length; i++) h = (h + track.id.charCodeAt(i) * (i + 1)) % 360
    return {
      background: `linear-gradient(135deg, hsl(${h}, 65%, 42%) 0%, hsl(${(h + 40) % 360}, 55%, 28%) 100%)`,
    }
  }, [track.id])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
  }, [volume, track.audioUrl])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      void audio.play().catch(() => pause())
    } else {
      audio.pause()
    }
  }, [isPlaying, pause, track.audioUrl])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onLoaded = () => setDuration(audio.duration || 0)
    const onTime = () => setCurrentTime(audio.currentTime)

    const onEnded = () => {
      const i = TRACKS.findIndex((t) => t.id === track.id)
      if (repeatMode === 'one') {
        audio.currentTime = 0
        void audio.play()
        return
      }
      if (repeatMode === 'off' && i >= 0 && i === TRACKS.length - 1) {
        pause()
        return
      }
      playNext()
    }

    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('durationchange', onLoaded)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('durationchange', onLoaded)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnded)
    }
  }, [pause, playNext, repeatMode, track.id])

  const seek = useCallback(
    (ratio: number) => {
      const audio = audioRef.current
      if (!audio || !duration) return
      const next = Math.max(0, Math.min(1, ratio)) * duration
      audio.currentTime = next
      setCurrentTime(next)
    },
    [duration],
  )

  const onScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(Number(e.target.value) / 1000)
  }

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0

  return (
    <section className="player" aria-label="Reproductor">
      <div className="player__left">
        <div className="player__thumb" style={thumbStyle} aria-hidden />
        <div className="player__meta">
          <div className="player__title" title={label}>
            {track.title}
          </div>
          <div className="player__artist">{track.artist}</div>
        </div>
        <button
          type="button"
          className={`icon-btn icon-btn--heart ${isFavorite ? 'icon-btn--heart--on' : ''}`}
          onClick={() => toggleFavorite(track.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>

      <div className="player__center">
        <div className="player__transport">
          <button
            type="button"
            className={`icon-btn ${shuffle ? 'icon-btn--active' : ''}`}
            onClick={toggleShuffle}
            aria-pressed={shuffle}
            aria-label="Reproducción aleatoria"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 8.41l1.41 1.41 3.13-3.13 1.42 1.42L17.96 16H22v-4.03l-2.04 2.04-4.13-4.42z" />
            </svg>
          </button>
          <button type="button" className="icon-btn" onClick={playPrev} aria-label="Anterior">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>
          <button
            type="button"
            className="player__play"
            onClick={() => (isPlaying ? pause() : play(track))}
            aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <button type="button" className="icon-btn" onClick={playNext} aria-label="Siguiente">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
          <button
            type="button"
            className={`icon-btn ${repeatMode !== 'off' ? 'icon-btn--active' : ''}`}
            onClick={cycleRepeat}
            aria-label={`Repetición: ${repeatMode === 'off' ? 'desactivada' : repeatMode === 'all' ? 'lista' : 'una'}`}
          >
            {repeatMode === 'one' ? (
              <span className="player__repeat-one">1</span>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
              </svg>
            )}
          </button>
        </div>
        <div className="player__timeline">
          <span className="player__time">{formatTime(currentTime)}</span>
          <div className="player__progress-wrap">
            <input
              className="player__progress"
              type="range"
              min={0}
              max={1000}
              step={1}
              value={Math.round(progress * 1000)}
              onChange={onScrub}
              aria-label="Posición de reproducción"
            />
          </div>
          <span className="player__time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player__right">
        <button type="button" className="icon-btn" aria-label="Dispositivo" title="Dispositivo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M4 6h18v12H4V6zm2 2v8h14V8H6zm4 16h6v-2h-6v2z" />
          </svg>
        </button>
        <div className="player__volume">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
          </svg>
          <input
            className="player__volume-slider"
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
            aria-label="Volumen"
          />
        </div>
      </div>

      <audio ref={audioRef} src={track.audioUrl} preload="metadata" />
    </section>
  )
}
