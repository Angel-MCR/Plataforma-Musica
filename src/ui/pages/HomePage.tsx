import { TRACKS } from '../../domain/tracks'
import { usePlayer } from '../../player/PlayerContext'
import { useSearchParams } from 'react-router-dom'

function thumbGradient(id: string) {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i) * (i + 1)) % 360
  return {
    background: `linear-gradient(135deg, hsl(${h}, 55%, 38%) 0%, hsl(${(h + 45) % 360}, 50%, 22%) 100%)`,
  }
}

export function HomePage() {
  const [searchParams] = useSearchParams()
  const isLibrary = searchParams.get('v') === 'biblio'
  const { setTrack, state } = usePlayer()
  const { current, isPlaying } = state

  const featured = TRACKS[0]
  const daily = TRACKS[1] ?? TRACKS[0]

  const playFeatured = () => {
    setTrack(featured)
  }

  if (isLibrary) {
    return (
      <section className="page page--library">
        <h1 className="page__title">Tu biblioteca</h1>
        <p className="muted">Las mismas canciones de ejemplo; usa Inicio para ver el destacado.</p>

        <div className="track-grid" role="table" aria-label="Pistas">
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
            {TRACKS.map((t, idx) => {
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

  return (
    <section className="page">
      <div className="hero">
        <article className="hero-card hero-card--main">
          <div className="hero-card__text">
            <span className="hero-card__tag">Destacado</span>
            <h2 className="hero-card__title">{featured.title}</h2>
            <p className="hero-card__desc">
              Pulsa reproducir para escuchar esta pista; el reproductor inferior sigue activo al cambiar de página.
            </p>
            <div className="hero-card__actions">
              <button type="button" className="btn btn--primary" onClick={playFeatured}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
                Reproducir
              </button>
              <button type="button" className="btn btn--outline" onClick={() => document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' })}>
                Detalles
              </button>
            </div>
          </div>
          <div className="hero-card__visual" style={thumbGradient(featured.id)} aria-hidden />
        </article>

        <article className="hero-card hero-card--mix">
          <div className="hero-card__mix-icon" aria-hidden>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          </div>
          <div className="hero-card__mix-text">
            <h3 className="hero-card__mix-title">Mezcla rápida</h3>
            <p className="hero-card__mix-desc">
              Basada en <strong>{daily.title}</strong> — {daily.artist}
            </p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setTrack(daily)}>
              Reproducir
            </button>
          </div>
        </article>
      </div>

      <p className="muted" id="popular">
        Selecciona una canción y luego navega a <strong>Buscar</strong>: la música sigue sonando porque el reproductor no se
        desmonta.
      </p>

      <h2 className="section-title">Pistas populares</h2>

      <div className="track-grid" role="table" aria-label="Pistas populares">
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
          {TRACKS.map((t, idx) => {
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
