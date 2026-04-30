import { Link } from "react-router-dom";

export default function DevOpsAICourse() {
  return (
    <div style={page}>

      {/* HERO */}
      <section style={hero}>
        <h1 style={title}>DevOps AI Automation</h1>

        <p style={subtitle}>
          Learn how AI transforms DevOps — from CI/CD pipelines to cloud infrastructure automation and monitoring systems.
        </p>

        <button style={btnPrimary}>
          Start Learning
        </button>
      </section>

      {/* AI USE CASES */}
      <section style={section}>
        <h2 style={h2}>AI in DevOps Engineering</h2>

        <div style={grid}>
          {[
            "Auto-generate CI/CD pipelines (GitHub Actions, GitLab CI)",
            "Infrastructure as Code generation (Terraform, Pulumi)",
            "Cloud deployment automation (AWS, Azure, GCP)",
            "Container orchestration (Docker & Kubernetes)",
            "Monitoring & alerting system design",
            "Incident detection and resolution automation"
          ].map((item) => (
            <div key={item} style={card}>{item}</div>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section style={section}>
        <h2 style={h2}>Course Modules</h2>

        <div style={module}>
          <h3>Module 1 — DevOps Foundations with AI</h3>
          <p>Understand how AI interprets infrastructure and deployment pipelines.</p>
        </div>

        <div style={module}>
          <h3>Module 2 — CI/CD Automation Engineering</h3>
          <p>Build and generate automated pipelines using structured AI prompts.</p>
        </div>

        <div style={module}>
          <h3>Module 3 — Cloud & Infrastructure Scaling</h3>
          <p>Design scalable cloud systems with AI-assisted architecture planning.</p>
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <h2>Automate infrastructure with AI-driven DevOps</h2>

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
