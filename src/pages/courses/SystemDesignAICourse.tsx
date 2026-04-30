import { Link } from "react-router-dom";

export default function SystemDesignAICourse() {
  return (
    <div style={page}>

      {/* HERO */}
      <section style={hero}>
        <h1 style={title}>AI System Design Engineering</h1>

        <p style={subtitle}>
          Learn how AI assists in designing scalable systems — from architecture planning to distributed systems and trade-off analysis.
        </p>

        <button style={btnPrimary}>
          Start Learning
        </button>
      </section>

      {/* AI USE CASES */}
      <section style={section}>
        <h2 style={h2}>AI in System Design</h2>

        <div style={grid}>
          {[
            "Generate scalable architecture diagrams",
            "Design microservices systems with AI",
            "Database architecture selection (SQL vs NoSQL)",
            "Load balancing & caching strategy design",
            "Distributed system trade-off analysis",
            "High-level infrastructure planning"
          ].map((item) => (
            <div key={item} style={card}>{item}</div>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section style={section}>
        <h2 style={h2}>Course Modules</h2>

        <div style={module}>
          <h3>Module 1 — System Design Fundamentals</h3>
          <p>Understand how large-scale systems are structured and evaluated.</p>
        </div>

        <div style={module}>
          <h3>Module 2 — AI-Assisted Architecture Design</h3>
          <p>Use AI to generate and refine scalable system architectures.</p>
        </div>

        <div style={module}>
          <h3>Module 3 — Distributed Systems & Scaling</h3>
          <p>Learn how AI helps model high-load, distributed, real-world systems.</p>
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <h2>Think like a senior engineer with AI system design tools</h2>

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
