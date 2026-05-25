import { useNavigate, useLocation } from 'react-router-dom'
import {
  Home, User, Trophy, Clock, Gift, Settings,
  Users, Calendar, Swords, BarChart3, Shield,
  FileText, ChevronRight, LogOut, X,
} from 'lucide-react'

/* ── Nav config per role ── */
const NAV = {
  player: [
    { label: 'Home',          icon: Home,    path: '/player' },
    { label: 'My Profile',    icon: User,    path: '/player/profile' },
    { label: 'Tournaments',   icon: Trophy,  path: '/player/tournaments' },
    { label: 'Match History', icon: Clock,   path: '/player/matches' },
    { label: 'Rewards',       icon: Gift,    path: '/player/rewards' },
    { label: 'Settings',      icon: Settings,path: '/player/settings' },
  ],
  team: [
    { label: 'Team Overview',     icon: Shield,   path: '/team' },
    { label: 'Roster Management', icon: Users,    path: '/team/roster' },
    { label: 'Schedule',          icon: Calendar, path: '/team/schedule' },
    { label: 'Scrims',            icon: Swords,   path: '/team/scrims' },
    { label: 'Settings',          icon: Settings, path: '/team/settings' },
  ],
  admin: [
    { label: 'Analytics',           icon: BarChart3, path: '/admin' },
    { label: 'User Management',     icon: Users,     path: '/admin/users' },
    { label: 'Tournament Organizer',icon: Trophy,    path: '/admin/tournaments' },
    { label: 'Reports',             icon: FileText,  path: '/admin/reports' },
    { label: 'System Settings',     icon: Settings,  path: '/admin/settings' },
  ],
}

const ROLE_META = {
  player: {
    avatar:   'FX',
    name:     'Fxhgjhh',
    tag:      '⚔️ Diamond II',
    gradient: 'linear-gradient(135deg,#E50914,#b01010)',
    glow:     'rgba(229,9,20,0.35)',
    accent:   '#E50914',
    xp:       72,
    level:    42,
  },
  team: {
    avatar:   'SB',
    name:     'StormBreakers',
    tag:      '🛡️ Elite Team',
    gradient: 'linear-gradient(135deg,#a855f7,#06b6d4)',
    glow:     'rgba(168,85,247,0.35)',
    accent:   '#a855f7',
    xp:       null,
    level:    null,
  },
  admin: {
    avatar:   'AD',
    name:     'Admin User',
    tag:      '👑 Administrator',
    gradient: 'linear-gradient(135deg,#f59e0b,#E50914)',
    glow:     'rgba(245,158,11,0.35)',
    accent:   '#f59e0b',
    xp:       null,
    level:    null,
  },
}

export default function Sidebar({ role, isOpen, onClose }) {
  const navigate  = useNavigate()
  const location  = useLocation()
  const items     = NAV[role] || NAV.player
  const meta      = ROLE_META[role]

  const isActive = (path) => {
    if (path === '/player' || path === '/team' || path === '/admin') {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  const go = (path) => { navigate(path); onClose() }

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 bg-black/75 z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar panel */}
      <aside
        style={{ background: '#0f0f1a', borderRight: '1px solid rgba(255,255,255,0.07)' }}
        className={`
          fixed top-0 left-0 h-full w-[260px] flex flex-col z-50
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto lg:flex-shrink-0
        `}
      >
        {/* ── Logo ── */}
        <div
          className="flex items-center justify-between px-5 py-5"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-orbitron font-black text-white text-xs flex-shrink-0"
              style={{ background: meta.gradient, boxShadow: `0 0 18px ${meta.glow}` }}
            >
              GS
            </div>
            <div className="font-orbitron font-bold text-white text-sm leading-tight truncate">
              Gaming<br />
              <span style={{ color: meta.accent }}>Stackly</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* ── User card ── */}
        <div
          className="flex items-center gap-3 px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div
            className="relative w-10 h-10 rounded-full flex items-center justify-center font-orbitron font-black text-white text-sm flex-shrink-0"
            style={{ background: meta.gradient, boxShadow: `0 0 12px ${meta.glow}` }}
          >
            {meta.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-white text-sm truncate">{meta.name}</div>
            <div className="text-[10px] font-orbitron tracking-wider truncate" style={{ color: meta.accent }}>
              {meta.tag}
            </div>
          </div>
          <div className="w-2 h-2 rounded-full bg-[#22c55e] flex-shrink-0"
            style={{ boxShadow: '0 0 6px #22c55e' }} />
        </div>

        {/* ── Navigation ── */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          <p className="text-[9px] font-orbitron tracking-[0.22em] uppercase px-3 mb-3"
            style={{ color: 'rgba(255,255,255,0.25)' }}>
            {role === 'player' ? 'Player' : role === 'team' ? 'Team' : 'Admin'} Menu
          </p>

          {items.map((item) => {
            const active = isActive(item.path)
            const Icon   = item.icon
            return (
              <button
                key={item.path}
                onClick={() => go(item.path)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-left"
                style={
                  active
                    ? {
                        background:  `linear-gradient(90deg, ${meta.accent}18, transparent)`,
                        borderLeft:  `3px solid ${meta.accent}`,
                        color:       '#fff',
                      }
                    : {
                        borderLeft:  '3px solid transparent',
                        color:       'rgba(255,255,255,0.38)',
                      }
                }
                onMouseEnter={(e) => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)' } }}
                onMouseLeave={(e) => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.38)' } }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
                  style={
                    active
                      ? { background: `${meta.accent}22`, boxShadow: `0 0 10px ${meta.glow}` }
                      : { background: 'rgba(255,255,255,0.05)' }
                  }
                >
                  <Icon size={15} />
                </div>
                <span className="font-semibold text-[13px] flex-1 truncate">{item.label}</span>
                {active && <ChevronRight size={13} className="flex-shrink-0" style={{ color: meta.accent }} />}
              </button>
            )
          })}
        </nav>

        {/* ── Bottom: XP + Logout ── */}
        <div
          className="px-5 py-4 space-y-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* XP bar — player only */}
          {meta.xp !== null && (
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>Level {meta.level}</span>
                <span className="text-[10px] font-orbitron" style={{ color: meta.accent }}>{meta.xp}% to Lv.{meta.level + 1}</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${meta.xp}%`,
                    background: `linear-gradient(90deg, ${meta.accent}, #a855f7)`,
                    boxShadow: `0 0 8px ${meta.glow}`,
                  }}
                />
              </div>
            </div>
          )}

          <button
            onClick={() => { navigate('/login'); onClose() }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200"
            style={{ color: 'rgba(255,255,255,0.35)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.08)'; e.currentTarget.style.color = '#E50914' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.35)' }}
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
