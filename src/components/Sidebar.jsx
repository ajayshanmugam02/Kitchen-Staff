import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const IconGrid = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const IconClock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
    <path
      d="M12 7V12L15 14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const IconSettings = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
    <path
      d="M19.4 15A1.65 1.65 0 0 0 20 13.5
      A1.65 1.65 0 0 0 18.8 12
      A1.65 1.65 0 0 0 20 10.5
      A1.65 1.65 0 0 0 19.4 9
      L17.5 7.1
      A1.65 1.65 0 0 0 16 6.5
      A1.65 1.65 0 0 0 14.5 5
      A1.65 1.65 0 0 0 13 3.8
      H11
      A1.65 1.65 0 0 0 9.5 5
      A1.65 1.65 0 0 0 8 6.5
      A1.65 1.65 0 0 0 6.5 7.1
      L4.6 9
      A1.65 1.65 0 0 0 4 10.5
      A1.65 1.65 0 0 0 5.2 12
      A1.65 1.65 0 0 0 4 13.5
      A1.65 1.65 0 0 0 4.6 15
      L6.5 16.9
      A1.65 1.65 0 0 0 8 17.5
      A1.65 1.65 0 0 0 9.5 19
      A1.65 1.65 0 0 0 11 20.2
      H13
      A1.65 1.65 0 0 0 14.5 19
      A1.65 1.65 0 0 0 16 17.5
      A1.65 1.65 0 0 0 17.5 16.9
      Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export default function Sidebar({ onLogout }) {
  return (
    <aside className="sb">
      <div className="sb-brand">
        <div className="sb-logo">S</div>

        <div>
          <div className="sb-brand-name">
            Saffron KDS
          </div>

          <div className="sb-brand-sub">
            Kitchen Display
          </div>
        </div>
      </div>

      <div className="sb-section-label">
        WORKSPACE
      </div>

      <nav className="sb-nav">

        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `sb-item ${isActive ? "sb-item--on" : ""}`
          }
        >
          <span className="sb-item-icon">
            <IconGrid />
          </span>

          <span className="sb-item-label">
            Kitchen Orders
          </span>
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            `sb-item ${isActive ? "sb-item--on" : ""}`
          }
        >
          <span className="sb-item-icon">
            <IconClock />
          </span>

          <span className="sb-item-label">
            Order History
          </span>
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sb-item ${isActive ? "sb-item--on" : ""}`
          }
        >
          <span className="sb-item-icon">
            <IconSettings />
          </span>

          <span className="sb-item-label">
            Settings
          </span>
        </NavLink>

      </nav>

      <div className="sb-bottom">
        <button
          className="sb-logout"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}