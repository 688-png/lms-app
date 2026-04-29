import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useProgress } from "../../context/ProgressContext";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  FlaskConical,
  ShieldCheck,
  ExternalLink,
  Layers,
  Activity,
  ShieldAlert,
  Ghost,
  Cpu,
  Bot,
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

export default function TestingAICourse() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const { enroll, unenroll, isEnrolled, toggleLesson, isLessonComplete } = useProgress();
  const courseId = "testing-ai";
  const enrolled = isEnrolled(courseId);

  const theme: Theme = {
            pageBg: "#f8fafc",
            pageText: "#0f172a",
            mutedText: "#64748b",
            panelBg: "rgba(255, 255, 255, 0.8)",
            panelBorder: "rgba(0, 0, 0, 0.05)",
            softBorder: "rgba(0, 0, 0, 0.02)",
            accent: "#7c3aed",
            accent2: "#dc2626",
            accentText: "#ffffff",
            chipBg: "rgba(124, 58, 237, 0.05)",
            chipText: "#7c3aed",
            shadow: "0 10px 30px rgba(0,0,0,0.05)",
            glass: "rgba(0, 0, 0, 0.02)",
          };

  const prompts = [
    "Generate Jest test cases for a user authentication API including JWT validation and rate limiting scenarios.",
    "Create a Cypress E2E test suite for a multi-step checkout flow, handling dynamic wait times and loading states.",
    "Generate Playwright scripts for cross-browser visual testing of a responsive dashboard component.",
    "Write a k6 performance testing script that simulates 500 concurrent users hitting a search endpoint with ramp-up periods.",
    "Synthesize a Gremlin chaos engineering experiment to test service resilience when the database connection is throttled.",
  ];

  const modules = [
    { id: "mod-1", title: "Foundations of AI QA", duration: "45 mins", topics: ["Traditional vs AI Testing", "Agentic QA Workflows", "Prompting for Precision"] },
    { id: "mod-2", title: "Autonomous Script Generation", duration: "1.5 hours", topics: ["Synthesizing E2E Suites", "API Contract Automation", "Mocking with AI"] },
    { id: "mod-3", title: "Self-Healing & Maintenance", duration: "1 hour", topics: ["Dynamic Locators", "AI-Driven Regression", "Reducing Flakiness"] },
    { id: "mod-4", title: "Advanced Observability", duration: "2 hours", topics: ["Log-Based Bug Prediction", "AI Visual Audits", "Performance Synthesis"] },
  ];

  const [activePrompt, setActivePrompt] = useState(0);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompts[activePrompt]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: <Layers size={14} /> },
    { id: "tools", label: "AI Tools", icon: <Cpu size={14} /> },
    { id: "strategies", label: "Testing Strategies", icon: <ShieldCheck size={14} /> },
    { id: "lab", label: "Practice Lab", icon: <FlaskConical size={14} /> },
  ];

  return (
    <div style={{ ...pageStyles.base, background: theme.pageBg, color: theme.pageText }}>
      {/* GRID BACKGROUND */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `radial-gradient(${theme.panelBorder} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          opacity: dark ? 0.3 : 0.5,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* HEADER */}
      <nav style={{ ...navStyles.base, borderBottom: `1px solid ${theme.softBorder}`, background: theme.panelBg, backdropFilter: "blur(20px)" }}>
        <Link id="nav-brand-testing-ai" to="/courses" style={navStyles.brand}>
          <div style={{ ...navStyles.brandMark, background: theme.accent }}>
            <ShieldCheck size={18} color="white" />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "0.6rem", fontWeight: 800, textTransform: "uppercase", opacity: 0.6, letterSpacing: "0.1em" }}>QA Engineering</span>
            <span style={{ fontSize: "1rem", fontWeight: 900 }}>AI Testing Academy</span>
          </div>
        </Link>
        <div style={navStyles.actions}>
  <Link to="/dashboard" style={{ ...navStyles.link, color: theme.pageText }}>Dashboard</Link>
</div>
      </nav>

      <main style={layoutStyles.container}>
        {/* HERO SECTION */}
        <section id="hero-testing" style={heroStyles.base}>
          <div style={heroStyles.visuals}>
            <motion.div
              animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{
                position: "absolute",
                top: "-20%",
                left: "10%",
                width: "80%",
                height: "140%",
                background: `radial-gradient(circle, ${theme.accent}22 0%, transparent 70%)`,
                filter: "blur(80px)",
              }}
            />
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ ...heroStyles.badge, background: theme.chipBg, color: theme.chipText, border: `1px solid ${theme.panelBorder}` }}>
  Defect-Free Deployment Strategy
</div>
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              style={heroStyles.title}
            >
              AI-Powered <span style={{ color: theme.accent }}>Software Testing</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ ...heroStyles.subtitle, color: theme.mutedText }}
            >
              Automate QA cycles, detect hidden bugs, and synthesize robust test suites with next-generation AI agents.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={heroStyles.actions}
            >
              <button
                id="enroll-btn-testing-main"
                onClick={() => (enrolled ? unenroll(courseId) : enroll(courseId))}
                style={{ ...btnStyles.primary, background: enrolled ? theme.chipBg : theme.accent, color: "white" }}
              >
                {enrolled ? "Currently Enrolled" : "Start Testing Lab"} {enrolled ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
              <button style={{ ...btnStyles.secondary, border: `1px solid ${theme.panelBorder}`, color: theme.pageText }}>
                Continue Learning
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ maxWidth: '900px', margin: '80px auto 0 auto', borderRadius: '32px', overflow: 'hidden', boxShadow: theme.shadow, border: `1px solid ${theme.panelBorder}` }}
            >
              <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80" style={{ width: '100%', height: 'auto', display: 'block' }} alt="QA Testing Lab" />
            </motion.div>
          </div>
        </section>

        {/* AI IN TESTING CORE SECTION */}
        <section id="core-concepts" style={layoutStyles.section}>
          <div style={layoutStyles.grid}>
            <ConceptCard
              theme={theme}
              image="https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=200&q=80"
              title="Autonomous Test Generation"
              desc="Generate unit, integration, and E2E tests automatically from your source code and documentation."
            />
            <ConceptCard
              theme={theme}
              image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=200&q=80"
              title="Predictive Bug Detection"
              desc="AI monitors application logs and UI behavior to identify potential defects before they reach production."
            />
            <ConceptCard
              theme={theme}
              image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=200&q=80"
              title="Regression Automation"
              desc="Synthesize adaptive regression suites that evolve with your codebase, reducing manual maintenance."
            />
            <ConceptCard
              theme={theme}
              image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=200&q=80"
              title="UI Testing Optimization"
              desc="Self-healing locators for Playwright and Cypress that eliminate flakiness caused by DOM changes."
            />
            <ConceptCard
              theme={theme}
              image="https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&w=200&q=80"
              title="AI API Assertions"
              desc="Automatically generate complex contract tests and response validations for massive microservice meshes."
              style={{ accentColor: theme.accent2 }}
            />
            <ConceptCard
              theme={theme}
              image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=200&q=80"
              title="Coverage Intelligence"
              desc="AI identifies missing test paths and recommends scenarios based on real-world user interaction data."
            />
          </div>
        </section>

        {/* INTERACTIVE TABS */}
        <section id="interactive-tabs" style={layoutStyles.section}>
          <div style={tabStyles.container}>
            <div style={{ ...tabStyles.list, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    ...tabStyles.button,
                    color: activeTab === tab.id ? theme.accent : theme.mutedText,
                    background: activeTab === tab.id ? theme.glass : "transparent",
                  }}
                >
                  {tab.icon} {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="active-tab-testing"
                      style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: theme.accent }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div style={tabStyles.content}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "overview" && <OverviewTab theme={theme} />}
                  {activeTab === "tools" && <ToolsTab theme={theme} />}
                  {activeTab === "strategies" && <StrategiesTab theme={theme} />}
                  {activeTab === "lab" && <LabTab theme={theme} activePrompt={activePrompt} setActivePrompt={setActivePrompt} prompts={prompts} copyPrompt={copyPrompt} copied={copied} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* CURRICULUM SECTION */}
        <section id="curriculum" style={layoutStyles.section}>
          <div style={layoutStyles.header}>
            <h2 style={layoutStyles.title}>Curriculum Breakdown</h2>
            <p style={{ color: theme.mutedText }}>Step-by-step track to becoming an AI QA Architect.</p>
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
                     background: finished ? `${theme.accent}11` : theme.panelBg, 
                     border: `1px solid ${finished ? theme.accent : theme.panelBorder}`, 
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
                         background: finished ? theme.accent : theme.mutedText, 
                         color: 'white', 
                         display: 'grid', 
                         placeItems: 'center', 
                         fontSize: '0.7rem', 
                         fontWeight: 900 
                       }}>
                         {finished ? <CheckCircle2 size={14} /> : i + 1}
                       </span>
                       <h4 style={{ fontSize: '1.2rem', fontWeight: 900, color: finished ? theme.accent : theme.pageText }}>{m.title}</h4>
                     </div>
                     <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {m.topics.map(t => (
                          <span key={t} style={{ fontSize: '0.75rem', color: theme.mutedText, background: theme.glass, padding: '4px 10px', borderRadius: 6 }}>{t}</span>
                        ))}
                     </div>
                   </div>
                   <div style={{ textAlign: 'right', minWidth: 80 }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 900, textTransform: 'uppercase', opacity: 0.5 }}>{finished ? 'Completed' : 'Duration'}</div>
                      <div style={{ fontWeight: 800, color: finished ? theme.accent : theme.mutedText }}>{finished ? 'DONE' : m.duration}</div>
                   </div>
                 </motion.div>
               );
             })}
          </div>
        </section>

        {/* QA INTELLIGENCE (VISUAL FLOW) */}
        <section id="qa-intelligence" style={layoutStyles.section}>
          <div style={layoutStyles.header}>
            <h2 style={layoutStyles.title}>QA Intelligence Engine</h2>
            <p style={{ color: theme.mutedText }}>How AI transforms standard testing into autonomous quality assurance.</p>
          </div>
          
          <div style={layoutStyles.grid}>
             <IntelligenceItem 
               theme={theme} 
               icon={<Ghost size={24} />} 
               title="Flaky Test Detection" 
               desc="AI analyzes historical test runs to distinguish between genuine bugs and unstable test environments." 
               accent={theme.accent2}
             />
             <IntelligenceItem 
               theme={theme} 
               icon={<ShieldAlert size={24} />} 
               title="Bug-Prone Analysis" 
               desc="Predictive modeling highlights complex modules with high churn rates that require deeper coverage." 
               accent={theme.accent}
             />
             <IntelligenceItem 
               theme={theme} 
               icon={<Activity size={24} />} 
               title="Autonomous Coverage" 
               desc="AI monitors production traffic to suggest synthetic tests that mimic actual edge-case user journeys." 
               accent="#0ea5e9"
             />
          </div>
        </section>

        {/* REAL-WORLD CASE STUDIES */}
        <section id="case-studies" style={layoutStyles.section}>
          <div style={layoutStyles.header}>
            <h2 style={layoutStyles.title}>Production Use Cases</h2>
            <p style={{ color: theme.mutedText }}>Real-world scenarios where AI-powered testing saves weeks of engineering time.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24 }}>
             <CaseStudyCard 
                theme={theme}
                title="SaaS Regression Suite"
                problem="Each UI update broke 15% of the 5,000 existing E2E tests, requiring 3 days of manual patching."
                solution="Implemented self-healing locators and AI-generated test adaptations."
                impact="Maintenance time reduced from 72 hours to 20 minutes per release."
             />
             <CaseStudyCard 
                theme={theme}
                title="CI/CD Validation Pipeline"
                problem="Massive build times caused by redundant testing of stable modules."
                solution="AI-powered test selection only runs tests relevant to the changed code nodes."
                impact="Average CI time dropped from 45min to 12min with 100% safety."
             />
             <CaseStudyCard 
                theme={theme}
                title="Microservices API Audit"
                problem="Dynamic API changes causing silent failures in downstream dependencies."
                solution="AI-synthesized contract tests that automatically update based on OpenAPI revisions."
                impact="Zero breakages in production across 200+ service deployments."
             />
          </div>
        </section>

        {/* FOOTER CTA */}
        <footer id="footer-testing" style={{ ...ctaStyles.base, background: `linear-gradient(135deg, ${theme.accent} 0%, #000 100%)` }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }} />
          <h2 style={ctaStyles.title}>Ship bug-free software with AI</h2>
          <p style={{ opacity: 0.7, marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto', fontSize: '1.2rem' }}>Master the transition from manual QA to autonomous quality intelligence.</p>
          <Link 
            id="footer-next-course"
            to="/courses/system-design-ai"
            style={{ ...ctaStyles.btn, background: theme.accent, color: 'white', textDecoration: 'none' }}
          >
            Continue to System Design AI <ArrowRight size={20} />
          </Link>
        </footer>
      </main>
    </div>
  );
}

/* --- TABS COMPONENTS --- */

function OverviewTab({ theme }: { theme: Theme }) {
  return (
    <div style={tabStyles.pane}>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: 16 }}>The AI Testing Revolution</h3>
      <p style={{ color: theme.mutedText, lineHeight: 1.7, marginBottom: 32 }}>
        Traditionally, testing is the bottleneck of software delivery. Developers spend up to 40% of their time writing and maintaining test scripts. 
        AI changes this paradigm by treating tests as dynamic artifacts that evolve alongside your code.
      </p>
      
      <div style={{ marginBottom: 40 }}>
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, background: theme.panelBorder, borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: 16, background: theme.glass, fontWeight: 900, fontSize: '0.8rem', opacity: 0.5 }}>METRIC</div>
            <div style={{ padding: 16, background: theme.glass, fontWeight: 900, fontSize: '0.8rem', opacity: 0.5 }}>MANUAL QA</div>
            <div style={{ padding: 16, background: theme.glass, fontWeight: 900, fontSize: '0.8rem', color: theme.accent }}>AI-DRIVEN QA</div>
            
            <div style={{ padding: 16, background: theme.panelBg }}>Script Creation</div>
            <div style={{ padding: 16, background: theme.panelBg, color: theme.mutedText }}>4-8 hours</div>
            <div style={{ padding: 16, background: theme.panelBg, fontWeight: 700 }}>5-10 mins</div>
            
            <div style={{ padding: 16, background: theme.panelBg }}>Maintenance</div>
            <div style={{ padding: 16, background: theme.panelBg, color: theme.mutedText }}>Constant manual patches</div>
            <div style={{ padding: 16, background: theme.panelBg, fontWeight: 700 }}>Self-healing agents</div>
            
            <div style={{ padding: 16, background: theme.panelBg }}>Bug Detection</div>
            <div style={{ padding: 16, background: theme.panelBg, color: theme.mutedText }}>Reactive discovery</div>
            <div style={{ padding: 16, background: theme.panelBg, fontWeight: 700 }}>Predictive synthesis</div>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
         <div style={{ padding: 20, borderRadius: 16, border: `1px solid ${theme.softBorder}`, background: theme.glass }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 950, color: theme.accent }}>90%</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Reduction in manual QA efforts</div>
         </div>
         <div style={{ padding: 20, borderRadius: 16, border: `1px solid ${theme.softBorder}`, background: theme.glass }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 950, color: theme.accent2 }}>50%</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Faster bug detection cycles</div>
         </div>
         <div style={{ padding: 20, borderRadius: 16, border: `1px solid ${theme.softBorder}`, background: theme.glass }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 950, color: '#0ea5e9' }}>100%</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Autonomous coverage pathing</div>
         </div>
      </div>
    </div>
  );
}

function ToolsTab({ theme }: { theme: Theme }) {
  const tools = [
    { name: "Selenium AI Assistants", desc: "Automated script generation for legacy web apps.", link: "https://www.selenium.dev/" },
    { name: "Cypress AI Plugins", desc: "Intelligent error reporting and UI stabilization.", link: "https://www.cypress.io/" },
    { name: "Playwright Tools", desc: "Deep browser automation with AI-powered locators.", link: "https://playwright.dev/" },
    { name: "ChatGPT Test Gen", desc: "Logic parsing and multi-language test synthesis.", link: "https://openai.com/chatgpt" },
    { name: "Postman AI Testing", desc: "Automated API assertion and response modeling.", link: "https://www.postman.com/product/postbot/" },
  ];
  return (
    <div style={tabStyles.pane}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        {tools.map((tool, idx) => (
          <ToolItem key={idx} theme={theme} icon={<Cpu size={20} />} name={tool.name} desc={tool.desc} link={tool.link} />
        ))}
      </div>
    </div>
  );
}

function StrategiesTab({ theme }: { theme: Theme }) {
  return (
    <div style={tabStyles.pane}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
           <h4 style={{ fontWeight: 900, fontSize: '1.2rem', marginBottom: 8 }}>Core AI Strategies</h4>
           <StrategyRow theme={theme} title="Shift-Left Intelligence" desc="AI-powered linting and unit test generation during the coding phase." />
           <StrategyRow theme={theme} title="Contract-Driven Testing" desc="Using AI to enforce strict API contracts between decoupled microservices." />
           <StrategyRow theme={theme} title="Visual Difference Audits" desc="Autonomous pixel-by-pixel analysis to detect UI regressions globally." />
           <StrategyRow theme={theme} title="Stress Synthesis" desc="AI-generated high-load scenarios to find race conditions and memory leaks." />
        </div>
        <div>
          <h4 style={{ fontWeight: 900, fontSize: '1.2rem', marginBottom: 16 }}>Self-Healing Simulation</h4>
          <SelfHealingSimulator theme={theme} />
        </div>
      </div>
    </div>
  );
}

function SelfHealingSimulator({ theme }: { theme: Theme }) {
  const [domState, setDomState] = useState(0); // 0: initial, 1: id changed, 2: class changed
  const states = [
    { label: "Original DOM", code: '<button id="submit_btn" class="primary">Submit</button>' },
    { label: "ID Changed", code: '<button id="btn_123x" class="primary">Submit</button>' },
    { label: "Structure Refactored", code: '<div><span><button class="btn-new">Submit</button></span></div>' }
  ];

  return (
    <div style={{ padding: 24, borderRadius: 24, background: '#020205', border: `1px solid ${theme.panelBorder}` }}>
      <div style={{ fontSize: '0.75rem', color: theme.mutedText, marginBottom: 16, fontFamily: 'monospace' }}>
        // AI LOCATOR AGENT: [Active]
      </div>
      <div style={{ background: 'rgba(255,255,255,0.03)', padding: 16, borderRadius: 12, marginBottom: 20, minHeight: 80, display: 'grid', placeItems: 'center' }}>
        {domState === 0 && <button style={{ padding: '8px 16px', background: theme.accent, color: 'white', border: 'none', borderRadius: 8 }}>Submit</button>}
        {domState === 1 && <button id="btn_123x" style={{ padding: '8px 16px', background: theme.accent, color: 'white', border: 'none', borderRadius: 8 }}>Submit</button>}
        {domState === 2 && <div><span><button style={{ padding: '8px 16px', background: theme.accent, color: 'white', border: 'none', borderRadius: 8 }}>Submit</button></span></div>}
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 900, opacity: 0.5, marginBottom: 8 }}>DOM CODE</div>
        <pre style={{ margin: 0, fontSize: '0.8rem', color: '#10b981', overflowX: 'auto' }}>
          <code>{states[domState].code}</code>
        </pre>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {states.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setDomState(i)}
            style={{ 
              flex: 1, 
              padding: '6px', 
              fontSize: '0.65rem', 
              fontWeight: 800, 
              borderRadius: 6, 
              border: `1px solid ${domState === i ? theme.accent : 'rgba(255,255,255,0.1)'}`,
              background: domState === i ? theme.accent + '22' : 'transparent',
              color: domState === i ? theme.accent : theme.mutedText,
              cursor: 'pointer'
            }}
          >
            Stage {i+1}
          </button>
        ))}
      </div>
      <div style={{ padding: 12, borderRadius: 10, background: theme.accent + '11', border: `1px solid ${theme.accent}33`, display: 'flex', gap: 10, alignItems: 'center' }}>
         <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
           <Bot size={14} color={theme.accent} />
         </motion.div>
         <span style={{ fontSize: '0.75rem', fontWeight: 700, color: theme.accent }}>
           AI: Locator re-mapped via semantic matching. Test passed.
         </span>
      </div>
    </div>
  );
}

function StrategyRow({ theme, title, desc }: { theme: Theme, title: string, desc: string }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
       <div style={{ width: 8, height: 8, borderRadius: '50%', background: theme.accent, marginTop: 8 }} />
       <div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{title}</div>
          <div style={{ color: theme.mutedText, fontSize: '0.9rem' }}>{desc}</div>
       </div>
    </div>
  );
}

function LabTab({ theme, activePrompt, setActivePrompt, prompts, copyPrompt, copied }: { 
  theme: Theme, 
  activePrompt: number, 
  setActivePrompt: (idx: number) => void, 
  prompts: string[], 
  copyPrompt: () => void, 
  copied: boolean 
}) {
  return (
    <div style={tabStyles.pane}>
      <div style={{ ...labStyles.container, border: `1px solid ${theme.panelBorder}`, background: '#020204' }}>
        <div style={labStyles.header}>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
          </div>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.4, letterSpacing: '0.1em' }}>AI_TEST_LAB_SYNTHESIZER.SH</span>
        </div>
        <div style={labStyles.content}>
           <div style={{ display: 'flex', gap: 12, marginBottom: 20, overflowX: 'auto', paddingBottom: 8 }}>
              {prompts.map((_: string, idx: number) => (
                <button 
                  key={idx} 
                  onClick={() => setActivePrompt(idx)}
                  style={{ 
                    padding: '8px 16px', 
                    borderRadius: 8, 
                    fontSize: '0.75rem', 
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    background: activePrompt === idx ? theme.accent : theme.glass,
                    color: activePrompt === idx ? 'white' : theme.mutedText,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Prompt {idx + 1}
                </button>
              ))}
           </div>
           <div style={{ background: 'rgba(255,255,255,0.02)', padding: 24, borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)', marginBottom: 24 }}>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', color: theme.accent, fontSize: '1.1rem', fontWeight: 600 }}>
                 <code>{prompts[activePrompt]}</code>
              </pre>
           </div>
           <div style={{ display: 'flex', gap: 16 }}>
              <button onClick={copyPrompt} style={{ ...labStyles.btn, background: theme.glass, color: 'white' }}>
                {copied ? "Logic Copied" : "Copy Prompt"} <ClipboardCopy size={16} />
              </button>
              <button style={{ ...labStyles.btn, background: theme.accent, color: 'white' }}>
                Generate Coverage
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

/* --- REUSABLE UI COMPONENTS --- */

function ConceptCard({ theme, image, title, desc, style }: { theme: Theme; image: string; title: string; desc: string; style?: { accentColor?: string } }) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: theme.shadow }}
      style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}
    >
      <div style={{ ...cardStyles.icon, overflow: 'hidden', background: (style?.accentColor || theme.accent) + "11" }}>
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
      whileHover={{ scale: 1.02, background: theme.glass }}
      style={{ ...toolStyles.base, background: theme.glass, border: `1px solid ${theme.panelBorder}` }}
    >
      <div style={{ color: theme.accent }}>{icon}</div>
      <div style={{ flexGrow: 1 }}>
        <div style={{ fontWeight: 800 }}>{name}</div>
        <div style={{ fontSize: "0.8rem", color: theme.mutedText }}>{desc}</div>
      </div>
      <ExternalLink size={14} style={{ opacity: 0.2 }} />
    </motion.a>
  );
}

function CaseStudyCard({ theme, title, problem, solution, impact }: { theme: Theme; title: string; problem: string; solution: string; impact: string }) {
  return (
    <div style={{ ...cardStyles.base, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
      <h4 style={{ fontSize: "1.3rem", fontWeight: 900, marginBottom: 20 }}>{title}</h4>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <div style={{ fontSize: "0.65rem", fontWeight: 900, textTransform: "uppercase", opacity: 0.5, marginBottom: 4 }}>Scenario Context</div>
          <div style={{ fontSize: "0.9rem", color: theme.mutedText }}>{problem}</div>
        </div>
        <div>
          <div style={{ fontSize: "0.65rem", fontWeight: 900, textTransform: "uppercase", color: theme.accent2, marginBottom: 4 }}>AI Implementation</div>
          <div style={{ fontSize: "0.91rem", color: theme.pageText }}>{solution}</div>
        </div>
        <div style={{ paddingTop: 16, borderTop: `1px solid ${theme.softBorder}` }}>
          <div style={{ fontSize: "0.9rem", fontWeight: 950, color: theme.accent }}>Impact: {impact}</div>
        </div>
      </div>
    </div>
  );
}

function IntelligenceItem({ theme, icon, title, desc, accent }: { theme: Theme; icon: React.ReactNode; title: string; desc: string; accent: string }) {
  return (
    <div style={{ padding: 40, borderRadius: 32, background: theme.panelBg, border: `1px solid ${theme.panelBorder}` }}>
       <div style={{ width: 48, height: 48, borderRadius: 12, background: accent + '11', color: accent, display: 'grid', placeItems: 'center', marginBottom: 24 }}>{icon}</div>
       <h4 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 12 }}>{title}</h4>
       <p style={{ color: theme.mutedText, fontSize: '0.9rem', lineHeight: 1.6 }}>{desc}</p>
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
  themeToggle: { background: "none", borderRadius: "50%", width: 32, height: 32, display: "grid", placeItems: "center", cursor: "pointer" },
};

const layoutStyles = {
  container: { maxWidth: "1200px", margin: "0 auto", padding: "80px 24px", position: "relative" as const, zIndex: 1 },
  section: { marginBottom: 160 },
  header: { textAlign: "center" as const, marginBottom: 56 },
  title: { fontSize: "3rem", fontWeight: 950, marginBottom: 12, letterSpacing: "-0.04em" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 },
};

const heroStyles = {
  base: { textAlign: "center" as const, marginBottom: 160, paddingTop: 80, position: "relative" as const },
  visuals: { position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" as const },
  badge: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 99, fontSize: "0.8rem", fontWeight: 900, marginBottom: 32, textTransform: "uppercase" as const, letterSpacing: "0.05em" },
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

const toolStyles = {
  base: { display: "flex", alignItems: "center", gap: 20, padding: 24, borderRadius: 24, textDecoration: "none", color: "inherit" },
};

const tabStyles = {
  container: { marginBottom: 120 },
  list: { display: "flex", justifyContent: "center", gap: 8, padding: 8, borderRadius: 20, marginBottom: 40, maxWidth: "fit-content", margin: "0 auto 40px" },
  button: { padding: "12px 24px", borderRadius: 14, border: "none", fontWeight: 800, fontSize: "0.9rem", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, position: "relative" as const, transition: "all 0.2s" },
  pane: { padding: 48, borderRadius: 40, background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)" },
  content: { maxWidth: 900, margin: "0 auto" },
};

const labStyles = {
  container: { borderRadius: 32, overflow: "hidden" as const },
  header: { padding: "16px 24px", background: "rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" },
  content: { padding: 48 },
  btn: { display: "flex", alignItems: "center", gap: 10, padding: "14px 28px", borderRadius: 14, border: "none", fontWeight: 900, cursor: "pointer" },
};

const ctaStyles = {
  base: { padding: "140px 40px", borderRadius: 60, textAlign: "center" as const, position: "relative" as const, overflow: "hidden" as const },
  title: { fontSize: "3.5rem", fontWeight: 950, marginBottom: 20, letterSpacing: "-0.04em", color: "white" },
  btn: { display: "inline-flex", alignItems: "center", gap: 12, padding: "20px 56px", borderRadius: 20, fontWeight: 950, border: "none", cursor: "pointer", fontSize: "1.2rem", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" },
};
