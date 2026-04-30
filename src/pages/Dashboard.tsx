import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useProgress } from "../context/ProgressContext";
import { 
  Library, 
  LayoutDashboard, 
  Zap,
  BarChart3,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
  color: string;
  category: string;
}

const courseData: Course[] = [
  {
    id: "frontend-ai",
    title: "Frontend AI UI Generation",
    description: "Build modern UI systems using AI-driven component generation.",
    link: "/courses/frontend-ai",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=400&h=200&q=80",
    color: "#3b82f6",
    category: "Design"
  },
  {
    id: "backend-ai",
    title: "Backend AI API Generation",
    description: "Generate scalable APIs and backend systems with AI.",
    link: "/courses/backend-api-ai",
    image: "https://images.unsplash.com/photo-1623289098608-21894d033821?auto=format&fit=crop&w=400&h=200&q=80",
    color: "#10b981",
    category: "Architecture"
  },
  {
    id: "devops-ai",
    title: "DevOps AI Automation",
    description: "Automate CI/CD, deployments, and infrastructure with AI.",
    link: "/courses/devops-ai",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=400&h=200&q=80",
    color: "#f59e0b",
    category: "Infrastructure"
  },
  {
    id: "testing-ai",
    title: "AI Testing & QA Automation",
    description: "Generate and automate test systems using AI workflows.",
    link: "/courses/testing-ai",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&h=200&q=80",
    color: "#8b5cf6",
    category: "Reliability"
  },
  {
    id: "system-design-ai",
    title: "System Design AI",
    description: "Design scalable distributed systems with AI assistance.",
    link: "/courses/system-design-ai",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=400&h=200&q=80",
    color: "#06b6d4",
    category: "Staff Engineering"
  }
];

type Theme = {
  bg: string;
  text: string;
  muted: string;
  panel: string;
  border: string;
  glass: string;
  accent: string;
  shadow: string;
};

export default function Dashboard() {
  // Image sources for demonstration
  const backendImg = courseData[0].image;
  const mainSiteImg = courseData[1].image;
  const extraImg = courseData[2].image;
  const { enrolledCourses } = useProgress();
  
  const theme: Theme = {
    bg: "#f8fafc",
    text: "#0f172a",
    muted: "#64748b",
    panel: "rgba(255, 255, 255, 0.8)",
    border: "rgba(0, 0, 0, 0.05)",
    glass: "rgba(0, 0, 0, 0.02)",
    accent: "#2563eb",
    shadow: "0 10px 30px rgba(0,0,0,0.05)"
  };

  const enrolledContent = useMemo(() => {
    return courseData.filter(c => enrolledCourses.includes(c.id));
  }, [enrolledCourses]);

  const stats = [
    { label: "Active Tracks", value: enrolledContent.length, color: "#3b82f6", icon: <LayoutDashboard size={16} /> },
    { label: "Completion", value: "0%", color: "#10b981", icon: <BarChart3 size={16} /> },
    { label: "Learning Hours", value: "12.5", color: "#f59e0b", icon: <Zap size={16} /> },
    { label: "AI Scenarios", value: "48", color: "#8b5cf6", icon: <Library size={16} /> },
  ];

  const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  return (
    <div style={{ ...pageStyle, background: theme.bg, color: theme.text }}>
      {/* HERO BANNER WITH MAIN SITE IMAGE */}
      <section style={{
        height: '240px',
        backgroundImage: `url(${mainSiteImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        marginBottom: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        textShadow: '0 2px 4px rgba(0,0,0,0.6)',
        fontSize: '2rem',
        fontWeight: 900,
      }}>
        AI Learning Dashboard
      </section>

      {/* GRID BACKGROUND */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: `radial-gradient(${theme.border} 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        opacity: isDark ? 0.3 : 0.5,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* TOP NAV */}
      <nav style={{ ...navStyle, borderBottom: `1px solid ${theme.border}`, background: theme.panel, backdropFilter: 'blur(20px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: theme.accent, display: 'grid', placeItems: 'center' }}>
            <LayoutDashboard size={18} color="white" />
          </div>
          <span style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>Command Center</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
  <Link to="/courses" style={{ ...navLink, color: theme.text }}>Catalog</Link>
  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)' }} />
</div>
      </nav>

      <main style={containerStyle}>
        {/* HEADER SECTION */}
        <section style={{ marginBottom: 60 }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}
          >
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 950, marginBottom: 8, letterSpacing: '-0.04em' }}>Welcome back, <span style={{ color: theme.accent }}>Architect</span>.</h1>
              <p style={{ color: theme.muted, fontSize: '1.1rem' }}>Your AI-powered learning journey is 12% complete. Continue your active modules below.</p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
               <button style={{ ...actionBtn, background: theme.accent, color: 'white' }}>Resume Last Lesson</button>
            </div>
          </motion.div>

          <div style={statsGrid}>
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ ...statCard, background: theme.panel, border: `1px solid ${theme.border}` }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: theme.muted, fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12 }}>
                  <div style={{ color: stat.color }}>{stat.icon}</div>
                  {stat.label}
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 900 }}>{stat.value}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ACTIVE COURSES */}
        <section style={{ marginBottom: 80 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900 }}>Active Learning Paths</h2>
            <Link to="/courses" style={{ color: theme.accent, textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
  Browse Catalog
</Link>
          </div>

          {enrolledContent.length > 0 ? (
            <div style={courseGrid}>
              <AnimatePresence mode="popLayout">
                {enrolledContent.map((course, i) => (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={course.link} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <motion.div
                        whileHover={{ y: -5, borderColor: course.color }}
                        style={{ ...courseCard, background: theme.panel, border: `1px solid ${theme.border}`, overflow: 'hidden' }}
                      >
                        <div style={{ width: 'calc(100% + 64px)', margin: '-32px -32px 24px -32px', height: '140px' }}>
                          <img src={course.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={course.title} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                           <div style={{ fontSize: '0.65rem', fontWeight: 900, textTransform: 'uppercase', padding: '4px 8px', borderRadius: 6, background: `${course.color}22`, color: course.color }}>
                             {course.category}
                           </div>
                        </div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 12 }}>{course.title}</h3>
                        <p style={{ color: theme.muted, fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 24, height: '3.2rem', overflow: 'hidden' }}>
                          {course.description}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                           <div style={{ flexGrow: 1, height: 6, background: theme.glass, borderRadius: 3, overflow: 'hidden' }}>
                              <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} style={{ height: '100%', background: course.color }} />
                           </div>
                           <span style={{ fontSize: '0.75rem', fontWeight: 800, color: theme.muted }}>45%</span>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ ...emptyState, background: theme.panel, border: `1px dashed ${theme.border}` }}
            >
              <Library size={48} color={theme.muted} style={{ marginBottom: 24 }} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 900, marginBottom: 8 }}>Ready to start your AI journey?</h3>
              <p style={{ color: theme.muted, marginBottom: 32 }}>Enroll in your first course to begin mastering AI-assisted engineering.</p>
              <Link to="/courses" style={{ ...actionBtn, background: theme.accent, color: 'white', textDecoration: 'none' }}>
                Open Course Catalog
              </Link>
            </motion.div>
          )}
        </section>

        {/* SIDEBAR / FOOTER STUFF */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <div style={{ ...featureCard, background: theme.panel, border: `1px solid ${theme.border}` }}>
             <div style={{ color: theme.accent, marginBottom: 16 }}><BarChart3 size={24} /></div>
             <h3 style={{ fontWeight: 900, marginBottom: 8 }}>Performance Insights</h3>
             <p style={{ color: theme.muted, fontSize: '0.9rem', lineHeight: 1.6 }}>Track your logic accuracy and architecture efficiency scores across all AI labs.</p>
          </div>
          <div style={{ ...featureCard, background: theme.panel, border: `1px solid ${theme.border}`, textAlign: 'center' }}>
            <img src={backendImg} alt="Backend" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }} />
            <h3 style={{ fontWeight: 900, marginBottom: 8 }}>Quick Access Scenarios</h3>
            <p style={{ color: theme.muted, fontSize: '0.9rem', lineHeight: 1.6 }}>Jump straight into high-intensity architecture reviews and bug-squashing challenges.</p>
          </div>
          <div style={{ ...featureCard, background: theme.panel, border: `1px solid ${theme.border}`, textAlign: 'center' }}>
            <img src={extraImg} alt="AI Mentorship" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }} />
            <h3 style={{ fontWeight: 900, marginBottom: 8 }}>AI Mentorship</h3>
            <p style={{ color: theme.muted, fontSize: '0.9rem', lineHeight: 1.6 }}>Schedule a 1-on-1 session with our AI Senior Architect for deep-dive system reviews.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  position: 'relative',
  fontFamily: '"Inter", system-ui, sans-serif'
};

const navStyle: React.CSSProperties = {
  position: 'sticky',
  top: 0,
  height: 72,
  padding: '0 40px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  zIndex: 10
};

const navLink: React.CSSProperties = {
  textDecoration: 'none',
  fontSize: '0.9rem',
  fontWeight: 700,
  opacity: 0.7
};

const containerStyle: React.CSSProperties = {
  maxWidth: 1200,
  margin: '0 auto',
  padding: '60px 24px'
};

const actionBtn: React.CSSProperties = {
  padding: '12px 24px',
  borderRadius: 12,
  border: 'none',
  fontWeight: 900,
  fontSize: '0.95rem',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  transition: 'all 0.2s'
};

const statsGrid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: 20,
  marginTop: 48
};

const statCard: React.CSSProperties = {
  padding: 24,
  borderRadius: 24,
  backdropFilter: 'blur(10px)'
};

const courseGrid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: 24
};

const courseCard: React.CSSProperties = {
  padding: 32,
  borderRadius: 32,
  cursor: 'pointer',
  height: '100%',
  backdropFilter: 'blur(10px)'
};

const emptyState: React.CSSProperties = {
  padding: '80px 40px',
  borderRadius: 40,
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
};

const featureCard: React.CSSProperties = {
  padding: 32,
  borderRadius: 32,
  backdropFilter: 'blur(10px)'
};

