import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TRACKS } from '../../domain/tracks'
import { usePlayer } from '../../player/PlayerContext'

function thumbGradient(id: string) {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i) * (i + 1)) % 360
  return {
    background: `linear-gradient(135deg, hsl(${h}, 55%, 38%) 0%, hsl(${(h + 45) % 360}, 50%, 22%) 100%)`,
  }
}

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const q = (searchParams.get('q') ?? '').trim().toLowerCase()
  const { setTrack, state } = usePlayer()
  const { current, isPlaying } = state

  const results = useMemo(() => {
    if (!q) return TRACKS
    return TRACKS.filter((t) => `${t.title} ${t.artist}`.toLowerCase().includes(q))
  }, [q])

  return (
    <section className="page page--search">
      <h1 className="page__title">Buscar</h1>
      <p className="muted">Filtra por título o artista usando la barra superior.</p>

      <div className="track-grid track-grid--search" role="table" aria-label="Resultados">
        <div className="track-grid__head" role="row">
          <span role="columnheader">#</span>
          <span role="columnheader">Título</span>
          <span className="track-grid__artist-h" role="columnheader">
            Artista
          </span>
          <span className="track-grid__dur" role="columnheader">
            <span className="visually-hidden">Duración</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
            </svg>
          </span>
        </div>
        <div className="track-grid__body">
          {results.map((t, idx) => {
            const active = current?.id === t.id
            const playingHere = active && isPlaying
            return (
              <button
                key={t.id}
                type="button"
                role="row"
                className={`track-row ${active ? 'track-row--active' : ''}`}
                onClick={() => setTrack(t)}
              >
                <span className="track-row__idx" role="cell">
                  {playingHere ? (
                    <span className="track-row__now" aria-label="Sonando">
                      <span className="track-row__bar" />
                      <span className="track-row__bar" />
                      <span className="track-row__bar" />
                    </span>
                  ) : (
                    idx + 1
                  )}
                </span>
                <span className="track-row__title-cell" role="cell">
                  <span className="track-row__thumb" style={thumbGradient(t.id)} aria-hidden />
                  <span className="track-row__titles">
                    <span className="track-row__title">{t.title}</span>
                  </span>
                </span>
                <span className="track-row__artist" role="cell">
                  {t.artist}
                </span>
                <span className="track-row__duration" role="cell">
                  {t.durationLabel}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
