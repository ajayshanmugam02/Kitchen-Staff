import { useState } from "react";

const ROLES = [
  {
    id: "billing",
    label: "Billing Staff",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="16" y2="17" />
        <line x1="8" y1="9" x2="10" y2="9" />
      </svg>
    ),
  },
  {
    id: "kitchen",
    label: "Kitchen Staff",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6z" />
        <line x1="6" y1="17" x2="18" y2="17" />
      </svg>
    ),
  },
  {
    id: "admin",
    label: "Admin",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

// ─── SaffronPOS — Login page only ──────────────────────────────────────────
// Calls onLogin(username) when sign-in succeeds. Parent (App.js) decides
// what to render after that (e.g. SaffronKDS dashboard).

export default function SaffronPOS({ onLogin }) {
  const [activeRole, setActiveRole] = useState("billing");
  const [username, setUsername] = useState("rohan.k");
  const [password, setPassword] = useState("12345678");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");

  const handleSignIn = () => {
    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }
    setError("");
    onLogin(username.trim());
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#fdf6f0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      padding: "2rem 1rem",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "700", color: "#1a1a1a", margin: "0 0 6px", letterSpacing: "-0.5px" }}>
          Welcome back
        </h1>
        <p style={{ fontSize: "15px", color: "#8a7e74", margin: "0 0 28px" }}>
          Sign in to your Saffron POS console.
        </p>

        {/* Role Switcher */}
        <div style={{ background: "#f0e8e0", borderRadius: "14px", padding: "6px", display: "flex", gap: "4px", marginBottom: "28px" }}>
          {ROLES.map((role) => {
            const isActive = activeRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setActiveRole(role.id)}
                style={{
                  flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "5px",
                  padding: "10px 8px", border: "none", borderRadius: "10px", cursor: "pointer",
                  background: isActive ? "#ffffff" : "transparent",
                  color: isActive ? "#1a1a1a" : "#9a8e84",
                  fontWeight: isActive ? "600" : "400", fontSize: "12px",
                  transition: "all 0.18s ease",
                  boxShadow: isActive ? "0 1px 4px rgba(0,0,0,0.10)" : "none",
                }}
              >
                <span style={{ color: isActive ? "#F97316" : "#9a8e84" }}>{role.icon}</span>
                {role.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {error && (
            <div style={{ fontSize: "13px", color: "#ef4444", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "10px 14px" }}>
              {error}
            </div>
          )}

          {/* Username */}
          <div>
            <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#1a1a1a", marginBottom: "8px" }}>Username</label>
            <input
              type="text" value={username} onChange={(e) => setUsername(e.target.value)}
              style={{ width: "100%", padding: "13px 16px", border: "1.5px solid #e8ddd5", borderRadius: "12px", fontSize: "15px", color: "#1a1a1a", background: "#ffffff", outline: "none", boxSizing: "border-box", transition: "border-color 0.15s" }}
              onFocus={e => e.target.style.borderColor = "#F97316"}
              onBlur={e => e.target.style.borderColor = "#e8ddd5"}
              onKeyDown={(e) => e.key === "Enter" && handleSignIn()}
            />
          </div>

          {/* Password */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <label style={{ fontSize: "14px", fontWeight: "500", color: "#1a1a1a" }}>Password</label>
              <button style={{ background: "none", border: "none", color: "#F97316", fontSize: "14px", fontWeight: "500", cursor: "pointer", padding: 0 }}>Forgot?</button>
            </div>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", padding: "13px 48px 13px 16px", border: "1.5px solid #e8ddd5", borderRadius: "12px", fontSize: "15px", color: "#1a1a1a", background: "#ffffff", outline: "none", boxSizing: "border-box", transition: "border-color 0.15s" }}
                onFocus={e => e.target.style.borderColor = "#F97316"}
                onBlur={e => e.target.style.borderColor = "#e8ddd5"}
                onKeyDown={(e) => e.key === "Enter" && handleSignIn()}
              />
              <button onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9a8e84", display: "flex", alignItems: "center", padding: 0 }}>
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div onClick={() => setRememberMe(!rememberMe)} style={{ width: "20px", height: "20px", borderRadius: "5px", background: rememberMe ? "#3b82f6" : "#ffffff", border: rememberMe ? "none" : "1.5px solid #c9c0b8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }}>
              {rememberMe && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
            <span style={{ fontSize: "14px", color: "#5a4e45", cursor: "pointer" }} onClick={() => setRememberMe(!rememberMe)}>Remember me on this device</span>
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSignIn}
            style={{ width: "100%", padding: "16px", background: "#F97316", color: "#ffffff", border: "none", borderRadius: "14px", fontSize: "16px", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "4px", transition: "background 0.15s" }}
          >
            Sign in to console
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <p style={{ textAlign: "center", fontSize: "13px", color: "#9a8e84", margin: "4px 0 0" }}>
            Trouble signing in? Contact your floor manager or{" "}
            <span style={{ color: "#F97316", cursor: "pointer", fontWeight: "500" }}>request access</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
