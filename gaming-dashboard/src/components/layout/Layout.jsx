import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar  from './TopBar'

/**
 * Root layout — strict no-overlap CSS:
 *   Desktop: sidebar (260px fixed) + main content (flex-1, overflow-y-auto)
 *   Mobile:  full-width content, sidebar rendered as off-canvas drawer
 */
export default function Layout({ role }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    /*
     * h-screen / overflow-hidden on the outer shell prevents the page
     * from growing taller than the viewport.  The inner main element
     * handles its own scroll via overflow-y-auto.
     */
    <div className="h-screen w-screen overflow-hidden flex" style={{ background: '#0B0C10' }}>

      {/* ── Sidebar (260px, fixed on desktop / drawer on mobile) ── */}
      <Sidebar
        role={role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/*
       * ── Right-hand column: TopBar + scrollable content ──
       * min-w-0 prevents the flex child from overflowing its
       * parent when content is wide.
       */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Sticky top bar — does NOT scroll with content */}
        <TopBar
          role={role}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/*
         * Main content area: independently scrollable.
         * overflow-x-hidden prevents horizontal bleed.
         */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
