import React from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import KitchenOrders from './components/KitchenOrders.jsx'
import './App.css'

export default function App() {
  return (
    <div className="shell">
      <Sidebar />
      <div className="shell-right">
        <Topbar />
        <main className="shell-main">
          <KitchenOrders />
        </main>
      </div>
    </div>
  )
}
