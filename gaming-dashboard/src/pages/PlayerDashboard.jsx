import { Trophy, Sword, Star, TrendingUp, Clock } from 'lucide-react'

/* ── Data ── */
const STATS = [
  { label: 'Global Rank',    value: '#142',   icon: Trophy,     gradient: 'linear-gradient(135deg,#E50914,#b01010)', change: '-3',   up: false },
  { label: 'Win Rate',       value: '72%',    icon: TrendingUp, gradient: 'linear-gradient(135deg,#22c55e,#15803d)', change: '+8%',  up: true },
  { label: 'Total Matches',  value: '1,248',  icon: Sword,      gradient: 'linear-gradient(135deg,#a855f7,#7c3aed)', change: '+18',  up: true },
  { label: 'Prize Earnings', value: '$3,200', icon: Star,       gradient: 'linear-gradient(135deg,#f59e0b,#d97706)', change: '+$420',up: true },
]

const TOURNAMENTS = [
  { name: 'Valorant Champions Series', game: '🔫', prize: '$10,000', date: 'May 22', slots: '128/256', status: 'open' },
  { name: 'CS2 Major Invitational',    game: '🧩', prize: '$25,000', date: 'Jun 1',  slots: '30/32',   status: 'filling' },
  { name: 'Fortnite Friday Cup',       game: '🏹', prize: '$2,500',  date: 'Today',  slots: '240/256', status: 'live' },
  { name: 'Apex Legends Open',         game: '🎮', prize: '$5,000',  date: 'Jun 8',  slots: '64/128',  status: 'open' },
]

const MATCHES = [
  { game: 'Valorant',       map: 'Ascent',     mode: 'Ranked 5v5',   kda: '24/6/11',  result: 'win',  time: '2h ago' },
  { game: 'CS2',            map: 'Dust II',    mode: 'Competitive',  kda: '18/14/7',  result: 'loss', time: '5h ago' },
  { game: 'Apex Legends',   map: 'Storm Point',mode: 'Ranked Trio',  kda: '8/2/5',   result: 'win',  time: 'Yesterday' },
  { game: 'League of Legends',map: 'SoloQ',   mode: 'Ranked',       kda: '11/3/18',  result: 'win',  time: 'Yesterday' },
  { game: 'Fortnite',       map: 'Chapter 5',  mode: 'Solo',         kda: '6/1/—',    result: 'draw', time: '2d ago' },
]

/* ── Sub-components ── */
function StatCard({ stat }) {
  const Icon = stat.icon
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 cursor-pointer group transition-all duration-200 hover:-translate-y-0.5"
      style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(229,9,20,0.3)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
    >
      <div className="flex items-start justify-between">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
          style={{ background: stat.gradient }}
        >
          <Icon size={18} className="text-white" />
        </div>
        <span
          className="text-[11px] font-orbitron font-bold px-2 py-1 rounded-md"
          style={
            stat.up
              ? { background: 'rgba(34,197,94,0.14)', color: '#22c55e' }
              : { background: 'rgba(229,9,20,0.14)',  color: '#E50914' }
          }
        >
          {stat.change}
        </span>
      </div>
      <div>
        <div className="font-orbitron font-black text-[26px] text-white leading-none mb-1">{stat.value}</div>
        <div className="text-[13px] font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
      </div>
    </div>
  )
}

const STATUS_STYLE = {
  live:    { bg: 'rgba(229,9,20,0.18)',  color: '#E50914',  label: '● LIVE'   },
  filling: { bg: 'rgba(245,158,11,0.18)',color: '#f59e0b',  label: 'FILLING'  },
  open:    { bg: 'rgba(34,197,94,0.15)', color: '#22c55e',  label: 'OPEN'     },
}

const RESULT_STYLE = {
  win:  { bg: 'rgba(34,197,94,0.14)',  color: '#22c55e' },
  loss: { bg: 'rgba(229,9,20,0.14)',   color: '#E50914' },
  draw: { bg: 'rgba(245,158,11,0.14)', color: '#f59e0b' },
}

/* ── Main export ── */
export default function PlayerDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1600px] mx-auto">

      {/* Welcome banner */}
      <div
        className="relative rounded-2xl p-5 sm:p-6 overflow-hidden"
        style={{
          background: 'linear-gradient(120deg, rgba(229,9,20,0.13) 0%, rgba(168,85,247,0.07) 55%, transparent 100%)',
          border: '1px solid rgba(229,9,20,0.22)',
        }}
      >
        {/* Decorative glow */}
        <div
          className="absolute top-0 right-0 w-64 h-full pointer-events-none"
          style={{ background: 'linear-gradient(to left, rgba(229,9,20,0.06), transparent)' }}
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h1 className="font-orbitron font-black text-xl text-white mb-1">
              Welcome Back, <span style={{ color: '#E50914' }}>Fxhgjhh</span> 👋
            </h1>
            <p className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Here's a live overview of your gaming performance.
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">
            {[
              { val: '72%',       lbl: 'Win Rate',    color: '#E50914' },
              { val: '#142',      lbl: 'Global Rank', color: '#f59e0b' },
              { val: 'Diamond II',lbl: 'Current Tier',color: '#a855f7' },
            ].map((s) => (
              <div
                key={s.lbl}
                className="text-center px-4 py-2 rounded-xl flex-shrink-0"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="font-orbitron font-bold text-lg leading-tight" style={{ color: s.color }}>{s.val}</div>
                <div className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((s) => <StatCard key={s.label} stat={s} />)}
      </div>

      {/* Active Tournaments + Match History */}
      <div className="grid grid-cols-1 xl:grid-cols-[380px_1fr] gap-5">

        {/* Tournaments */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
          <SectionHeader title="Active Tournaments" action="Browse All →" />
          <div className="p-4 space-y-3">
            {TOURNAMENTS.map((t) => {
              const ss = STATUS_STYLE[t.status]
              return (
                <div
                  key={t.name}
                  className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(229,9,20,0.3)'; e.currentTarget.style.background = 'rgba(229,9,20,0.04)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.07)' }}>
                    {t.game}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-white text-[13px] truncate">{t.name}</div>
                    <div className="flex items-center flex-wrap gap-2 mt-0.5">
                      <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.38)' }}>📅 {t.date} · 👥 {t.slots}</span>
                      <span className="font-orbitron text-[10px] px-1.5 py-0.5 rounded"
                        style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>
                        {t.prize}
                      </span>
                    </div>
                  </div>
                  <span
                    className="text-[10px] font-orbitron font-bold px-2 py-1 rounded-md flex-shrink-0"
                    style={{ background: ss.bg, color: ss.color }}
                  >
                    {ss.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Match History */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
          <SectionHeader title="Recent Match History" action="View All →" />
          {/* overflow-x-auto prevents table from overflowing on narrow viewports */}
          <div className="overflow-x-auto">
            <table className="w-full" style={{ minWidth: '460px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  {['Game', 'Map / Mode', 'KDA', 'Result', 'Time'].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left font-orbitron text-[10px] tracking-widest uppercase"
                      style={{ color: 'rgba(255,255,255,0.28)' }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATCHES.map((m, i) => {
                  const rs = RESULT_STYLE[m.result]
                  return (
                    <tr
                      key={i}
                      className="transition-colors duration-150"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.025)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                    >
                      <td className="px-5 py-3 font-bold text-white text-[13px] whitespace-nowrap">{m.game}</td>
                      <td className="px-5 py-3">
                        <div className="text-[13px] text-white truncate max-w-[140px]">{m.map}</div>
                        <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.28)' }}>{m.mode}</div>
                      </td>
                      <td className="px-5 py-3 font-orbitron font-bold text-[13px] text-white whitespace-nowrap">{m.kda}</td>
                      <td className="px-5 py-3">
                        <span
                          className="text-[10px] font-orbitron font-bold px-2 py-1 rounded-md"
                          style={{ background: rs.bg, color: rs.color }}
                        >
                          {m.result.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-[12px] whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.3)' }}>{m.time}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Achievements strip */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <SectionHeader title="Achievements" action="View All 12 →" />
        <div className="p-4 grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-6 lg:grid-cols-9 gap-3">
          {[
            { icon: '🏆', name: 'Champion',  earned: true },
            { icon: '🎯', name: 'Clutch God',earned: true },
            { icon: '💎', name: 'Diamond',   earned: true },
            { icon: '🔥', name: 'Hot Streak',earned: true },
            { icon: '⚡', name: 'Speedster', earned: true },
            { icon: '🛡️', name: 'Defender',  earned: true },
            { icon: '👑', name: 'King',      earned: false },
            { icon: '🌟', name: 'Legend',    earned: false },
            { icon: '🎖️', name: 'Master',    earned: false },
          ].map((a) => (
            <div
              key={a.name}
              className="text-center p-3 rounded-xl transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                opacity: a.earned ? 1 : 0.32,
                filter: a.earned ? 'none' : 'grayscale(1)',
              }}
            >
              <div className="text-2xl mb-1">{a.icon}</div>
              <div className="text-[10px] font-bold truncate" style={{ color: a.earned ? '#f59e0b' : 'rgba(255,255,255,0.4)' }}>{a.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SectionHeader({ title, action }) {
  return (
    <div
      className="flex items-center justify-between px-5 py-4"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
    >
      <div className="flex items-center gap-2 font-orbitron font-bold text-white text-[12px] tracking-wider">
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: '#E50914', boxShadow: '0 0 5px #E50914' }}
        />
        {title}
      </div>
      <button className="text-[12px] font-semibold transition-colors duration-150"
        style={{ color: '#E50914' }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#ff2030' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#E50914' }}
      >
        {action}
      </button>
    </div>
  )
}
