import { ArrowRight, HelpCircle, SignalHigh } from 'lucide-react'
import { useState } from 'react'
import { useGame } from '../context/GameContext'
import { CONCEPT_LABELS, MISCONCEPTION_INFO } from '../data/content'
import { Badge, FeedbackBox } from './UI'

const reinforcementText = {
  kinetic: 'Ingat: energi kinetik dirumuskan Ek = ½mv². Perhatikan bahwa kecepatan dikuadratkan.',
  potential: 'Ingat: energi potensial gravitasi dirumuskan Ep = mgh. Massa dan ketinggian sama-sama berpengaruh.',
  transformation: 'Energi tidak hilang, tetapi berubah bentuk. Lacak bentuk energi sebelum dan sesudah proses.',
  power: 'Daya adalah energi per waktu, P = E/t. Daya menunjukkan seberapa cepat energi dipindahkan.',
  efficiency: 'Efisiensi = keluaran ÷ masukan × 100%. Pada sistem nyata nilainya umumnya di bawah 100%.',
  renewable: 'Energi terbarukan tetap perlu dikelola berdasarkan data lingkungan dan keberlanjutan sumber.',
}

export default function MissionQuestionCard({ question, mission, onNext, nextLabel = 'Lanjutkan' }) {
  const { activeStudent, recordAnswer, useHelp } = useGame()
  const [selected, setSelected] = useState(null)
  const [outcome, setOutcome] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const answered = selected != null
  const correct = answered && selected === question.correct

  const choose = (optionIndex) => {
    if (answered) return
    const previous = activeStudent.conceptStats[question.concept]
    const levelUp = optionIndex === question.correct && previous.consecutiveCorrect + 1 >= 2 && previous.difficulty < 3
    const reinforcement = optionIndex !== question.correct && previous.consecutiveWrong + 1 >= 2
    const misconceptionId = question.misconceptionMap?.[optionIndex]
    setSelected(optionIndex)
    setOutcome({ levelUp, reinforcement, misconceptionId })
    recordAnswer({
      concept: question.concept,
      correct: optionIndex === question.correct,
      misconceptionId,
      questionId: question.id,
      mission,
      selected: optionIndex,
    })
  }

  const askHelp = () => {
    if (!showHint) useHelp(question.concept)
    setShowHint(true)
  }

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2"><Badge>{CONCEPT_LABELS[question.concept]}</Badge><Badge tone="amber"><SignalHigh className="mr-1 h-3 w-3" /> Tingkat {question.difficulty}</Badge></div>
        {!answered && <button onClick={askHelp} className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-bold text-cyan-700 hover:bg-cyan-50"><HelpCircle className="h-4 w-4" /> Gunakan bantuan (-20 poin)</button>}
      </div>
      <h2 className="mt-5 text-xl font-extrabold leading-8 text-slate-900">{question.text}</h2>
      {showHint && !answered && <div className="mt-4"><FeedbackBox type="info" title="Petunjuk konsep">{reinforcementText[question.concept]}</FeedbackBox></div>}
      <div className="mt-6 space-y-3">
        {question.options.map((option, optionIndex) => {
          let stateClass = ''
          if (answered && optionIndex === question.correct) stateClass = '!border-emerald-500 !bg-emerald-50 !text-emerald-900'
          else if (answered && optionIndex === selected) stateClass = '!border-rose-400 !bg-rose-50 !text-rose-900'
          return <button key={option} onClick={() => choose(optionIndex)} disabled={answered} className={`option-button ${stateClass}`}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-black">{String.fromCharCode(65 + optionIndex)}</span>{option}</button>
        })}
      </div>

      {answered && (
        <div className="mt-5 space-y-3">
          <FeedbackBox type={correct ? 'correct' : 'wrong'} title={correct ? 'Jawaban tepat!' : 'Belum tepat'}>{question.feedback}</FeedbackBox>
          {outcome?.misconceptionId && <FeedbackBox type="warning" title={`Dugaan miskonsepsi: ${MISCONCEPTION_INFO[outcome.misconceptionId].title}`}>{MISCONCEPTION_INFO[outcome.misconceptionId].explanation}</FeedbackBox>}
          {outcome?.reinforcement && <FeedbackBox type="info" title="Mode penguatan diaktifkan">Kamu sudah dua kali keliru pada konsep ini. Soal berikutnya disederhanakan. {reinforcementText[question.concept]}</FeedbackBox>}
          {outcome?.levelUp && <FeedbackBox type="correct" title="Tingkat kesulitan naik">Dua jawaban benar berturut-turut terdeteksi. Tantangan berikutnya akan lebih tinggi.</FeedbackBox>}
          <button className="btn-primary w-full sm:w-auto" onClick={() => onNext({ correct, selected })}>{nextLabel} <ArrowRight className="h-4 w-4" /></button>
        </div>
      )}
    </div>
  )
}
