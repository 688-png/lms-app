import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useProgress } from "../../context/ProgressContext";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  Activity,
  Github,
  ExternalLink,
  Terminal,
  Cloud,
  Box,
  History,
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
  accent3: string;
  accentText: string;
  chipBg: string;
  chipText: string;
  shadow: string;
  glass: string;
  terminalHeader: string;
};

export default function DevOpsAICourse() {
  const [copied, setCopied] = useState(false);
  const [activePipelineStage, setActivePipelineStage] = useState(0);

  const { enroll, unenroll, isEnrolled } = useProgress();
  const courseId = "devops-ai";
  const enrolled = isEnrolled(courseId);

  const theme: Theme = {
            pageBg: "#f8fafc",
            pageText: "#0f172a",
            mutedText: "#64748b",
            panelBg: "rgba(255, 255, 255, 0.8)",
            panelBorder: "rgba(0, 0, 0, 0.05)",
            softBorder: "rgba(0, 0, 0, 0.02)",
            accent: "#059669",
            accent2: "#0284c7",
            accent3: "#7c3aed",
            accentText: "#ffffff",
            chipBg: "rgba(5, 150, 105, 0.05)",
            chipText: "#059669",
            shadow: "0 10px 30px rgba(0,0,0,0.05)",
            glass: "rgba(0, 0, 0, 0.02)",
            terminalHeader: "#0f172a",
          };

  const promptText = `Generate a CI/CD pipeline for a Node.js app:
- GitHub Actions workflow
- Docker containerization
- Automated testing stage
- Deployment to AWS
- Monitoring setup`;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const pipelineStages = [
    { title: "Code", img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=100&q=80", role: "AI-assisted generation & structural auditing." },
    { title: "Build", img: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=100&q=80", role: "Intelligent build caching & layer optimization." },
    { title: "Test", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=100&q=80", role: "Automated regression validation & edge-case synthesis." },
    { title: "Package", img: "https://images.unsplash.com/photo-1512756783934-03901c0cf438?auto=format&fit=crop&w=100&q=80", role: "Autonomous container hardening & tagging logic." },
    { title: "Deploy", img: "https://images.unsplash.com/photo-1623289098608-21894d033821?auto=format&fit=crop&w=100&q=80", role: "AI-managed canary releases & traffic orchestration." },
    { title: "Monitor", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80", role: "Predictive anomaly detection & log parsing." },
    { title: "Optimize", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=100&q=80", role: "Intelligent resource allocation & autoscaling tuning." },
  ];

  return (
    <div style={{ ...pageStyles.base, background: theme.pageBg, color: theme.pageText }}>
      {/* GRID OVERLAY */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: `linear-gradient(${theme.panelBorder} 1px, transparent 1px), linear-gradient(90deg, ${theme.panelBorder} 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        opacity: 0.4,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* HEADER */}
      <nav style={{ ...navStyles.base, borderBottom: `1px solid ${theme.softBorder}`, background: theme.panelBg, backdropFilter: 'blur(24px)' }}>
        <Link id="nav-brand-devops-v2" to="/courses" style={navStyles.brand}>
          <div style={{ ...navStyles.brandMark, background: theme.accent }}>
            <Terminal size={18} color="black" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.5, letterSpacing: '0.1em' }}>Infrastructure</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 900, letterSpacing: '-0.02em' }}>DevOps AI</span>
          </div>
        </Link>
        <div style={navStyles.actions}>
  <Link to="/dashboard" style={{ ...navStyles.link, color: theme.pageText }}>Operations</Link>
</div>
      </nav>

      <main style={layoutStyles.container}>
        {/* HERO SECTION */}
        <section id="hero" style={heroStyles.base}>
          <div style={heroStyles.visuals}>
             <motion.div 
               animate={{ x: [0, 100, 0], opacity: [0.2, 0.4, 0.2] }}
               transition={{ duration: 15, repeat: Infinity }}
               style={{ ...heroStyles.line, top: '20%', background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }}
             />
             <motion.div 
               animate={{ x: [0, -120, 0], opacity: [0.1, 0.3, 0.1] }}
               transition={{ duration: 20, repeat: Infinity }}
               style={{ ...heroStyles.line, bottom: '30%', background: `linear-gradient(90deg, transparent, ${theme.accent2}, transparent)` }}
             />
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ ...heroStyles.badge, background: theme.chipBg, color: theme.chipText, border: `1px solid ${theme.panelBorder}` }}>
  Global Infrastructure Autonomy
</div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={heroStyles.title}
            >
              DevOps AI <span style={{ color: theme.accent }}>Engineering</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ ...heroStyles.subtitle, color: theme.mutedText }}
            >
              Automate deployment pipelines, cloud infrastructure, and system operations with AI. Master the lifecycle of autonomous scaling and self-healing systems.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={heroStyles.actions}
            >
              <button 
                id="enroll-btn-devops-main"
                onClick={() => enrolled ? unenroll(courseId) : enroll(courseId)}
                style={{ ...btnStyles.primary, background: enrolled ? theme.chipBg : theme.accent, color: enrolled ? theme.pageText : "black" }}
              >
                {enrolled ? "Module Tracked" : "Start Learning"} {enrolled ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
              <button style={{ ...btnStyles.secondary, border: `1px solid ${theme.panelBorder}`, color: theme.pageText }}>
                View Pipeline Architecture
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ maxWidth: '900px', margin: '80px auto 0 auto', borderRadius: '32px', overflow: 'hidden', boxShadow: theme.shadow, border: `1px solid ${theme.panelBorder}` }}
            >
              <img src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: 'auto', display: 'block' }} alt="DevOps Pipeline" />
            </motion.div>
          </div>
        </section>

        {/* CORE CONCEPTS */}
        <section id="concepts" style={layoutStyles.section}>
          <div style={layoutStyles.grid}>
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=200&q=80" 
                title="AI Pipeline Gen" 
                desc="Synthesizing multi-cloud CI/CD workflows from domain logic with automated security hardening."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=200&q=80" 
                title="Infra as Code (IaC)" 
                desc="Automating Terraform and Pulumi definitions with intelligent state management and cost analysis."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=200&q=80" 
                title="K8s Optimization" 
                desc="Self-correcting cluster management with AI-driven autoscaling and horizontal pod tuning."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1496065187959-7f07b8353c55?auto=format&fit=crop&w=200&q=80" 
                title="Cloud Resource AI" 
                desc="Dynamic provisioning and governance across AWS, GCP, and Azure with cost-aware intelligence."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=200&q=80" 
                title="Predictive Ops" 
                desc="Automated incident detection and mean-time-to-resolution (MTTR) optimization using LLM observability."
             />
          </div>
        </section>

        {/* PIPELINE VISUALIZATION (CORE FEATURE) */}
        <section id="pipeline-visualization" style={layoutStyles.section}>
            <div style={{ ...layoutStyles.header, textAlign: 'left' }}>
              <h2 style={layoutStyles.title}>Autonomous Pipeline flow</h2>
              <p style={{ color: theme.mutedText }}>Representing the AI-augmented software delivery lifecycle.</p>
            </div>
            
            <div style={{ ...pipelineStyles.container, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
               <div style={pipelineStyles.line} />
               <div style={pipelineStyles.track}>
                  {pipelineStages.map((stage, idx) => (
                    <motion.div
                      role="button"
                      tabIndex={0}
                      key={idx}
                      whileHover={{ scale: 1.05, y: -2 }}
                      onClick={() => setActivePipelineStage(idx)}
                      style={{ 
                        ...pipelineStyles.node, 
                        background: activePipelineStage === idx ? theme.accent : theme.panelBg,
                        borderColor: activePipelineStage === idx ? theme.accent : theme.panelBorder,
                        color: activePipelineStage === idx ? 'white' : theme.pageText,
                        boxShadow: activePipelineStage === idx ? `0 0 30px ${theme.accent}33` : 'none',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        position: 'relative'
                      }}
                    >
                       <img src={stage.img} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: activePipelineStage === idx ? 1 : 0.6 }} alt={stage.title} />
                       <div style={{ position: 'absolute', inset: 0, background: activePipelineStage === idx ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 950, color: 'white', letterSpacing: '0.05em' }}>{stage.title}</span>
                       </div>
                       
                       {activePipelineStage === idx && (
                         <motion.div 
                            layoutId="pipeline-active-indicator"
                            style={{ position: 'absolute', bottom: -10, width: 6, height: 6, borderRadius: '50%', background: theme.accent }} 
                         />
                       )}
                    </motion.div>
                  ))}
               </div>

               <AnimatePresence mode="wait">
                  <motion.div
                    key={activePipelineStage}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    style={{ ...pipelineStyles.infoBox, borderTop: `1px solid ${theme.softBorder}` }}
                  >
                     <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 900, color: theme.accent, textTransform: 'uppercase' }}>AI-Augmented {pipelineStages[activePipelineStage].title} Phase</span>
                     </div>
                     <p style={{ fontSize: '1.2rem', color: theme.pageText, fontWeight: 500, lineHeight: 1.4 }}>{pipelineStages[activePipelineStage].role}</p>
                  </motion.div>
               </AnimatePresence>
            </div>
        </section>

        {/* AI TOOLS */}
        <section id="tools" style={layoutStyles.section}>
            <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>DevOps AI Stack</h2>
              <p style={{ color: theme.mutedText }}>Operationally hardened toolsets for modern delivery.</p>
            </div>
            <div style={layoutStyles.gridSmall}>
               <ToolItem theme={theme} icon={<Github size={20} />} name="GitHub Actions AI" desc="Generate multi-stage workflows." link="https://github.com/features/actions" />
               <ToolItem theme={theme} icon={<Box size={20} />} name="Terraform AI" desc="IaC synthesis and cost guards." link="https://terraform.io" />
               <ToolItem theme={theme} icon={<Box size={20} />} name="Docker AI" desc="Optimizing container manifests." link="https://docker.com" />
               <ToolItem theme={theme} icon={<History size={20} />} name="Kubernetes AI" desc="Predictive cluster orchestration." link="https://kubernetes.io" />
               <ToolItem theme={theme} icon={<Cloud size={20} />} name="AWS Copilot" desc="Intelligent AWS cloud delivery." link="https://aws.amazon.com/copilot/" />
               <ToolItem theme={theme} icon={<Activity size={20} />} name="Datadog AI" desc="Synthetic monitoring and alerts." link="https://datadoghq.com" />
            </div>
        </section>

        {/* PRACTICE SECTION (TERMINAL SIMULATION) */}
        <section id="practice" style={layoutStyles.section}>
           <div style={{ ...labStyles.card, background: '#010204', border: `1px solid ${theme.panelBorder}` }}>
              <div style={{ ...labStyles.header, background: theme.terminalHeader }}>
                 <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
                 </div>
                 <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.4 }}>root@devops-lab: ~/blueprints/pipeline.yaml</span>
                 <div style={{ width: 40 }} />
              </div>
              <div style={labStyles.content}>
                 <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                    <span style={{ color: theme.accent, fontWeight: 900 }}>$</span>
                    <span style={{ color: theme.mutedText }}>infra-syth --blueprint-ai</span>
                 </div>
                 <pre style={{ margin: 0, padding: 24, background: 'rgba(255,255,255,0.02)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <code style={{ fontSize: '1.2rem', lineHeight: 1.6, color: '#f8fafc', display: 'block', whiteSpace: 'pre-wrap' }}>{promptText}</code>
                 </pre>
                 <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
                    <button onClick={copyPrompt} style={{ ...labStyles.btn, background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                       {copied ? "Logic Copied" : "Copy Prompt"} <ClipboardCopy size={16} />
                    </button>
                    <button style={{ ...labStyles.btn, background: theme.accent, color: 'black' }}>
                       Generate Pipeline Structure <Zap size={16} />
                    </button>
                 </div>
              </div>
           </div>
        </section>

        {/* REAL-WORLD USE CASES */}
        <section id="use-cases" style={layoutStyles.section}>
           <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>Production Case Studies</h2>
              <p style={{ color: theme.mutedText }}>How leading cloud teams are scaling with DevOps AI.</p>
           </div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
              <UseCaseCard 
                theme={theme}
                title="SaaS Deployment Pipeline"
                problem="Sequential builds taking 45min per commit."
                solution="AI-driven parallelization and build-tree caching."
                impact="Build time reduced to < 4min with zero logic fail."
              />
              <UseCaseCard 
                theme={theme}
                title="Microservices Mesh"
                problem="Complex cluster networking causing high latency."
                solution="AI-optimized service mesh mesh configuration tuning."
                impact="30% reduction in inter-service latency overhead."
              />
              <UseCaseCard 
                theme={theme}
                title="Cloud Cost Optimization"
                problem="Infrastructure drift causing $15k/mo waste."
                solution="Autonomous termination of ghost resources via AI."
                impact="Synchronous $180k/year operational savings."
              />
           </div>
        </section>

        {/* FINAL CTA */}
        <footer id="cta" style={{ ...ctaStyles.base, background: `linear-gradient(135deg, ${theme.accent}33 0%, #000 100%)`, border: `1px solid ${theme.accent}44` }}>
           <h2 style={ctaStyles.title}>Automate infrastructure with AI intelligence</h2>
           <p style={{ opacity: 0.6, marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto', fontSize: '1.2rem' }}>Become an AI-driven DevOps engineer and master the future of cloud operations.</p>
           <button 
             id="enroll-footer-devops-main"
             onClick={() => enrolled ? null : enroll(courseId)}
             style={{ ...ctaStyles.btn, background: theme.accent, color: 'black' }}
           >
             {enrolled ? "Module Tracked" : "Join DevOps AI Course"} <ArrowRight size={20} />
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
      whileHover={{ y: -8, boxShadow: theme.shadow, borderColor: theme.accent }}
      style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
    >
      <div style={{ ...cardStyles.icon, overflow: 'hidden', background: theme.chipBg }}>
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
      whileHover={{ scale: 1.02, background: 'rgba(255,255,255,0.04)' }}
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

function UseCaseCard({ theme, title, problem, solution, impact }: { theme: Theme; title: string; problem: string; solution: string; impact: string }) {
  return (
    <div style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
       <h4 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 20 }}>{title}</h4>
       <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
             <div style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.4, marginBottom: 4 }}>Scenario Context</div>
             <div style={{ fontSize: '0.9rem', color: theme.mutedText }}>{problem}</div>
          </div>
          <div>
             <div style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', color: theme.accent, marginBottom: 4 }}>AI Implementation</div>
             <div style={{ fontSize: '0.9rem', color: theme.pageText }}>{solution}</div>
          </div>
          <div style={{ paddingTop: 16, borderTop: `1px solid ${theme.softBorder}` }}>
             <div style={{ fontSize: '0.9rem', fontWeight: 900, color: theme.accent2 }}>Impact: {impact}</div>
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
  container: { maxWidth: "1200px", margin: "0 auto", padding: "80px 24px", position: "relative" as const, zIndex: 1 },
  section: { marginBottom: 160 },
  header: { textAlign: "center" as const, marginBottom: 56 },
  title: { fontSize: "3rem", fontWeight: 950, marginBottom: 12, letterSpacing: "-0.04em" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 },
  gridSmall: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 },
};

const heroStyles = {
  base: { textAlign: "center" as const, marginBottom: 160, paddingTop: 60, position: "relative" as const },
  visuals: { position: 'absolute' as const, inset: 0, zIndex: 0, pointerEvents: 'none' as const },
  line: { position: 'absolute' as const, left: 0, right: 0, height: '1px', opacity: 0.3 },
  badge: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 99, fontSize: "0.75rem", fontWeight: 900, marginBottom: 32, textTransform: 'uppercase' as const, letterSpacing: '0.08em' },
  title: { fontSize: "clamp(3.5rem, 10vw, 6rem)", fontWeight: 950, letterSpacing: "-0.06em", lineHeight: 1, marginBottom: 32 },
  subtitle: { fontSize: "1.35rem", maxWidth: 700, margin: "0 auto 48px auto", lineHeight: 1.6, opacity: 0.8 },
  actions: { display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" as const },
};

const btnStyles = {
  primary: { display: "flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, fontSize: "1.1rem", fontWeight: 900, border: "none", cursor: "pointer", transition: "all 0.2s", boxShadow: '0 10px 20px rgba(0, 255, 170, 0.15)' },
  secondary: { display: "flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, fontSize: "1.1rem", fontWeight: 900, background: "transparent", cursor: "pointer" },
};

const cardStyles = {
  base: { padding: 40, borderRadius: 40, transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s" },
  icon: { width: 60, height: 60, borderRadius: 16, display: "grid", placeItems: "center", marginBottom: 24 },
  title: { fontSize: "1.3rem", fontWeight: 900, marginBottom: 16 },
  text: { fontSize: "0.95rem", lineHeight: 1.6 },
};

const pipelineStyles = {
  container: { borderRadius: 48, padding: 48, position: 'relative' as const, overflow: 'hidden' as const },
  line: { position: 'absolute' as const, top: '50%', left: '80px', right: '80px', height: '1px', background: 'rgba(255,255,255,0.05)', transform: 'translateY(-120px)', zIndex: 0 },
  track: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' as const, zIndex: 1, marginBottom: 48 },
  node: { width: 100, height: 100, borderRadius: 28, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' as const, border: '1px solid', transition: 'all 0.3s', padding: 0 },
  infoBox: { paddingTop: 48, maxWidth: 800 },
};

const toolStyles = {
  base: { display: "flex", alignItems: "center", gap: 20, padding: 24, borderRadius: 24, textDecoration: "none", color: "inherit" },
};

const labStyles = {
  card: { borderRadius: 40, overflow: 'hidden' as const },
  header: { padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  content: { padding: 48 },
  btn: { display: 'flex', alignItems: 'center', gap: 10, padding: '14px 28px', borderRadius: 14, border: 'none', fontWeight: 900, cursor: 'pointer' },
};

const ctaStyles = {
  base: { padding: "140px 40px", borderRadius: 60, textAlign: "center" as const, position: "relative" as const, overflow: "hidden" as const },
  title: { fontSize: "3.5rem", fontWeight: 950, marginBottom: 20, letterSpacing: "-0.04em", color: "white" },
  btn: { display: "inline-flex", alignItems: "center", gap: 12, padding: "20px 56px", borderRadius: 20, fontWeight: 950, border: "none", cursor: "pointer", fontSize: "1.2rem", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" },
};
