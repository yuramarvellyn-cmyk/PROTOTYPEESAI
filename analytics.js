import { CONCEPT_LABELS } from '../data/content'

export function conceptMastery(student) {
  return Object.entries(CONCEPT_LABELS).map(([key, label]) => {
    const stats = student.conceptStats?.[key] || { correct: 0, wrong: 0 }
    const total = stats.correct + stats.wrong
    const value = total ? Math.round((stats.correct / total) * 100) : 0
    return { key, label, value, correct: stats.correct, wrong: stats.wrong }
  })
}

export function getRecommendations(student) {
  const mastery = conceptMastery(student)
  const weak = mastery.filter((item) => item.value < 60)
  const strong = mastery.filter((item) => item.value >= 80)
  if (weak.length >= 2 || (student.postScore ?? 0) < 60) {
    return { type: 'Remedial', tone: 'rose', text: `Ulangi konsep ${weak.slice(0, 2).map((item) => item.label).join(' dan ') || 'dasar energi'} dengan angka sederhana dan contoh konkret.` }
  }
  if (strong.length >= 4 && (student.postScore ?? 0) >= 85) {
    return { type: 'Pengayaan', tone: 'emerald', text: 'Berikan tantangan optimasi energi multivariabel dan proyek analisis sistem energi lokal.' }
  }
  return { type: 'Latihan lanjutan', tone: 'amber', text: 'Lanjutkan latihan penerapan dengan fokus pada konsep yang belum konsisten.' }
}

export function improvement(student) {
  const pre = Number(student.preScore) || 0
  const post = Number(student.postScore) || 0
  return { points: post - pre, percent: pre > 0 ? Math.round(((post - pre) / pre) * 100) : post > 0 ? 100 : 0 }
}

export function formatDuration(seconds = 0) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return minutes >= 60 ? `${Math.floor(minutes / 60)}j ${minutes % 60}m` : `${minutes}m ${remainder}s`
}
