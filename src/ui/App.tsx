import { NavLink, Route, Routes } from 'react-router-dom'
import { PlayerProvider } from '../player/PlayerContext'
import { PlayerBar } from '../player/PlayerBar'
import { HomePage } from './pages/HomePage'
import { SearchPage } from './pages/SearchPage'

export function App() {
  return (
    <PlayerProvider>
      <div className="app">
        <header className="topbar">
          <div className="topbar__brand">Music SPA</div>
          <nav className="topbar__nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'link link--active' : 'link')}>
              Inicio
            </NavLink>
            <NavLink to="/search" className={({ isActive }) => (isActive ? 'link link--active' : 'link')}>
              Buscar
            </NavLink>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </main>

        <PlayerBar />
      </div>
    </PlayerProvider>
  )
}

