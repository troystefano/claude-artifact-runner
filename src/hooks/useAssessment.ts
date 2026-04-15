import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { assessmentService } from '../services/assessments';
import { useAssessmentStore } from '../stores/useAssessmentStore';

/**
 * Hook to load assessment questions
 */
export function useAssessmentQuestions(assessmentId: string | null) {
  const setAssessment = useAssessmentStore(state => state.setAssessment);

  return useQuery({
    queryKey: ['assessment', assessmentId, 'questions'],
    queryFn: async () => {
      if (!assessmentId) throw new Error('No assessment ID');
      const data = await assessmentService.getQuestions(assessmentId);

      // Update store
      setAssessment({
        assessmentId: data.assessmentId,
        title: data.title,
        questions: data.questions,
        timeLimit: data.timeLimit
      });

      return data;
    },
    enabled: !!assessmentId,
    staleTime: Infinity, // Don't refetch questions once loaded
  });
}

/**
 * Hook to start an assessment
 */
export function useStartAssessment() {
  const setSubmissionId = useAssessmentStore(state => state.setSubmissionId);

  return useMutation({
    mutationFn: async ({
      assessmentId,
      studentId,
      studentName
    }: {
      assessmentId: string;
      studentId: string;
      studentName?: string;
    }) => {
      return await assessmentService.startAssessment(assessmentId, studentId, studentName);
    },
    onSuccess: (data) => {
      setSubmissionId(data.submissionId);
    }
  });
}

/**
 * Hook to submit an answer
 */
export function useSubmitAnswer() {
  const setResponse = useAssessmentStore(state => state.setResponse);
  const setScore = useAssessmentStore(state => state.setScore);

  return useMutation({
    mutationFn: async ({
      submissionId,
      questionId,
      answer
    }: {
      submissionId: string;
      questionId: string;
      answer: any;
    }) => {
      return await assessmentService.submitAnswer(submissionId, questionId, answer);
    },
    onSuccess: (data, variables) => {
      // Update store with response
      setResponse(variables.questionId, variables.answer);

      // Update score if available
      if (data.score !== undefined) {
        setScore(variables.questionId, data.score, data.feedback);
      }
    }
  });
}

/**
 * Hook to auto-save progress
 */
export function useAutoSave() {
  return useMutation({
    mutationFn: async ({
      submissionId,
      responses
    }: {
      submissionId: string;
      responses: Record<string, any>;
    }) => {
      return await assessmentService.autoSave(submissionId, responses);
    }
  });
}

/**
 * Hook to submit final assessment
 */
export function useSubmitAssessment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (submissionId: string) => {
      return await assessmentService.submitAssessment(submissionId);
    },
    onSuccess: () => {
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['assessments'] });
    }
  });
}

/**
 * Hook to get all assessments
 */
export function useAssessments() {
  return useQuery({
    queryKey: ['assessments'],
    queryFn: () => assessmentService.getAssessments(),
    retry: 1,
    retryDelay: 1000,
  });
}
