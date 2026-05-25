import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './components/auth/LoginPage'
import Layout from './components/layout/Layout'
import PlayerDashboard from './pages/PlayerDashboard'
import TeamDashboard from './pages/TeamDashboard'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Player routes */}
      <Route path="/player" element={<Layout role="player" />}>
        <Route index element={<PlayerDashboard />} />
        <Route path="profile" element={<PlayerDashboard />} />
        <Route path="tournaments" element={<PlayerDashboard />} />
        <Route path="matches" element={<PlayerDashboard />} />
        <Route path="rewards" element={<PlayerDashboard />} />
        <Route path="settings" element={<PlayerDashboard />} />
      </Route>

      {/* Team routes */}
      <Route path="/team" element={<Layout role="team" />}>
        <Route index element={<TeamDashboard />} />
        <Route path="roster" element={<TeamDashboard />} />
        <Route path="schedule" element={<TeamDashboard />} />
        <Route path="scrims" element={<TeamDashboard />} />
        <Route path="settings" element={<TeamDashboard />} />
      </Route>

      {/* Admin routes */}
      <Route path="/admin" element={<Layout role="admin" />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminDashboard />} />
        <Route path="tournaments" element={<AdminDashboard />} />
        <Route path="reports" element={<AdminDashboard />} />
        <Route path="settings" element={<AdminDashboard />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
