import React from 'react'
import './Sidebar.css'

/* SVG icons inline to avoid any dependency */
const IconGrid = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
    <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
  </svg>
)
const IconClock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)
const IconSettings = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
)

const NAV = [
  { id: 'kitchen',  label: 'Kitchen Orders', Icon: IconGrid },
  { id: 'history',  label: 'Order History',  Icon: IconClock },
  { id: 'settings', label: 'Settings',       Icon: IconSettings },
]

export default function Sidebar() {
  return (
    <aside className="sb">
      {/* Brand */}
      <div className="sb-brand">
        <div className="sb-logo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M12 3a5 5 0 0 0-5 5c0 .34.04.68.1 1H5a2 2 0 0 0-2 2v1h18v-1a2 2 0 0 0-2-2h-2.1c.06-.32.1-.66.1-1a5 5 0 0 0-5-5z"/>
            <rect x="3" y="13" width="18" height="2" rx="1"/>
            <path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2H5z"/>
          </svg>
        </div>
        <div>
          <div className="sb-brand-name">Saffron KDS</div>
          <div className="sb-brand-sub">Kitchen Display</div>
        </div>
      </div>

      {/* Workspace label */}
      <div className="sb-section-label">WORKSPACE</div>

      {/* Nav — Kitchen Orders is always active */}
      <nav className="sb-nav">
        {NAV.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`sb-item ${id === 'kitchen' ? 'sb-item--on' : ''}`}
          >
            <span className="sb-item-icon"><Icon /></span>
            <span className="sb-item-label">{label}</span>
            {id === 'kitchen' && <span className="sb-item-dot" />}
          </button>
        ))}
      </nav>
    </aside>
  )
}
