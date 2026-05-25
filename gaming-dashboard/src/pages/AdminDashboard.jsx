import { Users, Trophy, DollarSign, Activity, Shield, CheckCircle, AlertCircle, Clock, TrendingUp } from 'lucide-react'

const METRICS = [
  { label: 'Total Users',       value: '24,891',  icon: Users,      gradient: 'linear-gradient(135deg,#E50914,#b01010)', change: '+1,240', period: 'This month' },
  { label: 'Active Teams',      value: '1,342',   icon: Shield,     gradient: 'linear-gradient(135deg,#a855f7,#7c3aed)', change: '+87',    period: 'This month' },
  { label: 'Total Revenue',     value: '$182,400',icon: DollarSign, gradient: 'linear-gradient(135deg,#f59e0b,#d97706)', change: '+$22.1k',period: 'This month' },
  { label: 'Live Tournaments',  value: '8',       icon: Trophy,     gradient: 'linear-gradient(135deg,#22c55e,#15803d)', change: '+3',     period: 'Active now' },
]

const USERS = [
  { id: '#U001', name: 'Fxhgjhh',       email: 'fx@gaming.io',  role: 'player', status: 'active',    joined: 'Jan 12, 2024', rank: 'Diamond II' },
  { id: '#U002', name: 'SkyKiller',      email: 'sky@gaming.io', role: 'player', status: 'active',    joined: 'Feb 3, 2024',  rank: 'Diamond III' },
  { id: '#U003', name: 'StormBreakers',  email: 'sb@gaming.io',  role: 'team',   status: 'active',    joined: 'Mar 15, 2024', rank: 'Elite' },
  { id: '#U004', name: 'NightRaiders',   email: 'nr@gaming.io',  role: 'team',   status: 'suspended', joined: 'Apr 2, 2024',  rank: 'Standard' },
  { id: '#U005', name: 'VortexGG',       email: 'vx@gaming.io',  role: 'player', status: 'inactive',  joined: 'Apr 20, 2024', rank: 'Platinum I' },
]

const LOGS = [
  { type: 'success', icon: CheckCircle, msg: 'Tournament "Valorant Cup" created successfully',      time: '2 min ago' },
  { type: 'warning', icon: AlertCircle, msg: 'User NightRaiders suspended for ToS violation',       time: '15 min ago' },
  { type: 'info',    icon: Activity,    msg: 'System backup completed — 2.4 GB archived',            time: '1h ago' },
  { type: 'success', icon: CheckCircle, msg: 'New team "EchoForce" registered and verified',        time: '2h ago' },
  { type: 'info',    icon: Clock,       msg: 'Maintenance window set for May 25, 2 AM UTC',          time: '3h ago' },
  { type: 'warning', icon: AlertCircle, msg: 'CS2 Major prize payout delayed — payment gateway',    time: '5h ago' },
]

const STATUS_STYLE = {
  active:    { bg: 'rgba(34,197,94,0.14)',  color: '#22c55e' },
  suspended: { bg: 'rgba(229,9,20,0.14)',   color: '#E50914' },
  inactive:  { bg: 'rgba(255,255,255,0.08)',color: 'rgba(255,255,255,0.35)' },
}

const ROLE_STYLE = {
  player: { bg: 'rgba(6,182,212,0.13)',  color: '#06b6d4' },
  team:   { bg: 'rgba(168,85,247,0.13)', color: '#a855f7' },
}

const LOG_STYLE = {
  success: { bg: 'rgba(34,197,94,0.14)',  color: '#22c55e' },
  warning: { bg: 'rgba(245,158,11,0.14)', color: '#f59e0b' },
  info:    { bg: 'rgba(6,182,212,0.14)',  color: '#06b6d4' },
}

function SectionHeader({ title, action, dot = '#E50914' }) {
  return (
    <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-center gap-2 font-orbitron font-bold text-white text-[12px] tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: dot, boxShadow: `0 0 5px ${dot}` }} />
        {title}
      </div>
      <button className="text-[12px] font-semibold" style={{ color: '#E50914' }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#ff2030' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#E50914' }}>
        {action}
      </button>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1600px] mx-auto">

      {/* Admin header banner */}
      <div
        className="relative rounded-2xl p-5 sm:p-6 overflow-hidden"
        style={{
          background: 'linear-gradient(120deg, rgba(245,158,11,0.12) 0%, rgba(229,9,20,0.06) 55%, transparent 100%)',
          border: '1px solid rgba(245,158,11,0.22)',
        }}
      >
        <div className="absolute top-0 right-0 w-60 h-full pointer-events-none"
          style={{ background: 'linear-gradient(to left, rgba(245,158,11,0.05), transparent)' }} />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-orbitron font-black text-xl text-white mb-1">
              Admin <span style={{ color: '#f59e0b' }}>Control Panel</span> 👑
            </h1>
            <p className="text-[13px] font-semibold" style={{ color: 'rgba(255,255,255,0.45)' }}>
              System health:{' '}
              <span style={{ color: '#22c55e' }} className="font-bold">All systems operational</span>
              {' '}· Last sync: 2 min ago
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              className="px-4 py-2 text-white font-orbitron font-bold text-[12px] rounded-xl transition-all duration-200"
              style={{ background: 'linear-gradient(135deg,#E50914,#b01010)', boxShadow: '0 0 14px rgba(229,9,20,0.4)' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 22px rgba(229,9,20,0.65)' }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 14px rgba(229,9,20,0.4)' }}
            >
              + New Tournament
            </button>
            <button
              className="px-4 py-2 font-orbitron font-bold text-white text-[12px] rounded-xl transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
            >
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {METRICS.map((m) => {
          const Icon = m.icon
          return (
            <div
              key={m.label}
              className="rounded-2xl p-5 flex flex-col gap-3 cursor-pointer group transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(229,9,20,0.3)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                  style={{ background: m.gradient }}>
                  <Icon size={18} className="text-white" />
                </div>
                <span className="text-[11px] font-orbitron font-bold px-2 py-1 rounded-md"
                  style={{ background: 'rgba(34,197,94,0.14)', color: '#22c55e' }}>
                  {m.change}
                </span>
              </div>
              <div>
                <div className="font-orbitron font-black text-[24px] text-white leading-none mb-0.5">{m.value}</div>
                <div className="text-[13px] font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>{m.label}</div>
                <div className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.22)' }}>{m.period}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* User Table + Activity Logs */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-5">

        {/* User Management Table */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-2 font-orbitron font-bold text-white text-[12px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#E50914', boxShadow: '0 0 5px #E50914' }} />
              User Management
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.28)' }}>24,891 total</span>
              <button className="text-[12px] font-semibold" style={{ color: '#E50914' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#ff2030' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#E50914' }}>
                View All →
              </button>
            </div>
          </div>

          {/* overflow-x-auto wraps the table on narrow screens */}
          <div className="overflow-x-auto">
            <table className="w-full" style={{ minWidth: '580px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  {['ID', 'User', 'Role', 'Rank', 'Status', 'Joined', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-orbitron text-[10px] tracking-widest uppercase whitespace-nowrap"
                      style={{ color: 'rgba(255,255,255,0.28)' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {USERS.map((u) => {
                  const ss = STATUS_STYLE[u.status]
                  const rs = ROLE_STYLE[u.role]
                  return (
                    <tr
                      key={u.id}
                      className="transition-colors duration-150 group"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.025)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                    >
                      <td className="px-4 py-3 font-orbitron text-[10px] whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.28)' }}>{u.id}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center font-orbitron font-black text-white text-[10px] flex-shrink-0"
                            style={{ background: 'linear-gradient(135deg,#E50914,#a855f7)' }}>
                            {u.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-white text-[12px] truncate max-w-[100px]">{u.name}</div>
                            <div className="text-[10px] truncate max-w-[120px]" style={{ color: 'rgba(255,255,255,0.28)' }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] font-orbitron font-bold px-2 py-1 rounded-md"
                          style={{ background: rs.bg, color: rs.color }}>
                          {u.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[12px] whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.5)' }}>{u.rank}</td>
                      <td className="px-4 py-3">
                        <span className="text-[10px] font-orbitron font-bold px-2 py-1 rounded-md"
                          style={{ background: ss.bg, color: ss.color }}>
                          {u.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[12px] whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.28)' }}>{u.joined}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="w-6 h-6 rounded flex items-center justify-center text-[10px] transition-all"
                            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.5)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}>
                            ✏️
                          </button>
                          <button className="w-6 h-6 rounded flex items-center justify-center text-[10px] transition-all"
                            style={{ background: 'rgba(229,9,20,0.1)', border: '1px solid rgba(229,9,20,0.2)', color: '#E50914' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.2)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.1)' }}>
                            🚫
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Logs */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-2 font-orbitron font-bold text-white text-[12px] tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#22c55e', boxShadow: '0 0 5px #22c55e' }} />
              System Activity Logs
            </div>
            <button className="text-[12px] font-semibold" style={{ color: '#E50914' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#ff2030' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#E50914' }}>
              Clear All
            </button>
          </div>
          <div className="p-4 space-y-3">
            {LOGS.map((log, i) => {
              const Icon = log.icon
              const ls   = LOG_STYLE[log.type]
              return (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: ls.bg, color: ls.color }}
                  >
                    <Icon size={13} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] leading-relaxed break-words" style={{ color: 'rgba(255,255,255,0.65)' }}>{log.msg}</div>
                    <div className="text-[10px] mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>{log.time}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Revenue / Analytics mini-row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Avg. Match Duration', value: '28 min', icon: Clock,      color: '#06b6d4' },
          { label: 'New Registrations',   value: '+127',   icon: TrendingUp, color: '#22c55e' },
          { label: 'Active Sessions',     value: '4,892',  icon: Activity,   color: '#a855f7' },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div
              key={s.label}
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${s.color}18`, color: s.color }}>
                <Icon size={18} />
              </div>
              <div>
                <div className="font-orbitron font-black text-xl text-white">{s.value}</div>
                <div className="text-[12px] font-semibold mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
