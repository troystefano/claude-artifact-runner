import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Question {
  id: string;
  questionId: string;
  question: string;
  type: string;
  options?: any;
  points: number;
  [key: string]: any;
}

interface AssessmentState {
  // Assessment data
  assessmentId: string | null;
  assessmentTitle: string | null;
  questions: Question[];
  timeLimit: number | null;

  // Submission data
  submissionId: string | null;
  currentQuestionIndex: number;
  responses: Record<string, any>; // questionId -> answer

  // Scoring data
  scores: Record<string, number>; // questionId -> score
  feedback: Record<string, string>; // questionId -> feedback

  // UI state
  isLoading: boolean;
  error: string | null;

  // Actions
  setAssessment: (data: {
    assessmentId: string;
    title: string;
    questions: Question[];
    timeLimit?: number;
  }) => void;
  setSubmissionId: (id: string) => void;
  setCurrentQuestion: (index: number) => void;
  setResponse: (questionId: string, answer: any) => void;
  setScore: (questionId: string, score: number, feedback?: string) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  reset: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Computed
  currentQuestion: () => Question | null;
  progress: () => { answered: number; total: number; percentage: number };
}

export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set, get) => ({
      // Initial state
      assessmentId: null,
      assessmentTitle: null,
      questions: [],
      timeLimit: null,
      submissionId: null,
      currentQuestionIndex: 0,
      responses: {},
      scores: {},
      feedback: {},
      isLoading: false,
      error: null,

      // Actions
      setAssessment: (data) => set({
        assessmentId: data.assessmentId,
        assessmentTitle: data.title,
        questions: data.questions,
        timeLimit: data.timeLimit,
        currentQuestionIndex: 0
      }),

      setSubmissionId: (id) => set({ submissionId: id }),

      setCurrentQuestion: (index) => set({ currentQuestionIndex: index }),

      setResponse: (questionId, answer) => set((state) => ({
        responses: {
          ...state.responses,
          [questionId]: answer
        }
      })),

      setScore: (questionId, score, feedback) => set((state) => ({
        scores: {
          ...state.scores,
          [questionId]: score
        },
        feedback: feedback ? {
          ...state.feedback,
          [questionId]: feedback
        } : state.feedback
      })),

      nextQuestion: () => set((state) => ({
        currentQuestionIndex: Math.min(
          state.currentQuestionIndex + 1,
          state.questions.length - 1
        )
      })),

      previousQuestion: () => set((state) => ({
        currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0)
      })),

      reset: () => set({
        assessmentId: null,
        assessmentTitle: null,
        questions: [],
        timeLimit: null,
        submissionId: null,
        currentQuestionIndex: 0,
        responses: {},
        scores: {},
        feedback: {},
        isLoading: false,
        error: null
      }),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      // Computed
      currentQuestion: () => {
        const state = get();
        return state.questions[state.currentQuestionIndex] || null;
      },

      progress: () => {
        const state = get();
        const answered = Object.keys(state.responses).length;
        const total = state.questions.length;
        const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;
        return { answered, total, percentage };
      }
    }),
    {
      name: 'assessment-storage',
      // Only persist certain fields (not loading states)
      partialize: (state) => ({
        assessmentId: state.assessmentId,
        submissionId: state.submissionId,
        responses: state.responses,
        scores: state.scores,
        feedback: state.feedback,
        currentQuestionIndex: state.currentQuestionIndex
      })
    }
  )
);
