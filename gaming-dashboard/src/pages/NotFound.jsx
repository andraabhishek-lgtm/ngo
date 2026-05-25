import { useNavigate } from 'react-router-dom'
import { Home, ArrowLeft, Zap } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: '#0B0C10' }}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-15"
          style={{ background: 'radial-gradient(circle, #E50914, transparent 70%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-10"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent 70%)' }} />
        {/* Scanlines */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px)' }} />
      </div>

      <div className="relative text-center max-w-lg">
        {/* Giant 404 */}
        <div className="relative mb-2 select-none">
          <div
            className="font-orbitron font-black leading-none"
            style={{ fontSize: 'clamp(80px, 20vw, 160px)', color: '#E50914', opacity: 0.12 }}
          >
            404
          </div>
          {/* Centered overlay text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#E50914,#b01010)', boxShadow: '0 0 24px rgba(229,9,20,0.4)' }}>
              <Zap size={20} className="text-white" />
            </div>
            <div className="font-orbitron font-black text-white text-2xl tracking-wider">
              PAGE NOT FOUND
            </div>
          </div>
        </div>

        <p
          className="text-[14px] font-semibold font-rajdhani leading-relaxed mb-8"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been removed.<br />
          Head back to your dashboard and keep gaming.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-orbitron font-bold text-[12px] tracking-widest transition-all duration-200 w-full sm:w-auto"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.7)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
          >
            <ArrowLeft size={14} /> Go Back
          </button>

          <button
            onClick={() => navigate('/login')}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-orbitron font-bold text-[12px] tracking-widest text-white transition-all duration-200 w-full sm:w-auto"
            style={{
              background: 'linear-gradient(135deg,#E50914,#b01010)',
              boxShadow: '0 4px 20px rgba(229,9,20,0.4)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 28px rgba(229,9,20,0.65)' }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(229,9,20,0.4)' }}
          >
            <Home size={14} /> Return Home
          </button>
        </div>

        {/* Suggested links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.25)' }}>Try:</span>
          {[
            { label: 'Player Dashboard', path: '/player' },
            { label: 'Team Dashboard',   path: '/team' },
            { label: 'Admin Dashboard',  path: '/admin' },
          ].map((l) => (
            <button
              key={l.path}
              onClick={() => navigate(l.path)}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-all"
              style={{
                background: 'rgba(229,9,20,0.1)',
                border: '1px solid rgba(229,9,20,0.2)',
                color: '#E50914',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.2)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(229,9,20,0.1)' }}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
