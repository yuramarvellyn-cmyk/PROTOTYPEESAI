import { BarChart3, Home, LogOut, Map, Sparkles, UserRound } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { Badge, ProgressBar } from './UI'

export default function Layout({ children, compact = false }) {
  const { activeStudent, paths } = useGame()
  const location = useLocation()
  const navigate = useNavigate()
  const isTeacher = location.pathname.startsWith('/guru')
  const missionAverage = activeStudent
    ? Math.round(Object.values(activeStudent.missionProgress).reduce((a, b) => a + b, 0) / 3)
    : 0

  return (
    <div className="page-shell">
      <header className="sticky top-0 z-40 border-b border-white/80 bg-white/85 backdrop-blur-xl">
        <div className="container-app flex min-h-16 items-center justify-between gap-3 py-2">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-600 to-emerald-500 text-white shadow-lg"><Sparkles className="h-6 w-6" /></div>
            <div className="min-w-0"><p className="truncate text-lg font-black tracking-tight text-slate-900">FISIKARA</p><p className="hidden truncate text-xs text-slate-500 sm:block">Jelajahi Nusantara, Pahami Fisika dengan Caramu.</p></div>
          </Link>

          <nav className="flex items-center gap-2">
            <Link to="/" className="btn-secondary hidden !min-h-10 !px-3 md:inline-flex"><Home className="h-4 w-4" /> Beranda</Link>
            {activeStudent && !isTeacher && <Link to="/petualangan" className="btn-secondary hidden !min-h-10 !px-3 sm:inline-flex"><Map className="h-4 w-4" /> Peta</Link>}
            <Link to="/guru" className="btn-secondary !min-h-10 !px-3"><BarChart3 className="h-4 w-4" /><span className="hidden sm:inline">Dashboard Guru</span></Link>
          </nav>
        </div>
      </header>

      {!compact && activeStudent && !isTeacher && (
        <div className="border-b border-cyan-100 bg-cyan-50/60">
          <div className="container-app grid gap-3 py-3 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <div className="rounded-xl bg-white p-2 text-cyan-700"><UserRound className="h-5 w-5" /></div>
              <div className="min-w-0"><p className="truncate text-sm font-extrabold text-slate-900">{activeStudent.name} · {activeStudent.className}</p><div className="mt-1 flex flex-wrap gap-2"><Badge>{activeStudent.path ? paths[activeStudent.path].label : 'Belum dipetakan'}</Badge><Badge tone="amber">⚡ {activeStudent.points} poin</Badge><Badge tone="rose">♥ {activeStudent.lives} kesempatan</Badge></div></div>
            </div>
            <div className="w-full sm:w-56"><ProgressBar value={missionAverage} label="Progres misi" /></div>
          </div>
        </div>
      )}

      <main>{children}</main>

      <footer className="mt-16 border-t border-slate-200 bg-white/70">
        <div className="container-app flex flex-col gap-3 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FISIKARA · Prototipe pembelajaran fisika adaptif.</p>
          <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 font-semibold text-cyan-700"><LogOut className="h-4 w-4" /> Kembali ke halaman utama</button>
        </div>
      </footer>
    </div>
  )
}
