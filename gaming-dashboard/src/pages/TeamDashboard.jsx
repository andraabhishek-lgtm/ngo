import { Shield, Users, TrendingUp, Swords, Star, Clock } from 'lucide-react'

const TEAM_STATS = [
  { label: 'Team Ranking',   value: '#38',    icon: Shield,      gradient: 'linear-gradient(135deg,#E50914,#b01010)', change: '+5' },
  { label: 'Win Rate',       value: '68%',    icon: TrendingUp,  gradient: 'linear-gradient(135deg,#22c55e,#15803d)', change: '+4%' },
  { label: 'Matches Played', value: '284',    icon: Swords,      gradient: 'linear-gradient(135deg,#a855f7,#7c3aed)', change: '+12' },
  { label: 'Prize Earned',   value: '$8,400', icon: Star,        gradient: 'linear-gradient(135deg,#f59e0b,#d97706)', change: '+$1.2k' },
]

const ROSTER = [
  { name: 'Fxhgjhh',   role: 'IGL / Fragger', av: 'FX', online: true,  rank: 'Diamond II', kda: '3.8', grad: 'linear-gradient(135deg,#E50914,#b01010)' },
  { name: 'SkyKiller',  role: 'Support',        av: 'SK', online: true,  rank: 'Diamond III',kda: '2.9', grad: 'linear-gradient(135deg,#06b6d4,#0284c7)' },
  { name: 'ZeroRush',   role: 'Entry Fragger',  av: 'ZR', online: false, rank: 'Platinum I', kda: '4.2', grad: 'linear-gradient(135deg,#f59e0b,#d97706)' },
  { name: 'NightXero',  role: 'Sniper',         av: 'NX', online: true,  rank: 'Diamond I',  kda: '5.1', grad: 'linear-gradient(135deg,#22c55e,#15803d)' },
  { name: 'VortexGG',   role: 'Lurker',         av: 'VX', online: false, rank: 'Platinum II',kda: '3.3', grad: 'linear-gradient(135deg,#a855f7,#7c3aed)' },
]

const SCHEDULE = [
  { opp: 'NightRaiders', game: '🔫', date: 'May 20', time: '8:00 PM', type: 'Ranked Match',     result: null  },
  { opp: 'EchoForce',    game: '🧩', date: 'May 22', time: '6:00 PM', type: 'Tournament Round', result: null  },
  { opp: 'BlazeFive',    game: '⚡', date: 'May 18', time: '9:00 PM', type: 'Scrim',            result: 'win' },
  { opp: 'ShadowTeam',   game: '🎮', date: 'May 17', time: '7:30 PM', type: 'Ranked Match',     result: 'loss'},
]

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-center gap-2 font-orbitron font-bold text-white text-[12px] tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#a855f7', boxShadow: '0 0 5px #a855f7' }} />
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

export default function TeamDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-[1600px] mx-auto">

      {/* Team Profile Banner */}
      <div
        className="relative rounded-2xl p-5 sm:p-6 overflow-hidden"
        style={{
          background: 'linear-gradient(120deg, rgba(168,85,247,0.14) 0%, rgba(6,182,212,0.06) 55%, transparent 100%)',
          border: '1px solid rgba(168,85,247,0.22)',
        }}
      >
        <div className="absolute top-0 right-0 w-60 h-full pointer-events-none"
          style={{ background: 'linear-gradient(to left, rgba(168,85,247,0.06), transparent)' }} />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Team logo */}
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center font-orbitron font-black text-white text-2xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#a855f7,#06b6d4)', boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}
          >
            SB
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-3 mb-1">
              <h1 className="font-orbitron font-black text-[22px] text-white">StormBreakers</h1>
              <span className="font-orbitron text-[10px] font-bold px-2 py-1 rounded-md tracking-wider"
                style={{ background: 'rgba(168,85,247,0.18)', color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)' }}>
                ELITE TEAM
              </span>
            </div>
            <p className="text-[13px] font-semibold mb-3" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Est. 2023 · Valorant &amp; CS2 Specialists · 5 Active Members
            </p>
            <div className="flex flex-wrap gap-2">
              {['Valorant', 'CS2', 'Apex Legends'].map((g) => (
                <span key={g} className="px-2.5 py-1 rounded-lg text-[12px] font-semibold"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.6)' }}>
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3 flex-shrink-0">
            {[{ val: '#38', lbl: 'Team Rank', color: '#a855f7' }, { val: '68%', lbl: 'Win Rate', color: '#22c55e' }].map((s) => (
              <div key={s.lbl} className="text-center px-4 py-2 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="font-orbitron font-bold text-lg leading-tight" style={{ color: s.color }}>{s.val}</div>
                <div className="text-[10px] uppercase tracking-wider mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {TEAM_STATS.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label}
              className="rounded-2xl p-5 flex flex-col gap-3 cursor-pointer group transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.3)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                  style={{ background: s.gradient }}>
                  <Icon size={18} className="text-white" />
                </div>
                <span className="text-[11px] font-orbitron font-bold px-2 py-1 rounded-md"
                  style={{ background: 'rgba(34,197,94,0.14)', color: '#22c55e' }}>
                  {s.change}
                </span>
              </div>
              <div>
                <div className="font-orbitron font-black text-[26px] text-white leading-none mb-1">{s.value}</div>
                <div className="text-[13px] font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Roster + Schedule */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-5">

        {/* Roster */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
          <SectionHeader title="Roster Management" action="+ Add Member" />
          <div className="p-4 space-y-3">
            {ROSTER.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.3)'; e.currentTarget.style.background = 'rgba(168,85,247,0.04)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
              >
                {/* Avatar + online dot */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-orbitron font-black text-white text-sm"
                    style={{ background: p.grad }}>
                    {p.av}
                  </div>
                  <div
                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                    style={{
                      background: p.online ? '#22c55e' : 'rgba(255,255,255,0.2)',
                      borderColor: '#12121e',
                      boxShadow: p.online ? '0 0 5px #22c55e' : 'none',
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white text-[14px] truncate">{p.name}</div>
                  <div className="text-[12px]" style={{ color: 'rgba(255,255,255,0.4)' }}>{p.role}</div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-[12px] font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>{p.rank}</div>
                  <div className="font-orbitron text-[10px]" style={{ color: '#f59e0b' }}>KDA {p.kda}</div>
                </div>

                {/* Actions — visible on hover */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] transition-all"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.color = '#fff' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}>
                    ✏️
                  </button>
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] transition-all"
                    style={{ background: 'rgba(229,9,20,0.1)', border: '1px solid rgba(229,9,20,0.2)', color: '#E50914' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.2)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.1)' }}>
                    🚫
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#12121e', border: '1px solid rgba(255,255,255,0.08)' }}>
          <SectionHeader title="Match Schedule" action="Full Calendar →" />
          <div className="p-4 space-y-3">
            {SCHEDULE.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200"
                style={{
                  background: s.result ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  opacity: s.result ? 0.7 : 1,
                  cursor: s.result ? 'default' : 'pointer',
                }}
                onMouseEnter={(e) => { if (!s.result) { e.currentTarget.style.borderColor = 'rgba(229,9,20,0.3)'; e.currentTarget.style.background = 'rgba(229,9,20,0.04)' } }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = s.result ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.03)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.07)' }}>
                  {s.game}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white text-[13px] truncate">vs {s.opp}</div>
                  <div className="flex items-center gap-1 text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.38)' }}>
                    <Clock size={10} />
                    <span>{s.date} · {s.time}</span>
                  </div>
                  <div className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>{s.type}</div>
                </div>
                <div className="flex-shrink-0">
                  {s.result ? (
                    <span className="text-[10px] font-orbitron font-bold px-2 py-1 rounded-md"
                      style={s.result === 'win'
                        ? { background: 'rgba(34,197,94,0.14)',  color: '#22c55e' }
                        : { background: 'rgba(229,9,20,0.14)',   color: '#E50914' }}>
                      {s.result.toUpperCase()}
                    </span>
                  ) : (
                    <span className="text-[10px] font-orbitron font-bold px-2 py-1 rounded-md"
                      style={{ background: 'rgba(245,158,11,0.14)', color: '#f59e0b' }}>
                      SOON
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
