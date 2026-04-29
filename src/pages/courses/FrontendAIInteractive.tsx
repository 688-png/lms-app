import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useProgress } from "../../context/ProgressContext";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  Code2,
  Layers3,
  MonitorCog,
  Rocket,
  Wand2,
  Figma,
  Github,
  MessageSquareText,
  PanelTop,
  TerminalSquare,
  Zap,
  ExternalLink,
  Laptop,
  Puzzle,
  Layout,
  Gauge,
} from "lucide-react";

type Theme = {
  pageBg: string;
  pageText: string;
  mutedText: string;
  panelBg: string;
  panelBorder: string;
  softBorder: string;
  accent: string;
  accent2: string;
  accentText: string;
  chipBg: string;
  chipText: string;
  shadow: string;
  glass: string;
};

export default function FrontendAIInteractive() {
  const [activeTab, setActiveTab] = useState("overview");
  const [copied, setCopied] = useState(false);

  const { enroll, unenroll, isEnrolled } = useProgress();
  const courseId = "frontend-ai";
  const enrolled = isEnrolled(courseId);

  const theme: Theme = {
            pageBg: "#f8fafc",
            pageText: "#0f172a",
            mutedText: "#64748b",
            panelBg: "rgba(255, 255, 255, 0.8)",
            panelBorder: "rgba(0, 0, 0, 0.05)",
            softBorder: "rgba(0, 0, 0, 0.02)",
            accent: "#4f46e5",
            accent2: "#7c3aed",
            accentText: "#ffffff",
            chipBg: "rgba(79, 70, 229, 0.05)",
            chipText: "#4f46e5",
            shadow: "0 10px 30px rgba(0,0,0,0.05)",
            glass: "rgba(0, 0, 0, 0.02)",
          };

  const promptText = "Generate a responsive SaaS dashboard using React with sidebar navigation, dark mode, animated stat cards, and an AI workflow panel.";

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <Layout size={14} /> },
    { id: "tools", label: "AI Tools", icon: <Puzzle size={14} /> },
    { id: "workflows", label: "Workflows", icon: <Zap size={14} /> },
    { id: "practice", label: "Practice", icon: <TerminalSquare size={14} /> },
  ];

  return (
    <div style={{ ...pageStyles.base, background: theme.pageBg, color: theme.pageText }}>
      {/* BACKGROUND ORB */}
      <div style={{
        position: 'fixed',
        top: '-10%',
        right: '-10%',
        width: '50vw',
        height: '50vw',
        background: `radial-gradient(circle, ${theme.accent}15 0%, transparent 70%)`,
        zIndex: 0,
        pointerEvents: 'none',
        filter: 'blur(100px)'
      }} />

      {/* HEADER */}
      <nav style={{ ...navStyles.base, borderBottom: `1px solid ${theme.softBorder}`, background: theme.panelBg, backdropFilter: 'blur(20px)' }}>
        <Link id="nav-brand" to="/courses" style={navStyles.brand}>
          <div style={{ ...navStyles.brandMark, background: theme.accent }}>
            <Code2 size={18} color="white" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', opacity: 0.6, letterSpacing: '0.1em' }}>Learning Path</span>
            <span style={{ fontSize: '1rem', fontWeight: 900 }}>Frontend AI</span>
          </div>
        </Link>
        <div style={navStyles.actions}>
  <Link to="/dashboard" style={{ ...navStyles.link, color: theme.pageText }}>Portal</Link>
</div>
      </nav>

      <main style={layoutStyles.container}>
        {/* HERO SECTION */}
        <section id="hero" style={{ ...heroStyles.base, position: "relative" as const, overflow: "hidden" as const, borderRadius: 48, padding: "100px 24px" }}>
          {/* ANIMATED HERO BACKGROUND */}
          <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
             <motion.div 
               animate={{ 
                 scale: [1, 1.2, 1],
                 opacity: [0.3, 0.5, 0.3],
                 x: [0, 50, 0],
                 y: [0, -30, 0]
               }}
               transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
               style={{
                 position: "absolute",
                 top: "-20%",
                 left: "20%",
                 width: "60%",
                 height: "60%",
                 background: `radial-gradient(circle, ${theme.accent}30 0%, transparent 70%)`,
                 filter: "blur(80px)"
               }}
             />
             <motion.div 
               animate={{ 
                 scale: [1.2, 1, 1.2],
                 opacity: [0.2, 0.4, 0.2],
                 x: [0, -50, 0],
                 y: [0, 50, 0]
               }}
               transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
               style={{
                 position: "absolute",
                 bottom: "-20%",
                 right: "10%",
                 width: "50%",
                 height: "50%",
                 background: `radial-gradient(circle, ${theme.accent2}20 0%, transparent 70%)`,
                 filter: "blur(100px)"
               }}
             />
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ ...heroStyles.badge, background: theme.chipBg, color: theme.chipText, border: `1px solid ${theme.panelBorder}` }}>
  Future of Frontend
</div>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              style={heroStyles.title}
            >
              Frontend AI <span style={{ color: theme.accent }}>Engineering</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ ...heroStyles.subtitle, color: theme.mutedText }}
            >
              Build modern UIs faster using AI-powered workflows. Master component generation, automated scaffolding, and intelligent debugging.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={heroStyles.actions}
            >
              <button 
                id="enroll-btn"
                onClick={() => enrolled ? unenroll(courseId) : enroll(courseId)}
                style={{ ...btnStyles.primary, background: enrolled ? theme.chipBg : theme.accent, color: enrolled ? theme.pageText : "white" }}
              >
                {enrolled ? "Module Active" : "Start Lesson"} {enrolled ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
              <button style={{ ...btnStyles.secondary, border: `1px solid ${theme.panelBorder}`, color: theme.pageText }}>
                Continue Learning
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ maxWidth: '800px', margin: '80px auto 0 auto', borderRadius: '24px', overflow: 'hidden', boxShadow: theme.shadow, border: `1px solid ${theme.panelBorder}` }}
            >
              <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: 'auto', display: 'block' }} alt="Frontend Generation Interface" />
            </motion.div>
          </div>
        </section>

        {/* CORE CONCEPTS GRID */}
        <section id="concepts" style={layoutStyles.section}>
          <div style={layoutStyles.grid}>
            <ConceptCard 
              theme={theme} 
              icon={<Wand2 size={24} />} 
              title="AI UI Generation" 
              desc="Convert complex verbal requirements into production-ready React component architectures using tools like v0."
            />
            <ConceptCard 
              theme={theme} 
              icon={<Layers3 size={24} />} 
              title="Automation Scaffolding" 
              desc="Using AI to maintain consistency across deep design systems and automated large-scale UI primitives."
            />
            <ConceptCard 
              theme={theme} 
              icon={<Figma size={24} />} 
              title="Design-to-Code" 
              desc="Bridging the gap between Figma design tokens and clean, scalable code foundations automatically."
            />
            <ConceptCard 
              theme={theme} 
              icon={<MonitorCog size={24} />} 
              title="AI Debugging" 
              desc="Leveraging LLMs to pinpoint state hydration issues, CSS bottlenecks, and complex layout logic instantly."
            />
          </div>
        </section>

        {/* INTERACTIVE TABS */}
        <section id="interactive-tabs" style={{ ...layoutStyles.section, marginBottom: 120 }}>
          <div style={{ ...tabStyles.container, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
            <div style={tabStyles.header}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...tabStyles.tabBtn,
                    color: activeTab === tab.id ? theme.accent : theme.mutedText,
                    borderBottom: activeTab === tab.id ? `2px solid ${theme.accent}` : '2px solid transparent',
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>
            
            <div style={tabStyles.content}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "overview" && (
                    <div style={tabStyles.pane}>
                      <h3 style={tabStyles.paneTitle}>Engineering Strategy</h3>
                      <p style={{ ...tabStyles.paneText, color: theme.mutedText }}>
                        Modern frontend engineering is shifting from manual coding to "Architectural Synthesis". Learn to leverage AI not just as a code completion tool, but as a design partner that understands component relationships, state management patterns, and responsive constraints.
                      </p>
                      <ul style={{ ...tabStyles.list, borderTop: `1px solid ${theme.softBorder}` }}>
                        <li style={tabStyles.listItem}><CheckCircle2 size={16} color={theme.accent} /> Declarative Prompt Engineering for UI</li>
                        <li style={tabStyles.listItem}><CheckCircle2 size={16} color={theme.accent} /> AI-assisted Design System Orchestration</li>
                        <li style={tabStyles.listItem}><CheckCircle2 size={16} color={theme.accent} /> Automated Accessibility & Performance Audits</li>
                      </ul>
                    </div>
                  )}
                  {activeTab === "tools" && (
                     <div style={tabStyles.grid}>
                        <ToolItem theme={theme} icon={<PanelTop size={20} />} name="v0.dev" desc="The gold standard for UI generation." link="https://v0.dev" />
                        <ToolItem theme={theme} icon={<Github size={20} />} name="GitHub Copilot" desc="Deep context-aware coding." link="https://github.com/features/copilot" />
                        <ToolItem theme={theme} icon={<MessageSquareText size={20} />} name="ChatGPT" desc="Reasoning over complex logic." link="https://chat.openai.com" />
                        <ToolItem theme={theme} icon={<Figma size={20} />} name="Figma AI" desc="Tokens to code workflows." link="https://figma.com/ai" />
                     </div>
                  )}
                  {activeTab === "workflows" && (
                     <div style={workflowStyles.cycle}>
   <WorkflowStep icon={<Rocket size={16} />} title="Prompt" text="Analyze constraints." theme={theme} />
   <ArrowRight size={20} style={{ opacity: 0.2 }} />
   <WorkflowStep icon={<Laptop size={16} />} title="Synthesis" text="Gen component tree." theme={theme} />
   <ArrowRight size={20} style={{ opacity: 0.2 }} />
   <WorkflowStep icon={<Gauge size={16} />} title="Optimize" text="Refine perf/UI." theme={theme} />
   <ArrowRight size={20} style={{ opacity: 0.2 }} />
   <WorkflowStep icon={<Rocket size={16} />} title="Ship" text="Global deployment." theme={theme} />
</div>
                  )}
                  {activeTab === "practice" && (
                    <div style={tabStyles.pane}>
                      <h3 style={tabStyles.paneTitle}>Prompt Laboratory</h3>
                      <p style={{ ...tabStyles.paneText, color: theme.mutedText, marginBottom: 24 }}>Try this high-fidelity prompt in v0 or ChatGPT</p>
                      <div style={{ ...labStyles.box, background: '#020617', border: `1px solid ${theme.panelBorder}` }}>
                        <code style={labStyles.code}>{promptText}</code>
                        <div style={labStyles.actions}>
                          <button onClick={copyPrompt} style={{ ...labStyles.btn, background: theme.glass, color: 'white' }}>
                            {copied ? 'Copied!' : 'Copy Prompt'} <ClipboardCopy size={16} />
                          </button>
                          <a href="https://v0.dev" target="_blank" rel="noreferrer" style={{ ...labStyles.btn, background: theme.accent, color: 'white', textDecoration: 'none' }}>
                            Try in v0 <ExternalLink size={16} />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section id="use-cases" style={layoutStyles.section}>
          <div style={layoutStyles.header}>
            <h2 style={layoutStyles.title}>Real-world Implementation</h2>
            <p style={{ color: theme.mutedText }}>How leading engineering teams are scaling their frontend output.</p>
          </div>
          <div style={layoutStyles.gridSmall}>
            <UseCaseItem theme={theme} title="Startup Rapid MVP" desc="Building functional high-fidelity MVPs in hours instead of weeks." />
            <UseCaseItem theme={theme} title="Enterprise Admin Panels" desc="Generating complex data dashboards with complex filter logic effortlessly." />
            <UseCaseItem theme={theme} title="Design System Scaling" desc="Automating the creation of hundreds of atomic components from theme tokens." />
          </div>
        </section>

        {/* FINAL CTA */}
        <footer id="cta" style={{ ...ctaStyles.base, background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)` }}>
           <h2 style={ctaStyles.title}>Build production UIs with AI</h2>
           <p style={{ opacity: 0.8, marginBottom: 32, maxWidth: 500, margin: '0 auto 32px auto' }}>Join the course and master the transition from developer to architectural synthesizer.</p>
           <button 
            id="join-course-footer"
            onClick={() => enrolled ? null : enroll(courseId)}
            style={ctaStyles.btn}
           >
             {enrolled ? "Track Enrolled" : "Join Course"} <ArrowRight size={20} />
           </button>
        </footer>
      </main>
    </div>
  );
}

/* --- COMPONENTS --- */

function ConceptCard({ theme, icon, title, desc }: { theme: Theme; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5, boxShadow: theme.shadow }}
      style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
    >
      <div style={{ ...cardStyles.icon, color: theme.accent, background: theme.chipBg }}>{icon}</div>
      <h3 style={cardStyles.title}>{title}</h3>
      <p style={{ ...cardStyles.text, color: theme.mutedText }}>{desc}</p>
    </motion.div>
  );
}

function ToolItem({ theme, icon, name, desc, link }: { theme: Theme; icon: React.ReactNode; name: string; desc: string; link: string }) {
  return (
    <motion.a 
      href={link} 
      target="_blank" 
      rel="noreferrer" 
      whileHover={{ scale: 1.02 }}
      style={{ ...toolStyles.base, background: theme.glass, border: `1px solid ${theme.panelBorder}` }}
    >
      <div style={{ color: theme.accent }}>{icon}</div>
      <div style={{ flexGrow: 1 }}>
        <div style={{ fontWeight: 800 }}>{name}</div>
        <div style={{ fontSize: '0.8rem', color: theme.mutedText }}>{desc}</div>
      </div>
      <ExternalLink size={14} style={{ opacity: 0.2 }} />
    </motion.a>
  );
}

function WorkflowStep({ icon, title, text, theme }: { icon: React.ReactNode; title: string; text: string; theme: Theme }) {
  return (
    <div style={{ textAlign: 'center', flex: 1 }}>
       <div style={{ width: 44, height: 44, borderRadius: 12, background: theme.chipBg, color: theme.accent, display: 'grid', placeItems: 'center', margin: '0 auto 16px auto' }}>{icon}</div>
       <div style={{ fontWeight: 800, marginBottom: 4 }}>{title}</div>
       <div style={{ fontSize: '0.8rem', color: theme.mutedText }}>{text}</div>
    </div>
  );
}

function UseCaseItem({ theme, title, desc }: { theme: Theme; title: string; desc: string }) {
  return (
    <div style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}`, padding: 32 }}>
      <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 8 }}>{title}</h4>
      <p style={{ fontSize: '0.9rem', color: theme.mutedText, lineHeight: 1.5 }}>{desc}</p>
    </div>
  );
}

/* --- STYLES --- */

const pageStyles = {
  base: { minHeight: "100vh", position: "relative" as const, overflowX: "hidden" as const },
};

const navStyles = {
  base: { position: "sticky" as const, top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px" },
  brand: { display: "flex", alignItems: "center", gap: "14px", textDecoration: "none", color: "inherit" },
  brandMark: { width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center" },
  actions: { display: "flex", alignItems: "center", gap: "24px" },
  link: { textDecoration: "none", fontSize: "0.9rem", fontWeight: 700 },
  themeToggle: { background: 'none', borderRadius: '50%', width: 32, height: 32, display: 'grid', placeItems: 'center', cursor: 'pointer' },
};

const layoutStyles = {
  container: { maxWidth: "1100px", margin: "0 auto", padding: "80px 24px", position: "relative" as const, zIndex: 1 },
  section: { marginBottom: 100 },
  header: { textAlign: "center" as const, marginBottom: 48 },
  title: { fontSize: "2.5rem", fontWeight: 900, marginBottom: 12, letterSpacing: "-0.02em" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 },
  gridSmall: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 },
};

const heroStyles = {
  base: { textAlign: "center" as const, marginBottom: 120, paddingTop: 40 },
  badge: { display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, fontSize: "0.8rem", fontWeight: 800, marginBottom: 32 },
  title: { fontSize: "clamp(3rem, 10vw, 5rem)", fontWeight: 950, letterSpacing: "-0.05em", lineHeight: 1.1, marginBottom: 32 },
  subtitle: { fontSize: "1.25rem", maxWidth: 650, margin: "0 auto 48px auto", lineHeight: 1.6 },
  actions: { display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap" as const },
};

const btnStyles = {
  primary: { display: "flex", alignItems: "center", gap: 12, padding: "16px 32px", borderRadius: 12, fontSize: "1rem", fontWeight: 800, border: "none", cursor: "pointer", transition: "all 0.2s" },
  secondary: { display: "flex", alignItems: "center", gap: 12, padding: "16px 32px", borderRadius: 12, fontSize: "1rem", fontWeight: 800, background: "transparent", cursor: "pointer" },
};

const cardStyles = {
  base: { padding: 40, borderRadius: 32, transition: "transform 0.2s, box-shadow 0.2s" },
  icon: { width: 56, height: 56, borderRadius: 16, display: "grid", placeItems: "center", marginBottom: 24 },
  title: { fontSize: "1.25rem", fontWeight: 800, marginBottom: 16 },
  text: { fontSize: "0.95rem", lineHeight: 1.6 },
};

const tabStyles = {
  container: { borderRadius: 32, overflow: "hidden" as const },
  header: { display: "flex", gap: 24, padding: "0 32px", borderBottom: "1px solid rgba(255,255,255,0.05)" },
  tabBtn: { background: "none", border: "none", padding: "20px 0", fontSize: "0.9rem", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s" },
  content: { padding: 48 },
  pane: { maxWidth: 800 },
  paneTitle: { fontSize: "1.75rem", fontWeight: 900, marginBottom: 16 },
  paneText: { fontSize: "1.1rem", lineHeight: 1.7, marginBottom: 32 },
  list: { listStyle: "none", padding: "32px 0 0 0", display: "flex", flexWrap: "wrap" as const, gap: 24 },
  listItem: { display: "flex", alignItems: "center", gap: 12, fontSize: "0.9rem", fontWeight: 600 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 },
};

const toolStyles = {
  base: { display: "flex", alignItems: "center", gap: 20, padding: 24, borderRadius: 20, textDecoration: "none", color: "inherit" },
};

const workflowStyles = {
  cycle: { display: "flex", alignItems: "center", gap: 24, justifyContent: "space-between", flexWrap: "wrap" as const },
};

const labStyles = {
  box: { padding: 40, borderRadius: 24, position: "relative" as const },
  code: { display: "block", fontSize: "1.2rem", fontFamily: "monospace", color: "#818cf8", marginBottom: 40, lineHeight: 1.6 },
  actions: { display: "flex", gap: 16 },
  btn: { display: "flex", alignItems: "center", gap: 8, padding: "12px 24px", borderRadius: 12, fontWeight: 800, border: "none", cursor: "pointer" },
};

const ctaStyles = {
  base: { padding: "100px 40px", borderRadius: 48, textAlign: "center" as const, position: "relative" as const, overflow: "hidden" as const },
  title: { fontSize: "3rem", fontWeight: 950, marginBottom: 16, letterSpacing: "-0.04em", color: "white" },
  btn: { display: "inline-flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, background: "white", color: "black", fontWeight: 900, border: "none", cursor: "pointer", fontSize: "1.1rem", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" },
};
