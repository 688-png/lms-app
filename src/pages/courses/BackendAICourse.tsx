import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useProgress } from "../../context/ProgressContext";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  Github,
  ExternalLink,
  Server,
  Box,
  Code,
  Search,
  RefreshCcw,
  Terminal,
  Zap,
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

export default function BackendAICourse() {
  const [copied, setCopied] = useState(false);
  const [activeArchNode, setActiveArchNode] = useState(0);

  const { enroll, unenroll, isEnrolled } = useProgress();
  const courseId = "backend-ai";
  const enrolled = isEnrolled(courseId);

  const theme: Theme = {
            pageBg: "#f8fafc",
            pageText: "#0f172a",
            mutedText: "#64748b",
            panelBg: "rgba(255, 255, 255, 0.8)",
            panelBorder: "rgba(0, 0, 0, 0.05)",
            softBorder: "rgba(0, 0, 0, 0.02)",
            accent: "#2563eb",
            accent2: "#7c3aed",
            accentText: "#ffffff",
            chipBg: "rgba(37, 99, 235, 0.05)",
            chipText: "#2563eb",
            shadow: "0 10px 30px rgba(0,0,0,0.05)",
            glass: "rgba(0, 0, 0, 0.02)",
          };

  const promptText = `Generate a REST API for an e-commerce system with:
- User authentication (JWT)
- Product CRUD
- Order system
- PostgreSQL schema
- Validation + error handling`;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const archNodes = [
    { title: "Frontend", img: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=100&h=100&q=80", ai: "AI generates type-safe SDKs and API consumption hooks." },
    { title: "API Layer", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&w=100&h=100&q=80", ai: "AI synthesizes REST/GraphQL endpoints with auth guards." },
    { title: "Business Logic", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=100&h=100&q=80", ai: "AI handles complex domain logic and edge-case validation." },
    { title: "Database", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=100&h=100&q=80", ai: "AI optimizes schemas, indexes, and complex SQL queries." },
    { title: "Cache", img: "https://images.unsplash.com/photo-1551288049-bbda486c1c90?auto=format&fit=crop&w=100&h=100&q=80", ai: "AI determines optimal cache TTLs and invalidation patterns." },
    { title: "Ext. Services", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=100&h=100&q=80", ai: "AI automates integration with Stripe, Twilio, and AWS." },
  ];

  return (
    <div style={{ ...pageStyles.base, background: theme.pageBg, color: theme.pageText }}>
      {/* GRID BACKGROUND Overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: `radial-gradient(${theme.panelBorder} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        opacity: 0.3,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* HEADER */}
      <nav style={{ ...navStyles.base, borderBottom: `1px solid ${theme.softBorder}`, background: theme.panelBg, backdropFilter: 'blur(20px)' }}>
        <Link id="nav-brand-backend-v2" to="/courses" style={navStyles.brand}>
          <div style={{ ...navStyles.brandMark, background: theme.accent }}>
            <Server size={18} color="white" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', opacity: 0.6, letterSpacing: '0.1em' }}>Backend Engineering</span>
            <span style={{ fontSize: '1rem', fontWeight: 900 }}>AI Academy</span>
          </div>
        </Link>
        <div style={navStyles.actions}>
  <Link to="/dashboard" style={{ ...navStyles.link, color: theme.pageText }}>Dashboard</Link>
</div>
      </nav>

      <main style={layoutStyles.container}>
        {/* HERO SECTION */}
        <section id="hero-backend" style={heroStyles.base}>
          <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
             {/* Animated Gradients */}
             <motion.div 
               animate={{ 
                 scale: [1, 1.2, 1],
                 opacity: [0.1, 0.2, 0.1],
                 x: [0, 40, 0]
               }}
               transition={{ duration: 10, repeat: Infinity }}
               style={{
                 position: "absolute",
                 top: "10%",
                 left: "20%",
                 width: "60%",
                 height: "60%",
                 background: `radial-gradient(circle, ${theme.accent}44 0%, transparent 70%)`,
                 filter: "blur(120px)"
               }}
             />
             <motion.div 
               animate={{ 
                 opacity: [0.05, 0.1, 0.05],
                 x: [0, -60, 0]
               }}
               transition={{ duration: 15, repeat: Infinity }}
               style={{
                 position: "absolute",
                 bottom: "0%",
                 right: "10%",
                 width: "50%",
                 height: "50%",
                 background: `radial-gradient(circle, ${theme.accent2}33 0%, transparent 70%)`,
                 filter: "blur(100px)"
               }}
             />
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ ...heroStyles.badge, background: theme.chipBg, color: theme.chipText, border: `1px solid ${theme.panelBorder}` }}>
  Master Backend Autonomy
</div>
        <div style={{ width: '100%', height: '300px', borderRadius: '24px', overflow: 'hidden', marginBottom: '32px' }}>
          <img src="https://images.unsplash.com/photo-1623289098608-21894d033821?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Hero" />
        </div>
        <h1 style={heroStyles.title}>
              Backend AI <span style={{ color: theme.accent }}>Engineering</span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ ...heroStyles.subtitle, color: theme.mutedText }}
            >
              Build high-performance APIs, complex database schemas, and scalable server systems with state-of-the-art AI assistance.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={heroStyles.actions}
            >
              <button 
                id="enroll-btn-backend-main"
                onClick={() => enrolled ? unenroll(courseId) : enroll(courseId)}
                style={{ ...btnStyles.primary, background: enrolled ? theme.chipBg : theme.accent, color: enrolled ? theme.pageText : "white" }}
              >
                {enrolled ? "Module Active" : "Start Learning"} {enrolled ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
              <button style={{ ...btnStyles.secondary, border: `1px solid ${theme.panelBorder}`, color: theme.pageText }}>
                View Architecture Lab
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ maxWidth: '900px', margin: '80px auto 0 auto', borderRadius: '32px', overflow: 'hidden', boxShadow: theme.shadow, border: `1px solid ${theme.panelBorder}` }}
            >
              <img src="https://images.unsplash.com/photo-1623289098608-21894d033821?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: 'auto', display: 'block' }} alt="Backend Infrastructure" />
            </motion.div>
          </div>
        </section>

        {/* CORE CONCEPTS GRID */}
        <section id="concepts" style={layoutStyles.section}>
          <div style={layoutStyles.grid}>
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&w=100&h=100&q=80" 
                title="AI API Generation" 
                desc="Generate REST and GraphQL layers with automated validation, documentation, and type-safety."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=100&h=100&q=80" 
                title="Database Synthesis" 
                desc="Design complex relational schemas and NoSQL models from verbal system requirements."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=100&h=100&q=80" 
                title="Auth Systems" 
                desc="Implement JWT, OAuth2, and role-based access control (RBAC) patterns with AI-driven security."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=100&h=100&q=80" 
                title="Logic Automation" 
                desc="Synthesize Express or FastAPI controllers and complex business logic in seconds."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1551288049-bbda486c1c90?auto=format&fit=crop&w=100&h=100&q=80" 
                title="AI Optimization" 
                desc="Detect N+1 queries, memory leaks, and performance bottlenecks using intelligent code analysis."
             />
          </div>
        </section>

        {/* SYSTEM ARCHITECTURE VISUAL */}
        <section id="architecture-visual" style={layoutStyles.section}>
            <div style={{ ...layoutStyles.header, textAlign: 'left' }}>
              <h2 style={layoutStyles.title}>System Design Orchestration</h2>
              <p style={{ color: theme.mutedText }}>How AI integrates into each layer of a professional backend stack.</p>
            </div>
            
            <div style={archStyles.container}>
               <div style={archStyles.flow}>
                  {archNodes.map((node, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center' }}>
                       <motion.div
                         role="button"
                         tabIndex={0}
                         whileHover={{ scale: 1.05, y: -2 }}
                         onClick={() => setActiveArchNode(idx)}
                         style={{ 
                           ...archStyles.node, 
                           background: activeArchNode === idx ? theme.accent : theme.panelBg,
                           borderColor: activeArchNode === idx ? theme.accent : theme.panelBorder,
                           color: activeArchNode === idx ? 'white' : theme.pageText,
                           padding: 0,
                           overflow: 'hidden'
                         }}
                       >
                          <img src={node.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={node.title} />
                          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 8 }}>
                             <span style={{ fontSize: '0.7rem', fontWeight: 950, textAlign: 'center' }}>{node.title}</span>
                          </div>
                       </motion.div>
                       {idx < archNodes.length - 1 && (
  <div style={{ padding: '0 12px', opacity: 0.2 }}>
     <ArrowRight size={16} />
  </div>
)}
                    </div>
                  ))}
               </div>

               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArchNode}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    style={{ ...archStyles.detailBox, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
                  >
                     <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 10, overflow: 'hidden' }}>
                           <img src={archNodes[activeArchNode].img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={archNodes[activeArchNode].title} />
                        </div>
                        <h4 style={{ fontWeight: 800, fontSize: '1.2rem' }}>{archNodes[activeArchNode].title}</h4>
                     </div>
                     <p style={{ color: theme.mutedText, lineHeight: 1.6, marginBottom: 20 }}>{archNodes[activeArchNode].ai}</p>
                     <div style={{ fontSize: '0.75rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.5, letterSpacing: '0.05em' }}>AI Role: Architectural Synthesis</div>
                  </motion.div>
               </AnimatePresence>
            </div>
        </section>

        {/* AI TOOLS */}
        <section id="tools" style={layoutStyles.section}>
            <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>Production Toolchain</h2>
              <p style={{ color: theme.mutedText }}>Industry-standard backend tools infused with AI.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
               <ToolItem theme={theme} icon={<Github size={20} />} name="GitHub Copilot" desc="Intelligent logic synthesis." link="https://github.com/features/copilot" />
               <ToolItem theme={theme} icon={<Box size={20} />} name="ChatGPT API" desc="Reasoning over complex systems." link="https://platform.openai.com" />
               <ToolItem theme={theme} icon={<Code size={20} />} name="Prisma AI" desc="Schema and ORM automation." link="https://prisma.io" />
               <ToolItem theme={theme} icon={<Search size={20} />} name="Postman AI" desc="Automated API testing." link="https://postman.com" />
               <ToolItem theme={theme} icon={<RefreshCcw size={20} />} name="Supabase AI" desc="Cloud backend automation." link="https://supabase.com" />
            </div>
        </section>

        {/* BACKEND PROMPT BUILDER */}
        <section id="prompt-builder" style={layoutStyles.section}>
           <div style={{ ...labStyles.container, background: '#020617', border: `1px solid ${theme.panelBorder}`, boxShadow: '0 0 40px rgba(59, 130, 246, 0.05)' }}>
              <div style={labStyles.header}>
                 <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#3b82f6' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#6366f1' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#8b5cf6' }} />
                 </div>
                 <span style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.4, letterSpacing: '0.1em' }}>BACKEND_PROMPT_ENGINEERING.SH</span>
              </div>
              <div style={labStyles.content}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <Terminal size={18} color={theme.accent} />
                    <span style={{ fontWeight: 800, fontSize: '0.9rem', color: theme.accent }}>System Blueprint Generator</span>
                 </div>
                 <pre style={{ ...labStyles.code, color: '#e2e8f0', background: 'rgba(255,255,255,0.02)', padding: 24, borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <code>{promptText}</code>
                  </pre>
                 <div style={{ display: 'flex', gap: 16 }}>
                    <button onClick={copyPrompt} style={{ ...labStyles.btn, background: theme.glass, color: 'white' }}>
                       {copied ? "Logic Copied" : "Copy Prompt"} <ClipboardCopy size={16} />
                    </button>
                    <button style={{ ...labStyles.btn, background: theme.accent, color: 'white' }}>
                       Generate Structure <Zap size={16} />
                    </button>
                 </div>
              </div>
           </div>
        </section>

        {/* REAL WORLD USE CASES */}
        <section id="use-cases" style={layoutStyles.section}>
           <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>Real-world Implementation</h2>
              <p style={{ color: theme.mutedText }}>How AI accelerates complex engineering domains.</p>
           </div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
              <CaseStudyCard 
                theme={theme}
                title="SaaS Multi-tenant System"
                problem="Complex isolation logic and resource quotas."
                solution="AI-generated middleware and tenancy decorators."
                outcome="Deployment time reduced from weeks to 2 days."
              />
              <CaseStudyCard 
                theme={theme}
                title="Payment Integration"
                problem="Fragmented webhook handling and state sync."
                solution="AI synthesized idempotent webhook handlers."
                outcome="99.9% reliability in transaction processing."
              />
              <CaseStudyCard 
                theme={theme}
                title="Microservices Mesh"
                problem="Service discovery and distributed tracing complexity."
                solution="AI-automated sidecar configs and tracing boilerplate."
                outcome="Reduced architectural overhead by 60%."
              />
           </div>
        </section>

        {/* FINAL CTA FOOTER */}
        <footer id="cta-footer" style={{ ...ctaStyles.base, background: `linear-gradient(135deg, ${theme.accent} 0%, #000 100%)` }}>
           <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }} />
           <h2 style={ctaStyles.title}>Build scalable backend systems with AI</h2>
           <p style={{ opacity: 0.6, marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto', fontSize: '1.2rem' }}>Master the transition from manual coding to intelligent system design.</p>
           <button 
             id="join-backend-footer"
             onClick={() => enrolled ? null : enroll(courseId)}
             style={{ ...ctaStyles.btn, background: theme.accent, color: 'white' }}
           >
             {enrolled ? "Module Tracked" : "Join Backend AI Course"} <ArrowRight size={20} />
           </button>
        </footer>
      </main>
    </div>
  );
}

/* --- COMPONENTS --- */

function ConceptCard({ theme, image, title, desc }: { theme: Theme; image: string; title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -8, boxShadow: theme.shadow }}
      style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
    >
      <div style={{ ...cardStyles.icon, overflow: 'hidden', border: `1px solid ${theme.softBorder}` }}>
        <img src={image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={title} />
      </div>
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

function CaseStudyCard({ theme, title, problem, solution, outcome }: { theme: Theme; title: string; problem: string; solution: string; outcome: string }) {
  return (
    <div style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}`, position: 'relative' }}>
       <h4 style={{ fontSize: '1.3rem', fontWeight: 900, marginBottom: 20 }}>{title}</h4>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
             <div style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.5, marginBottom: 4 }}>Problem</div>
             <div style={{ fontSize: '0.9rem', color: theme.mutedText }}>{problem}</div>
          </div>
          <div>
             <div style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', color: theme.accent, marginBottom: 4 }}>AI Solution</div>
             <div style={{ fontSize: '0.9rem', color: theme.pageText }}>{solution}</div>
          </div>
          <div style={{ paddingTop: 16, borderTop: `1px solid ${theme.softBorder}` }}>
             <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>{outcome}</div>
          </div>
       </div>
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
  container: { maxWidth: "1150px", margin: "0 auto", padding: "80px 24px", position: "relative" as const, zIndex: 1 },
  section: { marginBottom: 160 },
  header: { textAlign: "center" as const, marginBottom: 48 },
  title: { fontSize: "3rem", fontWeight: 950, marginBottom: 12, letterSpacing: "-0.04em" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 },
};

const heroStyles = {
  base: { textAlign: "center" as const, marginBottom: 160, paddingTop: 80, position: "relative" as const },
  badge: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 99, fontSize: "0.8rem", fontWeight: 900, marginBottom: 32, textTransform: 'uppercase' as const, letterSpacing: '0.05em' },
  title: { fontSize: "clamp(3.5rem, 9vw, 5.5rem)", fontWeight: 950, letterSpacing: "-0.06em", lineHeight: 1, marginBottom: 32 },
  subtitle: { fontSize: "1.4rem", maxWidth: 700, margin: "0 auto 48px auto", lineHeight: 1.6, opacity: 0.8 },
  actions: { display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" as const },
};

const btnStyles = {
  primary: { display: "flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, fontSize: "1.1rem", fontWeight: 900, border: "none", cursor: "pointer", transition: "all 0.2s", boxShadow: '0 10px 20px rgba(59, 130, 246, 0.2)' },
  secondary: { display: "flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, fontSize: "1.1rem", fontWeight: 900, background: "transparent", cursor: "pointer" },
};

const cardStyles = {
  base: { padding: 48, borderRadius: 40, transition: "transform 0.2s, box-shadow 0.2s" },
  icon: { width: 64, height: 64, borderRadius: 20, display: "grid", placeItems: "center", marginBottom: 32 },
  title: { fontSize: "1.4rem", fontWeight: 900, marginBottom: 16, letterSpacing: '-0.02em' },
  text: { fontSize: "1rem", lineHeight: 1.7 },
};

const archStyles = {
  container: { display: 'flex', flexDirection: 'column' as const, gap: 40, marginTop: 40 },
  flow: { display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' as const, gap: 12 },
  node: { width: 120, height: 120, borderRadius: 32, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '1px solid', transition: 'all 0.3s', padding: 0 },
  detailBox: { padding: 40, borderRadius: 40, maxWidth: 600, margin: '0 auto' },
};

const toolStyles = {
  base: { display: "flex", alignItems: "center", gap: 20, padding: 24, borderRadius: 24, textDecoration: "none", color: "inherit" },
};

const labStyles = {
  container: { borderRadius: 40, overflow: 'hidden' as const },
  header: { padding: '20px 32px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  content: { padding: 64 },
  code: { margin: 0, textAlign: 'left' as const, fontSize: '1.2rem', lineHeight: 1.6, overflowX: 'auto' as const, whiteSpace: 'pre-wrap' as const },
  btn: { display: 'flex', alignItems: 'center', gap: 10, padding: '16px 32px', borderRadius: 16, border: 'none', fontWeight: 900, cursor: 'pointer' },
};

const ctaStyles = {
  base: { padding: "140px 40px", borderRadius: 60, textAlign: "center" as const, position: "relative" as const, overflow: "hidden" as const },
  title: { fontSize: "3.5rem", fontWeight: 950, marginBottom: 20, letterSpacing: "-0.04em", color: "white" },
  btn: { display: "inline-flex", alignItems: "center", gap: 12, padding: "20px 56px", borderRadius: 20, fontWeight: 950, border: "none", cursor: "pointer", fontSize: "1.2rem", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" },
};
