import { Link } from "react-router-dom";

export default function AuthNavbar() {
  return (
    <nav style={navStyle}>
      <Link to="/" style={logoLink}>
        <span style={logoText}>NextGen LMS</span>
      </Link>
      
      <div style={navLinks}>
        <Link to="/" style={navLink}>Home</Link>
        <Link to="/courses" style={navLink}>All Courses</Link>
      </div>
    </nav>
  );
}

const navStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  height: '72px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 40px',
  background: 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(12px)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
  zIndex: 1000
};

const logoLink: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  textDecoration: 'none',
  color: '#0f172a'
};

const logoText: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 900,
  letterSpacing: '-0.03em'
};

const navLinks: React.CSSProperties = {
  display: 'flex',
  gap: 24
};

const navLink: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: 600,
  color: '#64748b',
  textDecoration: 'none',
  transition: 'color 0.2s ease'
};
