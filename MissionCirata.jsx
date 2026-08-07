import { ArrowLeft, Droplets, Gauge, Waves, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import MissionQuestionCard from '../components/MissionQuestionCard'
import { Badge, FeedbackBox, ProgressBar } from '../components/UI'
import { useGame } from '../context/GameContext'
import { cirataQuestions } from '../data/content'

function chooseQuestion(activeStudent, round, usedIds) {
  const concepts = ['potential', 'power', 'efficiency', 'transformation']
  const concept = concepts[round % concepts.length]
  const difficulty = activeStudent.conceptStats[concept].difficulty
  return cirataQuestions.find((q) => q.concept === concept && q.difficulty === difficulty && !usedIds.includes(q.id))
    || cirataQuestions.find((q) => q.concept === concept && !usedIds.includes(q.id))
    || cirataQuestions.find((q) => !usedIds.includes(q.id))
}

export default function MissionCirata() {
  const { activeStudent, recordAnswer, updateMissionProgress, completeMission } = useGame()
  const navigate = useNavigate()
  const [height, setHeight] = useState(80)
  const [flow, setFlow] = useState(100)
  const [efficiency, setEfficiency] = useState(90)
  const [simFeedback, setSimFeedback] = useState(null)
  const [simDone, setSimDone] = useState(false)
  const [round, setRound] = useState(0)
  const [usedIds, setUsedIds] = useState([])
  const [finished, setFinished] = useState(false)
  const totalRounds = 4
  const powerMW = (1000 * 9.8 * flow * height * (efficiency / 100)) / 1_000_000
  const question = useMemo(() => chooseQuestion(activeStudent, round, usedIds), [activeStudent, round, usedIds])
  const progress = finished ? 100 : Math.round(((simDone ? 1 : 0) + round) / (totalRounds + 1) * 100)

  const testSimulation = () => {
    const correct = powerMW >= 70 && powerMW <= 90
    setSimFeedback(correct ? 'correct' : powerMW < 70 ? 'low' : 'high')
    recordAnswer({ concept: 'power', correct, questionId: 'cirata-simulation', mission: 'cirata', selected: { height, flow, efficiency } })
    if (correct) {
      setSimDone(true)
      updateMissionProgress('cirata', 20)
    }
  }

  const next = () => {
    const nextUsed = [...usedIds, question.id]
    setUsedIds(nextUsed)
    if (round + 1 >= totalRounds) {
      completeMission('cirata', 'Penjaga Arus')
      setFinished(true)
    } else {
      const nextRound = round + 1
      setRound(nextRound)
      updateMissionProgress('cirata', 20 + Math.round((nextRound / totalRounds) * 80))
    }
  }

  return (
    <Layout>
      <section className="container-app py-8 sm:py-10">
        <button className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-cyan-700" onClick={() => navigate('/petualangan')}><ArrowLeft className="h-4 w-4" /> Kembali ke peta</button>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-600 p-6 text-white shadow-soft sm:p-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><Badge tone="cyan">Misi 2 · Jawa Barat</Badge><h1 className="mt-3 text-3xl font-black">PLTA Cirata</h1><p className="mt-2 max-w-2xl text-blue-50">Atur kondisi air dan turbin agar menghasilkan daya pada rentang target 70–90 MW.</p></div><Waves className="h-20 w-20 animate-float text-blue-100" /></div></div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="card p-6 sm:p-8">
            <div className="flex items-center gap-3"><div className="rounded-2xl bg-blue-50 p-3 text-blue-700"><Droplets className="h-6 w-6" /></div><div><p className="eyebrow">Ruang kendali PLTA</p><h2 className="text-xl font-extrabold text-slate-900">Optimasi daya keluaran</h2></div></div>
            <div className="mt-6 rounded-3xl bg-gradient-to-br from-slate-950 to-blue-950 p-6 text-white"><p className="text-sm text-blue-200">Daya listrik terhitung</p><div className="mt-2 flex items-center justify-between"><p className="text-4xl font-black">{powerMW.toFixed(1)} MW</p><Zap className="h-10 w-10 text-yellow-300" /></div><div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-gradient-to-r from-cyan-400 to-yellow-300 transition-all" style={{ width: `${Math.min(100, powerMW / 1.2)}%` }} /></div><p className="mt-3 text-xs text-blue-200">Target operasi misi: 70–90 MW</p></div>
            <div className="mt-6 space-y-5">
              {[
                ['Ketinggian air', height, setHeight, 30, 120, 'm', Gauge],
                ['Debit air', flow, setFlow, 40, 160, 'm³/s', Waves],
                ['Efisiensi turbin', efficiency, setEfficiency, 60, 95, '%', Zap],
              ].map(([label, value, setter, min, max, unit, Icon]) => <label key={label} className="block"><div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-600"><span className="flex items-center gap-2"><Icon className="h-4 w-4 text-blue-600" /> {label}</span><span>{value} {unit}</span></div><input disabled={simDone} className="range-fisikara w-full" type="range" min={min} max={max} value={value} onChange={(e) => setter(Number(e.target.value))} /></label>)}
            </div>
            <button disabled={simDone} onClick={testSimulation} className="btn-primary mt-6 w-full">Uji konfigurasi</button>
            {simFeedback && <div className="mt-4"><FeedbackBox type={simFeedback === 'correct' ? 'correct' : 'warning'} title={simFeedback === 'correct' ? 'Target tercapai' : 'Konfigurasi belum tepat'}>{simFeedback === 'correct' ? 'Daya berada pada rentang target. Kamu siap melanjutkan ke analisis konsep.' : simFeedback === 'low' ? 'Daya masih terlalu rendah. Coba naikkan ketinggian, debit, atau efisiensi.' : 'Daya melebihi target. Kurangi salah satu variabel agar operasi lebih terkendali.'}</FeedbackBox></div>}
            <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600"><strong>Model:</strong> P = ρgQhη, dengan ρ air = 1.000 kg/m³ dan g = 9,8 m/s².</p>
          </div>

          <div>
            <ProgressBar value={progress} label={simDone ? `Tantangan konsep ${Math.min(round + 1, totalRounds)} dari ${totalRounds}` : 'Selesaikan simulasi untuk membuka tantangan'} />
            <div className="mt-4">
              {!simDone ? <div className="card p-8 text-center"><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Gauge className="h-8 w-8" /></div><h2 className="mt-4 text-xl font-black text-slate-900">Capai daya 70–90 MW</h2><p className="mt-2 text-slate-600">Gunakan tiga slider di ruang kendali. Sistem mencatat setiap percobaan.</p></div> : !finished ? <MissionQuestionCard key={question.id} question={question} mission="cirata" onNext={next} nextLabel={round + 1 === totalRounds ? 'Selesaikan misi' : 'Tantangan berikutnya'} /> : <div className="card p-8 text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-blue-100 text-4xl">💧</div><h2 className="mt-5 text-2xl font-black text-slate-900">Badge Penjaga Arus diperoleh!</h2><p className="mt-2 text-slate-600">Kamu berhasil menghubungkan energi potensial air, daya, transformasi energi, dan efisiensi turbin.</p><button className="btn-primary mt-6" onClick={() => navigate('/petualangan')}>Lanjut ke PLTP Kamojang</button></div>}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
