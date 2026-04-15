import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Types
export interface Assessment {
  id: string;
  title: string;
  description?: string;
  courseId?: string;
  timeLimit?: number;
  settings: {
    allowRetake: boolean;
    showFeedback: boolean;
    randomize: boolean;
    requireVideo: boolean;
  };
  questionCount: number;
}

export interface Question {
  id: string;
  questionId: string;
  order: number;
  points: number;
  isRequired: boolean;
  question: string;
  type: 'MULTIPLE_CHOICE' | 'MULTI_SELECT' | 'DRAG_DROP' | 'MATCHING' | 'VIDEO_RESPONSE';
  options?: any;
  difficulty?: number;
  topic?: string;
  learningStandard?: string;
  videoPromptUrl?: string;
  captionUrl?: string;
}

export interface AssessmentData {
  assessmentId: string;
  title: string;
  timeLimit?: number;
  settings: any;
  questions: Question[];
}

export interface SubmissionResponse {
  submissionId: string;
  resuming: boolean;
  message: string;
}

export interface AnswerResponse {
  responseId: string;
  isCorrect?: boolean;
  score?: number;
  feedback?: string;
  explanation?: string;
}

export interface AutoSaveResponse {
  autoSaveId: string;
  savedAt: string;
}

export interface FinalSubmissionResponse {
  submissionId: string;
  score: number;
  status: string;
  submittedAt: string;
  message: string;
}

// API Service
export const assessmentService = {
  /**
   * Get all published assessments
   */
  async getAssessments(): Promise<Assessment[]> {
    const { data } = await axios.get(`${API_BASE}/api/assessments`);
    return data.data;
  },

  /**
   * Get assessment details
   */
  async getAssessment(assessmentId: string): Promise<any> {
    const { data } = await axios.get(`${API_BASE}/api/assessments/${assessmentId}`);
    return data.data;
  },

  /**
   * Get questions for an assessment
   */
  async getQuestions(assessmentId: string): Promise<AssessmentData> {
    const { data } = await axios.get(
      `${API_BASE}/api/assessments/${assessmentId}/questions`
    );
    return data.data;
  },

  /**
   * Start an assessment (create submission)
   */
  async startAssessment(
    assessmentId: string,
    studentId: string,
    studentName?: string
  ): Promise<SubmissionResponse> {
    const { data } = await axios.post(
      `${API_BASE}/api/assessments/${assessmentId}/start`,
      { studentId, studentName }
    );
    return data.data;
  },

  /**
   * Submit an answer to a question
   */
  async submitAnswer(
    submissionId: string,
    questionId: string,
    answer: any
  ): Promise<AnswerResponse> {
    const { data } = await axios.post(
      `${API_BASE}/api/responses/submit`,
      { submissionId, questionId, answer }
    );
    return data.data;
  },

  /**
   * Auto-save current progress
   */
  async autoSave(
    submissionId: string,
    responses: Record<string, any>
  ): Promise<AutoSaveResponse> {
    const { data } = await axios.post(
      `${API_BASE}/api/responses/autosave`,
      { submissionId, data: responses }
    );
    return data.data;
  },

  /**
   * Get latest auto-save for a submission
   */
  async getAutoSave(submissionId: string): Promise<any> {
    const { data } = await axios.get(
      `${API_BASE}/api/responses/autosave/${submissionId}`
    );
    return data.data;
  },

  /**
   * Submit final assessment
   */
  async submitAssessment(submissionId: string): Promise<FinalSubmissionResponse> {
    const { data } = await axios.post(
      `${API_BASE}/api/responses/submit-assessment`,
      { submissionId }
    );
    return data.data;
  },

  /**
   * Get submission details
   */
  async getSubmission(submissionId: string): Promise<any> {
    const { data } = await axios.get(
      `${API_BASE}/api/assessments/submissions/${submissionId}`
    );
    return data.data;
  }
};
