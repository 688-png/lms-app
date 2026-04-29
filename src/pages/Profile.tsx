import { useMemo } from "react";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import { 
  Mail, 
  Award, 
  BookOpen, 
  Calendar,
  CheckCircle2,
  TrendingUp
} from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();
  const { enrolledCourses, courseProgress } = useProgress();

  const stats = useMemo(() => {
    let totalCompletedLessons = 0;
    Object.values(courseProgress).forEach(p => {
      totalCompletedLessons += p.completedLessons.length;
    });

    return [
      { label: "Enrolled Tracks", value: enrolledCourses.length, icon: <BookOpen size={20} />, color: "#3b82f6" },
      { label: "Lessons Completed", value: totalCompletedLessons, icon: <CheckCircle2 size={20} />, color: "#10b981" },
      { label: "Certificates", value: 0, icon: <Award size={20} />, color: "#f59e0b" },
      { label: "Learning Streak", value: "3 days", icon: <TrendingUp size={20} />, color: "#8b5cf6" },
    ];
  }, [enrolledCourses, courseProgress]);

  if (!user) return null;

  return (
    <div style={pageStyle}>
      <div style={{ width: '100%', height: '160px', borderRadius: '32px 32px 0 0', overflow: 'hidden', position: 'relative', marginBottom: -40 }}>
        <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=400&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Cover" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.2))' }} />
      </div>
      <header style={headerStyle}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ ...profileHeader, position: 'relative', zIndex: 1, padding: '0 20px' }}
        >
          <div style={avatarLarge}>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} style={{ width: '100%', height: '100%', borderRadius: 'inherit', objectFit: 'cover' }} alt="Avatar" />
          </div>
          <div style={userInfo}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h1 style={userName}>{user.name}</h1>
              <button 
                onClick={() => logout()}
                style={logoutBtn}
              >
                Sign Out
              </button>
            </div>
            <div style={userMeta}>
              <div style={metaItem}><Mail size={14} /> {user.email}</div>
              <div style={metaItem}><Calendar size={14} /> Joined April 2024</div>
            </div>
          </div>
        </motion.div>

        <div style={statsGrid}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              style={statCard}
            >
              <div style={{ color: stat.color, marginBottom: 12 }}>{stat.icon}</div>
              <div style={statValue}>{stat.value}</div>
              <div style={statLabel}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </header>

      <section style={contentSection}>
        <h2 style={sectionTitle}>Course Progress Details</h2>
        <div style={progressList}>
          {enrolledCourses.length > 0 ? (
            enrolledCourses.map((courseId) => (
              <div key={courseId} style={courseProgressItem}>
                <div style={courseInfo}>
                   <h3 style={courseName}>{courseId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h3>
                   <span style={lessonCount}>
                     {courseProgress[courseId]?.completedLessons.length || 0} Lessons Complete
                   </span>
                </div>
                <div style={progressBarContainer}>
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${Math.min(100, ((courseProgress[courseId]?.completedLessons.length || 0) / 10) * 100)}%` }}
                     style={progressBar}
                   />
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: '#64748b' }}>No courses enrolled yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  maxWidth: 1000,
  margin: '0 auto',
  padding: '40px 20px'
};

const headerStyle: React.CSSProperties = {
  marginBottom: 60
};

const profileHeader: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 32,
  marginBottom: 48
};

const avatarLarge: React.CSSProperties = {
  width: 120,
  height: 120,
  borderRadius: 40,
  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  color: 'white',
  display: 'grid',
  placeItems: 'center',
  fontSize: '3rem',
  fontWeight: 900,
  boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)'
};

const userInfo: React.CSSProperties = {
  flex: 1
};

const userName: React.CSSProperties = {
  fontSize: '2.5rem',
  fontWeight: 950,
  letterSpacing: '-0.04em',
  margin: '0 0 8px 0',
  color: '#0f172a'
};

const userMeta: React.CSSProperties = {
  display: 'flex',
  gap: 20,
  color: '#64748b'
};

const metaItem: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  fontSize: '0.9rem',
  fontWeight: 500
};

const statsGrid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: 24
};

const statCard: React.CSSProperties = {
  padding: 24,
  background: 'white',
  border: '1px solid #e2e8f0',
  borderRadius: 24,
  boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
};

const statValue: React.CSSProperties = {
  fontSize: '1.8rem',
  fontWeight: 900,
  color: '#0f172a',
  marginBottom: 4
};

const statLabel: React.CSSProperties = {
  fontSize: '0.85rem',
  fontWeight: 600,
  color: '#64748b',
  textTransform: 'uppercase',
  letterSpacing: '0.02em'
};

const contentSection: React.CSSProperties = {
  background: 'white',
  padding: 40,
  borderRadius: 32,
  border: '1px solid #e2e8f0'
};

const sectionTitle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 900,
  marginBottom: 32,
  color: '#0f172a'
};

const progressList: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 24
};

const courseProgressItem: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12
};

const courseInfo: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end'
};

const courseName: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: 800,
  margin: 0,
  color: '#1e293b'
};

const lessonCount: React.CSSProperties = {
  fontSize: '0.85rem',
  fontWeight: 700,
  color: '#3b82f6'
};

const progressBarContainer: React.CSSProperties = {
  height: 8,
  background: '#f1f5f9',
  borderRadius: 4,
  overflow: 'hidden'
};

const progressBar: React.CSSProperties = {
  height: '100%',
  background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
  borderRadius: 4
};

const logoutBtn: React.CSSProperties = {
  padding: '8px 16px',
  borderRadius: '12px',
  background: '#fef2f2',
  color: '#ef4444',
  border: '1px solid #fee2e2',
  fontSize: '0.85rem',
  fontWeight: 700,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};

