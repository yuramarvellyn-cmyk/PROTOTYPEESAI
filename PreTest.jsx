import { ArrowLeft, ArrowRight, BrainCircuit } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { LoadingState, ProgressBar } from '../components/UI'
import { useGame } from '../context/GameContext'
import { preTestQuestions } from '../data/content'

export default function PreTest() {
  const { submitPreTest } = useGame()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(Array(preTestQuestions.length).fill(null))
  const [loading, setLoading] = useState(false)
  const question = preTestQuestions[index]

  const finish = () => {
    setLoading(true)
    submitPreTest(answers)
    window.setTimeout(() => navigate('/pemetaan'), 750)
  }

  if (loading) return <Layout><div className="container-app py-20"><LoadingState /></div></Layout>

  return (
    <Layout>
      <section className="container-app py-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3"><div className="rounded-2xl bg-cyan-100 p-3 text-cyan-700"><BrainCircuit className="h-6 w-6" /></div><div><p className="eyebrow">Pre-test diagnostik</p><h1 className="text-2xl font-black text-slate-900">Pemetaan konsep awal</h1></div></div>
          <ProgressBar value={Math.round(((index + 1) / preTestQuestions.length) * 100)} label={`Pertanyaan ${index + 1} dari ${preTestQuestions.length}`} />

          <div className="card mt-6 p-6 sm:p-8">
            <p className="text-sm font-bold text-cyan-700">Konsep: {question.concept}</p>
            <h2 className="mt-3 text-xl font-extrabold leading-8 text-slate-900">{question.text}</h2>
            <div className="mt-6 space-y-3">
              {question.options.map((option, optionIndex) => (
                <button key={option} onClick={() => setAnswers((current) => current.map((answer, i) => i === index ? optionIndex : answer))} className={`option-button ${answers[index] === optionIndex ? '!border-cyan-500 !bg-cyan-50 !text-cyan-900 ring-4 ring-cyan-500/10' : ''}`}>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-black">{String.fromCharCode(65 + optionIndex)}</span>{option}
                </button>
              ))}
            </div>
            <div className="mt-8 flex justify-between gap-3">
              <button className="btn-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft className="h-4 w-4" /> Sebelumnya</button>
              {index < preTestQuestions.length - 1 ? <button className="btn-primary" disabled={answers[index] == null} onClick={() => setIndex(index + 1)}>Berikutnya <ArrowRight className="h-4 w-4" /></button> : <button className="btn-primary" disabled={answers.some((answer) => answer == null)} onClick={finish}>Analisis hasil <BrainCircuit className="h-4 w-4" /></button>}
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-slate-500">Jawablah sesuai pemahamanmu. Pre-test tidak mengurangi poin dan digunakan untuk memilih jalur belajar.</p>
        </div>
      </section>
    </Layout>
  )
}
