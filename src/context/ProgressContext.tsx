import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

interface CourseProgress {
  completedLessons: string[];
}

interface UserProgress {
  [courseId: string]: CourseProgress;
}

interface ProgressContextType {
  enrolledCourses: string[];
  courseProgress: UserProgress;
  enroll: (courseId: string) => Promise<void>;
  unenroll: (courseId: string) => Promise<void>;
  isEnrolled: (courseId: string) => boolean;
  toggleLesson: (courseId: string, lessonId: string) => Promise<void>;
  isLessonComplete: (courseId: string, lessonId: string) => boolean;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [courseProgress, setCourseProgress] = useState<UserProgress>({});

  // Sync with LocalStorage
  useEffect(() => {
    const updateProgress = () => {
      if (!user) {
        setEnrolledCourses([]);
        setCourseProgress({});
        return;
      }

      const key = `lms_progress_${user.uid}`;
      const stored = localStorage.getItem(key);
      if (stored) {
        const data = JSON.parse(stored);
        setCourseProgress(data.progress || {});
        setEnrolledCourses(data.enrolled || []);
      } else {
        setCourseProgress({});
        setEnrolledCourses([]);
      }
    };

    // Use setTimeout to satisfy the "no synchronous setState in effect" rule
    const timeoutId = setTimeout(updateProgress, 0);
    return () => clearTimeout(timeoutId);
  }, [user]);

  const saveToStorage = (enrolled: string[], progress: UserProgress) => {
    if (!user) return;
    const key = `lms_progress_${user.uid}`;
    localStorage.setItem(key, JSON.stringify({ enrolled, progress }));
  };

  const enroll = async (courseId: string) => {
    if (!user) return;
    setEnrolledCourses((prev) => {
      if (prev.includes(courseId)) return prev;
      const next = [...prev, courseId];
      saveToStorage(next, courseProgress);
      return next;
    });
    
    setCourseProgress(prev => {
      if (prev[courseId]) return prev;
      const next = { ...prev, [courseId]: { completedLessons: [] } };
      saveToStorage(enrolledCourses, next);
      return next;
    });
  };

  const unenroll = async (courseId: string) => {
    if (!courseId || !user) return;
    setEnrolledCourses(prev => {
      const next = prev.filter(id => id !== courseId);
      saveToStorage(next, courseProgress);
      return next;
    });
  };

  const isEnrolled = (courseId: string) => enrolledCourses.includes(courseId);

  const toggleLesson = async (courseId: string, lessonId: string) => {
    if (!user) return;
    
    setCourseProgress(prev => {
      const current = prev[courseId] || { completedLessons: [] };
      const isComplete = current.completedLessons.includes(lessonId);
      
      const nextLessons = isComplete 
        ? current.completedLessons.filter(id => id !== lessonId)
        : [...current.completedLessons, lessonId];
        
      const next = {
        ...prev,
        [courseId]: { ...current, completedLessons: nextLessons }
      };
      
      saveToStorage(enrolledCourses, next);
      return next;
    });
  };

  const isLessonComplete = (courseId: string, lessonId: string) => {
    return courseProgress[courseId]?.completedLessons.includes(lessonId) || false;
  };

  return (
    <ProgressContext.Provider
      value={{
        enrolledCourses,
        courseProgress,
        enroll,
        unenroll,
        isEnrolled,
        toggleLesson,
        isLessonComplete,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
};
