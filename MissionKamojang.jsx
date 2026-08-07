import { ArrowLeft, ArrowRight, Flame, HelpCircle, Leaf, Recycle, ThermometerSun } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { Badge, FeedbackBox, ProgressBar } from '../components/UI'
import { useGame } from '../context/GameContext'
import { CONCEPT_LABELS, kamojangScenarios, MISCONCEPTION_INFO } from '../data/content'

export default function MissionKamojang() {
  const { activeStudent, recordAnswer, useHelp, updateMissionProgress, completeMission } = useGame()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [outcome, setOutcome] = useState(null)
  const [hint, setHint] = useState(false)
  const [finished, setFinished] = useState(false)
  const scenario = kamojangScenarios[index]
  const progress = finished ? 100 : Math.round((index / kamojangScenarios.length) * 100)

  const choose = (optionIndex) => {
    if (selected != null) return
    const option = scenario.options[optionIndex]
    const previous = activeStudent.conceptStats[scenario.concept]
    const levelUp = option.correct && previous.consecutiveCorrect + 1 >= 2 && previous.difficulty < 3
    const reinforcement = !option.correct && previous.consecutiveWrong + 1 >= 2
    setSelected(optionIndex)
    setOutcome({ levelUp, reinforcement, misconceptionId: option.misconception })
    recordAnswer({ concept: scenario.concept, correct: option.correct, misconceptionId: option.misconception, questionId: scenario.id, mission: 'kamojang', selected: optionIndex })
  }

  const next = () => {
    if (index + 1 >= kamojangScenarios.length) {
      completeMission('kamojang', 'Penjaga Bumi')
      setFinished(true)
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setSelected(null)
    setOutcome(null)
    setHint(false)
    updateMissionProgress('kamojang', Math.round((nextIndex / kamojangScenarios.length) * 100))
  }

  const showHelp = () => {
    if (!hint) useHelp(scenario.concept)
    setHint(true)
  }

  return (
    <Layout>
      <section className="container-app py-8 sm:py-10">
        <button className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-cyan-700" onClick={() => navigate('/petualangan')}><ArrowLeft className="h-4 w-4" /> Kembali ke peta</button>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 to-teal-600 p-6 text-white shadow-soft sm:p-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><Badge tone="emerald">Misi 3 · Garut, Jawa Barat</Badge><h1 className="mt-3 text-3xl font-black">PLTP Kamojang</h1><p className="mt-2 max-w-2xl text-emerald-50">Ambil keputusan operasi untuk menjaga listrik tetap andal, efisien, dan berkelanjutan.</p></div><Flame className="h-20 w-20 animate-float text-yellow-200" /></div></div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
          <aside className="card p-6 sm:p-8">
            <p className="eyebrow">Alur energi panas bumi</p>
            <div className="mt-5 space-y-3">
              {[
                [ThermometerSun, 'Panas reservoir', 'Sumber panas di bawah permukaan'],
                [Flame, 'Uap bertekanan', 'Membawa energi menuju turbin'],
                [Recycle, 'Turbin & generator', 'Gerak mekanik menjadi listrik'],
                [Leaf, 'Reinjeksi', 'Fluida dikembalikan ke reservoir'],
              ].map(([Icon, title, text], idx) => <div key={title} className="flex gap-3 rounded-2xl bg-emerald-50 p-4"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald-700"><Icon className="h-5 w-5" /></div><div><p className="font-extrabold text-slate-900">{idx + 1}. {title}</p><p className="text-sm text-slate-500">{text}</p></div></div>)}
            </div>
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-white p-4"><p className="text-sm font-extrabold text-emerald-800">Prinsip misi</p><p className="mt-1 text-sm leading-6 text-slate-600">Produksi energi harus mempertimbangkan efisiensi, kesehatan reservoir, dan dampak lingkungan.</p></div>
          </aside>

          <div>
            <ProgressBar value={progress} label={`Keputusan ${Math.min(index + 1, kamojangScenarios.length)} dari ${kamojangScenarios.length}`} />
            {!finished ? (
              <div className="card mt-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2"><Badge tone="emerald">{CONCEPT_LABELS[scenario.concept]}</Badge><Badge tone="amber">Tingkat {scenario.difficulty}</Badge></div>{selected == null && <button onClick={showHelp} className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-bold text-emerald-700 hover:bg-emerald-50"><HelpCircle className="h-4 w-4" /> Bantuan (-20 poin)</button>}</div>
                <p className="mt-5 text-sm font-black uppercase tracking-wider text-emerald-700">{scenario.title}</p>
                <h2 className="mt-2 text-xl font-extrabold leading-8 text-slate-900">{scenario.text}</h2>
                {hint && selected == null && <div className="mt-4"><FeedbackBox type="info" title="Pertimbangan operasi">Pilih tindakan berbasis data yang menjaga keluaran energi tanpa mengorbankan kondisi reservoir atau lingkungan.</FeedbackBox></div>}
                <div className="mt-6 space-y-3">{scenario.options.map((option, optionIndex) => {
                  let style = ''
                  if (selected != null && option.correct) style = '!border-emerald-500 !bg-emerald-50 !text-emerald-900'
                  else if (selected === optionIndex) style = '!border-rose-400 !bg-rose-50 !text-rose-900'
                  return <button key={option.text} disabled={selected != null} onClick={() => choose(optionIndex)} className={`option-button ${style}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-black">{String.fromCharCode(65 + optionIndex)}</span>{option.text}</button>
                })}</div>
                {selected != null && <div className="mt-5 space-y-3"><FeedbackBox type={scenario.options[selected].correct ? 'correct' : 'wrong'} title={scenario.options[selected].correct ? 'Keputusan tepat' : 'Keputusan perlu diperbaiki'}>{scenario.feedback}</FeedbackBox>{outcome?.misconceptionId && <FeedbackBox type="warning" title={`Dugaan miskonsepsi: ${MISCONCEPTION_INFO[outcome.misconceptionId].title}`}>{MISCONCEPTION_INFO[outcome.misconceptionId].explanation}</FeedbackBox>}{outcome?.reinforcement && <FeedbackBox type="info" title="Mode penguatan aktif">Dua kesalahan pada konsep yang sama terdeteksi. Sistem menurunkan tingkat soal dan menampilkan penguatan konsep.</FeedbackBox>}{outcome?.levelUp && <FeedbackBox type="correct" title="Level konsep meningkat">Dua jawaban benar berturut-turut. Sistem menaikkan tingkat kesulitan berikutnya.</FeedbackBox>}<button className="btn-primary w-full sm:w-auto" onClick={next}>{index + 1 === kamojangScenarios.length ? 'Selesaikan misi' : 'Keputusan berikutnya'} <ArrowRight className="h-4 w-4" /></button></div>}
              </div>
            ) : (
              <div className="card mt-4 p-8 text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-4xl">🌋</div><h2 className="mt-5 text-2xl font-black text-slate-900">Badge Penjaga Bumi diperoleh!</h2><p className="mt-2 text-slate-600">Semua misi selesai. Kamu siap mengerjakan post-test dan melihat perkembangan konsep.</p><button className="btn-primary mt-6" onClick={() => navigate('/posttest')}>Mulai post-test <ArrowRight className="h-4 w-4" /></button></div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}
