import { Award, BarChart3, BookOpenCheck, Clock3, Download, RotateCcw, Sparkles, Target, Trophy } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Layout from '../components/Layout'
import { Badge, FeedbackBox, ProgressBar, StatCard } from '../components/UI'
import { useGame } from '../context/GameContext'
import { MISCONCEPTION_INFO } from '../data/content'
import { conceptMastery, formatDuration, getRecommendations, improvement } from '../utils/analytics'

export default function StudentResults() {
  const { activeStudent, paths, resetCurrentProgress } = useGame()
  const navigate = useNavigate()
  const mastery = conceptMastery(activeStudent)
  const gain = improvement(activeStudent)
  const recommendation = getRecommendations(activeStudent)
  const mastered = mastery.filter((item) => item.value >= 75)
  const weak = mastery.filter((item) => item.value < 60)
  const scoreData = [{ name: 'Pre-test', score: activeStudent.preScore }, { name: 'Post-test', score: activeStudent.postScore ?? 0 }]

  if (activeStudent.postScore == null) {
    return <Layout><div className="container-app py-16"><div className="card mx-auto max-w-xl p-8 text-center"><h1 className="text-2xl font-black">Hasil akhir belum tersedia</h1><p className="mt-2 text-slate-600">Selesaikan post-test untuk membuka laporan perkembangan.</p><button className="btn-primary mt-6" onClick={() => navigate('/posttest')}>Buka post-test</button></div></div></Layout>
  }

  const printReport = () => window.print()

  return (
    <Layout>
      <section className="container-app py-10">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-700 via-blue-700 to-emerald-600 p-7 text-white shadow-soft sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div><div className="flex flex-wrap gap-2"><Badge tone="cyan">{paths[activeStudent.path].label}</Badge><Badge tone="amber">🏆 {activeStudent.badges.length} badge</Badge></div><h1 className="mt-4 text-3xl font-black sm:text-4xl">Hebat, {activeStudent.name}!</h1><p className="mt-2 max-w-2xl text-cyan-50">Kamu telah menyelesaikan Ekspedisi Energi Nusantara dan meningkatkan skor sebanyak {gain.points} poin.</p></div><div className="grid h-32 w-32 shrink-0 place-items-center rounded-full border-8 border-white/20 bg-white/10"><div className="text-center"><p className="text-4xl font-black">{activeStudent.postScore}</p><p className="text-xs font-bold">SKOR AKHIR</p></div></div></div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><StatCard icon={Target} label="Peningkatan" value={`+${gain.points} poin`} hint={`${gain.percent}% dibanding skor awal`} /><StatCard icon={Trophy} label="Poin energi" value={activeStudent.points} hint="Diperoleh dari tantangan dan misi" /><StatCard icon={Clock3} label="Durasi belajar" value={formatDuration(activeStudent.durationSeconds)} hint={`${activeStudent.attempts} percobaan tercatat`} /><StatCard icon={BookOpenCheck} label="Bantuan" value={activeStudent.helpUses} hint="Bantuan konsep yang digunakan" /></div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="card p-6"><h2 className="text-xl font-extrabold text-slate-900">Perbandingan skor</h2><div className="mt-5 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={scoreData}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey="score" fill="#0891b2" radius={[12, 12, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
          <div className="card p-6"><h2 className="text-xl font-extrabold text-slate-900">Penguasaan konsep</h2><div className="mt-5 space-y-4">{mastery.map((item) => <ProgressBar key={item.key} value={item.value} label={item.label} />)}</div></div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="card p-6"><div className="flex items-center gap-3"><Award className="h-6 w-6 text-yellow-600" /><h2 className="text-xl font-extrabold text-slate-900">Pencapaian akhir</h2></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{activeStudent.badges.map((badge) => <div key={badge} className="flex items-center gap-3 rounded-2xl border border-yellow-200 bg-yellow-50 p-4"><div className="text-2xl">🏅</div><p className="font-extrabold text-yellow-900">{badge}</p></div>)}</div><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-emerald-50 p-5"><p className="font-extrabold text-emerald-900">Konsep dikuasai</p><p className="mt-2 text-sm text-emerald-800">{mastered.length ? mastered.map((item) => item.label).join(', ') : 'Belum ada konsep di atas 75%.'}</p></div><div className="rounded-2xl bg-rose-50 p-5"><p className="font-extrabold text-rose-900">Perlu diperkuat</p><p className="mt-2 text-sm text-rose-800">{weak.length ? weak.map((item) => item.label).join(', ') : 'Tidak ada konsep di bawah 60%.'}</p></div></div></div>
          <div className="card p-6"><div className="flex items-center gap-3"><Sparkles className="h-6 w-6 text-cyan-600" /><h2 className="text-xl font-extrabold text-slate-900">Rekomendasi berikutnya</h2></div><div className="mt-5"><Badge tone={recommendation.tone}>{recommendation.type}</Badge><p className="mt-3 leading-7 text-slate-600">{recommendation.text}</p></div>{activeStudent.misconceptions.length > 0 && <div className="mt-5 space-y-3">{activeStudent.misconceptions.map((id) => <FeedbackBox key={id} type="warning" title={MISCONCEPTION_INFO[id]?.title || id}>{MISCONCEPTION_INFO[id]?.explanation || 'Pola jawaban ini perlu ditinjau kembali.'}</FeedbackBox>)}</div>}</div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end"><button className="btn-secondary" onClick={printReport}><Download className="h-4 w-4" /> Cetak/simpan laporan</button><button className="btn-secondary" onClick={() => navigate('/guru')}><BarChart3 className="h-4 w-4" /> Dashboard guru</button><button className="btn-danger" onClick={() => { resetCurrentProgress(); navigate('/siswa') }}><RotateCcw className="h-4 w-4" /> Mulai siswa baru</button></div>
      </section>
    </Layout>
  )
}
