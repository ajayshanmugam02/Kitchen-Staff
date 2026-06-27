import React, { useState } from 'react'
import OrderCard from './OrderCard.jsx'
import './KitchenOrders.css'

const COLUMN_META = [
  {
    key: 'new',
    title: 'New Orders',
    summaryLabel: 'NEW ORDERS',
    sub: 'Awaiting start',
    badge: 'Action needed',
    dot: '#F97316',
    iconBg: '#FFF7F0',
    iconColor: '#F97316',
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
  },
  {
    key: 'preparing',
    title: 'Preparing',
    summaryLabel: 'PREPARING',
    sub: 'In the kitchen',
    badge: 'Currently cooking',
    dot: '#F59E0B',
    iconBg: '#FFFBEB',
    iconColor: '#F59E0B',
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
      </svg>
    ),
  },
  {
    key: 'ready',
    title: 'Ready',
    summaryLabel: 'READY',
    sub: 'Awaiting pickup',
    badge: 'Ready for pickup',
    dot: '#3B82F6',
    iconBg: '#EFF6FF',
    iconColor: '#3B82F6',
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    key: 'completed',
    title: 'Completed',
    summaryLabel: 'COMPLETED TODAY',
    sub: 'Served today',
    badge: 'Served & closed',
    dot: '#22C55E',
    iconBg: '#F0FDF4',
    iconColor: '#22C55E',
    Icon: () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
]

const SAMPLE_ORDERS = [
  {
    id: 'ORD-1056',
    type: 'Dine-In',
    createdAt: Date.now(),
    items: [
      { qty: 1, name: 'Veg Thali' },
      { qty: 1, name: 'Butter Naan' },
      { qty: 1, name: 'Sweet Lassi' },
    ],
  },
  {
    id: 'ORD-1055',
    type: 'Take Away',
    createdAt: Date.now(),
    items: [
      { qty: 1, name: 'Margherita Pizza' },
      { qty: 2, name: 'Garlic Bread' },
    ],
  },
]

export default function KitchenOrders() {
  const [columns, setColumns] = useState({
    new: SAMPLE_ORDERS,
    preparing: [],
    ready: [],
    completed: [],
  })

  const move = (orderId, from, to) => {
    setColumns(prev => {
      const order = prev[from].find(o => o.id === orderId)

      if (!order) return prev

      const updatedOrder =
        to === 'completed'
          ? {
              ...order,
              completedAt: Date.now(),
            }
          : order

      return {
        ...prev,
        [from]: prev[from].filter(o => o.id !== orderId),
        [to]: [updatedOrder, ...prev[to]],
      }
    })
  }

  return (
    <div className="ko">
      <div className="ko-summary">
        {COLUMN_META.map(col => (
          <div key={col.key} className="ko-sum-card">
            <span className="ko-sum-label">{col.summaryLabel}</span>

            <div
              className="ko-sum-icon"
              style={{
                background: col.iconBg,
                color: col.iconColor,
              }}
            >
              <col.Icon />
            </div>

            <div className="ko-sum-count">
              {columns[col.key].length}
            </div>

            <div className="ko-sum-sub">
              {col.badge}
            </div>
          </div>
        ))}
      </div>

      <div className="ko-board">
        {COLUMN_META.map(col => (
          <div key={col.key} className="ko-col">

            <div className="ko-col-hd">
              <span
                className="ko-col-dot"
                style={{ background: col.dot }}
              />

              <div className="ko-col-hd-text">
                <span className="ko-col-title">
                  {col.title}
                </span>

                <span className="ko-col-sub">
                  {col.sub}
                </span>
              </div>

              <span className="ko-col-count">
                {columns[col.key].length}
              </span>
            </div>

            <div className="ko-cards">
              {columns[col.key].length === 0 ? (
                <div className="ko-empty">
                  {col.key === 'completed'
                    ? '✓ None yet today'
                    : 'No orders'}
                </div>
              ) : (
                columns[col.key].map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    status={col.key}
                    onStartPreparing={() =>
                      move(order.id, 'new', 'preparing')
                    }
                    onMarkReady={() =>
                      move(order.id, 'preparing', 'ready')
                    }
                    onMarkCompleted={() =>
                      move(order.id, 'ready', 'completed')
                    }
                  />
                ))
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}