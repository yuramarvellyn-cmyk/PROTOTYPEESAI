import { ArrowLeft, Gauge, TrainFront, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import MissionQuestionCard from '../components/MissionQuestionCard'
import { Badge, ProgressBar } from '../components/UI'
import { useGame } from '../context/GameContext'
import { whooshQuestions } from '../data/content'

function chooseQuestion(activeStudent, round, usedIds) {
  const concept = round % 2 === 0 ? 'kinetic' : 'transformation'
  const difficulty = activeStudent.conceptStats[concept].difficulty
  return whooshQuestions.find((q) => q.concept === concept && q.difficulty === difficulty && !usedIds.includes(q.id))
    || whooshQuestions.find((q) => q.concept === concept && !usedIds.includes(q.id))
    || whooshQuestions[round % whooshQuestions.length]
}

export default function MissionWhoosh() {
  const { activeStudent, updateMissionProgress, completeMission } = useGame()
  const navigate = useNavigate()
  const [speed, setSpeed] = useState(180)
  const [round, setRound] = useState(0)
  const [usedIds, setUsedIds] = useState([])
  const [finished, setFinished] = useState(false)
  const totalRounds = 4
  const mass = 350000
  const speedMs = speed / 3.6
  const kineticMJ = (0.5 * mass * speedMs ** 2) / 1_000_000
  const question = useMemo(() => chooseQuestion(activeStudent, round, usedIds), [activeStudent, round, usedIds])
  const progress = finished ? 100 : Math.round((round / totalRounds) * 100)

  const next = () => {
    const nextUsed = [...usedIds, question.id]
    setUsedIds(nextUsed)
    if (round + 1 >= totalRounds) {
      completeMission('whoosh', 'Insinyur Kecepatan')
      setFinished(true)
    } else {
      const nextRound = round + 1
      setRound(nextRound)
      updateMissionProgress('whoosh', Math.round((nextRound / totalRounds) * 100))
    }
  }

  return (
    <Layout>
      <section className="container-app py-8 sm:py-10">
        <button className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-cyan-700" onClick={() => navigate('/petualangan')}><ArrowLeft className="h-4 w-4" /> Kembali ke peta</button>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-700 to-blue-600 p-6 text-white shadow-soft sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><Badge tone="cyan">Misi 1 · Jakarta–Bandung</Badge><h1 className="mt-3 text-3xl font-black">Kereta Cepat Whoosh</h1><p className="mt-2 max-w-2xl text-cyan-50">Eksperimen dengan kecepatan, amati energi kinetik, lalu pilih strategi pengereman yang tepat.</p></div><TrainFront className="h-20 w-20 animate-float text-cyan-100" /></div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="card p-6 sm:p-8">
            <div className="flex items-center gap-3"><div className="rounded-2xl bg-cyan-50 p-3 text-cyan-700"><Gauge className="h-6 w-6" /></div><div><p className="eyebrow">Simulasi kecepatan</p><h2 className="text-xl font-extrabold text-slate-900">Energi kinetik kereta</h2></div></div>
            <div className="mt-7 rounded-3xl bg-slate-950 p-6 text-white">
              <div className="flex items-end justify-between gap-4"><div><p className="text-sm text-slate-400">Kecepatan</p><p className="text-4xl font-black">{speed}<span className="ml-2 text-lg text-slate-400">km/jam</span></p></div><Zap className="h-10 w-10 text-yellow-300" /></div>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-yellow-300 transition-all" style={{ width: `${((speed - 60) / 240) * 100}%` }} /></div>
            </div>
            <label className="mt-6 block"><div className="mb-3 flex justify-between text-sm font-bold text-slate-600"><span>Atur kecepatan</span><span>60–300 km/jam</span></div><input className="range-fisikara w-full" type="range" min="60" max="300" step="10" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} /></label>
            <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-cyan-50 p-4"><p className="text-xs font-black uppercase tracking-wider text-cyan-700">Massa model</p><p className="mt-1 text-xl font-black text-slate-900">350 ton</p></div><div className="rounded-2xl bg-yellow-50 p-4"><p className="text-xs font-black uppercase tracking-wider text-yellow-700">Energi kinetik</p><p className="mt-1 text-xl font-black text-slate-900">{kineticMJ.toFixed(1)} MJ</p></div></div>
            <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600"><strong>Rumus:</strong> Ek = ½mv². Perubahan kecil pada kecepatan memberi perubahan besar pada energi karena kecepatan dikuadratkan.</p>
          </div>

          <div>
            <ProgressBar value={progress} label={`Tantangan ${Math.min(round + 1, totalRounds)} dari ${totalRounds}`} />
            <div className="mt-4">
              {!finished ? <MissionQuestionCard key={question.id} question={question} mission="whoosh" onNext={next} nextLabel={round + 1 === totalRounds ? 'Selesaikan misi' : 'Tantangan berikutnya'} /> : (
                <div className="card p-8 text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-yellow-100 text-4xl">🏅</div><h2 className="mt-5 text-2xl font-black text-slate-900">Badge Insinyur Kecepatan diperoleh!</h2><p className="mt-2 text-slate-600">Kamu telah menelusuri hubungan massa, kecepatan, energi kinetik, dan pengereman regeneratif.</p><button className="btn-primary mt-6" onClick={() => navigate('/petualangan')}>Lanjut ke PLTA Cirata</button></div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
