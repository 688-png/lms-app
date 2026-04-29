import { Link } from "react-router-dom";

export default function FrontendAICourse() {
  return (
    <div style={page}>

      {/* HERO */}
      <section style={hero}>
        <div style={{ width: '100%', height: '300px', borderRadius: '24px', overflow: 'hidden', marginBottom: '32px' }}>
          <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Hero" />
        </div>
        <h1 style={title}>Frontend AI UI Generation</h1>

        <p style={subtitle}>
          Learn how AI transforms frontend development — from component generation to full UI systems.
        </p>

        <button style={btnPrimary}>
          Start Learning
        </button>
      </section>

      {/* AI USE CASES */}
      <section style={section}>
        <h2 style={h2}>AI in Frontend Development</h2>

        <div style={grid}>
          {[
            "Generate React components from prompts",
            "Convert Figma designs to code",
            "Auto-build UI layouts with AI",
            "Responsive design generation",
            "Tailwind / CSS automation",
            "Design system creation"
          ].map((item) => (
            <div key={item} style={card}>
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section style={section}>
        <h2 style={h2}>Course Modules</h2>

        <div style={module}>
          <h3>Module 1 — AI UI Fundamentals</h3>
          <p>Understand how AI interprets UI structure and design systems.</p>
        </div>

        <div style={module}>
          <h3>Module 2 — Prompt-to-Component Engineering</h3>
          <p>Build reusable UI components using structured prompts.</p>
        </div>

        <div style={module}>
          <h3>Module 3 — Full UI System Generation</h3>
          <p>Generate entire dashboards and SaaS interfaces using AI workflows.</p>
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <h2>Ready to build AI-generated UIs?</h2>

        <Link to="/dashboard">
          <button style={btnSecondary}>Go to Dashboard</button>
        </Link>
      </section>

    </div>
  );
}

/* ================= UI ================= */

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
