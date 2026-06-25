import { Routes, Route, NavLink } from 'react-router-dom'
import Decode from './pages/Decode.jsx'
import ScanPhoto from './pages/ScanPhoto.jsx'
import Compare from './pages/Compare.jsx'
import RoutineCheck from './pages/RoutineCheck.jsx'

const NAV = [
  { to: '/',         label: '✦ Decode' },
  { to: '/scan',     label: '📷 Scan' },
  { to: '/compare',  label: '⚖ Compare' },
  { to: '/routine',  label: '🌿 Routine' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <header className="text-center pt-10 pb-0">
        <h1 className="font-serif text-6xl font-semibold tracking-tight text-ink leading-none">
          Skindex
        </h1>
        <p className="text-[0.72rem] font-medium tracking-[0.22em] uppercase text-terra mt-1">
          Your Skincare Decoded
        </p>
      </header>

      <nav className="flex justify-center border-t border-b border-border mt-6">
        {NAV.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `px-6 py-3.5 text-[0.68rem] font-semibold tracking-[0.12em] uppercase transition-colors border-b-2 ${
                isActive
                  ? 'text-ink border-terra'
                  : 'text-muted border-transparent hover:text-ink'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-10">
        <Routes>
          <Route path="/"        element={<Decode />} />
          <Route path="/scan"    element={<ScanPhoto />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/routine" element={<RoutineCheck />} />
        </Routes>
      </main>

      <footer className="text-center py-8 text-[0.72rem] text-muted/60">
        Not a substitute for a dermatologist. A starting point, not a verdict.
      </footer>
    </div>
  )
}