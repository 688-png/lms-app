import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useProgress } from "../../context/ProgressContext";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  Layout,
  Database,
  Cpu,
  Globe,
  ExternalLink,
  Server,
  Zap,
  Terminal,
  Layers,
  Network,
  Share2,
  Box,
  Component,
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
};

export default function SystemDesignAICourse() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const modules = [
    { id: "sd-1", title: "Scalability Fundamentals", duration: "1 hour", topics: ["Vertical vs Horizontal", "Load Balancing", "AI Synthesis"] },
    { id: "sd-2", title: "Database Architecture", duration: "2 hours", topics: ["Sharding Strategies", "Replication", "CAP Theorem"] },
    { id: "sd-3", title: "Caching & Performance", duration: "1.5 hours", topics: ["Redis Patterns", "CDN Optimization", "Edge Computing"] },
    { id: "sd-4", title: "Event-Driven Mesh", duration: "2 hours", topics: ["Kafka Fabrics", "Pub/Sub Autonomy", "Message Guarantees"] },
  ];

  const { enroll, unenroll, isEnrolled, toggleLesson, isLessonComplete } = useProgress();
  const courseId = "system-design-ai";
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
            accent3: "#0891b2",
            accentText: "#ffffff",
            chipBg: "rgba(37, 99, 235, 0.05)",
            chipText: "#2563eb",
            shadow: "0 10px 30px rgba(0,0,0,0.05)",
            glass: "rgba(0, 0, 0, 0.02)",
          };

  const promptText = `Design a scalable Uber-like system handling 1M users:
- Client (Rider/Driver)
- API Gateway for load balancing
- Maps Service + Real-time Location (WebSockets)
- Payment + Order processing
- SQL (Transaction) + NoSQL (Location History) DBs
- Redis for caching available drivers`;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <Globe size={14} /> },
    { id: "patterns", label: "Architecture Patterns", icon: <Layout size={14} /> },
    { id: "tools", label: "AI Tools", icon: <Cpu size={14} /> },
    { id: "lab", label: "Practice Lab", icon: <FlaskConical size={14} /> },
  ];

  return (
    <div style={{ ...pageStyles.base, background: theme.pageBg, color: theme.pageText }}>
      {/* GRID BACKGROUND Overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: `radial-gradient(${theme.panelBorder} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        opacity: dark ? 0.2 : 0.4,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* HEADER */}
      <nav style={{ ...navStyles.base, borderBottom: `1px solid ${theme.softBorder}`, background: theme.panelBg, backdropFilter: 'blur(20px)' }}>
        <Link id="nav-brand-system-design-v2" to="/courses" style={navStyles.brand}>
          <div style={{ ...navStyles.brandMark, background: theme.accent2 }}>
            <Network size={18} color="white" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', opacity: 0.6, letterSpacing: '0.1em' }}>Staff Engineering</span>
            <span style={{ fontSize: '1rem', fontWeight: 900 }}>System Design AI</span>
          </div>
        </Link>
        <div style={navStyles.actions}>
  <Link to="/dashboard" style={{ ...navStyles.link, color: theme.pageText }}>Dashboard</Link>
</div>
      </nav>

      <main style={layoutStyles.container}>
        {/* HERO SECTION */}
        <section id="hero-system-design" style={heroStyles.base}>
          <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
             {/* Animated Gradients */}
             <motion.div 
               animate={{ 
                 scale: [1, 1.3, 1],
                 opacity: [0.1, 0.2, 0.1],
                 rotate: [0, 90, 0]
               }}
               transition={{ duration: 12, repeat: Infinity }}
               style={{
                 position: "absolute",
                 top: "0%",
                 left: "10%",
                 width: "80%",
                 height: "80%",
                 background: `radial-gradient(circle, ${theme.accent2}33 0%, transparent 70%)`,
                 filter: "blur(120px)"
               }}
             />
             <motion.div 
               animate={{ 
                 opacity: [0.05, 0.15, 0.05],
                 x: [0, 100, 0]
               }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               style={{
                 position: "absolute",
                 bottom: "0%",
                 right: "10%",
                 width: "60%",
                 height: "60%",
                 background: `radial-gradient(circle, ${theme.accent3}22 0%, transparent 70%)`,
                 filter: "blur(100px)"
               }}
             />
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ ...heroStyles.badge, background: theme.chipBg, color: theme.chipText, border: `1px solid ${theme.panelBorder}` }}>
  Architect the Future
</div>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              style={heroStyles.title}
            >
              System Design <span style={{ color: theme.accent2 }}>AI Engineering</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ ...heroStyles.subtitle, color: theme.mutedText }}
            >
              Design scalable, distributed systems using AI-assisted architecture thinking. Master the art of complex infrastructure modeling.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={heroStyles.actions}
            >
              <button 
                id="enroll-btn-system-design-main"
                onClick={() => enrolled ? unenroll(courseId) : enroll(courseId)}
                style={{ ...btnStyles.primary, background: enrolled ? theme.chipBg : theme.accent2, color: enrolled ? theme.pageText : "white" }}
              >
                {enrolled ? "Module Tracked" : "Start Learning"} {enrolled ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
              <button style={{ ...btnStyles.secondary, border: `1px solid ${theme.panelBorder}`, color: theme.pageText }}>
                Open Architecture Lab
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ maxWidth: '900px', margin: '80px auto 0 auto', borderRadius: '32px', overflow: 'hidden', boxShadow: theme.shadow, border: `1px solid ${theme.panelBorder}` }}
            >
              <img src="https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: 'auto', display: 'block' }} alt="System Architecture Design" />
            </motion.div>
          </div>
        </section>

        {/* CORE LEARNING SECTION */}
        <section id="concepts" style={layoutStyles.section}>
          <div style={layoutStyles.grid}>
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=200&q=80" 
                title="AI Architecture Generation" 
                desc="Transition from monolith to microservices and event-driven systems using AI synthesis."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=200&q=80" 
                title="Scalability Planning" 
                desc="Automate horizontal scaling, load balancing, and complex caching strategies with AI reasoning."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=200&q=80" 
                title="Database Architecture" 
                desc="Intelligent selection of SQL, NoSQL, and Vector DBs with automated sharding and replication logic."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&w=200&q=80" 
                title="Distributed Systems" 
                desc="Model CAP theorem trade-offs and consistency patterns across massive global regions."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=200&q=80" 
                title="API & Service Mesh" 
                desc="Design resilient API gateways and secure service meshes for high-density microservice environments."
             />
             <ConceptCard 
                theme={theme} 
                image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=200&q=80" 
                title="Trade-off Analysis" 
                desc="Conduct deep AI-assisted evaluations of latency, consistency, and cost for ہر component."
             />
          </div>
        </section>

        {/* INTERACTIVE TABS */}
        <section id="tabs" style={layoutStyles.section}>
           <div style={tabStyles.list}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...tabStyles.button,
                    color: activeTab === tab.id ? theme.accent2 : theme.mutedText,
                    borderBottom: activeTab === tab.id ? `2px solid ${theme.accent2}` : 'none'
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
           </div>
           <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                style={{ ...tabStyles.content, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
              >
                 {activeTab === "overview" && <TabOverview theme={theme} />}
                 {activeTab === "patterns" && <TabPatterns theme={theme} />}
                 {activeTab === "tools" && <TabTools theme={theme} />}
                 {activeTab === "lab" && <TabLab theme={theme} promptText={promptText} copyPrompt={copyPrompt} copied={copied} />}
              </motion.div>
           </AnimatePresence>
        </section>

        {/* CURRICULUM SECTION */}
        <section id="curriculum" style={layoutStyles.section}>
          <div style={layoutStyles.header}>
            <h2 style={layoutStyles.title}>Curriculum Track</h2>
            <p style={{ color: theme.mutedText }}>Engineering the blueprint of highly available systems.</p>
          </div>
          <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
             {modules.map((m, i) => {
               const finished = isLessonComplete(courseId, m.id);
               return (
                 <motion.div 
                   key={i}
                   whileHover={{ x: enrolled ? 10 : 0 }}
                   onClick={() => enrolled && toggleLesson(courseId, m.id)}
                   style={{ 
                     padding: '24px 32px', 
                     background: finished ? `${theme.accent2}11` : theme.panelBg, 
                     border: `1px solid ${finished ? theme.accent2 : theme.panelBorder}`, 
                     borderRadius: 24,
                     display: 'flex',
                     justifyContent: 'space-between',
                     alignItems: 'center',
                     cursor: enrolled ? 'pointer' : 'default',
                     opacity: enrolled ? 1 : 0.6
                   }}
                 >
                   <div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                       <span style={{ 
                         width: 24, 
                         height: 24, 
                         borderRadius: '50%', 
                         background: finished ? theme.accent2 : theme.mutedText, 
                         color: 'white', 
                         display: 'grid', 
                         placeItems: 'center', 
                         fontSize: '0.7rem', 
                         fontWeight: 900 
                       }}>
                         {finished ? <CheckCircle2 size={14} /> : i + 1}
                       </span>
                       <h4 style={{ fontSize: '1.2rem', fontWeight: 900, color: finished ? theme.accent2 : theme.pageText }}>{m.title}</h4>
                     </div>
                     <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {m.topics.map(t => (
                          <span key={t} style={{ fontSize: '0.75rem', color: theme.mutedText, background: theme.glass, padding: '4px 10px', borderRadius: 6 }}>{t}</span>
                        ))}
                     </div>
                   </div>
                   <div style={{ textAlign: 'right', minWidth: 80 }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.5 }}>{finished ? 'Completed' : 'Duration'}</div>
                      <div style={{ fontWeight: 800, color: finished ? theme.accent2 : theme.mutedText }}>{finished ? 'DONE' : m.duration}</div>
                   </div>
                 </motion.div>
               );
             })}
          </div>
        </section>

        {/* SYSTEM THINKING VISUALIZATION */}
        <section id="visualization" style={layoutStyles.section}>
            <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>Distributed Lifecycle</h2>
              <p style={{ color: theme.mutedText }}>Representing an AI-managed request flow in a distributed environment.</p>
            </div>
            <div style={vizStyles.container}>
   <VizNode theme={theme} icon={<Globe size={20} />} label="User" />
   <ArrowRight size={20} style={{ opacity: 0.3 }} />
   <VizNode theme={theme} icon={<Zap size={20} />} label="Edge CDN" />
   <ArrowRight size={20} style={{ opacity: 0.3 }} />
   <VizNode theme={theme} icon={<Server size={20} />} label="LB" active />
   <ArrowRight size={20} style={{ opacity: 0.3 }} />
   <VizNode theme={theme} icon={<Component size={20} />} label="Service" />
   <ArrowRight size={20} style={{ opacity: 0.3 }} />
   <VizNode theme={theme} icon={<Database size={20} />} label="DB" />
</div>
        </section>

        {/* ADVANCED CONCEPTS */}
        <section id="advanced" style={layoutStyles.section}>
           <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>Architectural Mastery</h2>
              <p style={{ color: theme.mutedText }}>Deep-dive into the mathematical core of system design.</p>
           </div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
              <ConceptBlock theme={theme} title="CAP Theorem" desc="Consistency, Availability, and Partition Tolerance decisions via AI Simulation." />
              <ConceptBlock theme={theme} title="Consistent Hashing" desc="Intelligent ring-based distribution for elastic cluster scaling." />
              <ConceptBlock theme={theme} title="Caching Layers" desc="Orchestrating CDN, Regional, and In-memory caches for <10ms latencies." />
              <ConceptBlock theme={theme} title="Event-Driven mesh" desc="Designing robust Kafka/RabbitMQ fabrics for asynchronous autonomy." />
           </div>
        </section>

        {/* USE CASES */}
        <section id="use-cases" style={layoutStyles.section}>
           <div style={layoutStyles.header}>
              <h2 style={layoutStyles.title}>Industry Blueprints</h2>
              <p style={{ color: theme.mutedText }}>How world-class systems are architected with AI assistance.</p>
           </div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
              <CaseStudyCard theme={theme} title="SaaS Multi-tenant" desc="Isolating millions of clients with zero-bleed resource governance." icon={<Layers size={20} />} />
              <CaseStudyCard theme={theme} title="E-commerce Scale" desc="Architecting for flash-sale peak traffic with autonomous sharding." icon={<Box size={20} />} />
              <CaseStudyCard theme={theme} title="Video Streaming" desc="Managing multi-region ingest and global delivery networks." icon={<Play size={20} />} />
              <CaseStudyCard theme={theme} title="Inference Pipelines" desc="Low-latency GPU-backed services for real-time AI responses." icon={<Cpu size={20} />} />
           </div>
        </section>

        {/* FINAL CTA FOOTER */}
        <footer id="cta-footer" style={{ ...ctaStyles.base, background: `linear-gradient(135deg, ${theme.accent2} 0%, #000 100%)` }}>
           <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, transparent, ${theme.accent2}, transparent)` }} />
           <h2 style={ctaStyles.title}>Think like a Staff Engineer with AI</h2>
           <p style={{ opacity: 0.6, marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto', fontSize: '1.2rem' }}>Master system design at scale using AI-assisted architectural reasoning.</p>
           <button 
             id="join-system-design-footer"
             onClick={() => enrolled ? null : enroll(courseId)}
             style={{ ...ctaStyles.btn, background: theme.accent2, color: 'white' }}
           >
             {enrolled ? "Module Tracked" : "Continue to Capstone Path"} <ArrowRight size={20} />
           </button>
        </footer>
      </main>
    </div>
  );
}

/* --- TAB CONTENTS --- */

function TabOverview({ theme }: { theme: Theme }) {
  return (
    <div>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 16 }}>The Future of Architecture</h3>
      <p style={{ color: theme.mutedText, lineHeight: 1.8, marginBottom: 24 }}>
        System design in the AI era is no longer about drawing boxes. It's about reasoning through millions of possible trade-offs. Using AI, we can simulate traffic spikes, test consistency failures, and generate infrastructure-as-code blueprints in seconds.
      </p>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
         <div style={{ padding: '12px 24px', background: theme.chipBg, borderRadius: 12, fontSize: '0.9rem', fontWeight: 700, color: theme.chipText }}>Distributed Systems</div>
         <div style={{ padding: '12px 24px', background: theme.chipBg, borderRadius: 12, fontSize: '0.9rem', fontWeight: 700, color: theme.chipText }}>Cloud Architecture</div>
         <div style={{ padding: '12px 24px', background: theme.chipBg, borderRadius: 12, fontSize: '0.9rem', fontWeight: 700, color: theme.chipText }}>Trade-off Analysis</div>
      </div>
    </div>
  );
}

function TabPatterns({ theme }: { theme: Theme }) {
  const patterns = [
    { title: "Event-Driven", icon: <Zap size={18} />, desc: "Asynchronous communication via message brokers." },
    { title: "Micro-Frontend", icon: <Layout size={18} />, desc: "Decoupling large-scale UI teams for modular delivery." },
    { title: "Data Mesh", icon: <Database size={18} />, desc: "Decentralized data governance for staff-level teams." },
    { title: "CQRS", icon: <History size={18} />, desc: "Separating read and write operations for peak performance." },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
      {patterns.map((p, i) => (
        <div key={i} style={{ padding: 24, borderRadius: 20, border: `1px solid ${theme.softBorder}`, background: theme.glass }}>
           <div style={{ color: theme.accent2, marginBottom: 12 }}>{p.icon}</div>
           <div style={{ fontWeight: 800, marginBottom: 8 }}>{p.title}</div>
           <div style={{ fontSize: '0.85rem', color: theme.mutedText }}>{p.desc}</div>
        </div>
      ))}
    </div>
  );
}

function TabTools({ theme }: { theme: Theme }) {
  const tools = [
    { name: "Excalidraw AI", desc: "Architecture diagrams via prompts.", link: "https://excalidraw.com" },
    { name: "Whimsical AI", desc: "Intelligent system flow generation.", link: "https://whimsical.com" },
    { name: "ChatGPT Architect", desc: "Scenario-based system interviewer.", link: "https://chatgpt.com" },
    { name: "AWS Design tools", desc: "Native cloud architecture review.", link: "https://aws.amazon.com" },
    { name: "Terraform AI", desc: "Automated IaC synthesis.", link: "https://terraform.io" },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
       {tools.map((t, i) => (
         <ToolItem key={i} theme={theme} icon={<Share2 size={18} />} name={t.name} desc={t.desc} link={t.link} />
       ))}
    </div>
  );
}

function TabLab({ theme, promptText, copyPrompt, copied }: { 
  theme: Theme, 
  promptText: string, 
  copyPrompt: () => void, 
  copied: boolean 
}) {
  return (
    <div>
       <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <Terminal size={18} color={theme.accent2} />
          <h4 style={{ fontWeight: 950 }}>Architecture Lab Synthesis</h4>
       </div>
       <div style={{ background: '#020617', padding: 24, borderRadius: 16, border: `1px solid ${theme.softBorder}`, marginBottom: 24 }}>
          <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '1rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
             <code>{promptText}</code>
          </pre>
       </div>
       <div style={{ display: 'flex', gap: 16 }}>
          <button onClick={copyPrompt} style={{ ...btnStyles.primary, background: theme.accent2, color: 'white', padding: '12px 24px', fontSize: '0.9rem' }}>
             {copied ? "Logic Copied" : "Copy Prompt"} <ClipboardCopy size={16} />
          </button>
       </div>
       
       <div style={{ marginTop: 40, paddingTop: 40, borderTop: `1px solid ${theme.softBorder}` }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.5, marginBottom: 20 }}>System Flow Preview</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: theme.glass, padding: 24, borderRadius: 16, border: `1px solid ${theme.softBorder}`, justifyContent: 'center', overflowX: 'auto' }}>
              <FlowBox label="Client" theme={theme} />
              <ArrowRight size={14} style={{ opacity: 0.2 }} />
              <FlowBox label="Gateway" theme={theme} active />
              <ArrowRight size={14} style={{ opacity: 0.2 }} />
              <FlowBox label="Services" theme={theme} />
              <ArrowRight size={14} style={{ opacity: 0.2 }} />
              <FlowBox label="Storage" theme={theme} />
          </div>
       </div>
    </div>
  );
}

/* --- SHARED COMPONENTS --- */

function ConceptCard({ theme, image, title, desc }: { theme: Theme; image: string; title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -8, boxShadow: theme.shadow }}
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
      href={link} target="_blank" rel="noreferrer"
      whileHover={{ scale: 1.02, background: theme.glass }}
      style={{ ...toolStyles.base, background: theme.glass, border: `1px solid ${theme.panelBorder}` }}
    >
       <div style={{ color: theme.accent2 }}>{icon}</div>
       <div style={{ flexGrow: 1 }}>
          <div style={{ fontWeight: 800 }}>{name}</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{desc}</div>
       </div>
       <ExternalLink size={14} style={{ opacity: 0.2 }} />
    </motion.a>
  );
}

function ConceptBlock({ theme, title, desc }: { theme: Theme; title: string; desc: string }) {
  return (
    <div style={{ padding: 40, borderRadius: 32, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
       <h4 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 12 }}>{title}</h4>
       <p style={{ color: theme.mutedText, fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function CaseStudyCard({ theme, title, desc, icon }: { theme: Theme; title: string; desc: string; icon: React.ReactNode }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      style={{ ...cardStyles.base, padding: 32, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
    >
       <div style={{ color: theme.accent3, marginBottom: 20 }}>{icon}</div>
       <h4 style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: 12 }}>{title}</h4>
       <p style={{ color: theme.mutedText, fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
    </motion.div>
  );
}

function VizNode({ theme, icon, label, active }: { theme: Theme; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
       <div style={{ 
         width: 60, height: 60, borderRadius: 16, 
         background: active ? theme.accent2 : theme.glass, 
         border: `1px solid ${active ? theme.accent2 : theme.panelBorder}`, 
         display: 'grid', placeItems: 'center', color: active ? 'white' : theme.pageText,
         boxShadow: active ? `0 0 20px ${theme.accent2}44` : 'none'
       }}>
          {icon}
       </div>
       <span style={{ fontSize: '0.75rem', fontWeight: 800, opacity: active ? 1 : 0.5 }}>{label}</span>
    </div>
  );
}

function FlowBox({ label, theme, active }: { label: string; theme: Theme; active?: boolean }) {
  return (
    <div style={{ 
      padding: '12px 24px', borderRadius: 12, 
      background: active ? theme.accent2 + '22' : 'transparent',
      border: `1px solid ${active ? theme.accent2 : theme.softBorder}`,
      color: active ? theme.accent2 : theme.mutedText,
      fontSize: '0.8rem', fontWeight: 800
    }}>
      {label}
    </div>
  );
}

function FlaskConical(props: { size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={props.size || 24} 
      height={props.size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M10 2v7.5" />
      <path d="M14 2v7.5" />
      <path d="M8.5 2h7" />
      <path d="M14 9.5a5 5 0 1 1-4 0" />
      <path d="M5.5 16h13" />
    </svg>
  );
}

function Play(props: { size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={props.size || 24} 
      height={props.size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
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
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 },
};

const heroStyles = {
  base: { textAlign: "center" as const, marginBottom: 160, paddingTop: 80, position: "relative" as const },
  badge: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 99, fontSize: "0.8rem", fontWeight: 900, marginBottom: 32, textTransform: 'uppercase' as const, letterSpacing: '0.05em' },
  title: { fontSize: "clamp(3.5rem, 10vw, 5.5rem)", fontWeight: 950, letterSpacing: "-0.06em", lineHeight: 1, marginBottom: 32 },
  subtitle: { fontSize: "1.4rem", maxWidth: 700, margin: "0 auto 48px auto", lineHeight: 1.6, opacity: 0.8 },
  actions: { display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" as const },
};

const btnStyles = {
  primary: { display: "flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, fontSize: "1.1rem", fontWeight: 900, border: "none", cursor: "pointer", transition: "all 0.2s" },
  secondary: { display: "flex", alignItems: "center", gap: 12, padding: "18px 40px", borderRadius: 16, fontSize: "1.1rem", fontWeight: 900, background: "transparent", cursor: "pointer" },
};

const cardStyles = {
  base: { padding: 48, borderRadius: 40, transition: "transform 0.2s, box-shadow 0.2s" },
  icon: { width: 64, height: 64, borderRadius: 20, display: "grid", placeItems: "center", marginBottom: 32 },
  title: { fontSize: "1.4rem", fontWeight: 900, marginBottom: 16 },
  text: { fontSize: "1rem", lineHeight: 1.7 },
};

const tabStyles = {
  list: { display: "flex", justifyContent: "center", gap: 40, borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: 48 },
  button: { background: 'none', border: 'none', paddingBottom: 16, cursor: 'pointer', fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10, transition: 'all 0.3s' },
  content: { padding: 48, borderRadius: 40 },
};

const vizStyles = {
  container: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 60, flexWrap: 'wrap' as const },
};

const toolStyles = {
  base: { display: "flex", alignItems: "center", gap: 20, padding: 24, borderRadius: 24, textDecoration: "none", color: "inherit" },
};

const ctaStyles = {
  base: { padding: "140px 40px", borderRadius: 60, textAlign: "center" as const, position: "relative" as const, overflow: "hidden" as const },
  title: { fontSize: "3.5rem", fontWeight: 950, marginBottom: 20, letterSpacing: "-0.04em", color: "white" },
  btn: { display: "inline-flex", alignItems: "center", gap: 12, padding: "20px 56px", borderRadius: 20, fontWeight: 950, border: "none", cursor: "pointer", fontSize: "1.2rem", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" },
};
