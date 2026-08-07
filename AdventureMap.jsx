import { ArrowRight, CheckCircle2, Flame, LockKeyhole, TrainFront, Waves } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { Badge, ProgressBar } from '../components/UI'
import { useGame } from '../context/GameContext'
import { missionMeta } from '../data/content'

const icons = { whoosh: TrainFront, cirata: Waves, kamojang: Flame }

export default function AdventureMap() {
  const { activeStudent } = useGame()
  const navigate = useNavigate()
  const missions = ['whoosh', 'cirata', 'kamojang']
  const unlocked = {
    whoosh: true,
    cirata: activeStudent.missionProgress.whoosh === 100,
    kamojang: activeStudent.missionProgress.cirata === 100,
  }
  const allDone = missions.every((mission) => activeStudent.missionProgress[mission] === 100)

  return (
    <Layout>
      <section className="container-app py-10">
        <div className="text-center"><p className="eyebrow">Peta petualangan</p><h1 className="section-title mt-2">Ekspedisi Energi Nusantara</h1><p className="mx-auto mt-3 max-w-2xl text-slate-600">Selesaikan setiap lokasi secara berurutan. Progres tersimpan otomatis pada perangkat ini.</p></div>
        <div className="relative mx-auto mt-10 max-w-4xl space-y-6 before:absolute before:left-8 before:top-12 before:h-[calc(100%-96px)] before:w-1 before:rounded-full before:bg-gradient-to-b before:from-cyan-300 before:via-blue-300 before:to-emerald-300 sm:before:left-12">
          {missions.map((mission, index) => {
            const meta = missionMeta[mission]
            const Icon = icons[mission]
            const done = activeStudent.missionProgress[mission] === 100
            const canOpen = unlocked[mission]
            return (
              <article key={mission} className={`card relative ml-16 overflow-hidden p-5 sm:ml-24 sm:p-7 ${!canOpen ? 'opacity-65' : ''}`}>
                <div className={`absolute -left-14 top-6 z-10 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg sm:-left-20 sm:h-16 sm:w-16 ${meta.color}`}>{done ? <CheckCircle2 className="h-7 w-7" /> : canOpen ? <Icon className="h-7 w-7" /> : <LockKeyhole className="h-6 w-6" />}</div>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div><div className="flex flex-wrap items-center gap-2"><Badge tone={done ? 'emerald' : canOpen ? 'cyan' : 'slate'}>Misi {index + 1}</Badge><span className="text-sm font-semibold text-slate-400">{meta.location}</span></div><h2 className="mt-2 text-2xl font-black text-slate-900">{meta.title}</h2><p className="mt-2 max-w-2xl text-slate-600">{meta.description}</p><div className="mt-4 flex flex-wrap gap-2">{meta.concepts.map((concept) => <Badge key={concept} tone="slate">{concept}</Badge>)}</div></div>
                  <button disabled={!canOpen} onClick={() => navigate(`/misi/${mission}`)} className={done ? 'btn-secondary shrink-0' : 'btn-primary shrink-0'}>{done ? 'Ulangi misi' : canOpen ? 'Mulai misi' : 'Terkunci'} {canOpen && <ArrowRight className="h-4 w-4" />}</button>
                </div>
                <ProgressBar className="mt-5" value={activeStudent.missionProgress[mission]} label="Progres lokasi" />
              </article>
            )
          })}
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-3xl border border-yellow-200 bg-yellow-50 p-6 text-center"><p className="font-extrabold text-yellow-900">{allDone ? 'Semua misi selesai. Saatnya mengukur perkembanganmu!' : 'Selesaikan tiga misi untuk membuka post-test.'}</p><button disabled={!allDone} onClick={() => navigate(activeStudent.postScore != null ? '/hasil' : '/posttest')} className="btn-primary mt-4">{activeStudent.postScore != null ? 'Lihat hasil akhir' : 'Mulai post-test'} <ArrowRight className="h-4 w-4" /></button></div>
      </section>
    </Layout>
  )
}
