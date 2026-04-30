import { Link } from "react-router-dom";

export default function BackendAICourse() {
  return (
    <div style={page}>

      {/* HERO */}
      <section style={hero}>
        <h1 style={title}>Backend AI API Generation</h1>

        <p style={subtitle}>
          Learn how AI helps design, generate, and scale backend systems — from APIs to architecture.
        </p>

        <button style={btnPrimary}>Start Learning</button>
      </section>

      {/* AI USE CASES */}
      <section style={section}>
        <h2 style={h2}>AI in Backend Development</h2>

        <div style={grid}>
          {[
            "Generate REST & GraphQL APIs",
            "Auto-create Express/FastAPI routes",
            "Database schema design with AI",
            "Authentication system generation",
            "Microservices architecture planning",
            "Error handling & validation logic"
          ].map((item) => (
            <div key={item} style={card}>{item}</div>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section style={section}>
        <h2 style={h2}>Course Modules</h2>

        <div style={module}>
          <h3>Module 1 — Backend Foundations with AI</h3>
          <p>Understand how AI interprets backend architecture and system design.</p>
        </div>

        <div style={module}>
          <h3>Module 2 — API Generation Workflow</h3>
          <p>Use structured prompts to generate production-ready APIs.</p>
        </div>

        <div style={module}>
          <h3>Module 3 — Scalable Backend Systems</h3>
          <p>Design microservices and distributed systems with AI assistance.</p>
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <h2>Build scalable backend systems with AI</h2>

        <Link to="/dashboard">
          <button style={btnSecondary}>Back to Dashboard</button>
        </Link>
      </section>

    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#f8fafc,#eef2ff,#ffffff)",
  padding: "40px 20px"
};

const hero = {
  maxWidth: "1000px",
  margin: "0 auto 40px auto"
};

const title = {
  fontSize: "34px",
  fontWeight: "800"
};

const subtitle = {
  marginTop: "10px",
  color: "#6b7280",
  maxWidth: "700px"
};

const section = {
  maxWidth: "1000px",
  margin: "40px auto"
};

const h2 = {
  fontSize: "22px",
  marginBottom: "16px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "12px"
};

const card = {
  background: "white",
  border: "1px solid #e5e7eb",
  padding: "14px",
  borderRadius: "14px"
};

const module = {
  background: "white",
  border: "1px solid #e5e7eb",
  padding: "16px",
  borderRadius: "14px",
  marginBottom: "12px"
};

const cta = {
  textAlign: "center",
  marginTop: "60px"
};

const btnPrimary = {
  marginTop: "16px",
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer"
};

const btnSecondary = {
  marginTop: "16px",
  background: "#111827",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer"
};
