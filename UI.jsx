import { AlertCircle, CheckCircle2, Lightbulb, LoaderCircle, Sparkles, XCircle } from 'lucide-react'

export function ProgressBar({ value, label, className = '' }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0))
  return (
    <div className={className}>
      {label && <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-600"><span>{label}</span><span>{safe}%</span></div>}
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 transition-all duration-500" style={{ width: `${safe}%` }} />
      </div>
    </div>
  )
}

export function Badge({ children, tone = 'cyan' }) {
  const tones = {
    cyan: 'bg-cyan-100 text-cyan-800', emerald: 'bg-emerald-100 text-emerald-800',
    amber: 'bg-amber-100 text-amber-800', slate: 'bg-slate-100 text-slate-700', rose: 'bg-rose-100 text-rose-700',
  }
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold ${tones[tone]}`}>{children}</span>
}

export function FeedbackBox({ type = 'info', title, children }) {
  const styles = {
    correct: ['border-emerald-200 bg-emerald-50 text-emerald-900', CheckCircle2],
    wrong: ['border-rose-200 bg-rose-50 text-rose-900', XCircle],
    info: ['border-cyan-200 bg-cyan-50 text-cyan-900', Lightbulb],
    warning: ['border-amber-200 bg-amber-50 text-amber-900', AlertCircle],
  }
  const [classes, Icon] = styles[type]
  return (
    <div className={`rounded-2xl border p-4 ${classes}`}>
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
        <div><p className="font-extrabold">{title}</p><div className="mt-1 text-sm leading-6">{children}</div></div>
      </div>
    </div>
  )
}

export function LoadingState({ text = 'Menganalisis pola jawaban...' }) {
  return (
    <div className="card mx-auto max-w-lg p-8 text-center">
      <LoaderCircle className="mx-auto h-12 w-12 animate-spin text-cyan-600" />
      <p className="mt-4 font-extrabold text-slate-900">{text}</p>
      <p className="mt-2 text-sm text-slate-500">FISIKARA sedang menyiapkan jalur belajar yang sesuai.</p>
    </div>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="card p-10 text-center">
      <Sparkles className="mx-auto h-12 w-12 text-cyan-500" />
      <h3 className="mt-4 text-xl font-extrabold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-slate-500">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-cyan-50 p-3 text-cyan-700"><Icon className="h-5 w-5" /></div>
        <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p><p className="text-2xl font-extrabold text-slate-900">{value}</p></div>
      </div>
      {hint && <p className="mt-3 text-sm text-slate-500">{hint}</p>}
    </div>
  )
}
