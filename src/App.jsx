import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import KitchenOrders from "./components/KitchenOrders";

import SaffronPOS from "./SaffronPOS";
import Settings from "./settings";
import OrderHistory from "./pages/OrderHistory";

import "./App.css";

function DashboardLayout({ children, onLogout }) {
  return (
    <div className="shell">
      <Sidebar onLogout={onLogout} />

      <div className="shell-right">
        <Topbar />

        <main className="shell-main">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  // Show Login Page
  if (!user) {
    return (
      <SaffronPOS
        onLogin={(username) => setUser(username)}
      />
    );
  }

  return (
    <Routes>

      {/* Redirect root to Orders */}
      <Route
        path="/"
        element={<Navigate to="/orders" replace />}
      />

      {/* Orders */}
      <Route
        path="/orders"
        element={
          <DashboardLayout
            onLogout={() => setUser(null)}
          >
            <KitchenOrders />
          </DashboardLayout>
        }
      />

      {/* Order History */}
      <Route
        path="/history"
        element={
          <DashboardLayout
            onLogout={() => setUser(null)}
          >
            <OrderHistory />
          </DashboardLayout>
        }
      />

      {/* Settings */}
      <Route
        path="/settings"
        element={
          <DashboardLayout
            onLogout={() => setUser(null)}
          >
            <Settings />
          </DashboardLayout>
        }
      />

      {/* Invalid routes */}
      <Route
        path="*"
        element={<Navigate to="/orders" replace />}
      />

    </Routes>
  );
}