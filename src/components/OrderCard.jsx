import React, { useState, useEffect } from 'react'
import './OrderCard.css'

function Timer({ createdAt, completedAt }) {
  const getElapsed = () => {
    const endTime = completedAt || Date.now()
    return Math.floor((endTime - createdAt) / 1000)
  }

  const [secs, setSecs] = useState(getElapsed())

  useEffect(() => {
    if (completedAt) return

    const t = setInterval(() => {
      setSecs(getElapsed())
    }, 1000)

    return () => clearInterval(t)
  }, [createdAt, completedAt])

  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  const late = secs >= 15 * 60

  return (
    <span className={`oc-timer ${late ? 'oc-timer--late' : ''}`}>
      <svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>

      {mm}:{ss}
    </span>
  )
}

const DineInIcon = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

const TakeAwayIcon = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)

export default function OrderCard({
  order,
  status,
  onStartPreparing,
  onMarkReady,
  onMarkCompleted,
}) {
  const {
    id,
    type,
    items,
    createdAt,
    completedAt,
  } = order

  const isDine = type === 'Dine-In'

  return (
    <div className={`oc ${status === 'completed' ? 'oc--done' : ''}`}>

      <div className="oc-head">
        <span className="oc-id">#{id}</span>

        <Timer
          createdAt={createdAt}
          completedAt={completedAt}
        />
      </div>

      <div className="oc-meta">
        <span className="oc-type-icon">
          {isDine ? <DineInIcon /> : <TakeAwayIcon />}
        </span>

        <span className="oc-type-text">
          {isDine ? 'Dine-In' : 'Take Away'}
        </span>
      </div>

      <div className="oc-item-count">
        {items.length} ITEM{items.length !== 1 ? 'S' : ''}
      </div>

      <div className="oc-items">
        {items.map((item, i) => (
          <div key={i} className="oc-item">
            <span className="oc-qty">
              {item.qty}x
            </span>

            <span className="oc-name">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      <div className="oc-action">
        {status === 'new' && (
          <button
            className="oc-btn"
            onClick={onStartPreparing}
          >
            Start Preparing

            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}

        {status === 'preparing' && (
          <button
            className="oc-btn"
            onClick={onMarkReady}
          >
            Mark Ready

            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}

        {status === 'ready' && (
          <button
            className="oc-btn"
            onClick={onMarkCompleted}
          >
            Mark Completed

            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}

        {status === 'completed' && (
          <div className="oc-done-badge">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>

            Completed
          </div>
        )}
      </div>
    </div>
  )
}