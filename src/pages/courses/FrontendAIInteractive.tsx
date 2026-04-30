import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Braces,
  CheckCircle2,
  ClipboardCopy,
  Code2,
  Layers3,
  LayoutGrid,
  MonitorCog,
  MoonStar,
  Paintbrush,
  PlayCircle,
  Rocket,
  Sparkles,
  Wand2,
  Figma,
  Github,
  MessageSquareText,
  PanelTop,
  Palette,
  TerminalSquare,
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
  gridGlow: string;
};

type CardProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
  theme: Theme;
  accent?: boolean;
};

type ToolProps = {
  icon: React.ReactNode;
  name: string;
  description: string;
  href: string;
  theme: Theme;
};

type StepProps = {
  step: string;
  title: string;
  text: string;
  icon: React.ReactNode;
  theme: Theme;
};

const tabs = ["Overview", "AI Tools", "Workflows", "Practice"] as const;

const aiTopics = [
  {
    icon: <Wand2 size={18} />,
    title: "AI UI Generation",
    text: "Use v0.dev, ChatGPT, and Copilot to generate responsive React UIs from plain English prompts.",
  },
  {
    icon: <Layers3 size={18} />,
    title: "Component Scaffolding",
    text: "Turn ideas into clean component trees, pages, and reusable UI primitives much faster.",
  },
  {
    icon: <Paintbrush size={18} />,
    title: "Design-to-Code",
    text: "Bridge Figma and React by translating design systems into production-friendly code.",
  },
  {
    icon: <MonitorCog size={18} />,
    title: "AI Debugging",
    text: "Use AI to detect rendering issues, hook mistakes, layout bugs, and state flow problems.",
  },
];

const workflowSteps = [
  {
    step: "01",
    icon: <Sparkles size={18} />,
    title: "Describe the UI",
    text: "Start with structure, user goal, responsiveness, and design direction.",
  },
  {
    step: "02",
    icon: <Code2 size={18} />,
    title: "Generate the scaffold",
    text: "Ask AI for layout, cards, sections, tabs, and reusable components.",
  },
  {
    step: "03",
    icon: <Zap size={18} />,
    title: "Refine and optimize",
    text: "Review spacing, accessibility, and interaction details before shipping.",
  },
  {
    step: "04",
    icon: <CheckCircle2 size={18} />,
    title: "Test and ship",
    text: "Generate tests, verify behavior, and push the page into production.",
  },
];

const tools = [
  {
    icon: <PanelTop size={18} />,
    name: "v0.dev",
    description: "Generate modern frontend interfaces quickly from prompts.",
    href: "https://v0.dev",
  },
  {
    icon: <Github size={18} />,
    name: "GitHub Copilot",
    description: "Get AI assistance for components, hooks, and frontend boilerplate.",
    href: "https://github.com/features/copilot",
  },
  {
    icon: <MessageSquareText size={18} />,
    name: "ChatGPT",
    description: "Use it for debugging, UI ideas, refactors, and frontend workflows.",
    href: "https://chat.openai.com",
  },
  {
    icon: <Figma size={18} />,
    name: "Figma AI",
    description: "Convert design thinking into code-oriented frontend execution.",
    href: "https://www.figma.com/ai/",
  },
];

const useCases = [
  {
    icon: <Rocket size={18} />,
    title: "Startup MVP UI",
    text: "Move from concept to a usable product interface in hours instead of days.",
  },
  {
    icon: <LayoutGrid size={18} />,
    title: "SaaS Dashboards",
    text: "Build polished analytics panels, tables, cards, and navigation systems faster.",
  },
  {
    icon: <PanelTop size={18} />,
    title: "Admin Panels",
    text: "Generate structured, scalable admin systems with better layout consistency.",
  },
  {
    icon: <Braces size={18} />,
    title: "Design Systems",
    text: "Create reusable UI foundations with color tokens, spacing, and patterns.",
  },
];

const promptText =
  "Generate a responsive SaaS dashboard using React with sidebar navigation, dark mode, animated stat cards, and an AI workflow panel.";

export default function FrontendAIInteractive() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [copied, setCopied] = useState(false);

  const theme: Theme = useMemo(
    () =>
      dark
        ? {
            pageBg:
              "radial-gradient(circle at top, rgba(59,130,246,0.18), transparent 28%), radial-gradient(circle at 80% 20%, rgba(168,85,247,0.15), transparent 22%), linear-gradient(180deg, #050816 0%, #090f1f 45%, #0b1020 100%)",
            pageText: "#f8fafc",
            mutedText: "#94a3b8",
            panelBg: "rgba(15, 23, 42, 0.72)",
            panelBorder: "rgba(148, 163, 184, 0.16)",
            softBorder: "rgba(148, 163, 184, 0.12)",
            accent: "#60a5fa",
            accent2: "#a855f7",
            accentText: "#ffffff",
            chipBg: "rgba(255,255,255,0.08)",
            chipText: "#dbeafe",
            shadow: "0 28px 70px rgba(0,0,0,0.34)",
            gridGlow:
              "radial-gradient(circle at top left, rgba(59,130,246,0.16), transparent 34%), radial-gradient(circle at bottom right, rgba(168,85,247,0.14), transparent 28%)",
          }
        : {
            pageBg:
              "radial-gradient(circle at top, rgba(59,130,246,0.16), transparent 28%), radial-gradient(circle at 80% 20%, rgba(168,85,247,0.12), transparent 22%), linear-gradient(180deg, #f8fbff 0%, #eef2ff 45%, #ffffff 100%)",
            pageText: "#0f172a",
            mutedText: "#475569",
            panelBg: "rgba(255,255,255,0.76)",
            panelBorder: "rgba(148, 163, 184, 0.22)",
            softBorder: "rgba(148, 163, 184, 0.16)",
            accent: "#2563eb",
            accent2: "#7c3aed",
            accentText: "#ffffff",
            chipBg: "rgba(37,99,235,0.08)",
            chipText: "#1d4ed8",
            shadow: "0 22px 60px rgba(15,23,42,0.10)",
            gridGlow:
              "radial-gradient(circle at top left, rgba(59,130,246,0.12), transparent 34%), radial-gradient(circle at bottom right, rgba(124,58,237,0.10), transparent 28%)",
          },
    [dark]
  );

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ ...page, background: theme.pageBg, color: theme.pageText }}>
      <nav
        style={{
          ...nav,
          borderBottom: `1px solid ${theme.softBorder}`,
          background: theme.panelBg,
          backdropFilter: "blur(20px)",
        }}
      >
        <Link to="/courses" style={{ ...brand, color: theme.pageText }}>
          <div style={{ ...brandMark, background: theme.chipBg, color: theme.chipText }}>
            <Code2 size={18} />
          </div>
          <div>
            <div style={brandKicker}>AI LMS</div>
            <div style={brandTitle}>Frontend AI</div>
          </div>
        </Link>

        <div style={navActions}>
          <Link
            to="/courses"
            style={{
              ...navLink,
              color: theme.mutedText,
            }}
          >
            Course Hub
          </Link>

          <button
            onClick={() => setDark((v) => !v)}
            style={{
              ...iconButton,
              color: theme.pageText,
              background: theme.chipBg,
              border: `1px solid ${theme.panelBorder}`,
            }}
            aria-label="Toggle theme"
          >
            {dark ? <MoonStar size={16} /> : <Sparkles size={16} />}
          </button>
        </div>
      </nav>

      <main style={main}>
        <section
          style={{
            ...hero,
            background: `${theme.gridGlow}, linear-gradient(135deg, rgba(37,99,235,0.16), rgba(124,58,237,0.18), rgba(15,23,42,0.08))`,
            border: `1px solid ${theme.softBorder}`,
            boxShadow: theme.shadow,
          }}
        >
          <div style={heroCopy}>
            <div
              style={{
                ...badge,
                background: theme.chipBg,
                color: theme.chipText,
                border: `1px solid ${theme.softBorder}`,
              }}
            >
              <Bot size={14} />
              Premium interactive course
            </div>

            <h1 style={{ ...heroTitle, color: theme.pageText }}>
              Frontend AI Engineering
            </h1>

            <p style={{ ...heroSubtitle, color: theme.mutedText }}>
              Build modern UIs faster using AI-powered workflows for component generation, debugging,
              design-to-code translation, and frontend automation.
            </p>

            <div style={ctaRow}>
              <button
                onClick={() => {
                  setTab("Overview");
                  document.getElementById("lesson-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{
                  ...primaryBtn,
                  background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
                  color: theme.accentText,
                  boxShadow: theme.shadow,
                }}
              >
                Start Lesson <ArrowRight size={16} />
              </button>

              <button
                onClick={() => {
                  setTab("Practice");
                  document.getElementById("practice")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{
                  ...secondaryBtn,
                  background: theme.chipBg,
                  color: theme.pageText,
                  border: `1px solid ${theme.panelBorder}`,
                }}
              >
                Continue Learning <PlayCircle size={16} />
              </button>
            </div>

            <div style={heroPills}>
              <Pill theme={theme} icon={<Wand2 size={14} />} text="UI Generation" />
              <Pill theme={theme} icon={<MonitorCog size={14} />} text="Debugging" />
              <Pill theme={theme} icon={<Layers3 size={14} />} text="Design Systems" />
            </div>
          </div>

          <div style={heroVisual}>
            <FloatingCard
              theme={theme}
              icon={<TerminalSquare size={16} />}
              title="Prompt → UI"
              text="Generate responsive components from plain English."
              offset={{ top: 18, right: 18 }}
            />
            <FloatingCard
              theme={theme}
              icon={<PanelTop size={16} />}
              title="Live preview"
              text="Iterate faster with AI-assisted layout decisions."
              offset={{ bottom: 26, left: 18 }}
            />
            <div
              style={{
                ...heroImageCard,
                background: theme.panelBg,
                border: `1px solid ${theme.panelBorder}`,
                boxShadow: theme.shadow,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
                alt="Frontend AI workspace"
                style={heroImage}
              />
            </div>
          </div>
        </section>

        <section style={{ ...section, background: "transparent" }}>
          <SectionHeading
            title="How AI is used in frontend engineering"
            subtitle="Real workflows that help developers move faster without losing quality."
            theme={theme}
          />

          <div style={cardsGrid}>
            {aiTopics.map((item) => (
              <HoverCard key={item.title} theme={theme} icon={item.icon} title={item.title} text={item.text} />
            ))}
          </div>
        </section>

        <section id="lesson-tabs" style={{ ...section, background: "transparent" }}>
          <SectionHeading
            title="Interactive lesson tabs"
            subtitle="Switch between concepts, tools, workflows, and a practical prompt playground."
            theme={theme}
          />

          <div style={{ ...tabsRow, borderBottom: `1px solid ${theme.softBorder}` }}>
            {tabs.map((item) => {
              const active = item === tab;
              return (
                <button
                  key={item}
                  onClick={() => setTab(item)}
                  style={{
                    ...tabButton,
                    color: active ? theme.pageText : theme.mutedText,
                    borderBottom: active ? `2px solid ${theme.accent}` : "2px solid transparent",
                    transform: active ? "translateY(0)" : "translateY(1px)",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div
            style={{
              ...tabPanel,
              background: theme.panelBg,
              border: `1px solid ${theme.panelBorder}`,
              boxShadow: theme.shadow,
            }}
          >
            {tab === "Overview" && (
              <TabBlock theme={theme}>
                <p style={{ ...bodyText, color: theme.mutedText }}>
                  Frontend AI engineering is about using AI as a co-pilot for the UI layer:
                  generating components, fixing layout issues, scaffolding pages, improving accessibility,
                  and accelerating iteration.
                </p>
                <div style={miniGrid}>
                  <MiniStat theme={theme} label="Faster UI delivery" value="3–5x" />
                  <MiniStat theme={theme} label="Less boilerplate" value="60%" />
                  <MiniStat theme={theme} label="Smarter debugging" value="AI-guided" />
                </div>
              </TabBlock>
            )}

            {tab === "AI Tools" && (
              <div style={toolGrid}>
                {tools.map((tool) => (
                  <ToolCard key={tool.name} theme={theme} {...tool} />
                ))}
              </div>
            )}

            {tab === "Workflows" && (
              <div style={workflowWrap}>
                {workflowSteps.map((step) => (
                  <StepCard key={step.step} theme={theme} {...step} />
                ))}
              </div>
            )}

            {tab === "Practice" && (
              <TabBlock theme={theme}>
                <div
                  style={{
                    ...playground,
                    background:
                      "linear-gradient(180deg, rgba(2,6,23,0.7), rgba(15,23,42,0.95))",
                    border: `1px solid ${theme.panelBorder}`,
                  }}
                >
                  <div style={playgroundHeader}>
                    <div style={{ ...playgroundTitle, color: theme.pageText }}>
                      Prompt Playground
                    </div>
                    <div style={{ ...playgroundMeta, color: theme.mutedText }}>
                      Use this prompt in AI tools
                    </div>
                  </div>

                  <pre
                    style={{
                      ...codeBlock,
                      color: "#dbeafe",
                      border: `1px solid ${theme.softBorder}`,
                    }}
                  >
                    {promptText}
                  </pre>

                  <div style={playgroundActions}>
                    <button
                      onClick={copyPrompt}
                      style={{
                        ...chipBtn,
                        background: theme.chipBg,
                        color: theme.pageText,
                        border: `1px solid ${theme.panelBorder}`,
                      }}
                    >
                      <ClipboardCopy size={16} />
                      {copied ? "Copied" : "Copy Prompt"}
                    </button>

                    <a
                      href="https://chat.openai.com"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        ...chipBtn,
                        background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
                        color: theme.accentText,
                        textDecoration: "none",
                      }}
                    >
                      <Sparkles size={16} />
                      Try in AI
                    </a>
                  </div>
                </div>
              </TabBlock>
            )}
          </div>
        </section>

        <section style={{ ...section, background: "transparent" }}>
          <SectionHeading
            title="Real-world frontend AI use cases"
            subtitle="What this looks like in product teams, startups, and SaaS dashboards."
            theme={theme}
          />

          <div style={cardsGrid}>
            {useCases.map((item) => (
              <HoverCard
                key={item.title}
                theme={theme}
                icon={item.icon}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </section>

        <section style={{ ...section, background: "transparent" }}>
          <div
            style={{
              ...footerCta,
              background:
                "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(124,58,237,0.20), rgba(15,23,42,0.12))",
              border: `1px solid ${theme.panelBorder}`,
              boxShadow: theme.shadow,
            }}
          >
            <div style={{ ...footerBadge, color: theme.chipText, background: theme.chipBg }}>
              <Rocket size={14} />
              Build production-ready UIs with AI
            </div>

            <h2 style={{ ...footerTitle, color: theme.pageText }}>
              Build production UIs faster with AI.
            </h2>

            <p style={{ ...footerText, color: theme.mutedText }}>
              Learn the frontend AI workflow used to create interfaces, fix bugs, and ship better products.
            </p>

            <div style={ctaRow}>
              <Link
                to="/register"
                style={{
                  ...primaryBtn,
                  background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
                  color: theme.accentText,
                  boxShadow: theme.shadow,
                }}
              >
                Join Course <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
  theme,
}: {
  title: string;
  subtitle: string;
  theme: Theme;
}) {
  return (
    <div style={sectionHeading}>
      <h2 style={{ ...sectionTitle, color: theme.pageText }}>{title}</h2>
      <p style={{ ...sectionSub, color: theme.mutedText }}>{subtitle}</p>
    </div>
  );
}

function HoverCard({ icon, title, text, theme, accent = false }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...glassCardStyle,
        background: theme.panelBg,
        border: `1px solid ${hovered ? theme.accent : theme.panelBorder}`,
        boxShadow: hovered ? theme.shadow : "none",
        transform: hovered ? "translateY(-5px) scale(1.01)" : "translateY(0)",
      }}
    </>
      <div
        style={{
          ...cardIconWrap,
          background: accent ? theme.chipBg : theme.chipBg,
          color: accent ? theme.accent : theme.chipText,
        }}
      >
        <Code2 size={18} />
          </div>
          <div>
            <div style={brandKicker}>AI LMS</div>
            <div style={brandTitle}>Frontend AI</div>
          </div>
        </Link>

        <div style={navActions}>
          <Link
            to="/courses"
            style={{
              ...navLink,
              color: theme.mutedText,
            }}
          >
            Course Hub
          </Link>

          <button
            onClick={() => setDark((v) => !v)}
            style={{
              ...iconButton,
              color: theme.pageText,
              background: theme.chipBg,
              border: `1px solid ${theme.panelBorder}`,
            }}
            aria-label="Toggle theme"
          >
            {dark ? <MoonStar size={16} /> : <Sparkles size={16} />}
          </button>
        </div>
      </nav>

      <main style={main}>
        <section
          style={{
            ...hero,
            background: `${theme.gridGlow}, linear-gradient(135deg, rgba(37,99,235,0.16), rgba(124,58,237,0.18), rgba(15,23,42,0.08))`,
            border: `1px solid ${theme.softBorder}`,
            boxShadow: theme.shadow,
          }}
        >
          <div style={heroCopy}>
            <div
              style={{
                ...badge,
                background: theme.chipBg,
                color: theme.chipText,
                border: `1px solid ${theme.softBorder}`,
              }}
            >
              <Bot size={14} />
              Premium interactive course
            </div>

            <h1 style={{ ...heroTitle, color: theme.pageText }}>
              Frontend AI Engineering
            </h1>

            <p style={{ ...heroSubtitle, color: theme.mutedText }}>
              Build modern UIs faster using AI-powered workflows for component generation, debugging,
              design-to-code translation, and frontend automation.
            </p>

            <div style={ctaRow}>
              <button
                onClick={() => {
                  setTab("Overview");
                  document.getElementById("lesson-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{
                  ...primaryBtn,
                  background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
                  color: theme.accentText,
                  boxShadow: theme.shadow,
                }}
              >
                Start Lesson <ArrowRight size={16} />
              </button>

              <button
                onClick={() => {
                  setTab("Practice");
                  document.getElementById("practice")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{
                  ...secondaryBtn,
                  background: theme.chipBg,
                  color: theme.pageText,
                  border: `1px solid ${theme.panelBorder}`,
                }}
              >
                Continue Learning <PlayCircle size={16} />
              </button>
            </div>

            <div style={heroPills}>
              <Pill theme={theme} icon={<Wand2 size={14} />} text="UI Generation" />
              <Pill theme={theme} icon={<MonitorCog size={14} />} text="Debugging" />
              <Pill theme={theme} icon={<Layers3 size={14} />} text="Design Systems" />
            </div>
          </div>

          <div style={heroVisual}>
            <FloatingCard
              theme={theme}
              icon={<TerminalSquare size={16} />}
              title="Prompt → UI"
              text="Generate responsive components from plain English."
              offset={{ top: 18, right: 18 }}
            />
            <FloatingCard
              theme={theme}
              icon={<PanelTop size={16} />}
              title="Live preview"
              text="Iterate faster with AI-assisted layout decisions."
              offset={{ bottom: 26, left: 18 }}
            />
            <div
              style={{
                ...heroImageCard,
                background: theme.panelBg,
                border: `1px solid ${theme.panelBorder}`,
                boxShadow: theme.shadow,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
                alt="Frontend AI workspace"
                style={heroImage}
              />
            </div>
          </div>
        </section>

        <section style={{ ...section, background: "transparent" }}>
          <SectionHeading
            title="How AI is used in frontend engineering"
            subtitle="Real workflows that help developers move faster without losing quality."
            theme={theme}
          />

          <div style={cardsGrid}>
            {aiTopics.map((item) => (
              <HoverCard key={item.title} theme={theme} icon={item.icon} title={item.title} text={item.text} />
            ))}
          </div>
        </section>

        <section id="lesson-tabs" style={{ ...section, background: "transparent" }}>
          <SectionHeading
            title="Interactive lesson tabs"
            subtitle="Switch between concepts, tools, workflows, and a practical prompt playground."
            theme={theme}
          />

          <div style={{ ...tabsRow, borderBottom: `1px solid ${theme.softBorder}` }}>
            {tabs.map((item) => {
              const active = item === tab;
              return (
                <button
                  key={item}
                  onClick={() => setTab(item)}
                  style={{
                    ...tabButton,
                    color: active ? theme.pageText : theme.mutedText,
                    borderBottom: active ? `2px solid ${theme.accent}` : "2px solid transparent",
                    transform: active ? "translateY(0)" : "translateY(1px)",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div
            style={{
              ...tabPanel,
              background: theme.panelBg,
              border: `1px solid ${theme.panelBorder}`,
              boxShadow: theme.shadow,
            }}
          >
            {tab === "Overview" && (
              <TabBlock theme={theme}>
                <p style={{ ...bodyText, color: theme.mutedText }}>
                  Frontend AI engineering is about using AI as a co-pilot for the UI layer:
                  generating components, fixing layout issues, scaffolding pages, improving accessibility,
                  and accelerating iteration.
                </p>
                <div style={miniGrid}>
                  <MiniStat theme={theme} label="Faster UI delivery" value="3–5x" />
                  <MiniStat theme={theme} label="Less boilerplate" value="60%" />
                  <MiniStat theme={theme} label="Smarter debugging" value="AI-guided" />
                </div>
              </TabBlock>
            )}

            {tab === "AI Tools" && (
              <div style={toolGrid}>
                {tools.map((tool) => (
                  <ToolCard key={tool.name} theme={theme} {...tool} />
                ))}
              </div>
            )}

            {tab === "Workflows" && (
              <div style={workflowWrap}>
                {workflowSteps.map((step) => (
                  <StepCard key={step.step} theme={theme} {...step} />
                ))}
              </div>
            )}

            {tab === "Practice" && (
              <TabBlock theme={theme}>
                <div
                  style={{
                    ...playground,
                    background:
                      "linear-gradient(180deg, rgba(2,6,23,0.7), rgba(15,23,42,0.95))",
                    border: `1px solid ${theme.panelBorder}`,
                  }}
                >
                  <div style={playgroundHeader}>
                    <div style={{ ...playgroundTitle, color: theme.pageText }}>
                      Prompt Playground
                    </div>
                    <div style={{ ...playgroundMeta, color: theme.mutedText }}>
                      Use this prompt in AI tools
                    </div>
                  </div>

                  <pre
                    style={{
                      ...codeBlock,
                      color: "#dbeafe",
                      border: `1px solid ${theme.softBorder}`,
                    }}
                  >
                    {promptText}
                  </pre>

                  <div style={playgroundActions}>
                    <button
                      onClick={copyPrompt}
                      style={{
                        ...chipBtn,
                        background: theme.chipBg,
                        color: theme.pageText,
                        border: `1px solid ${theme.panelBorder}`,
                      }}
                    >
                      <ClipboardCopy size={16} />
                      {copied ? "Copied" : "Copy Prompt"}
                    </button>

                    <a
                      href="https://chat.openai.com"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        ...chipBtn,
                        background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
                        color: theme.accentText,
                        textDecoration: "none",
                      }}
                    >
                      <Sparkles size={16} />
                      Try in AI
                    </a>
                  </div>
                </div>
              </TabBlock>
            )}
          </div>
        </section>

        <section style={{ ...section, background: "transparent" }}>
          <SectionHeading
            title="Real-world frontend AI use cases"
            subtitle="What this looks like in product teams, startups, and SaaS dashboards."
            theme={theme}
          />

          <div style={cardsGrid}>
            {useCases.map((item) => (
              <HoverCard
                key={item.title}
                theme={theme}
                icon={item.icon}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </section>
        <section style={{ ...section, background: "transparent" }}>
          <div
            style={{
              ...footerCta,
              background:
                "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(124,58,237,0.20), rgba(15,23,42,0.12))",
              border: `1px solid ${theme.panelBorder}`,
              boxShadow: theme.shadow,
            }}
          >
            <div style={{ ...footerBadge, color: theme.chipText, background: theme.chipBg }}>
              <Rocket size={14} />
              Build production-ready UIs with AI
            </div>

            <h2 style={{ ...footerTitle, color: theme.pageText }}>
              Build production UIs faster with AI.
            </h2>

            <p style={{ ...footerText, color: theme.mutedText }}>
              Learn the frontend AI workflow used to create interfaces, fix bugs, and ship better products.
            </p>

            <div style={ctaRow}>
              <Link
                to="/register"
                style={{
                  ...primaryBtn,
                  background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
                  color: theme.accentText,
                  boxShadow: theme.shadow,
                }}
              >
                Join Course <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
  theme,
}: {
  title: string;
  subtitle: string;
  theme: Theme;
}) {
  return (
    <div style={sectionHeading}>
      <h2 style={{ ...sectionTitle, color: theme.pageText }}>{title}</h2>
      <p style={{ ...sectionSub, color: theme.mutedText }}>{subtitle}</p>
    </div>
  );
}

function HoverCard({ icon, title, text, theme, accent = false }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...glassCardStyle,
        background: theme.panelBg,
        border: `1px solid ${hovered ? theme.accent : theme.panelBorder}`,
        boxShadow: hovered ? theme.shadow : "none",
        transform: hovered ? "translateY(-5px) scale(1.01)" : "translateY(0)",
      }}
    >
      <div
        style={{
          ...cardIconWrap,
          background: accent ? theme.chipBg : theme.chipBg,
          color: accent ? theme.accent : theme.chipText,
        }}
      >
        {icon}
      </div>
      <h3 style={{ ...cardTitle, color: theme.pageText }}>{title}</h3>
      <p style={{ ...cardText, color: theme.mutedText }}>{text}</p>
    </div>
  );
}

function ToolCard({ icon, name, description, href, theme }: ToolProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...toolCardStyle,
        background: theme.panelBg,
        border: `1px solid ${hovered ? theme.accent : theme.panelBorder}`,
        boxShadow: hovered ? theme.shadow : "none",
        textDecoration: "none",
        color: theme.pageText,
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      <div style={{ ...cardIconWrap, color: theme.chipText, background: theme.chipBg }}>
        {icon}
      </div>
      <div style={toolMetaWrap}>
        <div style={{ ...toolName, color: theme.pageText }}>{name}</div>
        <p style={{ ...toolDescription, color: theme.mutedText }}>{description}</p>
      </div>
      <div style={{ ...openTool, color: theme.chipText }}>
        Open Tool <ArrowRight size={14} />
      </div>
    </a>
  );
}

function StepCard({ step, title, text, icon, theme }: StepProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...stepCardStyle,
        background: theme.panelBg,
        border: `1px solid ${hovered ? theme.accent : theme.panelBorder}`,
        boxShadow: hovered ? theme.shadow : "none",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
      }}
    >
      <div style={{ ...stepBadgeStyle, color: theme.chipText, background: theme.chipBg }}>
        {step}
      </div>
      <div style={{ ...cardIconWrap, color: theme.chipText, background: theme.chipBg }}>
        {icon}
      </div>
      <h3 style={{ ...cardTitle, color: theme.pageText }}>{title}</h3>
      <p style={{ ...cardText, color: theme.mutedText }}>{text}</p>
    </div>
  );
}

function MiniStat({
  label,
  value,
  theme,
}: {
  label: string;
  value: string;
  theme: Theme;
}) {
  return (
    <div
      style={{
        ...miniStatCard,
        background: theme.chipBg,
        border: `1px solid ${theme.panelBorder}`,
      }}
    >
      <div style={{ ...miniStatValue, color: theme.pageText }}>{value}</div>
      <div style={{ ...miniStatLabel, color: theme.mutedText }}>{label}</div>
    </div>
  );
}

function Pill({
  icon,
  text,
  theme,
}: {
  icon: React.ReactNode;
  text: string;
  theme: Theme;
}) {
  return (
    <div
      style={{
        ...pillStyle,
        background: theme.chipBg,
        border: `1px solid ${theme.panelBorder}`,
        color: theme.chipText,
      }}
    >
      {icon}
      <span>{text}</span>
    </div>
  );
}

function FloatingCard({
  icon,
  title,
  text,
  theme,
  offset,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  theme: Theme;
  offset: { top?: number; right?: number; bottom?: number; left?: number };
}) {
  return (
    <div
      style={{
        ...floatingCardStyle,
        top: offset.top,
        right: offset.right,
        bottom: offset.bottom,
        left: offset.left,
        background: theme.panelBg,
        border: `1px solid ${theme.panelBorder}`,
        boxShadow: theme.shadow,
      }}
    >
       <div style={{ ...floatingIcon, color: theme.chipText, background: theme.chipBg }}>
        {icon}
      </div>
      <div style={{ ...floatingCardTitle, color: theme.pageText }}>{title}</div>
      <div style={{ ...floatingCardText, color: theme.mutedText }}>{text}</div>
    </div>
  );
}

function TabBlock({ children }: { children: React.ReactNode; theme: Theme }) {
  return <div style={tabBlockStyle}>{children}</div>;
}

/* Styles */

const page: React.CSSProperties = {
  minHeight: "100vh",
  fontFamily:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const nav: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 40,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  padding: "16px 22px",
  backdropFilter: "blur(18px)",
};

const brand: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  textDecoration: "none",
};

const brandMark: React.CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: 14,
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
};

const brandKicker: React.CSSProperties = {
  fontSize: "0.72rem",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  opacity: 0.8,
  fontWeight: 700,
};

const brandTitle: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 800,
  lineHeight: 1.2,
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
  fontWeight: 700,
};

const iconButton: React.CSSProperties = {
  width: 42,
  height: 42,
  borderRadius: 14,
  display: "grid",
  placeItems: "center",
  cursor: "pointer",
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
};

const main: React.CSSProperties = {
  width: "100%",
  maxWidth: 1280,
  margin: "0 auto",
  padding: "20px 22px 36px",
};

const hero: React.CSSProperties = {
  position: "relative",
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.05fr) minmax(320px, 0.95fr)",
  gap: "28px",
  borderRadius: "32px",
  padding: "36px",
  overflow: "hidden",
  alignItems: "center",
};

const heroCopy: React.CSSProperties = {
  position: "relative",
  zIndex: 2,
  maxWidth: 720,
};

const badge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 12px",
  borderRadius: 999,
  fontSize: "0.84rem",
  fontWeight: 800,
  marginBottom: "18px",
};

const heroTitle: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(2.6rem, 5vw, 4.9rem)",
  lineHeight: 0.98,
  letterSpacing: "-0.045em",
  fontWeight: 900,
};

const heroSubtitle: React.CSSProperties = {
  marginTop: "18px",
  fontSize: "1.06rem",
  lineHeight: 1.8,
  maxWidth: 640,
};

const ctaRow: React.CSSProperties = {
  display: "flex",
  gap: "14px",
  flexWrap: "wrap",
  marginTop: "28px",
};

const primaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  border: "none",
  borderRadius: "16px",
  padding: "14px 18px",
  fontWeight: 800,
  cursor: "pointer",
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
};

const secondaryBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  borderRadius: "16px",
  padding: "14px 18px",
  fontWeight: 800,
  cursor: "pointer",
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
  textDecoration: "none",
};

const heroPills: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
  marginTop: "24px",
};

const pillStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  borderRadius: 999,
  padding: "9px 12px",
  fontSize: "0.86rem",
  fontWeight: 800,
};

const heroVisual: React.CSSProperties = {
  position: "relative",
  minHeight: 560,
  zIndex: 1,
};

const heroImageCard: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  borderRadius: "28px",
  overflow: "hidden",
  padding: "14px",
};

const heroImage: React.CSSProperties = {
  width: "100%",
  height: "100%",
  minHeight: 530,
  objectFit: "cover",
  borderRadius: "22px",
  display: "block",
  filter: "saturate(1.05) contrast(1.04)",
};

const section: React.CSSProperties = {
  marginTop: "28px",
  padding: "42px 0 0",
};

const sectionHeading: React.CSSProperties = {
  textAlign: "center",
  marginBottom: "24px",
};

const sectionTitle: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
  lineHeight: 1.08,
  letterSpacing: "-0.035em",
  fontWeight: 900,
};

const sectionSub: React.CSSProperties = {
  margin: "12px auto 0",
  maxWidth: 760,
  lineHeight: 1.75,
  fontSize: "1rem",
};

const cardsGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "18px",
};

const glassCardStyle: React.CSSProperties = {
  borderRadius: "22px",
  padding: "22px",
  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
};

const cardIconWrap: React.CSSProperties = {
  width: 42,
  height: 42,
  borderRadius: 14,
  display: "grid",
  placeItems: "center",
  marginBottom: "16px",
  flexShrink: 0,
};

const cardTitle: React.CSSProperties = {
  margin: 0,
  fontSize: "1.08rem",
  lineHeight: 1.25,
  fontWeight: 850,
  letterSpacing: "-0.02em",
};

const cardText: React.CSSProperties = {
  marginTop: "10px",
  fontSize: "0.98rem",
  lineHeight: 1.72,
};

const tabsRow: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  overflowX: "auto",
  paddingBottom: "4px",
};

const tabButton: React.CSSProperties = {
  appearance: "none",
  background: "transparent",
  border: "none",
  color: "inherit",
  padding: "14px 12px",
  fontWeight: 800,
  cursor: "pointer",
  flexShrink: 0,
  transition: "transform 180ms ease, opacity 180ms ease",
};

const tabPanel: React.CSSProperties = {
  marginTop: "16px",
  borderRadius: "24px",
  padding: "24px",
};

const tabBlockStyle: React.CSSProperties = {
  width: "100%",
};

const bodyText: React.CSSProperties = {
  fontSize: "1rem",
  lineHeight: 1.78,
  margin: 0,
};

const miniGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: "14px",
  marginTop: "20px",
};

const miniStatCard: React.CSSProperties = {
  borderRadius: "18px",
  padding: "16px",
};

const miniStatValue: React.CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 900,
  letterSpacing: "-0.04em",
};

const miniStatLabel: React.CSSProperties = {
  marginTop: "6px",
  fontSize: "0.9rem",
  lineHeight: 1.5,
};

const toolGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
};

const toolCardStyle: React.CSSProperties = {
  borderRadius: "20px",
  padding: "18px",
  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
};

const toolMetaWrap: React.CSSProperties = {
  display: "grid",
  gap: "6px",
};

const toolName: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 850,
};

const toolDescription: React.CSSProperties = {
  margin: 0,
  lineHeight: 1.68,
  fontSize: "0.96rem",
};

const openTool: React.CSSProperties = {
  marginTop: "16px",
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "0.9rem",
  fontWeight: 850,
};

const workflowWrap: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
};

const stepCardStyle: React.CSSProperties = {
  borderRadius: "20px",
  padding: "18px",
  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
};

const stepBadgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 54,
  height: 30,
  borderRadius: 999,
  fontSize: "0.82rem",
  fontWeight: 900,
  marginBottom: "14px",
};

const playground: React.CSSProperties = {
  borderRadius: "24px",
  padding: "20px",
};

const playgroundHeader: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: "12px",
  flexWrap: "wrap",
  alignItems: "center",
  marginBottom: "16px",
};

const playgroundTitle: React.CSSProperties = {
  fontWeight: 900,
  fontSize: "1rem",
};

const playgroundMeta: React.CSSProperties = {
  fontSize: "0.9rem",
};

const codeBlock: React.CSSProperties = {
  margin: 0,
  padding: "18px",
  borderRadius: "18px",
  overflowX: "auto",
  lineHeight: 1.7,
  fontSize: "0.95rem",
  whiteSpace: "pre-wrap",
};

const playgroundActions: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
  marginTop: "16px",
};

const chipBtn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "12px 14px",
  borderRadius: "14px",
  border: "none",
  cursor: "pointer",
  fontWeight: 800,
  textDecoration: "none",
  transition: "transform 180ms ease, box-shadow 180ms ease, opacity 180ms ease",
};

const footerCta: React.CSSProperties = {
  borderRadius: "30px",
  padding: "38px 22px",
  textAlign: "center",
};

const footerBadge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 12px",
  borderRadius: 999,
  fontWeight: 850,
  marginBottom: "14px",
};

const footerTitle: React.CSSProperties = {
  margin: 0,
  fontSize: "clamp(1.7rem, 4vw, 3rem)",
  lineHeight: 1.05,
  letterSpacing: "-0.035em",
  fontWeight: 900,
};

const footerText: React.CSSProperties = {
  maxWidth: 720,
  margin: "14px auto 0",
  lineHeight: 1.78,
  fontSize: "1rem",
};

const floatingCardStyle: React.CSSProperties = {
  position: "absolute",
  width: 230,
  borderRadius: "18px",
  padding: "14px",
  backdropFilter: "blur(16px)",
};

const floatingIcon: React.CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  marginBottom: "10px",
};

const floatingCardTitle: React.CSSProperties = {
  fontSize: "0.92rem",
  fontWeight: 850,
};

const floatingCardText: React.CSSProperties = {
  marginTop: "6px",
  lineHeight: 1.55,
  fontSize: "0.9rem",
};
    