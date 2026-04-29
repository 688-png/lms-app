import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Bot,
  Settings,
  LogOut,
  Code2,
  Cloud,
  TestTube,
  Boxes,
  User
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function SidebarLayout() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const itemStyle = (active: boolean): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "10px",
    textDecoration: "none",
    color: active ? "#ffffff" : "#64748b",
    background: active ? "linear-gradient(135deg,#2563eb,#3b82f6)" : "transparent",
    boxShadow: active ? "0 8px 16px rgba(37,99,235,0.15)" : "none",
    transition: "all 0.2s ease",
    fontSize: "14px",
    fontWeight: 500,
    border: "none",
    cursor: "pointer",
    width: "100%",
    textAlign: "left"
  });

  return (
    <div style={layout}>

      {/* SIDEBAR */}
      <aside style={sidebar}>

        {/* BRAND */}
        <div style={brand}>
          <div style={logo}>AI LMS</div>
          <span style={badge}>PRO</span>
        </div>

        {/* PROFILE PREVIEW */}
        {user && (
          <Link to="/profile" style={{ textDecoration: 'none', marginBottom: 20, display: 'block' }}>
            <div style={{ padding: 12, borderRadius: 16, background: 'rgba(37,99,235,0.05)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#3b82f6', color: 'white', overflow: 'hidden' }}>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={user.name} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                 <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
                 <div style={{ fontSize: '0.7rem', color: '#64748b' }}>View Profile</div>
              </div>
            </div>
          </Link>
        )}

        {/* NAV GROUP 1 */}
        <div style={groupTitle}>MAIN</div>

        <Link to="/dashboard" style={itemStyle(isActive("/dashboard"))}>
          <LayoutDashboard size={18} /> Dashboard
        </Link>

        <Link to="/courses" style={itemStyle(isActive("/courses"))}>
          <BookOpen size={18} /> Course Hub
        </Link>

        <Link to="/profile" style={itemStyle(isActive("/profile"))}>
          <User size={18} /> My Profile
        </Link>

        {/* NAV GROUP 2 */}
        <div style={groupTitle}>COURSES</div>

        <Link to="/courses/frontend-ai" style={itemStyle(isActive("/courses/frontend-ai"))}>
          <Code2 size={18} /> Frontend AI
        </Link>

        <Link to="/courses/backend-api-ai" style={itemStyle(isActive("/courses/backend-api-ai"))}>
          <Bot size={18} /> Backend AI
        </Link>

        <Link to="/courses/devops-ai" style={itemStyle(isActive("/courses/devops-ai"))}>
          <Cloud size={18} /> DevOps AI
        </Link>

        <Link to="/courses/testing-ai" style={itemStyle(isActive("/courses/testing-ai"))}>
          <TestTube size={18} /> Testing AI
        </Link>

        <Link to="/courses/system-design-ai" style={itemStyle(isActive("/courses/system-design-ai"))}>
          <Boxes size={18} /> System Design
        </Link>

        {/* BOTTOM */}
        <div style={{ marginTop: "auto" }}>

          <div style={groupTitle}>SYSTEM</div>

          <Link to="/settings" style={itemStyle(isActive("/settings"))}>
            <Settings size={18} /> Settings
          </Link>

          <button style={itemStyle(false)} onClick={() => logout()}>
            <LogOut size={18} /> Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main style={main}>
        <Outlet />
      </main>

    </div>
  );
}

/* ---------------- STYLES ---------------- */

const layout: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  background: "#f8fafc",
  color: "#0f172a"
};

const sidebar: React.CSSProperties = {
  width: "280px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  borderRight: "1px solid rgba(0,0,0,0.08)",
  background: "#ffffff",
  position: "sticky",
  top: 0,
  height: "100vh"
};

const main: React.CSSProperties = {
  flex: 1,
  background: "transparent",
  color: "#0f172a",
  overflowY: "auto"
};

const brand: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "20px"
};

const logo: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "900",
  color: "#0f172a"
};

const badge: React.CSSProperties = {
  fontSize: "10px",
  padding: "4px 8px",
  borderRadius: "20px",
  background: "rgba(37,99,235,0.1)",
  color: "#2563eb",
  fontWeight: 700
};

const groupTitle: React.CSSProperties = {
  fontSize: "11px",
  color: "#64748b",
  marginTop: "15px",
  marginBottom: "5px",
  letterSpacing: "1px"
};
