import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import StudentIdentity from './pages/StudentIdentity'
import PreTest from './pages/PreTest'
import PlacementResult from './pages/PlacementResult'
import AdventureMap from './pages/AdventureMap'
import MissionWhoosh from './pages/MissionWhoosh'
import MissionCirata from './pages/MissionCirata'
import MissionKamojang from './pages/MissionKamojang'
import PostTest from './pages/PostTest'
import StudentResults from './pages/StudentResults'
import TeacherDashboard from './pages/TeacherDashboard'
import StudentDetail from './pages/StudentDetail'
import { useGame } from './context/GameContext'
import Layout from './components/Layout'
import { EmptyState } from './components/UI'

function StudentGuard({ children, needsPretest = false }) {
  const { activeStudent } = useGame()
  if (!activeStudent) return <Navigate to="/siswa" replace />
  if (needsPretest && activeStudent.preScore == null) return <Navigate to="/pretest" replace />
  return children
}

function NotFound() {
  return <Layout><div className="container-app py-16"><EmptyState title="Halaman tidak ditemukan" description="Alamat yang dibuka tidak tersedia dalam prototipe FISIKARA." action={<a className="btn-primary" href="/">Kembali ke beranda</a>} /></div></Layout>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/siswa" element={<StudentIdentity />} />
      <Route path="/pretest" element={<StudentGuard><PreTest /></StudentGuard>} />
      <Route path="/pemetaan" element={<StudentGuard needsPretest><PlacementResult /></StudentGuard>} />
      <Route path="/petualangan" element={<StudentGuard needsPretest><AdventureMap /></StudentGuard>} />
      <Route path="/misi/whoosh" element={<StudentGuard needsPretest><MissionWhoosh /></StudentGuard>} />
      <Route path="/misi/cirata" element={<StudentGuard needsPretest><MissionCirata /></StudentGuard>} />
      <Route path="/misi/kamojang" element={<StudentGuard needsPretest><MissionKamojang /></StudentGuard>} />
      <Route path="/posttest" element={<StudentGuard needsPretest><PostTest /></StudentGuard>} />
      <Route path="/hasil" element={<StudentGuard needsPretest><StudentResults /></StudentGuard>} />
      <Route path="/guru" element={<TeacherDashboard />} />
      <Route path="/guru/siswa/:id" element={<StudentDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
