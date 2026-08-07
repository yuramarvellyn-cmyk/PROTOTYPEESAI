import { ArrowRight, BarChart3, BrainCircuit, CheckCircle2, Gauge, Leaf, MapPinned, Sparkles, TrainFront, Waves } from 'lucide-react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const features = [
  { icon: BrainCircuit, title: 'Adaptif dan diagnostik', text: 'Pre-test memetakan jalur Fondasi, Berkembang, atau Mahir. Pola jawaban digunakan untuk mendeteksi kebutuhan belajar.' },
  { icon: MapPinned, title: 'Konteks Nusantara', text: 'Konsep energi dipelajari melalui Whoosh, PLTA Cirata, dan PLTP Kamojang.' },
  { icon: BarChart3, title: 'Terlihat oleh guru', text: 'Guru melihat perkembangan skor, konsep lemah, miskonsepsi, durasi, bantuan, dan rekomendasi.' },
]

export default function Landing() {
  return (
    <Layout compact>
      <section className="container-app grid min-h-[78vh] items-center gap-10 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-bold text-cyan-800 shadow-sm"><Sparkles className="h-4 w-4" /> Game fisika adaptif berbasis aturan diagnostik</div>
          <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Jelajahi Nusantara, <span className="bg-gradient-to-r from-cyan-600 to-emerald-500 bg-clip-text text-transparent">pahami fisika</span> dengan caramu.</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">FISIKARA membawa siswa memecahkan tantangan energi pada teknologi nyata Indonesia, lalu menyesuaikan jalur belajar berdasarkan penguasaan konsep dan dugaan miskonsepsi.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/siswa" className="btn-primary">Mulai petualangan siswa <ArrowRight className="h-5 w-5" /></Link>
            <Link to="/guru" className="btn-secondary"><BarChart3 className="h-5 w-5" /> Buka dashboard guru</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {['Tanpa API berbayar', 'Progres tersimpan', 'Responsif di HP'].map((item) => <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> {item}</div>)}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -left-5 top-10 h-28 w-28 rounded-full bg-yellow-300/40 blur-2xl" />
          <div className="absolute -right-2 bottom-8 h-32 w-32 rounded-full bg-emerald-300/40 blur-2xl" />
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div className="flex items-center justify-between"><div><p className="eyebrow">Peta Energi Nusantara</p><h2 className="mt-2 text-2xl font-black text-slate-900">3 misi, 1 perjalanan belajar</h2></div><Gauge className="h-10 w-10 text-cyan-600" /></div>
            <div className="relative mt-8 space-y-4 before:absolute before:left-7 before:top-9 before:h-[calc(100%-72px)] before:w-0.5 before:bg-gradient-to-b before:from-cyan-300 before:via-blue-300 before:to-emerald-300">
              {[
                [TrainFront, 'Whoosh', 'Energi kinetik & pengereman', 'bg-cyan-100 text-cyan-700'],
                [Waves, 'PLTA Cirata', 'Potensial, daya & efisiensi', 'bg-blue-100 text-blue-700'],
                [Leaf, 'PLTP Kamojang', 'Panas bumi & keberlanjutan', 'bg-emerald-100 text-emerald-700'],
              ].map(([Icon, title, text, style], index) => (
                <div key={title} className="relative flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1">
                  <div className={`z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${style}`}><Icon className="h-7 w-7" /></div>
                  <div><p className="text-xs font-black uppercase tracking-widest text-slate-400">Misi {index + 1}</p><p className="font-extrabold text-slate-900">{title}</p><p className="text-sm text-slate-500">{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-app pb-16">
        <div className="grid gap-5 md:grid-cols-3">{features.map(({ icon: Icon, title, text }) => <article key={title} className="card p-6"><div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-cyan-50 text-cyan-700"><Icon className="h-6 w-6" /></div><h3 className="text-lg font-extrabold text-slate-900">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></article>)}</div>
      </section>
    </Layout>
  )
}
