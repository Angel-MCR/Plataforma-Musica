import { useState } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { PlayerProvider } from '../player/PlayerContext'
import { PlayerBar } from '../player/PlayerBar'
import { HomePage } from './pages/HomePage'
import { SearchPage } from './pages/SearchPage'

function MainChrome() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const [playlists, setPlaylists] = useState<string[]>([])

  const q = searchParams.get('q') ?? ''
  const isLibrary = location.pathname === '/' && searchParams.get('v') === 'biblio'

  const greeting = (() => {
    const h = new Date().getHours()
    if (h >= 5 && h < 12) return 'Buenos días'
    if (h >= 12 && h < 20) return 'Buenas tardes'
    return 'Buenas noches'
  })()

  const showHomeGreeting = location.pathname === '/' && !isLibrary

  const onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value
    if (v) {
      navigate(`/search?q=${encodeURIComponent(v)}`)
    } else {
      navigate('/search')
    }
  }

  const createPlaylist = () => {
    const name = window.prompt('Nombre de la lista')
    if (name?.trim()) setPlaylists((p) => [...p, name.trim()])
  }

  return (
    <div className="app">
      <aside className="sidebar" aria-label="Navegación principal">
        <div className="sidebar__brand">
          <div className="sidebar__logo">Music SPA</div>
        </div>

        <nav className="sidebar__nav">
          <NavLink
            to="/"
            className={() =>
              location.pathname === '/' && !isLibrary ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
            }
          >
            <span className="sidebar__icon" aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
            </span>
            Inicio
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) => (isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link')}
          >
            <span className="sidebar__icon" aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </span>
            Buscar
          </NavLink>
          <NavLink
            to={{ pathname: '/', search: '?v=biblio' }}
            className={() => (isLibrary ? 'sidebar__link sidebar__link--active' : 'sidebar__link')}
          >
            <span className="sidebar__icon" aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z" />
              </svg>
            </span>
            Tu biblioteca
          </NavLink>
        </nav>

        <button type="button" className="sidebar__create" onClick={createPlaylist}>
          <span className="sidebar__create-icon" aria-hidden>
            +
          </span>
          Crear lista
        </button>

        {playlists.length > 0 && (
          <ul className="sidebar__lists" aria-label="Listas de reproducción">
            {playlists.map((name, i) => (
              <li key={`${name}-${i}`} className="sidebar__list-item">
                {name}
              </li>
            ))}
          </ul>
        )}
      </aside>

      <div className="main-area">
        <header className="main-header">
          <label className="main-search">
            <span className="visually-hidden">Buscar</span>
            <span className="main-search__icon" aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </span>
            <input
              className="main-search__input"
              type="search"
              placeholder="Canción o artista"
              value={location.pathname === '/search' ? q : ''}
              onChange={onSearchChange}
              enterKeyHint="search"
            />
          </label>
        </header>

        {showHomeGreeting && (
          <h1 className="main-greeting">
            <span className="main-greeting__kicker">Inicio</span>
            <span className="main-greeting__sep" aria-hidden>
              {' · '}
            </span>
            <span className="main-greeting__hello">{greeting}</span>
          </h1>
        )}

        <main className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </main>
      </div>

      <PlayerBar />
    </div>
  )
}

export function App() {
  return (
    <PlayerProvider>
      <MainChrome />
    </PlayerProvider>
  )
}
