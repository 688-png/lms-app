import { Link } from "react-router-dom";

export default function CourseHub() {
  return (
    <div style={page}>

      {/* HERO */}
      <section style={hero}>
        <h1 style={title}>AI Engineering Curriculum Hub</h1>

        <p style={subtitle}>
          A structured learning system for mastering AI-assisted software development across the entire SDLC.
        </p>
      </section>

      {/* COURSE GRID */}
      <section style={section}>
        <h2 style={h2}>Core Learning Paths</h2>

        <div style={grid}>

          <div style={card}>
            <h3>Frontend AI UI Generation</h3>
            <p>Build UI systems using AI-driven component generation.</p>
            <Link to="/courses/frontend-ui-generation">
              <button style={btn}>Open Course</button>
            </Link>
          </div>

          <div style={card}>
            <h3>Backend AI API Generation</h3>
            <p>Generate scalable APIs and backend systems with AI.</p>
            <Link to="/courses/backend-api-ai">
              <button style={btn}>Open Course</button>
            </Link>
          </div>

          <div style={card}>
            <h3>DevOps AI Automation</h3>
            <p>Automate CI/CD, deployments, and infrastructure with AI.</p>
            <Link to="/courses/devops-ai">
              <button style={btn}>Open Course</button>
            </Link>
          </div>

          <div style={card}>
            <h3>AI Testing & QA Automation</h3>
            <p>Generate and automate test systems using AI workflows.</p>
            <Link to="/courses/testing-ai">
              <button style={btn}>Open Course</button>
            </Link>
          </div>

          <div style={card}>
            <h3>AI System Design Engineering</h3>
            <p>Design scalable distributed systems with AI assistance.</p>
            <Link to="/courses/system-design-ai">
              <button style={btn}>Open Course</button>
            </Link>
          </div>

        </div>
      </section>

      {/* FOOTER INFO */}
      <section style={footer}>
        <h3>Learning Structure</h3>
        <p>
          Each course is part of a complete AI engineering mastery path.  
          Start anywhere, but follow the progression for best results.
        </p>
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
  maxWidth: "1100px",
  margin: "0 auto 40px auto"
};

const title = {
  fontSize: "36px",
  fontWeight: "800"
};

const subtitle = {
  marginTop: "10px",
  color: "#6b7280",
  maxWidth: "700px"
};

const section = {
  maxWidth: "1100px",
  margin: "40px auto"
};

const h2 = {
  fontSize: "22px",
  marginBottom: "16px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "16px"
};

const card = {
  background: "white",
  border: "1px solid #e5e7eb",
  padding: "16px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.04)"
};

const btn = {
  marginTop: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 14px",
  borderRadius: "10px",
  cursor: "pointer"
};

const footer = {
  maxWidth: "1100px",
  margin: "60px auto",
  padding: "20px",
  background: "white",
  borderRadius: "14px",
  border: "1px solid #e5e7eb"
};
