import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import AuthNavbar from "../components/layout/AuthNavbar";

export default function Register() {
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      setError("");
      if (!name || !email || !password) throw new Error("All fields are required");
      await register(email, password, name);
      navigate("/dashboard");
    } catch (err: unknown) {
      const error = err as { message?: string };
      setError(error.message || "Registration failed");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError("");
      await loginWithGoogle();
      navigate("/dashboard");
    } catch (err: unknown) {
      const error = err as { message?: string };
      setError(error.message || "Google registration failed");
    }
  };

  return (
    <div style={page}>
      <AuthNavbar />
      <div style={card}>

        <h1 style={title}>Create account</h1>
        <p style={subtitle}>Start learning AI-powered development</p>

        {error && (
          <div style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: 16, padding: 12, background: '#fee2e2', borderRadius: 8 }}>
            {error}
          </div>
        )}

        <input
          style={input}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={btn} onClick={handleRegister}>
          Create Account
        </button>

        <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0', gap: 10 }}>
          <div style={{ flex: 1, height: 1, background: '#e5e7eb' }}></div>
          <span style={{ fontSize: '12px', color: '#9ca3af' }}>OR</span>
          <div style={{ flex: 1, height: 1, background: '#e5e7eb' }}></div>
        </div>

        <button 
          style={{ ...btn, background: 'white', color: '#1f2937', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }} 
          onClick={handleGoogleLogin}
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width="18" height="18" alt="Google" />
          Continue with Google
        </button>

        <p style={linkText}>
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

/* ================= UI ================= */

const page = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg,#f8fafc,#eef2ff)"
};

const card = {
  width: "360px",
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)"
};

const title = {
  fontSize: "24px",
  fontWeight: "700"
};

const subtitle = {
  fontSize: "14px",
  color: "#6b7280",
  marginTop: "6px",
  marginBottom: "16px"
};

const input = {
  width: "100%",
  padding: "10px 12px",
  marginTop: "10px",
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  outline: "none"
};

const btn = {
  width: "100%",
  marginTop: "16px",
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

const linkText = {
  marginTop: "12px",
  fontSize: "13px",
  color: "#6b7280"
};
