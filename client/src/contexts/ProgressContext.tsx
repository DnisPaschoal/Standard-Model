/** Field Atlas: progression logic stays quiet, deterministic, and learner-controlled. */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { totalLessons } from "@/data/course";

type Attempt = { score: number; total?: number; passed: boolean; date: string };
type ProgressState = {
  completed: number[];
  attempts: Record<number, Attempt[]>;
  lastLesson: number;
  savedAnswers: Record<number, number[]>;
};

type ProgressContextValue = ProgressState & {
  highestUnlocked: number;
  percent: number;
  isUnlocked: (lessonId: number) => boolean;
  isComplete: (lessonId: number) => boolean;
  recordAttempt: (lessonId: number, score: number, total: number, answers: number[]) => boolean;
  setLastLesson: (lessonId: number) => void;
  resetProgress: () => void;
};

const STORAGE_KEY = "field-atlas-progress-v1";
const initialState: ProgressState = { completed: [], attempts: {}, lastLesson: 1, savedAnswers: {} };
const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => {
    if (typeof window === "undefined") return initialState;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
    } catch {
      return initialState;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<ProgressContextValue>(() => {
    const highestUnlocked = Math.min(totalLessons, Math.max(1, state.completed.length + 1));
    return {
      ...state,
      highestUnlocked,
      percent: Math.round((state.completed.length / totalLessons) * 100),
      isUnlocked: (lessonId) => lessonId <= highestUnlocked,
      isComplete: (lessonId) => state.completed.includes(lessonId),
      recordAttempt: (lessonId, score, total, answers) => {
        const passed = score >= Math.ceil(total * 0.8);
        const attempt = { score, total, passed, date: new Date().toISOString() };
        setState((current) => ({
          ...current,
          completed: passed && !current.completed.includes(lessonId)
            ? [...current.completed, lessonId].sort((a, b) => a - b)
            : current.completed,
          attempts: { ...current.attempts, [lessonId]: [...(current.attempts[lessonId] || []), attempt] },
          savedAnswers: { ...current.savedAnswers, [lessonId]: answers },
          lastLesson: passed ? Math.min(totalLessons, lessonId + 1) : lessonId,
        }));
        return passed;
      },
      setLastLesson: (lessonId) => setState((current) => ({ ...current, lastLesson: lessonId })),
      resetProgress: () => setState(initialState),
    };
  }, [state]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used inside ProgressProvider");
  return context;
}
