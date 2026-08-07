import { ArrowRight, RotateCcw, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { FeedbackBox } from '../components/UI'
import { useGame } from '../context/GameContext'

export default function StudentIdentity() {
  const { activeStudent, startStudent, resetCurrentProgress } = useGame()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', className: '' })
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (form.name.trim().length < 2 || form.className.trim().length < 2) {
      setError('Masukkan nama dan kelas dengan benar agar progres dapat disimpan.')
      return
    }
    startStudent(form)
    navigate('/pretest')
  }

  const resumePath = activeStudent?.postScore != null ? '/hasil' : activeStudent?.preScore != null ? '/petualangan' : '/pretest'

  return (
    <Layout compact>
      <section className="container-app py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-3xl bg-gradient-to-br from-cyan-700 to-emerald-600 p-7 text-white shadow-soft sm:p-9">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-cyan-100">Pos pemeriksaan awal</p>
            <h1 className="mt-3 text-3xl font-black">Siap memulai ekspedisi energi?</h1>
            <p className="mt-4 leading-7 text-cyan-50">Identitas hanya digunakan pada perangkat ini untuk menyimpan progres dan mendemonstrasikan dashboard guru.</p>
            <div className="mt-8 rounded-2xl bg-white/10 p-5"><p className="font-extrabold">Yang akan kamu lakukan</p><ol className="mt-3 space-y-3 text-sm text-cyan-50"><li>1. Pre-test diagnostik singkat</li><li>2. Tiga misi interaktif</li><li>3. Post-test dan laporan perkembangan</li></ol></div>
          </div>

          <div className="card p-6 sm:p-9">
            <div className="flex items-center gap-3"><div className="rounded-2xl bg-cyan-50 p-3 text-cyan-700"><UserRound className="h-6 w-6" /></div><div><p className="eyebrow">Identitas siswa</p><h2 className="text-2xl font-black text-slate-900">Masuk ke FISIKARA</h2></div></div>

            {activeStudent && (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <p className="font-extrabold text-emerald-900">Progres ditemukan</p>
                <p className="mt-1 text-sm text-emerald-800">{activeStudent.name} · {activeStudent.className}</p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row"><button className="btn-primary" onClick={() => navigate(resumePath)}>Lanjutkan progres <ArrowRight className="h-4 w-4" /></button><button className="btn-danger" onClick={resetCurrentProgress}><RotateCcw className="h-4 w-4" /> Mulai ulang</button></div>
              </div>
            )}

            <form onSubmit={submit} className="mt-6 space-y-5">
              <label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">Nama siswa</span><input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Contoh: Nabila Putri" /></label>
              <label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">Kelas</span><input className="input-field" value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} placeholder="Contoh: XI IPA 1" /></label>
              {error && <FeedbackBox type="wrong" title="Data belum lengkap">{error}</FeedbackBox>}
              <button className="btn-primary w-full" type="submit">Lanjut ke pre-test <ArrowRight className="h-5 w-5" /></button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  )
}
