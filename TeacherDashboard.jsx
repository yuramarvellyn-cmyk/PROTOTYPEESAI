import { BarChart3, Clock3, Download, Eye, Home, RotateCcw, Search, UsersRound } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Layout from '../components/Layout'
import { Badge, EmptyState, ProgressBar, StatCard } from '../components/UI'
import { useGame } from '../context/GameContext'
import { CONCEPT_LABELS, dummyStudents, PATHS } from '../data/content'
import { conceptMastery, formatDuration, getRecommendations, improvement } from '../utils/analytics'

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`
}

export default function TeacherDashboard() {
  const { store, resetAllUserData } = useGame()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const students = useMemo(() => [...store.students, ...dummyStudents], [store.students])
  const filtered = students.filter((student) => `${student.name} ${student.className}`.toLowerCase().includes(query.toLowerCase()))

  const completed = students.filter((student) => student.postScore != null)
  const averagePre = completed.length ? Math.round(completed.reduce((sum, s) => sum + (s.preScore || 0), 0) / completed.length) : 0
  const averagePost = completed.length ? Math.round(completed.reduce((sum, s) => sum + (s.postScore || 0), 0) / completed.length) : 0
  const averageDuration = students.length ? Math.round(students.reduce((sum, s) => sum + (s.durationSeconds || 0), 0) / students.length) : 0
  const scoreChart = students.slice(0, 8).map((student) => ({ name: student.name.split(' ')[0], pre: student.preScore || 0, post: student.postScore || 0 }))
  const conceptChart = Object.entries(CONCEPT_LABELS).map(([key, label]) => {
    const values = students.map((student) => conceptMastery(student).find((item) => item.key === key)?.value || 0)
    return { name: label.replace('Energi ', ''), mastery: values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0 }
  })
  const missionChart = ['whoosh', 'cirata', 'kamojang'].map((mission) => ({ name: mission === 'whoosh' ? 'Whoosh' : mission === 'cirata' ? 'Cirata' : 'Kamojang', progress: Math.round(students.reduce((sum, student) => sum + (student.missionProgress?.[mission] || 0), 0) / Math.max(1, students.length)) }))

  const downloadCsv = () => {
    const headers = ['Nama', 'Kelas', 'Pre-test', 'Post-test', 'Peningkatan poin', 'Peningkatan persen', 'Jalur', 'Konsep dikuasai', 'Konsep lemah', 'Miskonsepsi', 'Percobaan', 'Durasi detik', 'Bantuan', 'Whoosh', 'Cirata', 'Kamojang', 'Rekomendasi']
    const rows = students.map((student) => {
      const mastery = conceptMastery(student)
      const gain = improvement(student)
      return [student.name, student.className, student.preScore, student.postScore, gain.points, gain.percent, PATHS[student.path]?.label, mastery.filter((x) => x.value >= 75).map((x) => x.label).join('; '), mastery.filter((x) => x.value < 60).map((x) => x.label).join('; '), (student.misconceptions || []).join('; '), student.attempts, student.durationSeconds, student.helpUses, student.missionProgress?.whoosh, student.missionProgress?.cirata, student.missionProgress?.kamojang, getRecommendations(student).type]
    })
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\n')
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `laporan-fisikara-${new Date().toISOString().slice(0, 10)}.csv`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const reset = () => {
    if (window.confirm('Hapus seluruh data siswa yang tersimpan pada perangkat ini? Data demonstrasi akan tetap tersedia.')) resetAllUserData()
  }

  return (
    <Layout compact>
      <section className="container-app py-8 sm:py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div><p className="eyebrow">Dashboard guru</p><h1 className="section-title mt-2">Analitik pembelajaran FISIKARA</h1><p className="mt-2 max-w-2xl text-slate-600">Pantau penguasaan konsep, pola miskonsepsi, proses belajar, dan rekomendasi tindak lanjut.</p></div>
          <div className="flex flex-wrap gap-2"><button onClick={() => navigate('/')} className="btn-secondary"><Home className="h-4 w-4" /> Halaman utama</button><button onClick={downloadCsv} className="btn-primary"><Download className="h-4 w-4" /> Unduh CSV</button><button onClick={reset} className="btn-danger"><RotateCcw className="h-4 w-4" /> Reset data</button></div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><StatCard icon={UsersRound} label="Total siswa" value={students.length} hint={`${completed.length} telah menyelesaikan post-test`} /><StatCard icon={BarChart3} label="Rata-rata pre-test" value={`${averagePre}%`} hint="Pemetaan kemampuan awal" /><StatCard icon={BarChart3} label="Rata-rata post-test" value={`${averagePost}%`} hint={`Perubahan rata-rata +${averagePost - averagePre} poin`} /><StatCard icon={Clock3} label="Rata-rata durasi" value={formatDuration(averageDuration)} hint="Durasi pada sesi tersimpan" /></div>

        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          <div className="card p-5 xl:col-span-1"><h2 className="font-extrabold text-slate-900">Pre-test vs post-test</h2><div className="mt-4 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={scoreChart}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" fontSize={11} /><YAxis domain={[0, 100]} /><Tooltip /><Legend /><Bar dataKey="pre" name="Pre-test" fill="#0ea5e9" radius={[6, 6, 0, 0]} /><Bar dataKey="post" name="Post-test" fill="#10b981" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
          <div className="card p-5 xl:col-span-1"><h2 className="font-extrabold text-slate-900">Penguasaan setiap konsep</h2><div className="mt-4 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart layout="vertical" data={conceptChart} margin={{ left: 8 }}><CartesianGrid strokeDasharray="3 3" horizontal={false} /><XAxis type="number" domain={[0, 100]} /><YAxis type="category" dataKey="name" width={82} fontSize={11} /><Tooltip /><Bar dataKey="mastery" name="Penguasaan (%)" fill="#0891b2" radius={[0, 8, 8, 0]} /></BarChart></ResponsiveContainer></div></div>
          <div className="card p-5 xl:col-span-1"><h2 className="font-extrabold text-slate-900">Progres setiap misi</h2><div className="mt-4 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={missionChart}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey="progress" name="Progres (%)" fill="#f59e0b" radius={[10, 10, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        </div>

        <div className="mt-6 card p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-xl font-extrabold text-slate-900">Daftar siswa</h2><p className="mt-1 text-sm text-slate-500">Data perangkat digabung dengan data dummy demonstrasi.</p></div><label className="relative block sm:w-80"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input className="input-field !pl-11" placeholder="Cari nama atau kelas" value={query} onChange={(e) => setQuery(e.target.value)} /></label></div>

          {filtered.length === 0 ? <div className="mt-6"><EmptyState title="Data siswa tidak ditemukan" description="Coba gunakan kata kunci lain atau mulai sesi siswa baru." /></div> : <div className="mt-6 space-y-4">{filtered.map((student) => {
            const gain = improvement(student)
            const recommendation = getRecommendations(student)
            const mastery = conceptMastery(student)
            const strong = mastery.filter((x) => x.value >= 75).map((x) => x.label)
            const weak = mastery.filter((x) => x.value < 60).map((x) => x.label)
            const missionAverage = Math.round(Object.values(student.missionProgress || {}).reduce((a, b) => a + b, 0) / 3)
            return <article key={student.id} className="rounded-3xl border border-slate-100 bg-slate-50/70 p-5"><div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr_.8fr_auto] lg:items-center"><div><div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-extrabold text-slate-900">{student.name}</h3><Badge>{student.className}</Badge><Badge tone={student.path === 'advanced' ? 'emerald' : student.path === 'foundation' ? 'cyan' : 'amber'}>{PATHS[student.path]?.label || 'Belum dipetakan'}</Badge></div><p className="mt-2 text-sm text-slate-600"><strong>Dikuasai:</strong> {strong.join(', ') || 'Belum teridentifikasi'}</p><p className="mt-1 text-sm text-slate-600"><strong>Lemah:</strong> {weak.join(', ') || 'Tidak ada konsep di bawah 60%'}</p><p className="mt-1 text-sm text-rose-700"><strong>Miskonsepsi:</strong> {student.misconceptions?.length ? student.misconceptions.join(', ') : 'Tidak terdeteksi'}</p></div><div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-white p-3 text-center"><p className="text-xs font-bold text-slate-400">PRE</p><p className="text-2xl font-black text-slate-900">{student.preScore ?? '-'}</p></div><div className="rounded-2xl bg-white p-3 text-center"><p className="text-xs font-bold text-slate-400">POST</p><p className="text-2xl font-black text-emerald-700">{student.postScore ?? '-'}</p></div><div className="col-span-2 text-center text-xs font-bold text-cyan-700">Peningkatan {gain.points >= 0 ? '+' : ''}{gain.points} poin · {gain.percent}%</div></div><div><ProgressBar value={missionAverage} label="Progres misi" /><p className="mt-3 text-xs text-slate-500">{student.attempts || 0} percobaan · {student.helpUses || 0} bantuan · {formatDuration(student.durationSeconds)}</p><div className="mt-2"><Badge tone={recommendation.tone}>{recommendation.type}</Badge></div></div><button className="btn-secondary" onClick={() => navigate(`/guru/siswa/${student.id}`)}><Eye className="h-4 w-4" /> Lihat detail</button></div></article>
          })}</div>}
        </div>
      </section>
    </Layout>
  )
}
