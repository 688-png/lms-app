import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Rocket,
} from "lucide-react";

import { useProgress } from "../context/ProgressContext";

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

const tabs = ["Core Concepts", "Expert Workflows", "Practice Labs"] as const;

export default function Home() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Core Concepts");
  
  const theme: Theme = {
            pageBg: "radial-gradient(circle at top, rgba(59, 130, 246, 0.1) 0%, #f8fafc 35%, #ffffff 100%)",
            text: "#0f172a",
            muted: "#64748b",
            surface: "rgba(255, 255, 255, 0.8)",
            surfaceAlt: "rgba(15, 23, 42, 0.02)",
            border: "rgba(15, 23, 42, 0.08)",
            heroBg: "transparent",
            heroGlow: "radial-gradient(60% 60% at 50% 0%, rgba(59, 130, 246, 0.05) 0%, transparent 100%)",
            cardShadow: "0 10px 30px rgba(0,0,0,0.05)",
            btnPrimary: "#0f172a",
            btnPrimaryText: "#ffffff",
            btnSecondary: "#ffffff",
            btnSecondaryText: "#0f172a",
            pillBg: "rgba(37, 99, 235, 0.05)",
            pillText: "#2563eb",
          };

  return (
    <div style={{ ...page, background: theme.pageBg, color: theme.text }}>
      {/* NAVBAR */}
      <nav style={{ ...nav, borderBottom: `1px solid ${theme.border}`, background: theme.surface, backdropFilter: "blur(20px)" }}>
        <div style={brand}>
  <div style={{ ...brandIconWrap, background: theme.btnPrimary }}>
  </div>
  <span style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.04em' }}>AI LMS</span>
</div>

        <div style={navActions}>
  <Link to="/courses" style={{ ...navLink, color: theme.text }}>Catalog</Link>
  <Link to="/dashboard" style={{ ...navLink, color: theme.text }}>Dashboard</Link>
  <Link to="/login" style={{ ...navLink, color: theme.text }}>Login</Link>
  <Link
    to="/register"
    style={{
      ...smallPrimaryBtn,
      background: theme.btnPrimary,
      color: theme.btnPrimaryText,
    }}
  >
    Start Learning
  </Link>
</div>
      </nav>

      <main>
        {/* HERO */}
        <section style={{ ...hero, background: theme.heroGlow }}>
          <div style={heroContentCenter}>
            <div style={{ ...eyebrow, background: theme.pillBg, color: theme.pillText, border: `1px solid ${theme.border}` }}>
  The Future of Engineering Education
</div>
            <h1 style={{ ...heroTitleBig, color: theme.text }}>
              Master AI-Powered <span style={{ background: 'linear-gradient(to right, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Developer Workflows</span>
            </h1>
            <p style={{ ...heroLead, color: theme.muted }}>
              Production-grade training for software engineers. Learn to integrate AI across Frontend, Backend, DevOps, and System Design.
            </p>
            <div style={{ ...heroCtas, justifyContent: 'center' }}>
              <Link to="/register" style={{ ...primaryBtnLarge, background: theme.btnPrimary, color: theme.btnPrimaryText }}>
                Begin the Journey <ArrowRight size={20} />
              </Link>
              <Link to="/courses" style={{ ...secondaryBtnLarge, border: `1px solid ${theme.border}`, color: theme.text, background: theme.surfaceAlt }}>
                Explore Tracks
              </Link>
            </div>
          </div>
        </section>

        {/* TRUSTED BY / PROOF */}
        <section style={proofSection}>
          <div style={{ ...brandGrid, opacity: 0.5 }}>
            <ProofItem theme={theme} title="Modules" value="24+" />
            <ProofItem theme={theme} title="Expert Prompts" value="150+" />
            <ProofItem theme={theme} title="Success Rate" value="98%" />
            <ProofItem theme={theme} title="AI Tools" value="12+" />
          </div>
        </section>

        {/* CORE LEARNING TRACKS */}
        <section style={{ ...sectionPadding }}>
          <SectionHeader
            title="Professional Engineering Tracks"
            subtitle="Deep-dive into every stage of the software development lifecycle, enhanced by AI."
            theme={theme}
          />
          <div style={courseGridInteractive}>
            <CourseCardInteractive
              id="frontend-ai"
              theme={theme}
              image="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=300&h=200&q=80"
              title="Frontend & UI Generation"
              description="From v0 to production. Master AI-driven component architecture and design-to-code flows."
              link="/courses/frontend-ai"
            />
            <CourseCardInteractive
              id="backend-ai"
              theme={theme}
              image="https://images.unsplash.com/photo-1623289098608-21894d033821?auto=format&fit=crop&w=300&h=200&q=80"
              title="Backend & API Synthesis"
              description="Generate schemas, business logic, and scalable APIs using advanced prompting systems."
              link="/courses/backend-api-ai"
            />
            <CourseCardInteractive
              id="devops-ai"
              theme={theme}
              image="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=300&h=200&q=80"
              title="DevOps & Deployment"
              description="CI/CD automation, Infrastructure as Code, and observability with AI orchestration."
              link="/courses/devops-ai"
            />
            <CourseCardInteractive
              id="testing-ai"
              theme={theme}
              image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=300&h=200&q=80"
              title="Testing & Quality Engineering"
              description="Automate full-stack test coverage and edge-case detection with zero manual effort."
              link="/courses/testing-ai"
            />
            <CourseCardInteractive
              id="system-design-ai"
              theme={theme}
              image="https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=300&h=200&q=80"
              title="AI System Design"
              description="Architecture reasoning, scalability modeling, and distributed logic with AI assistance."
              link="/courses/system-design-ai"
            />
          </div>
        </section>

        {/* WORKFLOW TABS SECTION */}
        <section style={{ ...sectionAlt, background: theme.surfaceAlt, borderTop: `1px solid ${theme.border}`, borderBottom: `1px solid ${theme.border}` }}>
          <div style={tabsWrapper}>
            <div style={tabsList}>
              {tabs.map(t => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  style={{
                    ...tabItem,
                    color: activeTab === t ? theme.text : theme.muted,
                    borderBottom: activeTab === t ? `2px solid ${theme.pillText}` : '2px solid transparent'
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={tabContentArea}>
             {activeTab === "Core Concepts" && (
               <div style={workflowBoxPremium}>
                  <div style={workflowText}>
                    <h3 style={workflowH3}>AI-Native Mental Models</h3>
                    <p style={{ color: theme.muted }}>We teach developers to stop writing line-by-line and start architecting patterns. The machine handles the syntax; you handle the intent.</p>
                    <ul style={checkList}>
                      <li><span style={{ color: theme.pillText }}>•</span> Pattern Recognition</li>
                      <li><span style={{ color: theme.pillText }}>•</span> Abstract Reasoning</li>
                      <li><span style={{ color: theme.pillText }}>•</span> Validating Machine Output</li>
                    </ul>
                  </div>
                  <div style={visualBox}>
                    <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80" style={workflowImg} alt="Concepts" />
                  </div>
               </div>
             )}
             {activeTab === "Expert Workflows" && (
               <div style={workflowBoxPremium}>
                  <div style={workflowText}>
                    <h3 style={workflowH3}>The Production Loop</h3>
                    <p style={{ color: theme.muted }}>How real senior engineers use AI. Not for lazy shortcuts, but for high-velocity precision across the entire stack.</p>
                    <div style={workflowStepsMini}>
                       <div style={miniStep}><span>1</span> Requirements Analysis</div>
                       <div style={miniStep}><span>2</span> Schema Generation</div>
                       <div style={miniStep}><span>3</span> Logic Orchestration</div>
                    </div>
                  </div>
                  <div style={visualBox}>
                    <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" style={workflowImg} alt="Workflows" />
                  </div>
               </div>
             )}
              {activeTab === "Practice Labs" && (
               <div style={workflowBoxPremium}>
                  <div style={workflowText}>
                    <h3 style={workflowH3}>Playground for Builders</h3>
                    <p style={{ color: theme.muted }}>Interactive rooms where you test actual prompts against real engineering challenges. Build a SaaS in hours, not weeks.</p>
                    <Link to="/register" style={{ ...smallPrimaryBtn, background: theme.btnPrimary, color: theme.btnPrimaryText, width: 'fit-content' }}>Enter the Lab</Link>
                  </div>
                  <div style={visualBox}>
                    <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80" style={workflowImg} alt="Practice" />
                  </div>
               </div>
             )}
          </div>
        </section>

        {/* FINAL CTA */}
        <section style={finalCtaSection}>
           <div style={{ ...finalCtaCard, background: theme.surface, border: `1px solid ${theme.border}`, boxShadow: theme.cardShadow }}>
              <h2 style={finalCtaTitle}>Ready to upgrade your engineering stack?</h2>
              <p style={{ ...finalCtaSub, color: theme.muted }}>Join 10,000+ engineers building the future of software with AI.</p>
              <Link to="/register" style={{ ...primaryBtnLarge, background: theme.btnPrimary, color: theme.btnPrimaryText }}>
                Create Free Account <Rocket size={20} />
              </Link>
           </div>
        </section>

        {/* FOOTER */}
        <footer style={{ ...footerPremium, borderTop: `1px solid ${theme.border}`, background: theme.surfaceAlt }}>
          <div style={footerRow}>
             <div style={brand}>
   <div style={{ ...brandIconWrap, background: theme.btnPrimary }}>
   </div>
   <span style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.04em' }}>AI LMS</span>
</div>
             <div style={footerLinks}>
                <a href="#" style={{ color: theme.muted, textDecoration: 'none' }}>Privacy</a>
                <a href="#" style={{ color: theme.muted, textDecoration: 'none' }}>Terms</a>
                <a href="#" style={{ color: theme.muted, textDecoration: 'none' }}>Twitter</a>
                <a href="#" style={{ color: theme.muted, textDecoration: 'none' }}>Github</a>
             </div>
          </div>
          <div style={{ marginTop: '40px', fontSize: '0.85rem', color: theme.muted, textAlign: 'center' }}>
            © 2026 AI Learning Management System. All rights reserved.
          </div>
        </footer>
      </main>
    </div>
  );
}

function CourseCardInteractive({ id, image, title, description, link, theme }: { id: string; image: string; title: string; description: string; link: string; theme: Theme }) {
  const [hovered, setHovered] = useState(false);
  const { isEnrolled } = useProgress();
  const enrolled = isEnrolled(id);

  return (
    <Link
      to={link}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...interactiveCard,
        background: theme.surface,
        border: `1px solid ${hovered ? theme.pillText : theme.border}`,
        boxShadow: hovered ? theme.cardShadow : 'none',
        transform: hovered ? 'translateY(-6px)' : 'none',
        textDecoration: 'none',
        color: 'inherit',
        overflow: 'hidden'
      }}
    >
      <div style={{ width: '100%', height: '160px', overflow: 'hidden', borderRadius: '12px', marginBottom: '24px', border: `1px solid ${theme.border}` }}>
        <img src={image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={title} />
      </div>
      <h3 style={cardH3}>{title}</h3>
      <p style={{ ...cardP, color: theme.muted }}>{description}</p>
      <div style={cardFooter}>
        <div style={{ color: theme.pillText, fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
          Explore Track <ArrowRight size={14} />
        </div>
        {enrolled && <div style={{ color: '#10b981', fontSize: '0.85rem', fontWeight: 800 }}>ENROLLED</div>}
      </div>
    </Link>
  );
}

/* --- REUSABLE COMPONENTS --- */

function SectionHeader({ title, subtitle, theme }: { title: string; subtitle: string; theme: Theme }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px auto' }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.04em', marginBottom: '16px' }}>{title}</h2>
      <p style={{ fontSize: '1.15rem', color: theme.muted, lineHeight: 1.6 }}>{subtitle}</p>
    </div>
  );
}

function ProofItem({ title, value, theme }: { title: string; value: string; theme: Theme }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', fontWeight: 900, color: theme.text }}>{value}</div>
      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: theme.muted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</div>
    </div>
  );
}

/* --- STYLES --- */

const page: React.CSSProperties = { minHeight: "100vh", fontFamily: "'Inter', sans-serif" };
const nav: React.CSSProperties = { position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px" };
const brand: React.CSSProperties = { display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "inherit" };
const brandIconWrap: React.CSSProperties = { width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center" };
const navActions: React.CSSProperties = { display: "flex", alignItems: "center", gap: "24px" };
const navLink: React.CSSProperties = { textDecoration: "none", fontSize: "0.95rem", fontWeight: 600 };
const smallPrimaryBtn: React.CSSProperties = { padding: "10px 18px", borderRadius: "10px", fontSize: "0.9rem", fontWeight: 700, textDecoration: "none" };


const hero: React.CSSProperties = { padding: "120px 40px 100px", textAlign: "center" };
const heroContentCenter: React.CSSProperties = { maxWidth: "900px", margin: "0 auto" };
const eyebrow: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", borderRadius: "99px", fontSize: "0.85rem", fontWeight: 700, marginBottom: "24px" };
const heroTitleBig: React.CSSProperties = { fontSize: "clamp(3rem, 8vw, 5.5rem)", fontWeight: 950, lineHeight: 0.9, letterSpacing: "-0.05em", marginBottom: "24px" };
const heroLead: React.CSSProperties = { fontSize: "1.25rem", lineHeight: 1.6, maxWidth: "600px", margin: "0 auto 40px auto" };
const heroCtas: React.CSSProperties = { display: "flex", gap: "16px", flexWrap: "wrap" };
const primaryBtnLarge: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "12px", padding: "18px 32px", borderRadius: "16px", fontSize: "1.1rem", fontWeight: 800, textDecoration: "none" };
const secondaryBtnLarge: React.CSSProperties = { display: "inline-flex", alignItems: "center", padding: "18px 32px", borderRadius: "16px", fontSize: "1.1rem", fontWeight: 800, textDecoration: "none" };

const proofSection: React.CSSProperties = { padding: "40px 40px", maxWidth: "1000px", margin: "0 auto" };
const brandGrid: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px" };

const sectionPadding: React.CSSProperties = { padding: "100px 40px" };
const courseGridInteractive: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px", maxWidth: "1200px", margin: "0 auto" };
const interactiveCard: React.CSSProperties = { padding: "32px", borderRadius: "24px", display: "flex", flexDirection: "column", transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)" };
const cardH3: React.CSSProperties = { fontSize: "1.3rem", fontWeight: 800, marginBottom: "12px" };
const cardP: React.CSSProperties = { fontSize: "0.95rem", lineHeight: 1.6, flexGrow: 1, marginBottom: "24px" };
const cardFooter: React.CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center" };

const sectionAlt: React.CSSProperties = { padding: "100px 40px" };
const tabsWrapper: React.CSSProperties = { maxWidth: "1100px", margin: "0 auto 60px auto", textAlign: "center" };
const tabsList: React.CSSProperties = { display: "inline-flex", gap: "32px", borderBottom: "1px solid rgba(255,255,255,0.05)" };
const tabItem: React.CSSProperties = { background: "none", border: "none", padding: "12px 16px", fontSize: "1rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" };

const tabContentArea: React.CSSProperties = { maxWidth: "1100px", margin: "0 auto" };
const workflowBoxPremium: React.CSSProperties = { display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "60px", alignItems: "center" };
const workflowText: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "20px" };
const workflowH3: React.CSSProperties = { fontSize: "2rem", fontWeight: 900, marginBottom: "8px" };
const checkList: React.CSSProperties = { listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" };
const visualBox: React.CSSProperties = { borderRadius: "24px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 20px 50px rgba(0,0,0,0.3)" };
const workflowImg: React.CSSProperties = { width: "100%", height: "400px", objectFit: "cover" };
const workflowStepsMini: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" };
const miniStep: React.CSSProperties = { display: "flex", alignItems: "center", gap: "12px", fontSize: "0.95rem", fontWeight: 700 };

const finalCtaSection: React.CSSProperties = { padding: "120px 40px" };
const finalCtaCard: React.CSSProperties = { maxWidth: "1000px", margin: "0 auto", padding: "80px 40px", borderRadius: "40px", textAlign: "center" };
const finalCtaTitle: React.CSSProperties = { fontSize: "3rem", fontWeight: 900, letterSpacing: "-0.04em", marginBottom: "16px" };
const finalCtaSub: React.CSSProperties = { fontSize: "1.2rem", marginBottom: "40px" };

const footerPremium: React.CSSProperties = { padding: "80px 40px 40px" };
const footerRow: React.CSSProperties = { maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" };
const footerLinks: React.CSSProperties = { display: "flex", gap: "32px" };
