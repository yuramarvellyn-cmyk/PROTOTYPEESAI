import { ArrowLeft, BrainCircuit, Clock3, HelpCircle, RotateCcw, Target } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Layout from '../components/Layout'
import { Badge, EmptyState, FeedbackBox, ProgressBar, StatCard } from '../components/UI'
import { useGame } from '../context/GameContext'
import { dummyStudents, MISCONCEPTION_INFO, PATHS } from '../data/content'
import { conceptMastery, formatDuration, getRecommendations, improvement } from '../utils/analytics'

export default function StudentDetail() {
  const { id } = useParams()
  const { store } = useGame()
  const navigate = useNavigate()
  const student = [...store.students, ...dummyStudents].find((item) => item.id === id)
  if (!student) return <Layout compact><div className="container-app py-16"><EmptyState title="Data siswa tidak ditemukan" description="Data mungkin telah dihapus dari perangkat." action={<button className="btn-primary" onClick={() => navigate('/guru')}>Kembali ke dashboard</button>} /></div></Layout>

  const mastery = conceptMastery(student)
  const gain = improvement(student)
  const recommendation = getRecommendations(student)
  const missionData = Object.entries(student.missionProgress || {}).map(([key, value]) => ({ name: key === 'whoosh' ? 'Whoosh' : key === 'cirata' ? 'Cirata' : 'Kamojang', value }))

  return (
    <Layout compact>
      <section className="container-app py-8 sm:py-10">
        <button className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-cyan-700" onClick={() => navigate('/guru')}><ArrowLeft className="h-4 w-4" /> Kembali ke dashboard</button>
        <div className="card p-6 sm:p-8"><div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"><div><div className="flex flex-wrap gap-2"><Badge>{student.className}</Badge><Badge tone={student.path === 'advanced' ? 'emerald' : student.path === 'foundation' ? 'cyan' : 'amber'}>{PATHS[student.path]?.label || 'Belum dipetakan'}</Badge><Badge tone={recommendation.tone}>{recommendation.type}</Badge></div><h1 className="mt-3 text-3xl font-black text-slate-900">{student.name}</h1><p className="mt-2 text-slate-600">Analisis proses belajar, penguasaan konsep, miskonsepsi, dan rekomendasi tindak lanjut.</p></div><div className="flex gap-3"><div className="rounded-2xl bg-cyan-50 px-5 py-4 text-center"><p className="text-xs font-bold text-cyan-700">PRE-TEST</p><p className="text-3xl font-black text-slate-900">{student.preScore ?? '-'}</p></div><div className="rounded-2xl bg-emerald-50 px-5 py-4 text-center"><p className="text-xs font-bold text-emerald-700">POST-TEST</p><p className="text-3xl font-black text-slate-900">{student.postScore ?? '-'}</p></div></div></div></div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><StatCard icon={Target} label="Peningkatan" value={`${gain.points >= 0 ? '+' : ''}${gain.points} poin`} hint={`${gain.percent}% dibanding skor awal`} /><StatCard icon={RotateCcw} label="Jumlah percobaan" value={student.attempts || 0} hint="Semua respons pada misi" /><StatCard icon={Clock3} label="Durasi belajar" value={formatDuration(student.durationSeconds)} hint="Berdasarkan sesi tersimpan" /><StatCard icon={HelpCircle} label="Bantuan digunakan" value={student.helpUses || 0} hint="Petunjuk konsep yang dibuka" /></div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="card p-6"><h2 className="text-xl font-extrabold text-slate-900">Penguasaan konsep</h2><div className="mt-5 space-y-4">{mastery.map((item) => <div key={item.key}><ProgressBar value={item.value} label={item.label} /><p className="mt-1 text-xs text-slate-400">{item.correct} benar · {item.wrong} salah</p></div>)}</div></div>
          <div className="card p-6"><h2 className="text-xl font-extrabold text-slate-900">Progres per misi</h2><div className="mt-5 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={missionData}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey="value" name="Progres (%)" fill="#10b981" radius={[12, 12, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="card p-6"><div className="flex items-center gap-3"><BrainCircuit className="h-6 w-6 text-amber-600" /><h2 className="text-xl font-extrabold text-slate-900">Dugaan miskonsepsi</h2></div><div className="mt-5 space-y-3">{student.misconceptions?.length ? student.misconceptions.map((id) => <FeedbackBox key={id} type="warning" title={MISCONCEPTION_INFO[id]?.title || id}>{MISCONCEPTION_INFO[id]?.explanation || 'Perlu klarifikasi konsep melalui diskusi.'}</FeedbackBox>) : <FeedbackBox type="correct" title="Tidak ada pola kuat">Belum ada opsi salah yang konsisten mengarah pada miskonsepsi tertentu.</FeedbackBox>}</div></div>
          <div className="card p-6"><h2 className="text-xl font-extrabold text-slate-900">Rekomendasi guru</h2><div className="mt-4 rounded-2xl bg-slate-50 p-5"><Badge tone={recommendation.tone}>{recommendation.type}</Badge><p className="mt-3 leading-7 text-slate-600">{recommendation.text}</p></div><div className="mt-5 grid gap-3 sm:grid-cols-3">{Object.entries(student.missionProgress || {}).map(([mission, value]) => <div key={mission} className="rounded-2xl border border-slate-100 p-4"><p className="text-xs font-black uppercase text-slate-400">{mission}</p><p className="mt-1 text-2xl font-black text-slate-900">{value}%</p></div>)}</div></div>
        </div>
      </section>
    </Layout>
  )
}
