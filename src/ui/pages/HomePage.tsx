import { TRACKS } from '../../domain/tracks'
import { usePlayer } from '../../player/PlayerContext'

export function HomePage() {
  const { setTrack } = usePlayer()

  return (
    <section className="page">
      <h1>Inicio</h1>
      <p className="muted">
        Selecciona una canción y luego navega a <strong>Buscar</strong>: la música sigue sonando porque el reproductor no
        se desmonta.
      </p>

      <div className="list">
        {TRACKS.map((t) => (
          <button key={t.id} type="button" className="row" onClick={() => setTrack(t)}>
            <div className="row__main">
              <div className="row__title">{t.title}</div>
              <div className="row__subtitle">{t.artist}</div>
            </div>
            <div className="row__right">{t.durationLabel}</div>
          </button>
        ))}
      </div>
    </section>
  )
}

