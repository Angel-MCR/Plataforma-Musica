import { useEffect, useMemo, useRef } from 'react'
import { TRACKS } from '../domain/tracks'
import { usePlayer } from './PlayerContext'

export function PlayerBar() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const {
    state: { current, isPlaying },
    play,
    pause,
  } = usePlayer()

  const track = current ?? TRACKS[0]

  const label = useMemo(() => {
    return `${track.title} — ${track.artist}`
  }, [track.artist, track.title])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      void audio.play()
    } else {
      audio.pause()
    }
  }, [isPlaying, track.audioUrl])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onEnded = () => {
      pause()
    }

    audio.addEventListener('ended', onEnded)
    return () => audio.removeEventListener('ended', onEnded)
  }, [pause])

  return (
    <section className="player">
      <div className="player__meta">
        <div className="player__title" title={label}>
          {track.title}
        </div>
        <div className="player__artist">{track.artist}</div>
      </div>

      <div className="player__controls">
        {!isPlaying ? (
          <button className="btn" onClick={() => play(track)} type="button">
            Reproducir
          </button>
        ) : (
          <button className="btn" onClick={pause} type="button">
            Pausar
          </button>
        )}
      </div>

      <audio ref={audioRef} src={track.audioUrl} preload="metadata" />
    </section>
  )
}

