import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const ok = await register(email, password, name);
    if (ok) navigate("/dashboard");
    else alert("Invalid data");
  };

  return (
    <div style={page}>
      <div style={card}>

        <h1 style={title}>Create account</h1>
        <p style={subtitle}>Start learning AI-powered development</p>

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
