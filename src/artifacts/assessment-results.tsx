import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Home,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  FileText,
  Video,
  Award
} from 'lucide-react';
import axios from 'axios';

interface AssessmentResults {
  assessment: {
    id: string;
    title: string;
  };
  submission: {
    id: string;
    score: number;
    status: string;
    startedAt: string;
    completedAt: string;
  };
  responses: Array<{
    questionId: string;
    question: string;
    type: string;
    score: number | null;
    feedback: string | null;
    transcriptText: string | null;
    aiEvaluation: string | null;
    answer: string | null;
  }>;
}

export default function AssessmentResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const submissionId = searchParams.get('submissionId');

  const [results, setResults] = useState<AssessmentResults | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!submissionId) {
      setError('No submission ID provided');
      setLoading(false);
      return;
    }

    fetchResults();
  }, [submissionId]);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:3001/api/responses/submission/${submissionId}`);

      if (response.data.success) {
        setResults(response.data.data);
      } else {
        setError('Failed to load results');
      }
    } catch (err: any) {
      console.error('[RESULTS] Error fetching results:', err);
      setError(err.message || 'Failed to load results');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading your results...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center">
              <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">{error || 'Results not found'}</p>
              <Button onClick={() => navigate('/student-dashboard')}>
                <Home className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const overallScore = results.submission.score;
  const scoreColor = overallScore >= 90 ? 'green' : overallScore >= 80 ? 'blue' : overallScore >= 70 ? 'yellow' : 'red';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Assessment Results</h1>
              <p className="text-slate-600 mt-1">{results.assessment.title}</p>
            </div>
            <Button variant="outline" onClick={() => navigate('/student-dashboard')}>
              <Home className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Overall Score Card */}
        <Card className={`border-2 shadow-lg bg-gradient-to-br from-${scoreColor}-50 to-white border-${scoreColor}-200`}>
          <CardContent className="pt-8 pb-8">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <Award className={`w-8 h-8 text-${scoreColor}-600`} />
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Overall Score</h2>
                    <p className="text-slate-600">
                      Completed: {new Date(results.submission.completedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className={`w-32 h-32 rounded-full bg-gradient-to-br from-${scoreColor}-500 to-${scoreColor}-600 flex items-center justify-center shadow-lg`}>
                  <div className="text-5xl font-bold text-white">{Math.round(overallScore)}%</div>
                </div>
                <Badge className={`mt-3 bg-${scoreColor}-500`}>
                  {overallScore >= 90 ? 'Excellent' : overallScore >= 80 ? 'Good' : overallScore >= 70 ? 'Satisfactory' : 'Needs Improvement'}
                </Badge>
              </div>
            </div>

            <Progress value={overallScore} className="h-3 mt-4" />
          </CardContent>
        </Card>

        {/* Question-by-Question Results */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Question Results</h2>

          {results.responses.map((response, index) => {
            const aiEval = response.aiEvaluation ? JSON.parse(response.aiEvaluation) : null;
            const questionScore = response.score || 0;
            const isVideoResponse = response.type === 'VIDEO_RESPONSE';

            return (
              <Card key={response.questionId} className="border-2 shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="text-base">Q{index + 1}</Badge>
                        {isVideoResponse && <Video className="w-4 h-4 text-purple-600" />}
                        <CardTitle className="text-lg">{response.question}</CardTitle>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-3xl font-bold ${
                        questionScore >= 90 ? 'text-green-600' :
                        questionScore >= 70 ? 'text-blue-600' :
                        'text-red-600'
                      }`}>
                        {Math.round(questionScore)}%
                      </div>
                      {questionScore >= 70 ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto mt-1" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 mx-auto mt-1" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Video Response Details */}
                  {isVideoResponse && aiEval && (
                    <>
                      {/* Dimensional Scores */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                          <div className="text-xs text-blue-600 font-medium mb-1">Conceptual</div>
                          <div className="text-2xl font-bold text-blue-700">{aiEval.scores.conceptual}%</div>
                        </div>
                        <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                          <div className="text-xs text-purple-600 font-medium mb-1">Pastoral</div>
                          <div className="text-2xl font-bold text-purple-700">{aiEval.scores.pastoral}%</div>
                        </div>
                        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                          <div className="text-xs text-green-600 font-medium mb-1">Linguistic</div>
                          <div className="text-2xl font-bold text-green-700">{aiEval.scores.linguistic}%</div>
                        </div>
                      </div>

                      {/* Theological Errors */}
                      {aiEval.theologicalErrors && aiEval.theologicalErrors.length > 0 && (
                        <Alert className="border-red-500 bg-red-50">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <AlertDescription className="text-red-800">
                            <strong className="block mb-2">Theological Errors Detected:</strong>
                            <ul className="space-y-2 ml-4">
                              {aiEval.theologicalErrors.map((error: any, idx: number) => (
                                <li key={idx} className="text-sm">
                                  <strong>{error.name}:</strong> {error.explanation}
                                  <div className="mt-1 text-xs text-red-700">
                                    <strong>Correction:</strong> {error.correction}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}

                      {/* Transcript */}
                      {response.transcriptText && (
                        <div className="bg-gray-50 p-4 rounded-lg border">
                          <div className="flex items-center gap-2 mb-2">
                            <FileText className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-medium text-gray-700">Your Response Transcript</span>
                          </div>
                          <p className="text-sm text-gray-700 italic leading-relaxed">
                            "{response.transcriptText}"
                          </p>
                        </div>
                      )}

                      {/* AI Feedback */}
                      {response.feedback && (
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                          <div className="text-sm font-medium text-blue-900 mb-2">Faculty Feedback</div>
                          <p className="text-sm text-blue-800 leading-relaxed whitespace-pre-line">
                            {response.feedback}
                          </p>
                        </div>
                      )}

                      {/* Strengths & Weaknesses */}
                      {aiEval.strengths && aiEval.strengths.length > 0 && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                            <div className="flex items-center gap-2 mb-3">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <span className="text-sm font-medium text-green-900">Strengths</span>
                            </div>
                            <ul className="space-y-2">
                              {aiEval.strengths.map((strength: string, idx: number) => (
                                <li key={idx} className="text-sm text-green-800 flex items-start gap-2">
                                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                  <span>{strength}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {aiEval.weaknesses && aiEval.weaknesses.length > 0 && (
                            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                              <div className="flex items-center gap-2 mb-3">
                                <TrendingDown className="w-4 h-4 text-amber-600" />
                                <span className="text-sm font-medium text-amber-900">Areas for Growth</span>
                              </div>
                              <ul className="space-y-2">
                                {aiEval.weaknesses.map((weakness: string, idx: number) => (
                                  <li key={idx} className="text-sm text-amber-800 flex items-start gap-2">
                                    <Minus className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <span>{weakness}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Improvement Suggestions */}
                      {aiEval.improvementSuggestions && aiEval.improvementSuggestions.length > 0 && (
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                          <div className="text-sm font-medium text-purple-900 mb-3">Suggested Next Steps</div>
                          <ul className="space-y-2">
                            {aiEval.improvementSuggestions.map((suggestion: string, idx: number) => (
                              <li key={idx} className="text-sm text-purple-800 flex items-start gap-2">
                                <span className="text-purple-600 font-bold">{idx + 1}.</span>
                                <span>{suggestion}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}

                  {/* Objective Question Feedback */}
                  {!isVideoResponse && response.feedback && (
                    <div className={`p-4 rounded-lg border ${
                      questionScore >= 70 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}>
                      <p className={`text-sm ${questionScore >= 70 ? 'text-green-800' : 'text-red-800'}`}>
                        {response.feedback}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        <Card className="border-2">
          <CardContent className="pt-6">
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={() => navigate('/student-dashboard')}>
                <Home className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <Button onClick={() => window.print()} variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Print Results
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
