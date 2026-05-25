import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Zap } from 'lucide-react'

const ROLES = ['player', 'team', 'admin']

const roleAccents = {
  player: { from: '#E50914', to: '#b01010', label: 'Diamond II Player', shadow: 'rgba(229,9,20,0.4)' },
  team:   { from: '#a855f7', to: '#7c3aed', label: 'Team Manager',      shadow: 'rgba(168,85,247,0.4)' },
  admin:  { from: '#f59e0b', to: '#d97706', label: 'Administrator',      shadow: 'rgba(245,158,11,0.4)' },
}

export default function LoginPage() {
  const [role, setRole] = useState('player')
  const [showPwd, setShowPwd] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const navigate = useNavigate()
  const accent = roleAccents[role]

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(`/${role}`)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: '#0D0E12' }}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div
          className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
          style={{ background: `radial-gradient(circle, ${accent.from}, transparent 70%)`, transition: 'background 0.5s' }}
        />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-10"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }}
        />
        {/* Scanline grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px)' }}
        />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center font-orbitron font-black text-white text-sm"
            style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`, boxShadow: `0 0 24px ${accent.shadow}`, transition: 'all 0.4s' }}
          >
            GS
          </div>
          <div className="font-orbitron font-bold text-white text-lg leading-tight">
            Gaming<br />
            <span style={{ color: accent.from, transition: 'color 0.4s' }}>Stackly</span>
          </div>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-8 border"
          style={{
            background: '#12121e',
            borderColor: 'rgba(255,255,255,0.09)',
            boxShadow: `0 0 60px ${accent.shadow.replace('0.4', '0.07')}`,
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-orbitron font-black text-[26px] text-white mb-2 tracking-tight">
              Welcome{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg, #a855f7, #E50914)' }}
              >
                Back
              </span>
            </h1>
            <p className="text-white/40 text-sm font-rajdhani font-semibold tracking-wide">
              Sign in to your Gaming Stackly account
            </p>
          </div>

          {/* Role Tabs */}
          <div className="flex bg-white/4 rounded-xl p-1 mb-7 border border-white/[0.07]">
            {ROLES.map((r) => {
              const isActive = r === role
              const a = roleAccents[r]
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className="flex-1 py-2.5 rounded-lg text-[11px] font-orbitron font-bold tracking-[0.15em] uppercase transition-all duration-300"
                  style={
                    isActive
                      ? {
                          background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                          color: '#fff',
                          boxShadow: `0 2px 14px ${a.shadow}`,
                        }
                      : { color: 'rgba(255,255,255,0.35)' }
                  }
                >
                  {r}
                </button>
              )
            })}
          </div>

          {/* Active role badge */}
          <div className="flex items-center gap-2 mb-6 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <Zap size={13} style={{ color: accent.from }} />
            <span className="text-xs font-semibold" style={{ color: accent.from }}>
              Signing in as: {accent.label}
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-[10px] font-orbitron font-bold tracking-[0.15em] uppercase mb-2"
                style={{ color: 'rgba(255,255,255,0.45)' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-xl px-4 py-3 text-white text-sm font-rajdhani font-semibold placeholder-white/20 outline-none transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.09)',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = `${accent.from}60`
                  e.target.style.boxShadow = `0 0 0 3px ${accent.shadow.replace('0.4', '0.12')}`
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255,255,255,0.09)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[10px] font-orbitron font-bold tracking-[0.15em] uppercase mb-2"
                style={{ color: 'rgba(255,255,255,0.45)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl px-4 py-3 pr-12 text-white text-sm font-rajdhani font-semibold placeholder-white/20 outline-none transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.09)',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = `${accent.from}60`
                    e.target.style.boxShadow = `0 0 0 3px ${accent.shadow.replace('0.4', '0.12')}`
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.09)'
                    e.target.style.boxShadow = 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <div
                  className="relative w-4 h-4 rounded border transition-all duration-200 flex-shrink-0"
                  style={{
                    background: remember ? accent.from : 'rgba(255,255,255,0.06)',
                    borderColor: remember ? accent.from : 'rgba(255,255,255,0.18)',
                  }}
                  onClick={() => setRemember(!remember)}
                >
                  {remember && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-[9px] font-bold">✓</span>
                  )}
                </div>
                <span className="text-xs text-white/40 font-rajdhani font-semibold group-hover:text-white/70 transition-colors">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                className="text-xs font-rajdhani font-bold hover:underline transition-colors"
                style={{ color: accent.from }}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full mt-1 py-3.5 text-white font-orbitron font-bold text-[13px] tracking-[0.15em] uppercase rounded-xl transition-all duration-200 active:scale-[0.98]"
              style={{
                background: `linear-gradient(135deg, ${accent.from}, ${accent.to})`,
                boxShadow: `0 4px 22px ${accent.shadow}`,
              }}
              onMouseEnter={(e) => { e.target.style.boxShadow = `0 6px 30px ${accent.shadow.replace('0.4', '0.65')}` }}
              onMouseLeave={(e) => { e.target.style.boxShadow = `0 4px 22px ${accent.shadow}` }}
            >
              Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-white/25 font-rajdhani">
              Don&apos;t have an account?{' '}
              <span
                className="font-semibold cursor-pointer hover:underline transition-colors"
                style={{ color: accent.from }}
              >
                Create Account
              </span>
            </p>
          </div>
        </div>

        {/* Version tag */}
        <p className="text-center text-[10px] text-white/15 mt-5 font-orbitron tracking-wider">
          GAMING STACKLY v2.0 · SECURE LOGIN
        </p>
      </div>
    </div>
  )
}
