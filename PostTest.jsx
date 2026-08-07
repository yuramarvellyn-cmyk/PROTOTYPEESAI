import { ArrowLeft, ArrowRight, Trophy } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { LoadingState, ProgressBar } from '../components/UI'
import { useGame } from '../context/GameContext'
import { postTestQuestions } from '../data/content'

export default function PostTest() {
  const { activeStudent, submitPostTest } = useGame()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(Array(postTestQuestions.length).fill(null))
  const [loading, setLoading] = useState(false)
  const allMissionsDone = Object.values(activeStudent.missionProgress).every((value) => value === 100)
  const question = postTestQuestions[index]

  const finish = () => {
    setLoading(true)
    submitPostTest(answers)
    window.setTimeout(() => navigate('/hasil'), 750)
  }

  if (!allMissionsDone) {
    return <Layout><div className="container-app py-16"><div className="card mx-auto max-w-xl p-8 text-center"><h1 className="text-2xl font-black text-slate-900">Post-test masih terkunci</h1><p className="mt-2 text-slate-600">Selesaikan Whoosh, PLTA Cirata, dan PLTP Kamojang terlebih dahulu.</p><button className="btn-primary mt-6" onClick={() => navigate('/petualangan')}>Kembali ke peta</button></div></div></Layout>
  }
  if (loading) return <Layout><div className="container-app py-20"><LoadingState text="Membandingkan hasil belajar..." /></div></Layout>

  return (
    <Layout>
      <section className="container-app py-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3"><div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700"><Trophy className="h-6 w-6" /></div><div><p className="eyebrow">Post-test</p><h1 className="text-2xl font-black text-slate-900">Ukur perkembangan belajarmu</h1></div></div>
          <ProgressBar value={Math.round(((index + 1) / postTestQuestions.length) * 100)} label={`Pertanyaan ${index + 1} dari ${postTestQuestions.length}`} />
          <div className="card mt-6 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold leading-8 text-slate-900">{question.text}</h2>
            <div className="mt-6 space-y-3">{question.options.map((option, optionIndex) => <button key={option} onClick={() => setAnswers((current) => current.map((answer, i) => i === index ? optionIndex : answer))} className={`option-button ${answers[index] === optionIndex ? '!border-cyan-500 !bg-cyan-50 !text-cyan-900 ring-4 ring-cyan-500/10' : ''}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-black">{String.fromCharCode(65 + optionIndex)}</span>{option}</button>)}</div>
            <div className="mt-8 flex justify-between gap-3"><button className="btn-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft className="h-4 w-4" /> Sebelumnya</button>{index < postTestQuestions.length - 1 ? <button className="btn-primary" disabled={answers[index] == null} onClick={() => setIndex(index + 1)}>Berikutnya <ArrowRight className="h-4 w-4" /></button> : <button className="btn-primary" disabled={answers.some((answer) => answer == null)} onClick={finish}>Tampilkan hasil <Trophy className="h-4 w-4" /></button>}</div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
