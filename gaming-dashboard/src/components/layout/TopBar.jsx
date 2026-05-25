import { Bell, Search, Menu, MessageSquare, Trophy } from 'lucide-react'

const ROLE_META = {
  player: { title: 'Player Dashboard', avatar: 'FX', accent: '#E50914', gradient: 'linear-gradient(135deg,#E50914,#b01010)' },
  team:   { title: 'Team Dashboard',   avatar: 'SB', accent: '#a855f7', gradient: 'linear-gradient(135deg,#a855f7,#06b6d4)' },
  admin:  { title: 'Admin Dashboard',  avatar: 'AD', accent: '#f59e0b', gradient: 'linear-gradient(135deg,#f59e0b,#E50914)' },
}

export default function TopBar({ role, onMenuClick }) {
  const meta = ROLE_META[role] || ROLE_META.player

  return (
    <header
      className="h-16 flex items-center px-4 gap-3 flex-shrink-0 sticky top-0 z-30"
      style={{ background: '#0f0f1a', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)' }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
      >
        <Menu size={17} />
      </button>

      {/* Page title */}
      <div className="hidden sm:block font-orbitron font-bold text-white text-[13px] flex-shrink-0 truncate">
        {meta.title}
      </div>

      {/* Search bar */}
      <div
        className="flex-1 max-w-xs hidden md:flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
        onFocus={(e) => { e.currentTarget.style.borderColor = `${meta.accent}50` }}
        onBlur={(e)  => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
      >
        <Search size={13} className="flex-shrink-0" style={{ color: 'rgba(255,255,255,0.28)' }} />
        <input
          type="text"
          placeholder="Search players, games, tournaments…"
          className="flex-1 min-w-0 bg-transparent border-none outline-none text-white text-[13px] font-rajdhani placeholder-white/20"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Live pill */}
      <div
        className="hidden xs:flex items-center gap-1.5 font-orbitron text-[10px] tracking-[0.15em] flex-shrink-0"
        style={{ color: meta.accent }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: meta.accent, boxShadow: `0 0 5px ${meta.accent}` }}
        />
        LIVE
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <IconBtn badge>
          <Bell size={15} />
        </IconBtn>
        <IconBtn>
          <MessageSquare size={15} />
        </IconBtn>
        <IconBtn className="hidden sm:flex">
          <Trophy size={15} />
        </IconBtn>

        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-orbitron font-black text-white text-xs flex-shrink-0 cursor-pointer select-none"
          style={{ background: meta.gradient, border: `2px solid ${meta.accent}50` }}
        >
          {meta.avatar}
        </div>
      </div>
    </header>
  )
}

function IconBtn({ children, badge = false, className = '' }) {
  return (
    <button
      className={`relative w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${className}`}
      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.45)' }}
      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff' }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
    >
      {children}
      {badge && (
        <span
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#E50914]"
          style={{ boxShadow: '0 0 5px #E50914' }}
        />
      )}
    </button>
  )
}
