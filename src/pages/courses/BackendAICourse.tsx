import { useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= DESIGN SYSTEM ================= */

const COLORS = {
  bg: "#f8fafc",
  text: "#0f172a",
  muted: "#64748b",
  primary: "#2563eb",
  secondary: "#7c3aed",
};

const S = (n: number) => n * 8;

const SHADOW = "0 10px 35px rgba(2,6,23,0.07)";
const BORDER = "1px solid rgba(15,23,42,0.06)";
const RADIUS = 20;

/* ================= ASSETS ================= */

const IMG = {
  hero:
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
  api:
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
  db:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  auth:
    "https://images.unsplash.com/photo-1555949963-1e7f1c8f6b1b",
  ai:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995",
};

/* ================= UI PRIMITIVES ================= */

const Button = memo(({ children, onClick, variant = "primary" }: any) => {
  const primary = variant === "primary";

  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        padding: "12px 18px",
        borderRadius: 14,
        border: primary ? "none" : BORDER,
        background: primary ? COLORS.primary : "#fff",
        color: primary ? "#fff" : COLORS.text,
        fontWeight: 600,
        cursor: "pointer",
        boxShadow: primary ? SHADOW : "none",
      }}
    >
      {children}
    </motion.button>
  );
});

const Card = ({ children }: any) => (
  <motion.div
    whileHover={{ y: -6 }}
    transition={{ type: "spring", stiffness: 220 }}
    style={{
      background: "rgba(255,255,255,0.75)",
      backdropFilter: "blur(12px)",
      borderRadius: RADIUS,
      border: BORDER,
      boxShadow: SHADOW,
      padding: S(3),
    }}
  >
    {children}
  </motion.div>
);

/* ================= COMPONENTS ================= */

const ConceptCard = ({ title, desc, img }: any) => (
  <Card>
    <div
      style={{
        height: 130,
        borderRadius: 14,
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
    <h3 style={{ marginTop: S(2) }}>{title}</h3>
    <p style={{ color: COLORS.muted }}>{desc}</p>
  </Card>
);

const ToolItem = ({ name, url, desc }: any) => (
  <motion.a
    href={url}
    target="_blank"
    whileHover={{ scale: 1.02 }}
    style={{
      display: "flex",
      gap: 12,
      padding: S(2),
      borderRadius: RADIUS,
      border: BORDER,
      background: "#fff",
      textDecoration: "none",
      color: "inherit",
      boxShadow: SHADOW,
    }}
  >
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 12,
        background:
          "linear-gradient(135deg, rgba(37,99,235,0.2), rgba(124,58,237,0.2))",
      }}
    />
    <div>
      <strong>{name}</strong>
      <div style={{ fontSize: 13, color: COLORS.muted }}>{desc}</div>
    </div>
  </motion.a>
);

const CaseStudy = ({ title, problem, solution, outcome }: any) => (
  <div style={{ padding: S(3), borderBottom: BORDER }}>
    <h3>{title}</h3>
    <p><b>Problem:</b> {problem}</p>
    <p><b>AI:</b> {solution}</p>
    <p style={{ color: COLORS.primary }}><b>Outcome:</b> {outcome}</p>
  </div>
);

/* ================= ARCHITECTURE ================= */

const nodes = ["Frontend", "API", "Logic", "Database", "External"];

const Node = ({ label, active, onClick }: any) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    onClick={onClick}
    style={{
      padding: "10px 14px",
      borderRadius: 12,
      cursor: "pointer",
      background: active ? COLORS.primary : "#fff",
      color: active ? "#fff" : COLORS.text,
      border: BORDER,
      boxShadow: active ? SHADOW : "none",
    }}
  >
    {label}
  </motion.div>
);

/* ================= PAGE ================= */

export default function BackendAICourse() {
  const [active, setActive] = useState("API");
  const [copied, setCopied] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(
      "Generate a REST API with JWT auth, PostgreSQL schema, validation, and error handling"
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ background: COLORS.bg, color: COLORS.text }}>

      {/* NAVBAR */}
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(14px)",
          borderBottom: BORDER,
          padding: S(2),
          display: "flex",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <strong>Backend AI</strong>
        <a href="/dashboard">Dashboard</a>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: S(4) }}>

        {/* HERO */}
        <section style={{ textAlign: "center", position: "relative", padding: S(10) }}>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${IMG.hero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(55px)",
              opacity: 0.18,
              transform: "scale(1.1)",
            }}
          />

          <h1 style={{ fontSize: 54, fontWeight: 800 }}>
            Backend AI Engineering
          </h1>

          <p style={{ maxWidth: 650, margin: "auto", color: COLORS.muted }}>
            Design APIs, databases, and scalable systems using AI-assisted workflows
          </p>

          <div style={{ marginTop: 24 }}>
            <Button onClick={() => setEnrolled(true)}>
              {enrolled ? "Enrolled" : "Start Learning"}
            </Button>
          </div>
        </section>

        {/* CORE */}
        <section>
          <h2>Core Concepts</h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
            <ConceptCard title="AI API Generation" desc="Auto backend APIs" img={IMG.api} />
            <ConceptCard title="Database Design" desc="Schema optimization" img={IMG.db} />
            <ConceptCard title="Authentication Systems" desc="Secure JWT & OAuth" img={IMG.auth} />
            <ConceptCard title="AI Automation" desc="Smart workflows" img={IMG.ai} />
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section style={{ marginTop: S(6) }}>
          <h2>System Architecture</h2>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {nodes.map((n) => (
              <Node
                key={n}
                label={n}
                active={active === n}
                onClick={() => setActive(n)}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ marginTop: 12 }}
            >
              Active Layer: {active}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* TOOLS */}
        <section style={{ marginTop: S(6) }}>
          <h2>AI Tools</h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
            <ToolItem name="GitHub Copilot" url="https://github.com/features/copilot" desc="AI coding assistant" />
            <ToolItem name="ChatGPT API" url="https://platform.openai.com" desc="LLM backend engine" />
            <ToolItem name="Prisma" url="https://prisma.io" desc="Database ORM" />
            <ToolItem name="Postman" url="https://postman.com" desc="API testing" />
            <ToolItem name="Supabase" url="https://supabase.com" desc="Backend platform" />
          </div>
        </section>

        {/* PROMPT LAB */}
        <section style={{ marginTop: S(6) }}>
          <h2>Prompt Lab</h2>

          <div style={{ background: "#fff", padding: S(3), borderRadius: RADIUS, border: BORDER, boxShadow: SHADOW }}>
            <div
              style={{
                background: "#0f172a",
                color: "#fff",
                padding: 16,
                borderRadius: 12,
                fontFamily: "monospace",
              }}
            >
              Generate REST API with JWT auth, PostgreSQL schema...
            </div>

            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <Button onClick={copyPrompt}>
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button variant="secondary">Generate</Button>
            </div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section style={{ marginTop: S(6) }}>
          <h2>Real-World Use Cases</h2>

          <div style={{ background: "#fff", borderRadius: RADIUS, border: BORDER, boxShadow: SHADOW }}>
            <CaseStudy
              title="Multi-tenant SaaS"
              problem="Tenant isolation"
              solution="AI schema generation"
              outcome="60% faster builds"
            />
            <CaseStudy
              title="Payments System"
              problem="Secure transactions"
              solution="AI validation logic"
              outcome="Reduced errors by 40%"
            />
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            marginTop: S(8),
            padding: S(6),
            borderRadius: RADIUS,
            background: "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <h2>Build production-grade backend systems with AI</h2>
          <div style={{ marginTop: 16 }}>
            <Button>Join Course</Button>
          </div>
        </section>

      </div>
    </div>
  );
}
