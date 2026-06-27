import React, { useState, useEffect } from 'react'
import './Topbar.css'

export default function Topbar() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  })

  return (
    <header className="tb">
      <div className="tb-left">
        <span className="tb-eyebrow">KITCHEN DISPLAY SYSTEM</span>
        <span className="tb-title">Live Orders Board</span>
      </div>
      <div className="tb-right">
        <div className="tb-clock">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          {timeStr}
        </div>
        <div className="tb-user">
          <div className="tb-avatar">AK</div>
          <div className="tb-user-info">
            <span className="tb-user-name">Arjun K.</span>
            <span className="tb-user-role">Kitchen Staff</span>
          </div>
        </div>
      </div>
    </header>
  )
}
