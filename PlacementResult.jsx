import { ArrowRight, BrainCircuit, Route, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { Badge, FeedbackBox } from '../components/UI'
import { useGame } from '../context/GameContext'
import { MISCONCEPTION_INFO } from '../data/content'

export default function PlacementResult() {
  const { activeStudent, paths } = useGame()
  const navigate = useNavigate()
  const path = paths[activeStudent.path]

  return (
    <Layout>
      <section className="container-app py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-700 to-emerald-600 p-7 text-white sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-extrabold uppercase tracking-[.2em] text-cyan-100">Hasil pemetaan awal</p><h1 className="mt-2 text-3xl font-black">Jalurmu: {path.label}</h1><p className="mt-3 max-w-2xl text-cyan-50">{path.description}</p></div><div className="grid h-28 w-28 shrink-0 place-items-center rounded-full border-8 border-white/20 bg-white/10 text-3xl font-black">{activeStudent.preScore}%</div></div>
            </div>
            <div className="grid gap-6 p-6 sm:p-9 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-3"><Route className="h-6 w-6 text-cyan-700" /><h2 className="text-xl font-extrabold text-slate-900">Strategi jalur belajar</h2></div>
                <div className="mt-4 space-y-3">{[
                  activeStudent.path === 'foundation' ? 'Petunjuk diberikan lebih sering.' : 'Petunjuk tersedia saat dibutuhkan.',
                  activeStudent.path === 'advanced' ? 'Soal dimulai dari tingkat analitis.' : 'Soal dimulai dari tingkat sesuai hasil tes.',
                  'Dua jawaban benar berturut-turut menaikkan kesulitan.',
                  'Dua kesalahan pada konsep yang sama memicu materi penguatan.',
                ].map((text) => <div key={text} className="flex gap-3 rounded-2xl bg-slate-50 p-4"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /><p className="text-sm font-semibold text-slate-700">{text}</p></div>)}</div>
              </div>
              <div>
                <div className="flex items-center gap-3"><BrainCircuit className="h-6 w-6 text-cyan-700" /><h2 className="text-xl font-extrabold text-slate-900">Catatan diagnostik</h2></div>
                <div className="mt-4">
                  {activeStudent.misconceptions.length ? <div className="space-y-3">{activeStudent.misconceptions.map((id) => <FeedbackBox key={id} type="warning" title={MISCONCEPTION_INFO[id].title}>{MISCONCEPTION_INFO[id].explanation}</FeedbackBox>)}</div> : <FeedbackBox type="correct" title="Belum ada pola miskonsepsi kuat">Sistem akan terus memantau pola jawabanmu selama menjalankan misi.</FeedbackBox>}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 border-t border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-9"><div className="flex gap-2"><Badge>{path.label}</Badge><Badge tone="amber">Skor awal {activeStudent.preScore}%</Badge></div><button className="btn-primary" onClick={() => navigate('/petualangan')}>Buka peta petualangan <ArrowRight className="h-5 w-5" /></button></div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
