import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { 
  CheckCircle2,
  Zap,
} from "lucide-react";

export default function CourseHub() {
  const { enroll, unenroll, isEnrolled } = useProgress();

  const courses = [
    {
      id: "frontend-ai",
      title: "Frontend Engineering",
      description: "Build modern UI systems using AI-driven component generation and design-to-code workflows.",
      link: "/courses/frontend-ai",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=400&h=250&q=80",
      color: "#6366f1",
      tag: "UI/UX Synthesis"
    },
    {
      id: "backend-ai",
      title: "Backend Synthesis",
      description: "Generate scalable APIs, business logic, and database schemas with AI-first workflows.",
      link: "/courses/backend-api-ai",
      image: "https://images.unsplash.com/photo-1623289098608-21894d033821?auto=format&fit=crop&w=400&h=250&q=80",
      color: "#10b981",
      tag: "Logic Architect"
    },
    {
      id: "devops-ai",
      title: "DevOps & Orchestration",
      description: "Automate CI/CD pipelines, infrastructure as code, and cloud deployments with AI.",
      link: "/courses/devops-ai",
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=400&h=250&q=80",
      color: "#3b82f6",
      tag: "Cloud Native"
    },
    {
      id: "testing-ai",
      title: "Quality Engineering",
      description: "Generate and automate comprehensive test systems and quality engineering using AI.",
      link: "/courses/testing-ai",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&h=250&q=80",
      color: "#14b8a6",
      tag: "QA Automation"
    },
    {
      id: "system-design-ai",
      title: "System Architecture",
      description: "Design scalable distributed systems and reason about architecture with AI assistance.",
      link: "/courses/system-design-ai",
      image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=400&h=250&q=80",
      color: "#8b5cf6",
      tag: "Staff Engineer"
    }
  ];

  return (
    <div style={page}>
      <main style={container}>
        {/* HERO */}
        <section style={heroHero}>
  <div style={heroBadge}>
    Curriculum Hub
  </div>
  <h1 style={titleStyle}>Engineering <span style={{ opacity: 0.5 }}>Paths.</span></h1>
          <p style={subtitleStyle}>
            Master the complete AI-assisted software development life cycle through our high-performance engineering tracks.
          </p>
        </section>

        {/* COURSE GRID */}
        <div style={gridStyle}>
          {courses.map((course) => {
            const enrolled = isEnrolled(course.id);
            return (
              <div key={course.id} style={cardWrap}>
                <div style={{ ...cardStyle, background: 'rgba(255, 255, 255, 0.8)', border: '1px solid rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                  <div style={{ width: 'calc(100% + 80px)', margin: '-40px -40px 32px -40px', height: '200px' }}>
                    <img src={course.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={course.title} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                     <div style={{ ...tagStyle, color: course.color, background: `${course.color}11` }}>
                       {course.tag}
                     </div>
                  </div>
                  
                  <h3 style={cardTitleStyle}>{course.title}</h3>
                  <p style={cardDescriptionStyle}>{course.description}</p>
                  
                  <div style={cardActionsStyle}>
                    <button
                      onClick={() => enrolled ? unenroll(course.id) : enroll(course.id)}
                      style={{
                        ...enrollBtnStyle,
                        background: enrolled ? "rgba(255,255,255,0.05)" : course.color,
                        color: enrolled ? "#94a3b8" : "white",
                        border: enrolled ? "1px solid rgba(255,255,255,0.1)" : "none"
                      }}
                    >
                      {enrolled ? <><CheckCircle2 size={14} /> Tracking</> : <><Zap size={14} /> Enroll Now</>}
                    </button>
                    
                    <Link to={course.link} style={courseLinkStyle}>
  Open Track
</Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* FOOTER INFO */}
        <section style={footerStyle}>
          <div style={footerRowStyle}>
            <div style={{ ...footerIconStyle, overflow: 'hidden' }}>
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=64&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Rocket" />
            </div>
            <div>
              <h3 style={footerTitleStyle}>Architectural Progression</h3>
              <p style={footerTextStyle}>
                Our curriculum follows a logical progression from UI synthesis to complex distributed systems. We recommend following the sequence if you are building end-to-end expertise.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ================= STYLES ================= */

const page: React.CSSProperties = {
  minHeight: "100vh",
  background: "radial-gradient(circle at top right, #f8fafc, #ffffff 50%)",
  color: "#0f172a",
  fontFamily: "'Inter', sans-serif"
};

const container: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "100px 24px"
};

const heroHero: React.CSSProperties = {
  textAlign: "center",
  marginBottom: "80px"
};

const heroBadge: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  background: "rgba(99, 102, 241, 0.1)",
  color: "#818cf8",
  padding: "8px 16px",
  borderRadius: "99px",
  fontSize: "0.8rem",
  fontWeight: 800,
  marginBottom: "24px",
  border: "1px solid rgba(99, 102, 241, 0.2)"
};

const titleStyle: React.CSSProperties = {
  fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
  fontWeight: "950",
  letterSpacing: "-0.04em",
  lineHeight: 1,
  marginBottom: "24px"
};

const subtitleStyle: React.CSSProperties = {
  fontSize: "1.2rem",
  color: "#94a3b8",
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
  gap: "24px",
  marginBottom: "100px"
};

const cardWrap: React.CSSProperties = {
  padding: "1px",
  borderRadius: "32px",
  background: "linear-gradient(135deg, rgba(255,255,255,0.1), transparent)",
};

const cardStyle: React.CSSProperties = {
  padding: "40px",
  borderRadius: "31px",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  backdropFilter: "blur(20px)",
};

const tagStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  fontWeight: 900,
  textTransform: 'uppercase',
  padding: '6px 12px',
  borderRadius: '8px',
  letterSpacing: '0.1em'
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 900,
  marginBottom: "16px",
  letterSpacing: "-0.01em"
};

const cardDescriptionStyle: React.CSSProperties = {
  color: "#94a3b8",
  lineHeight: "1.7",
  fontSize: "1rem",
  marginBottom: "40px",
  flexGrow: 1
};

const cardActionsStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: "auto"
};

const courseLinkStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  color: "#0f172a",
  textDecoration: "none",
  fontWeight: 800,
  fontSize: "0.9rem",
  opacity: 0.6,
};

const enrollBtnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "12px 24px",
  borderRadius: "12px",
  fontSize: "0.9rem",
  fontWeight: 800,
  cursor: "pointer",
  transition: "all 0.2s",
  border: "none"
};

const footerStyle: React.CSSProperties = {
  padding: "60px",
  background: "rgba(0,0,0,0.02)",
  borderRadius: "40px",
  border: "1px solid rgba(0,0,0,0.05)"
};

const footerRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "32px",
  alignItems: "center"
};

const footerIconStyle: React.CSSProperties = {
  width: "64px",
  height: "64px",
  borderRadius: "20px",
  background: "rgba(16, 185, 129, 0.1)",
  color: "#10b981",
  display: "grid",
  placeItems: "center",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  flexShrink: 0
};

const footerTitleStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 900,
  margin: "0 0 8px 0",
  letterSpacing: "-0.02em"
};

const footerTextStyle: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: "1.1rem",
  lineHeight: 1.6,
  margin: 0,
  maxWidth: "700px"
};
