import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Database,
  LayoutGrid,
  Rocket,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  Moon,
  Sun,
  CheckCircle2,
  Gauge,
  Bot,
  Layers3,
  Menu,
  ChevronRight,
} from "lucide-react";

type Theme = {
  pageBg: string;
  text: string;
  muted: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  heroBg: string;
  heroGlow: string;
  cardShadow: string;
  btnPrimary: string;
  btnPrimaryText: string;
  btnSecondary: string;
  btnSecondaryText: string;
  pillBg: string;
  pillText: string;
};

export default function Home() {
  const [dark, setDark] = useState(false);

  const theme: Theme = useMemo(
    () =>
      dark
        ? {
            pageBg:
              "radial-gradient(circle at top, rgba(99,102,241,0.18), transparent 28%), linear-gradient(180deg, #050816 0%, #0b1020 45%, #090e1a 100%)",
            text: "#f8fafc",
            muted: "#94a3b8",
            surface: "rgba(15, 23, 42, 0.74)",
            surfaceAlt: "rgba(17, 24, 39, 0.92)",
            border: "rgba(148, 163, 184, 0.16)",
            heroBg:
              "linear-gradient(135deg, rgba(37,99,235,0.22) 0%, rgba(124,58,237,0.24) 45%, rgba(15,23,42,0.04) 100%)",
            heroGlow:
              "radial-gradient(circle at top right, rgba(59,130,246,0.28), transparent 30%), radial-gradient(circle at bottom left, rgba(168,85,247,0.18), transparent 26%)",
            cardShadow: "0 24px 60px rgba(0,0,0,0.28)",
            btnPrimary: "linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%)",
            btnPrimaryText: "#ffffff",
            btnSecondary: "rgba(255,255,255,0.06)",
            btnSecondaryText: "#e2e8f0",
            pillBg: "rgba(255,255,255,0.08)",
            pillText: "#dbeafe",
          }
        : {
            pageBg:
              "radial-gradient(circle at top, rgba(59,130,246,0.18), transparent 28%), linear-gradient(180deg, #f8fbff 0%, #eef2ff 36%, #ffffff 100%)",
            text: "#0f172a",
            muted: "#475569",
            surface: "rgba(255,255,255,0.78)",
            surfaceAlt: "rgba(255,255,255,0.92)",
            border: "rgba(148, 163, 184, 0.24)",
            heroBg:
              "linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(124,58,237,0.12) 45%, rgba(255,255,255,0.08) 100%)",
            heroGlow:
              "radial-gradient(circle at top right, rgba(59,130,246,0.18), transparent 30%), radial-gradient(circle at bottom left, rgba(124,58,237,0.12), transparent 28%)",
            cardShadow: "0 18px 50px rgba(15, 23, 42, 0.08)",
            btnPrimary: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
            btnPrimaryText: "#ffffff",
            btnSecondary: "rgba(255,255,255,0.72)",
            btnSecondaryText: "#0f172a",
            pillBg: "rgba(37,99,235,0.08)",
            pillText: "#1d4ed8",
          },
    [dark]
  );

  return (
    <div style={{ ...page, background: theme.pageBg, color: theme.text }}>
      <nav
        style={{
          ...nav,
          borderBottom: `1px solid ${theme.border}`,
          background: theme.surface,
          backdropFilter: "blur(18px)",
        }}
      >
        <Link to="/" style={brand}>
          <div style={brandIconWrap}>
            <BrainCircuit size={18} />
          </div>
          <span>AI LMS</span>
        </Link>

        <div style={navActions}>
          <Link to="/courses" style={{ ...navLink, color: theme.muted }}>
            Courses
          </Link>
          <Link to="/login" style={{ ...navLink, color: theme.muted }}>
            Login
          </Link>
          <Link
            to="/register"
            style={{
              ...smallPrimaryBtn,
              background: theme.btnPrimary,
              color: theme.btnPrimaryText,
              boxShadow: theme.cardShadow,
            }}
          >
            Start Learning
          </Link>
          <button
            onClick={() => setDark((v) => !v)}
            aria-label="Toggle theme"
            style={{
              ...themeToggle,
              background: theme.btnSecondary,
              color: theme.text,
              border: `1px solid ${theme.border}`,
            }}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>

      <main>
        <section
          style={{
            ...hero,
            background: `${theme.heroGlow}, ${theme.heroBg}`,
            borderBottom: `1px solid ${theme.border}`,
          }}
        >
          <div style={heroCopy}>
            <div
              style={{
                ...eyebrow,
                background: theme.pillBg,
                color: theme.pillText,
                border: `1px solid ${theme.border}`,
              }}
            >
              <Sparkles size={14} /> AI-first developer learning platform
            </div>

            <h1 style={{ ...heroTitle, letterSpacing: "-0.04em" }}>
              Build faster with AI across the full software stack.
            </h1>

            <p style={{ ...heroText, color: theme.muted }}>
              Learn how developers use AI in frontend, backend, DevOps, testing, and system design through a
              structured LMS built for real engineering workflows.
            </p>

            <div style={heroCtas}>
              <Link
                to="/register"
                style={{
                  ...primaryBtn,
                  background: theme.btnPrimary,
                  color: theme.btnPrimaryText,
                  boxShadow: theme.cardShadow,
                }}
              >
                Get Started <ArrowRight size={16} />
              </Link>

              <Link
                to="/courses"
                style={{
                  ...secondaryBtn,
                  background: theme.btnSecondary,
                  color: theme.btnSecondaryText,
                  border: `1px solid ${theme.border}`,
                }}
              >
                Explore Courses
              </Link>
            </div>

            <div style={heroStats}>
              <StatChip icon={<Bot size={16} />} label="AI workflows" />
              <StatChip icon={<Layers3 size={16} />} label="Structured lessons" />
              <StatChip icon={<ShieldCheck size={16} />} label="Production-focused" />
            </div>
          </div>

          <div style={heroVisual}>
            <div
              style={{
                ...glassCard,
                background: theme.surfaceAlt,
                border: `1px solid ${theme.border}`,
                boxShadow: theme.cardShadow,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
                alt="AI development workspace"
                style={heroImage}
              />
              <div style={floatingPanel}>
                <div style={floatingTitle}>
                  <Code2 size={16} />
                  Frontend AI workflow
                </div>
                <div style={floatingMeta}>
                  Prompt → Component → Test → Ship
                </div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ ...section, borderBottom: `1px solid ${theme.border}` }}>
          <SectionHeader
            title="Why AI engineers move faster"
            subtitle="The platform teaches practical, workplace-ready AI usage across the engineering lifecycle."
            theme={theme}
          />

          <div style={grid}>
            <MotionCard theme={theme} icon={<LayoutGrid size={18} />} title="UI generation" text="Generate React interfaces, dashboards, and reusable component systems from prompts." />
            <MotionCard theme={theme} icon={<Workflow size={18} />} title="Developer workflows" text="Use AI to break down tasks, scaffold code, and iterate faster with better structure." />
            <MotionCard theme={theme} icon={<TestTube2 size={18} />} title="Testing acceleration" text="Create unit tests, edge cases, and regression coverage without repetitive manual work." />
            <MotionCard theme={theme} icon={<Gauge size={18} />} title="Performance tuning" text="Spot bottlenecks, improve rendering, and optimize bundles with AI-assisted analysis." />
          </div>
        </section>

        <section style={{ ...section, borderBottom: `1px solid ${theme.border}` }}>
          <SectionHeader
            title="How it works"
            subtitle="A clean learning loop that feels like a real product, not a static course catalog."
            theme={theme}
          />

          <div style={stepsGrid}>
            <StepCard
              theme={theme}
              step="01"
              icon={<Sparkles size={18} />}
              title="Learn the concept"
              text="Study how AI is used in real engineering contexts, not just theory."
            />
            <StepCard
              theme={theme}
              step="02"
              icon={<Code2 size={18} />}
              title="Practice the workflow"
              text="Apply prompts and structures to actual frontend, backend, DevOps, and testing tasks."
            />
            <StepCard
              theme={theme}
              step="03"
              icon={<Rocket size={18} />}
              title="Build with confidence"
              text="Ship better code faster with AI-assisted development habits."
            />
          </div>
        </section>

        <section style={{ ...section, borderBottom: `1px solid ${theme.border}` }}>
          <SectionHeader
            title="Learning tracks"
            subtitle="Each track is a focused course path with practical AI usage."
            theme={theme}
          />

          <div style={courseGrid}>
            <CourseCard
              theme={theme}
              icon={<Code2 size={18} />}
              title="Frontend AI"
              text="Build modern UIs with AI-generated components, design systems, and debugging support."
              link="/courses/frontend-ai"
            />
            <CourseCard
              theme={theme}
              icon={<Database size={18} />}
              title="Backend AI"
              text="Generate APIs, business logic, schemas, and server-side workflows with AI."
              link="/courses/backend-api-ai"
            />
            <CourseCard
              theme={theme}
              icon={<Workflow size={18} />}
              title="DevOps AI"
              text="Automate CI/CD, infrastructure, deployment, and observability with AI tools."
              link="/courses/devops-ai"
            />
            <CourseCard
              theme={theme}
              icon={<TestTube2 size={18} />}
              title="Testing AI"
              text="Create tests, detect issues early, and strengthen quality engineering using AI."
              link="/courses/testing-ai"
            />
            <CourseCard
              theme={theme}
              icon={<BrainCircuit size={18} />}
              title="System Design AI"
              text="Use AI to reason about architecture, scalability, and distributed systems."
              link="/courses/system-design-ai"
            />
          </div>
        </section>

        <section style={{ ...section, borderBottom: `1px solid ${theme.border}` }}>
          <SectionHeader
            title="Trusted by developers building with AI"
            subtitle="Mock credibility strip for the product feel — replace with real metrics later."
            theme={theme}
          />

          <div style={proofBar}>
            <ProofItem theme={theme} title="AI-first curriculum" value="5" />
            <ProofItem theme={theme} title="Dev disciplines covered" value="5" />
            <ProofItem theme={theme} title="Designed for engineers" value="100%" />
            <ProofItem theme={theme} title="Learning path focus" value="Practical" />
          </div>
        </section>

        <section style={ctaSection}>
          <div
            style={{
              ...ctaBox,
              background:
                "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(124,58,237,0.18))",
              border: `1px solid ${theme.border}`,
              boxShadow: theme.cardShadow,
            }}
          >
            <div style={ctaBadge}>
              <ChevronRight size={14} />
              Start learning today
            </div>
            <h2 style={ctaTitle}>Join the AI engineering learning system.</h2>
            <p style={{ ...ctaText, color: theme.muted }}>
              Build real AI development skills across the stack with structured, modern, and practical lessons.
            </p>
            <div style={heroCtas}>
              <Link
                to="/register"
                style={{
                  ...primaryBtn,
                  background: theme.btnPrimary,
                  color: theme.btnPrimaryText,
                  boxShadow: theme.cardShadow,
                }}
              >
                Create Free Account <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                style={{
                  ...secondaryBtn,
                  background: theme.btnSecondary,
                  color: theme.btnSecondaryText,
                  border: `1px solid ${theme.border}`,
                }}
              >
                Login
              </Link>
            </div>
          </div>
        </section>

        <footer style={{ ...footer, color: theme.muted, borderTop: `1px solid ${theme.border}` }}>
          <div style={footerBrand}>
            <BrainCircuit size={18} />
            <span>AI LMS</span>
          </div>
          <p>
            A practical learning platform for developers using AI in frontend, backend, DevOps, testing,
            and system design.
          </p>
        </footer>
      </main>
    </div>
  );
}

function StatChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div style={statChip}>
      {icon}
      <span>{label}</span>
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  theme,
}: {
  title: string;
  subtitle: string;
  theme: Theme;
}) {
  return (
    <div style={sectionHeader}>
      <h2 style={{ ...sectionTitle, color: theme.text }}>{title}</h2>
      <p style={{ ...sectionSubtitle, color: theme.muted }}>{subtitle}</p>
    </div>
  );
}

function MotionCard({
  icon,
  title,
  text,
  theme,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  theme: Theme;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...featureCard,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        boxShadow: hovered ? theme.cardShadow : "none",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      <div style={{ ...featureIcon, background: theme.pillBg, color: theme.pillText }}>
        {icon}
      </div>
      <h3 style={{ ...cardHeading, color: theme.text }}>{title}</h3>
      <p style={{ ...cardBody, color: theme.muted }}>{text}</p>
    </div>
  );
}

function StepCard({
  step,
  icon,
  title,
  text,
  theme,
}: {
  step: string;
  icon: React.ReactNode;
  title: string;
  text: string;
  theme: Theme;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...stepCard,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        boxShadow: hovered ? theme.cardShadow : "none",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      <div style={{ ...stepBadge, background: theme.pillBg, color: theme.pillText }}>
        {step}
      </div>
      <div style={{ ...featureIcon, background: theme.pillBg, color: theme.pillText }}>
        {icon}
      </div>
      <h3 style={{ ...cardHeading, color: theme.text }}>{title}</h3>
      <p style={{ ...cardBody, color: theme.muted }}>{text}</p>
    </div>
  );
}

function CourseCard({
  icon,
  title,
  text,
  link,
  theme,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  link: string;
  theme: Theme;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={link}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...courseCard,
        background: theme.surfaceAlt,
        border: `1px solid ${theme.border}`,
        boxShadow: hovered ? theme.cardShadow : "none",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        color: theme.text,
      }}
    >
      <div style={{ ...featureIcon, background: theme.pillBg, color: theme.pillText }}>
        {icon}
      </div>
      <h3 style={{ ...cardHeading, color: theme.text }}>{title}</h3>
      <p style={{ ...cardBody, color: theme.muted }}>{text}</p>
      <div style={{ ...linkHint, color: theme.pillText }}>
        Open track <ArrowRight size={14} />
      </div>
    </Link>
  );
}

function ProofItem({
  title,
  value,
  theme,
}: {
  title: string;
  value: string;
  theme: Theme;
}) {
  return (
    <div
      style={{
        ...proofItem,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
      }}
    >
      <div style={{ ...proofValue, color: theme.text }}>{value}</div>
      <div style={{ ...proofTitle, color: theme.muted }}>{title}</div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const page: React.CSSProperties = {
  minHeight: "100vh",
  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const nav: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 30,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  padding: "16px 22px",
};

const brand: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  textDecoration: "none",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  color: "inherit",
};

const brandIconWrap: React.CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(124,58,237,0.2))",
  border: "1px solid rgba(148, 163, 184, 0.18)",
};

const navActions: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  flexWrap: "wrap",
  justifyContent: "flex-end",
};

const navLink: React.CSSProperties = {
  textDecoration: "none",
  fontSize: "0.95rem",
  fontWeight: 600,
};

const smallPrimaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "10px 14px",
  borderRadius: "12px",
  textDecoration: "none",
  fontSize: "0.95rem",
  fontWeight: 700,
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
};

const themeToggle: React.CSSProperties = {
  width: 42,
  height: 42,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  cursor: "pointer",
  transition: "transform 180ms ease, box-shadow 180ms ease",
};

const hero: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.05fr) minmax(320px, 0.95fr)",
  alignItems: "center",
  gap: "32px",
  padding: "34px 22px 24px",
  minHeight: "calc(100vh - 76px)",
};

const heroCopy: React.CSSProperties = {
  maxWidth: 720,
};

const eyebrow: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 12px",
  borderRadius: 999,
  fontSize: "0.85rem",
  fontWeight: 700,
  marginBottom: "18px",
};

const heroTitle: React.CSSProperties = {
  fontSize: "clamp(2.6rem, 6vw, 5rem)",
  lineHeight: 0.96,
  margin: 0,
  fontWeight: 900,
};

const heroText: React.CSSProperties = {
  fontSize: "1.1rem",
  lineHeight: 1.75,
  maxWidth: 640,
  marginTop: "18px",
};

const heroCtas: React.CSSProperties = {
  display: "flex",
  gap: "14px",
  flexWrap: "wrap",
  marginTop: "28px",
};

const primaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  padding: "14px 18px",
  borderRadius: "14px",
  textDecoration: "none",
  fontWeight: 800,
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
};

const secondaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  padding: "14px 18px",
  borderRadius: "14px",
  textDecoration: "none",
  fontWeight: 800,
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
};

const heroStats: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
  marginTop: "24px",
};

const statChip: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "10px 14px",
  borderRadius: "999px",
  fontSize: "0.92rem",
  fontWeight: 700,
};

const heroVisual: React.CSSProperties = {
  position: "relative",
  minHeight: 560,
};

const glassCard: React.CSSProperties = {
  position: "relative",
  overflow: "hidden",
  borderRadius: "28px",
  padding: "14px",
  minHeight: 560,
};

const heroImage: React.CSSProperties = {
  width: "100%",
  height: 520,
  objectFit: "cover",
  display: "block",
  borderRadius: "22px",
  filter: "saturate(1.05) contrast(1.05)",
};

const floatingPanel: React.CSSProperties = {
  position: "absolute",
  left: 26,
  right: 26,
  bottom: 26,
  padding: "16px 18px",
  borderRadius: "18px",
  backdropFilter: "blur(18px)",
  background: "rgba(15,23,42,0.52)",
  color: "#fff",
  border: "1px solid rgba(255,255,255,0.12)",
};

const floatingTitle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontWeight: 800,
};

const floatingMeta: React.CSSProperties = {
  marginTop: "8px",
  opacity: 0.9,
  fontSize: "0.95rem",
};

const section: React.CSSProperties = {
  padding: "88px 22px",
  maxWidth: 1200,
  margin: "0 auto",
};

const sectionHeader: React.CSSProperties = {
  marginBottom: "34px",
  textAlign: "center",
};

const sectionTitle: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.7rem, 3vw, 2.5rem)",
  lineHeight: 1.1,
  fontWeight: 900,
  letterSpacing: "-0.03em",
};

const sectionSubtitle: React.CSSProperties = {
  maxWidth: 760,
  margin: "14px auto 0",
  fontSize: "1.02rem",
  lineHeight: 1.75,
};

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "18px",
};

const featureCard: React.CSSProperties = {
  borderRadius: "22px",
  padding: "22px",
  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
};

const featureIcon: React.CSSProperties = {
  width: 42,
  height: 42,
  borderRadius: 14,
  display: "grid",
  placeItems: "center",
  marginBottom: "16px",
};

const cardHeading: React.CSSProperties = {
  margin: 0,
  fontSize: "1.08rem",
  fontWeight: 800,
  letterSpacing: "-0.02em",
};

const cardBody: React.CSSProperties = {
  marginTop: "10px",
  lineHeight: 1.75,
  fontSize: "0.98rem",
};

const stepsGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "18px",
};

const stepCard: React.CSSProperties = {
  borderRadius: "22px",
  padding: "22px",
  transition: "transform 180ms ease, box-shadow 180ms ease",
};

const stepBadge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 58,
  height: 32,
  borderRadius: 999,
  fontWeight: 800,
  fontSize: "0.85rem",
  marginBottom: "14px",
};

const courseGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "18px",
};

const courseCard: React.CSSProperties = {
  borderRadius: "22px",
  padding: "22px",
  textDecoration: "none",
  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
};

const linkHint: React.CSSProperties = {
  marginTop: "16px",
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  fontWeight: 800,
  fontSize: "0.92rem",
};

const proofBar: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "14px",
};

const proofItem: React.CSSProperties = {
  borderRadius: "18px",
  padding: "18px",
};

const proofValue: React.CSSProperties = {
  fontSize: "1.8rem",
  fontWeight: 900,
  lineHeight: 1,
};

const proofTitle: React.CSSProperties = {
  marginTop: "8px",
  fontSize: "0.92rem",
  lineHeight: 1.5,
};

const ctaSection: React.CSSProperties = {
  padding: "90px 22px 110px",
  maxWidth: 1200,
  margin: "0 auto",
};

const ctaBox: React.CSSProperties = {
  borderRadius: "30px",
  textAlign: "center",
  padding: "42px 22px",
};

const ctaBadge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 12px",
  borderRadius: 999,
  fontSize: "0.85rem",
  fontWeight: 800,
  marginBottom: "18px",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  backdropFilter: "blur(12px)",
};

const ctaTitle: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.8rem, 4vw, 3rem)",
  lineHeight: 1.05,
  fontWeight: 900,
  letterSpacing: "-0.03em",
};

const ctaText: React.CSSProperties = {
  maxWidth: 760,
  margin: "14px auto 0",
  fontSize: "1.02rem",
  lineHeight: 1.75,
};

const footer: React.CSSProperties = {
  padding: "30px 22px 44px",
  maxWidth: 1200,
  margin: "0 auto",
  display: "grid",
  gap: "10px",
  textAlign: "center",
};

const footerBrand: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  justifySelf: "center",
  fontWeight: 900,
  letterSpacing: "-0.03em",
};
