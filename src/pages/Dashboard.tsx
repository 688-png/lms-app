import { courses } from "../mock/courses";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div style={page}>

      {/* HERO SECTION */}
      <section style={hero}>
        <h1 style={title}>
          AI Learning Command Center
        </h1>

        <p style={subtitle}>
          A structured system for learning AI-driven software development across frontend, backend, DevOps, and system design.
        </p>

        <div style={statsRow}>
          <div style={statCard}>
            <h3>2</h3>
            <p>Active Courses</p>
          </div>

          <div style={statCard}>
            <h3>12</h3>
            <p>Modules</p>
          </div>

          <div style={statCard}>
            <h3>48</h3>
            <p>Lessons</p>
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section style={section}>
        <h2 style={sectionTitle}>Your Learning Paths</h2>

        <div style={grid}>
          {courses.map((c) => (
            <div key={c.id} style={card}>
              <h3 style={cardTitle}>{c.title}</h3>

              <p style={cardText}>{c.description}</p>

              <Link to={`/course/${c.id}`}>
                <button style={btn}>Continue Learning</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* AI WORKFLOW SECTION */}
      <section style={sectionAlt}>
        <h2 style={sectionTitle}>AI Development Workflow</h2>
import CourseProgress from "../components/CourseProgress";

        <div style={workflowBox}>
          <p>
            Define → Prompt → Validate → Refactor  
          </p>

          <p style={{ color: "#6b7280", marginTop: "10px" }}>
            A structured engineering loop for building production-grade systems with AI assistance.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <h2>Keep building your AI engineering skills</h2>
        <p style={{ color: "#6b7280" }}>
          Master real-world development with AI-powered workflows.
        </p>
      </section>

    </div>
  );
}

/* =========================
   STYLES
========================= */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#f8fafc,#eef2ff,#ffffff)",
  padding: "40px 20px",
  fontFamily: "system-ui"
};

const hero = {
  maxWidth: "1100px",
  margin: "0 auto 40px auto",
};

const title = {
  fontSize: "36px",
  fontWeight: "800",
  letterSpacing: "-0.03em"
};

const subtitle = {
  marginTop: "10px",
  color: "#6b7280",
  maxWidth: "700px"
};

const statsRow = {
  display: "flex",
  gap: "12px",
  marginTop: "20px",
  flexWrap: "wrap"
};

const statCard = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: "14px",
  padding: "12px 16px",
  minWidth: "120px"
};

const section = {
  maxWidth: "1100px",
  margin: "40px auto"
};

const sectionAlt = {
  maxWidth: "1100px",
  margin: "40px auto",
  padding: "20px",
  background: "rgba(255,255,255,0.7)",
  borderRadius: "16px"
};

const sectionTitle = {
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
  borderRadius: "16px",
  padding: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.04)"
};

const cardTitle = {
  fontSize: "18px",
  fontWeight: "600"
};

const cardText = {
  color: "#6b7280",
  marginTop: "8px"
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

const workflowBox = {
  background: "white",
  border: "1px solid #e5e7eb",
  padding: "16px",
  borderRadius: "14px"
};

const cta = {
  maxWidth: "1100px",
  margin: "60px auto",
  textAlign: "center"
};
