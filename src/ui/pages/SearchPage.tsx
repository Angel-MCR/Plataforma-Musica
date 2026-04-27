import { useMemo, useState } from 'react'
import { TRACKS } from '../../domain/tracks'
import { usePlayer } from '../../player/PlayerContext'

export function SearchPage() {
  const [q, setQ] = useState('')
  const { setTrack } = usePlayer()

  const results = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return TRACKS
    return TRACKS.filter((t) => {
      return `${t.title} ${t.artist}`.toLowerCase().includes(query)
    })
  }, [q])

  return (
    <section className="page">
      <h1>Buscar</h1>
      <label className="search">
        <span className="search__label">Canción o artista</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="input"
          placeholder="Ej: Song 2"
          autoFocus
        />
      </label>

      <div className="list">
        {results.map((t) => (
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

