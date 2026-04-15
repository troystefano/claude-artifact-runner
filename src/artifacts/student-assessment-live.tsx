import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/components/ui/use-toast';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Clock,
  AlertCircle,
  GripVertical,
  MoveVertical
} from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Import our API hooks
import {
  useAssessmentQuestions,
  useStartAssessment,
  useSubmitAnswer,
  useAutoSave,
  useSubmitAssessment
} from '@/hooks/useAssessment';
import { useAssessmentStore } from '@/stores/useAssessmentStore';
import { VideoAssessment } from '@/components/VideoAssessment';

// Sortable item component for drag-drop
function SortableItem({ id, children }: { id: string; children: React.ReactNode }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-2 p-3 rounded-lg border bg-white hover:bg-gray-50"
    >
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <GripVertical className="w-5 h-5 text-gray-400" />
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export default function StudentAssessmentLive() {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Assessment ID (hardcoded for now - in real app, get from URL params)
  const [assessmentId] = useState('cmhnvys490000g5v65g5lioqr');
  const [studentId] = useState('test-student-1');

  // Store state
  const {
    submissionId,
    currentQuestionIndex,
    questions,
    responses,
    scores,
    feedback,
    setCurrentQuestion,
    nextQuestion,
    previousQuestion,
    progress: getProgress
  } = useAssessmentStore();

  // Current answer for the current question
  const currentQuestion = questions[currentQuestionIndex];
  const [currentAnswer, setCurrentAnswer] = useState<any>(null);
  const [videoEvaluationReady, setVideoEvaluationReady] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // For multi-select
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);

  // For drag-drop
  const [orderedItems, setOrderedItems] = useState<string[]>([]);

  // For matching
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [selectedLeftItem, setSelectedLeftItem] = useState<number | null>(null);

  // Drag-drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // API hooks
  const { data: assessmentData, isLoading: loadingQuestions } = useAssessmentQuestions(assessmentId);
  const startMutation = useStartAssessment();
  const submitAnswerMutation = useSubmitAnswer();
  const autoSaveMutation = useAutoSave();
  const submitAssessmentMutation = useSubmitAssessment();

  // Get reset function from store
  const reset = useAssessmentStore(state => state.reset);
  const setSubmissionId = useAssessmentStore(state => state.setSubmissionId);

  // Validate stored submission ID on mount
  useEffect(() => {
    const validateSubmission = async () => {
      if (submissionId) {
        try {
          console.log('[VALIDATION] Checking if submission exists:', submissionId);
          const response = await fetch(`http://localhost:3001/api/assessments/submissions/${submissionId}`);
          if (!response.ok) {
            console.log('[VALIDATION] Submission not found, clearing stored data');
            // Clear the invalid submission ID
            setSubmissionId(null);
          } else {
            console.log('[VALIDATION] Submission is valid');
          }
        } catch (error) {
          console.error('[VALIDATION] Error checking submission:', error);
          setSubmissionId(null);
        }
      }
    };
    validateSubmission();
  }, []); // Only run once on mount

  // Start assessment on mount (or after validation clears invalid submission)
  useEffect(() => {
    if (assessmentId && !submissionId) {
      console.log('[START] No submissionId, starting new assessment');
      startMutation.mutate({
        assessmentId,
        studentId,
        studentName: 'Test Student'
      });
    }
  }, [assessmentId, submissionId]);

  // Load saved answer when question changes
  useEffect(() => {
    if (currentQuestion) {
      const savedAnswer = responses[currentQuestion.id];
      setShowFeedback(!!scores[currentQuestion.id]);

      // Set answer based on question type
      if (savedAnswer !== undefined) {
        switch (currentQuestion.type) {
          case 'MULTIPLE_CHOICE':
            setCurrentAnswer(savedAnswer);
            break;
          case 'MULTI_SELECT':
            setSelectedOptions(savedAnswer || []);
            setCurrentAnswer(savedAnswer);
            break;
          case 'DRAG_DROP':
            setOrderedItems(savedAnswer || []);
            setCurrentAnswer(savedAnswer);
            break;
          case 'MATCHING':
            setMatches(savedAnswer || {});
            setCurrentAnswer(savedAnswer);
            break;
        }
      } else {
        // Reset to initial state
        setCurrentAnswer(null);
        setSelectedOptions([]);
        if (currentQuestion.options) {
          // Initialize drag-drop with original order
          if (currentQuestion.type === 'DRAG_DROP' && Array.isArray(currentQuestion.options)) {
            setOrderedItems(currentQuestion.options.map((_: any, i: number) => i.toString()));
          }
          // Initialize matching with empty matches
          if (currentQuestion.type === 'MATCHING') {
            setMatches({});
          }
        }
      }
    }
  }, [currentQuestion, responses, scores]);

  // Auto-save every 30 seconds
  useEffect(() => {
    if (!submissionId) return;

    const interval = setInterval(() => {
      if (Object.keys(responses).length > 0) {
        autoSaveMutation.mutate({
          submissionId,
          responses
        });
      }
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [submissionId, responses]);

  // Handle multi-select toggle
  const handleMultiSelectToggle = (index: number) => {
    const newSelection = selectedOptions.includes(index)
      ? selectedOptions.filter(i => i !== index)
      : [...selectedOptions, index];

    setSelectedOptions(newSelection);
    setCurrentAnswer(newSelection);
  };

  // Handle drag-drop reorder
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setOrderedItems((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        const newOrder = arrayMove(items, oldIndex, newIndex);
        setCurrentAnswer(newOrder.map(id => parseInt(id)));
        return newOrder;
      });
    }
  };

  // Handle matching - two-click approach
  const handleLeftItemClick = (leftIndex: number) => {
    if (showFeedback) return;

    if (selectedLeftItem === leftIndex) {
      // Deselect if clicking same item
      setSelectedLeftItem(null);
    } else {
      setSelectedLeftItem(leftIndex);
    }
  };

  const handleRightItemClick = (rightIndex: number) => {
    if (showFeedback || selectedLeftItem === null) return;

    const newMatches = { ...matches };

    // Create the match
    newMatches[selectedLeftItem] = rightIndex;

    setMatches(newMatches);
    setCurrentAnswer(newMatches);
    setSelectedLeftItem(null); // Deselect after matching
  };

  const handleClearMatch = (leftIndex: number) => {
    if (showFeedback) return;

    const newMatches = { ...matches };
    delete newMatches[leftIndex];

    setMatches(newMatches);
    setCurrentAnswer(newMatches);
  };

  // Handle answer submission
  const handleSubmitAnswer = async () => {
    if (!submissionId || !currentQuestion || currentAnswer === null) {
      toast({
        title: 'No Answer',
        description: 'Please provide an answer before submitting.',
        variant: 'destructive'
      });
      return;
    }

    try {
      await submitAnswerMutation.mutateAsync({
        submissionId,
        questionId: currentQuestion.id,
        answer: currentAnswer
      });

      setShowFeedback(true);

      toast({
        title: 'Answer Submitted',
        description: 'Your answer has been saved.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit answer. Please try again.',
        variant: 'destructive'
      });
    }
  };

  // Handle final submission
  const handleFinalSubmit = async () => {
    if (!submissionId) return;

    try {
      const result = await submitAssessmentMutation.mutateAsync(submissionId);

      toast({
        title: 'Assessment Submitted!',
        description: `Your score: ${result.score.toFixed(1)}%`,
      });

      // Navigate to results page
      setTimeout(() => {
        navigate(`/assessment-results?submissionId=${submissionId}`);
      }, 2000);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit assessment. Please try again.',
        variant: 'destructive'
      });
    }
  };

  // Loading state
  if (loadingQuestions || !assessmentData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Loading Assessment...</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={33} className="w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  // No questions
  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>No Questions</CardTitle>
            <CardDescription>This assessment has no questions.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/student-dashboard')}>
              <Home className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progressData = getProgress();
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const currentScore = scores[currentQuestion?.id];
  const currentFeedback = feedback[currentQuestion?.id];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{assessmentData.title}</CardTitle>
                <CardDescription>
                  Question {currentQuestionIndex + 1} of {questions.length}
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => navigate('/student-dashboard')}>
                <Home className="w-4 h-4 mr-2" />
                Exit
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress: {progressData.answered}/{progressData.total} answered</span>
                <span>{progressData.percentage}%</span>
              </div>
              <Progress value={progressData.percentage} className="w-full" />
            </div>
          </CardContent>
        </Card>

        {/* Question */}
        {currentQuestion && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Badge>{currentQuestion.type.replace(/_/g, ' ')}</Badge>
                <Badge variant="outline">{currentQuestion.points} points</Badge>
                {currentQuestion.topic && (
                  <Badge variant="secondary">{currentQuestion.topic}</Badge>
                )}
              </div>
              <CardTitle className="text-xl mt-4">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Multiple Choice */}
              {currentQuestion.type === 'MULTIPLE_CHOICE' && currentQuestion.options && (
                <RadioGroup
                  value={currentAnswer?.toString()}
                  onValueChange={(value) => setCurrentAnswer(parseInt(value))}
                  disabled={showFeedback}
                >
                  <div className="space-y-3">
                    {currentQuestion.options.map((option: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-gray-50"
                      >
                        <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                        <Label
                          htmlFor={`option-${index}`}
                          className="flex-1 cursor-pointer"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              )}

              {/* Multi-Select */}
              {currentQuestion.type === 'MULTI_SELECT' && currentQuestion.options && (
                <div className="space-y-3">
                  <Alert>
                    <AlertDescription>
                      Select <strong>all</strong> correct answers. Multiple selections allowed.
                    </AlertDescription>
                  </Alert>
                  {currentQuestion.options.map((option: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-gray-50"
                    >
                      <Checkbox
                        id={`multi-option-${index}`}
                        checked={selectedOptions.includes(index)}
                        onCheckedChange={() => handleMultiSelectToggle(index)}
                        disabled={showFeedback}
                      />
                      <Label
                        htmlFor={`multi-option-${index}`}
                        className="flex-1 cursor-pointer"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                  <div className="text-sm text-gray-600">
                    Selected: {selectedOptions.length} option{selectedOptions.length !== 1 ? 's' : ''}
                  </div>
                </div>
              )}

              {/* Drag-Drop */}
              {currentQuestion.type === 'DRAG_DROP' && currentQuestion.options && (
                <div className="space-y-3">
                  <Alert>
                    <AlertDescription>
                      Drag items to arrange them in the correct order (first to last).
                    </AlertDescription>
                  </Alert>
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext
                      items={orderedItems}
                      strategy={verticalListSortingStrategy}
                      disabled={showFeedback}
                    >
                      <div className="space-y-2">
                        {orderedItems.map((id, position) => {
                          const optionIndex = parseInt(id);
                          const option = currentQuestion.options[optionIndex];
                          return (
                            <SortableItem key={id} id={id}>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="w-8 text-center">
                                  {position + 1}
                                </Badge>
                                <span>{option}</span>
                              </div>
                            </SortableItem>
                          );
                        })}
                      </div>
                    </SortableContext>
                  </DndContext>
                </div>
              )}

              {/* Matching */}
              {currentQuestion.type === 'MATCHING' && currentQuestion.options && (
                <div className="space-y-4">
                  <Alert className="bg-blue-50 border-blue-200">
                    <AlertDescription>
                      <strong>Instructions:</strong> Click a term on the left to select it (highlighted in purple),
                      then click its matching definition on the right to create the connection.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-2 gap-8">
                    {/* Left Column - Terms */}
                    <div className="space-y-3">
                      <div className="font-bold text-sm text-gray-700 mb-3 flex items-center gap-2">
                        <Badge variant="outline">Step 1</Badge>
                        Select a Term
                      </div>
                      {currentQuestion.options.leftColumn?.map((item: string, index: number) => {
                        const isMatched = matches[index] !== undefined;
                        const isSelected = selectedLeftItem === index;
                        return (
                          <div
                            key={index}
                            onClick={() => !showFeedback && handleLeftItemClick(index)}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-purple-100 border-purple-500 shadow-md scale-105'
                                : isMatched
                                  ? 'bg-green-50 border-green-400'
                                  : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow'
                            } ${showFeedback ? 'cursor-not-allowed' : ''}`}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2">
                                <Badge className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-700 text-white">
                                  {index + 1}
                                </Badge>
                                <span className="text-sm font-medium">{item}</span>
                              </div>
                              {isMatched && !showFeedback && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleClearMatch(index);
                                  }}
                                  className="h-6 text-xs"
                                >
                                  Clear
                                </Button>
                              )}
                              {isMatched && (
                                <Badge variant="secondary" className="text-xs bg-green-600 text-white">
                                  ✓ Matched
                                </Badge>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Column - Definitions */}
                    <div className="space-y-3">
                      <div className="font-bold text-sm text-gray-700 mb-3 flex items-center gap-2">
                        <Badge variant="outline">Step 2</Badge>
                        Select Matching Definition
                      </div>
                      {currentQuestion.options.rightColumn?.map((item: string, index: number) => {
                        const matchedFrom = Object.entries(matches).find(([_, v]) => v === index)?.[0];
                        const canSelect = selectedLeftItem !== null && !showFeedback;
                        return (
                          <div
                            key={index}
                            onClick={() => canSelect && handleRightItemClick(index)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              matchedFrom !== undefined
                                ? 'bg-green-50 border-green-400'
                                : canSelect
                                  ? 'bg-white border-gray-200 hover:border-purple-400 hover:shadow cursor-pointer'
                                  : 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-60'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Badge className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-700 text-white shrink-0">
                                {String.fromCharCode(65 + index)}
                              </Badge>
                              <span className="text-sm flex-1">{item}</span>
                              {matchedFrom !== undefined && (
                                <Badge variant="secondary" className="text-xs bg-green-600 text-white shrink-0">
                                  ← {parseInt(matchedFrom) + 1}
                                </Badge>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Matching Status */}
                  <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                    <div className="text-sm">
                      {selectedLeftItem !== null ? (
                        <span className="text-purple-700 font-medium">
                          Selected: Term {selectedLeftItem + 1} - Now click a definition →
                        </span>
                      ) : (
                        <span className="text-gray-600">
                          Click a term on the left to start matching
                        </span>
                      )}
                    </div>
                    <Badge variant="outline">
                      {Object.keys(matches).length} / {currentQuestion.options.leftColumn?.length || 0} matched
                    </Badge>
                  </div>
                </div>
              )}

              {/* Video Response - Conversation Style */}
              {currentQuestion.type === 'VIDEO_RESPONSE' && submissionId && (() => {
                console.log('[VIDEO QUESTION] videoPromptUrl:', currentQuestion.videoPromptUrl);
                return (
                  <VideoAssessment
                  questionId={currentQuestion.id}
                  submissionId={submissionId}
                  questionText={currentQuestion.question}
                  facultyVideoUrl={currentQuestion.videoPromptUrl}
                  timeLimit={180}
                  maxAttempts={3}
                  onEvaluationComplete={() => {
                    console.log('[ASSESSMENT] Video evaluation ready');
                    setVideoEvaluationReady(true);
                  }}
                  onComplete={(attempts) => {
                    console.log('[ASSESSMENT] Video upload complete, attempts:', attempts.length);
                    const uploaded = attempts.find(a => a.videoUrl);
                    if (uploaded) {
                      console.log('[ASSESSMENT] Setting currentAnswer to:', uploaded.videoUrl);
                      setCurrentAnswer(uploaded.videoUrl);
                      console.log('[ASSESSMENT] Next Question button should now appear');
                    } else {
                      console.warn('[ASSESSMENT] No uploaded video found in attempts');
                    }
                  }}
                  />
                );
              })()}

              {/* Feedback */}
              {showFeedback && currentScore !== undefined && (
                <Alert className={currentScore > 0 ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}>
                  <div className="flex items-start gap-3">
                    {currentScore > 0 ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="font-semibold mb-1">
                        {currentScore > 0 ? 'Correct!' : 'Incorrect'}
                      </div>
                      {currentFeedback && (
                        <AlertDescription className="text-sm space-y-2">
                          {currentFeedback.split('\n\n').map((paragraph: string, idx: number) => (
                            <p key={idx} className={idx > 0 ? 'text-gray-700 italic' : ''}>
                              {paragraph}
                            </p>
                          ))}
                        </AlertDescription>
                      )}
                      <div className="mt-2 text-sm font-medium">
                        Score: {currentScore}/{currentQuestion.points} points
                      </div>
                    </div>
                  </div>
                </Alert>
              )}

              {/* Actions - Hide for video questions (they have their own submit button) */}
              {currentQuestion.type !== 'VIDEO_RESPONSE' && (
                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={currentQuestionIndex === 0}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>

                  <div className="flex gap-2">
                    {!showFeedback ? (
                      <Button
                        onClick={handleSubmitAnswer}
                        disabled={currentAnswer === null || submitAnswerMutation.isPending}
                      >
                        {submitAnswerMutation.isPending ? 'Submitting...' : 'Submit Answer'}
                      </Button>
                    ) : isLastQuestion ? (
                      <Button
                        onClick={handleFinalSubmit}
                        disabled={submitAssessmentMutation.isPending}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {submitAssessmentMutation.isPending ? 'Submitting...' : 'Submit Assessment'}
                      </Button>
                    ) : (
                      <Button onClick={() => {
                        nextQuestion();
                        setShowFeedback(false);
                      }}>
                        Next Question
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation for video questions */}
              {currentQuestion.type === 'VIDEO_RESPONSE' && (() => {
                console.log('[NAVIGATION] Video question nav - currentAnswer:', currentAnswer, 'isLastQuestion:', isLastQuestion);
                return (
                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button
                      variant="outline"
                      onClick={previousQuestion}
                      disabled={currentQuestionIndex === 0}
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>

                    <div className="flex gap-2">
                      {currentAnswer && !videoEvaluationReady && (
                        <Button disabled variant="outline">
                          Waiting for AI evaluation…
                        </Button>
                      )}
                      {currentAnswer && videoEvaluationReady && !isLastQuestion && (() => {
                        console.log('[NAVIGATION] Rendering Next Question button');
                        return (
                          <Button onClick={() => {
                            console.log('[NAVIGATION] Next Question clicked');
                            setVideoEvaluationReady(false);
                            nextQuestion();
                            setShowFeedback(false);
                          }}>
                            Next Question
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        );
                      })()}
                    {currentAnswer && videoEvaluationReady && isLastQuestion && (
                      <Button
                        onClick={handleFinalSubmit}
                        disabled={submitAssessmentMutation.isPending}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {submitAssessmentMutation.isPending ? 'Submitting...' : 'Submit Assessment'}
                      </Button>
                    )}
                  </div>
                  </div>
                );
              })()}
            </CardContent>
          </Card>
        )}

        {/* Auto-save indicator */}
        {autoSaveMutation.isPending && (
          <div className="fixed bottom-4 right-4">
            <Badge variant="secondary" className="shadow-lg">
              <Clock className="w-3 h-3 mr-1" />
              Auto-saving...
            </Badge>
          </div>
        )}

        {autoSaveMutation.isSuccess && (
          <div className="fixed bottom-4 right-4">
            <Badge variant="secondary" className="shadow-lg bg-green-100 text-green-800">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Saved
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
