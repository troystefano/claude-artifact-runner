# Workflow Implications Analysis

## Changes Made to Student View

### 1. Enhanced Assessment Reporting
- **What Changed**: Added detailed breakdowns by assessment method (Written, Objective, Video)
- **Student Benefit**: Students see specific feedback for each response type with dimension scores
- **Data Granularity**: Each written essay, video response, and objective section has individual scores

### 2. Linguistic Analysis for Video Responses
- **What Changed**: Full transcript analysis, rhetorical device identification, communication sub-skills scoring
- **Student Benefit**: Detailed AI evaluation of linguistic clarity, eye contact, pacing, contextual awareness
- **Data Points**: Word count, sentence complexity, reading level, rhetorical devices

### 3. Granular Topic-Level Scoring
- **What Changed**: Individual scores for each topic within courses needing review
- **Student Benefit**: Surgical targeting of specific knowledge gaps (e.g., "Documentary Hypothesis: 65% - Weak")
- **Data Structure**: Each course has array of topics with individual scores and status (strong/solid/developing/weak)

### 4. Dynamic SLO Explanations
- **What Changed**: Personalized reasoning for each SLO score with evidence bullets
- **Student Benefit**: Clear understanding of WHY they received their score, not just WHAT it is
- **Content**: Evidence array + reasoning paragraph for each SLO dimension

### 5. Longitudinal Growth Tracking
- **What Changed**: Multi-assessment timeline showing progress across cycles
- **Student Benefit**: See improvement trends, understand scaffolding/new content/remediation split
- **Visualization**: 3 assessment cards per SLO showing score progression and growth analysis

### 6. Two-Screen Growth Planning Paradigm
- **What Changed**: Separate planning (composition/shopping cart) and plan (execution/tracking) interfaces
- **Student Benefit**: Students can propose their own growth plans for advisor approval
- **Workflow**: Planning → Submit for Approval → Approved Plan → Execution

### 7. Programmatic Benchmarks Alignment
- **What Changed**: Clear alignment with 85% benchmark requirement and graduation standards
- **Student Benefit**: Understand exactly where they stand relative to program requirements
- **Content**: Assessment methodology breakdown (60% scaffolding, 25% new, 15% remediation)

---

## Implications for Faculty View

### Required Changes

#### 1. **Assessment Method Dashboard**
**Why**: Faculty need to see how students are performing across different assessment methods they assign.

**Implementation Needs**:
- Aggregated view showing class performance on Written vs Objective vs Video
- Identify if certain assessment methods are harder/easier than expected
- See which methods best discriminate student ability

**New Components**:
```
- Assessment Method Comparison Chart
- Student Performance by Method Table
- Method Difficulty Analysis
```

#### 2. **Linguistic Analysis Grading Tools**
**Why**: If students receive AI linguistic analysis, faculty need to review and validate those AI scores.

**Implementation Needs**:
- Review AI-generated linguistic scores for video responses
- Override or adjust AI scores with manual review
- Add qualitative comments to supplement AI analysis

**New Components**:
```
- Video Response Grading Interface
- AI Score Review Panel
- Linguistic Analysis Override Controls
```

#### 3. **Granular Topic Scoring Interface**
**Why**: Faculty need tools to assign scores at topic level, not just course level.

**Implementation Needs**:
- When grading, faculty select specific topics each question addresses
- Faculty assign topic-level scores that roll up to course scores
- Faculty can see which topics students struggle with most

**New Components**:
```
- Topic-Level Grading Checkboxes
- Topic Performance Analytics
- Question-to-Topic Mapping Interface
```

#### 4. **Growth Plan Review Queue**
**Why**: Students submit growth plans for approval; faculty/advisors must review and approve/modify.

**Implementation Needs**:
- Queue of pending growth plan submissions
- Side-by-side view of current plan vs. proposed changes
- Approve/Reject/Modify workflow
- Add comments and required modifications

**New Components**:
```
- Growth Plan Approval Queue
- Plan Comparison View
- Approval Action Buttons
- Feedback Comment System
```

#### 5. **Longitudinal Course Analytics**
**Why**: Faculty need to see how their courses are being mastered over time across cohorts.

**Implementation Needs**:
- Multi-cycle view of course performance
- Year-over-year comparison for each course they teach
- Identify if remediation efforts are working

**New Components**:
```
- Course Performance Trends Dashboard
- Multi-Cohort Comparison View
- Remediation Effectiveness Metrics
```

---

## Implications for Advisor View

### Required Changes

#### 1. **Advisee Longitudinal Dashboard**
**Why**: Advisors need consolidated view of all their students' multi-assessment progress.

**Implementation Needs**:
- Table showing all advisees with their 3-assessment trend
- Sort by improvement rate, current standing, needs attention
- Quick filters for students below benchmark, declining trend, etc.

**New Components**:
```
- Advisee Cohort Trend Table
- Multi-Student Timeline Visualization
- Performance Trend Filters
```

#### 2. **SLO Dimension Analytics**
**Why**: Advisors need to see patterns across their students in specific SLO areas.

**Implementation Needs**:
- Aggregated SLO performance for entire advisee cohort
- Identify if certain SLOs are systematic issues
- See which students need intervention in which dimensions

**New Components**:
```
- Cohort SLO Distribution Charts
- Dimension-Specific Student Lists
- SLO Correlation Analysis
```

#### 3. **Growth Plan Management Portal**
**Why**: Advisors are the primary approvers and monitors of student growth plans.

**Implementation Needs**:
- All advisee growth plans in one view
- Pending approvals, active plans, completed interventions
- Workload balance checking across all students
- Mass intervention assignment capabilities

**New Components**:
```
- Growth Plan Overview Dashboard
- Pending Approvals Queue (mirrored from Faculty)
- Intervention Catalog with Assignment Interface
- Advisee Workload Balancer
```

#### 4. **Intervention Tracking and Effectiveness**
**Why**: Advisors assign interventions; they need to track completion and measure effectiveness.

**Implementation Needs**:
- See which interventions are most effective (before/after scores)
- Track intervention completion rates
- Identify students falling behind on their plans
- Measure remediation success rate

**New Components**:
```
- Intervention Effectiveness Dashboard
- Completion Tracking Table
- Before/After Score Comparisons
- Remediation Success Metrics
```

#### 5. **Programmatic Benchmark Monitoring**
**Why**: Advisors ensure students meet graduation requirements; they need benchmark tracking.

**Implementation Needs**:
- See which students are at risk of not meeting 85% benchmark
- Track progress toward graduation requirements
- Identify early warning signs (2 consecutive assessments below benchmark)

**New Components**:
```
- Benchmark Status Dashboard
- At-Risk Student Alerts
- Graduation Readiness Tracker
- Early Warning System
```

---

## Priority Implementation Order

### High Priority (Required for Core Workflow)
1. **Growth Plan Approval Queue** (Faculty & Advisor) - Students can submit but no one can approve yet
2. **Advisee Longitudinal Dashboard** (Advisor) - Critical for tracking student progress
3. **Topic-Level Grading Interface** (Faculty) - Enables the granular scoring shown to students

### Medium Priority (Enhanced Functionality)
4. **Assessment Method Dashboard** (Faculty) - Improves assessment design
5. **Intervention Tracking** (Advisor) - Validates remediation efforts
6. **Linguistic Analysis Review** (Faculty) - Quality control on AI grading

### Lower Priority (Analytics/Reporting)
7. **Longitudinal Course Analytics** (Faculty) - Long-term improvement tracking
8. **Benchmark Monitoring** (Advisor) - Graduation readiness
9. **SLO Dimension Analytics** (Advisor) - Pattern identification

---

## Data Model Implications

### New Data Structures Needed

1. **GrowthPlanSubmission**
```typescript
{
  id: string;
  studentId: string;
  advisorId: string;
  status: 'draft' | 'pending-approval' | 'approved' | 'rejected' | 'active' | 'completed';
  submittedDate: Date;
  reviewedDate?: Date;
  reviewedBy?: string;
  interventions: Intervention[];
  advisorComments?: string;
  modificationRequests?: string[];
}
```

2. **TopicScore**
```typescript
{
  topicId: string;
  topicName: string;
  score: number;
  status: 'strong' | 'solid' | 'developing' | 'weak';
  questionsAssessed: number;
}
```

3. **LinguisticAnalysis**
```typescript
{
  videoResponseId: string;
  transcript: string;
  nativeLanguage?: string;
  nativeTranscript?: string;
  wordCount: number;
  averageSentenceLength: number;
  readingLevel: string;
  rhetoricalDevices: Device[];
  aiScores: {
    linguisticClarity: number;
    eyeContact: number;
    pacing: number;
    contextualAwareness: number;
  };
  facultyOverride?: {
    score: number;
    comments: string;
    overriddenBy: string;
    overriddenDate: Date;
  };
}
```

4. **AssessmentTimeline**
```typescript
{
  studentId: string;
  assessments: Array<{
    id: string;
    date: Date;
    cycle: number;
    scores: {
      overall: number;
      slo1: number;
      slo2: number;
      slo3: number;
    };
    newContent: string[];
    scaffoldedContent: string[];
    remediationTargets: string[];
  }>;
}
```

---

## Summary

The enhanced student view creates a **data-rich, multi-dimensional assessment ecosystem** that requires corresponding enhancements to Faculty and Advisor workflows:

- **Faculty** become curators of granular assessment data and reviewers of AI-assisted grading
- **Advisors** become strategic growth plan managers with longitudinal analytics
- **System** requires approval workflows, intervention tracking, and effectiveness measurement

The changes transform the platform from **static score reporting** to **dynamic, evidence-based formation management**.
