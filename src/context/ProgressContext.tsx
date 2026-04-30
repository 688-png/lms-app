import { createContext, useContext, useState } from "react";

interface Progress {
  [courseId: string]: number;
}

const ProgressContext = createContext<any>(null);

export function ProgressProvider({ children }: any) {
  const [progress, setProgress] = useState<Progress>({});

  const updateProgress = (courseId: string, value: number) => {
    setProgress((prev) => ({ ...prev, [courseId]: value }));
  };

  return (
    <ProgressContext.Provider value={{ progress, updateProgress }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
