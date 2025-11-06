# User Flow Test Plan & Verification

## Purpose
Systematically test each user journey to verify claimed features are actually implemented and visually impressive.

---

## STUDENT USER FLOW

### Landing Page → Role Selection
**Expected Features:**
- Three role cards: Student, Faculty, Advisor
- Persona names and descriptions
- Clean, professional design
- Hover effects on cards

**Test Steps:**
1. Navigate to http://localhost:5175/
2. Verify all 3 role cards are visible
3. Verify hover effects work
4. Click "Student" role

**Screenshot Points:** Landing page

---

### Student Dashboard
**Expected Features:**
- Welcome message with student name (Liam O'Brien)
- Available assessments list
- Completed reports list
- Growth plan access
- Visual indicators for due dates
- Progress tracking

**Test Steps:**
1. Verify student name appears
2. Count number of assessments shown
3. Check if any visual differentiation exists (colors, cards, etc.)
4. Click on "Systematic Theology - Christology Assessment"

**Screenshot Points:** Dashboard main view

---

### Objective Exam Experience
**Expected Features (CRITICAL - claimed as implemented):**
- Question metadata banner showing:
  - Learning objective (SLO-1, SLO-2, SLO-3)
  - Difficulty stars (1-5)
  - Course code (e.g., "MTHY 515")
  - Topic tags
  - Mastery percentage (after answers)
- Multiple question types:
  - Multiple choice (Q1)
  - Multi-select checkboxes (Q2)
  - Drag-and-drop ordering (Q3)
  - Term-definition matching (Q4)
- Scaffolding hints system:
  - Hint button showing (X/Y used)
  - Progressive hints appear when clicked
  - Blue alert box with hint text
- Try Again functionality on wrong answers
- Smooth transitions and hover effects
- Visual feedback for correct/incorrect

**Test Steps:**
1. **Question 1 (Multiple Choice):**
   - Verify metadata banner exists at top
   - Check for difficulty stars
   - Check for course code badge
   - Check for topic tags (should show "Christology", "Ecumenical Councils")
   - Verify hint button is visible
   - Click hint button - does hint appear?
   - Select an answer - verify hover effect
   - Submit answer - check feedback styling
   - If wrong, check for "Try Again" button

2. **Question 2 (Multi-Select):**
   - Advance to Q2
   - Verify question type changes (checkboxes not radio)
   - Check if multiple selections are possible
   - Verify visual feedback when selecting multiple
   - Check if difficulty increased (should be 3 stars vs 2)

3. **Question 3 (Drag-Drop):**
   - Advance to Q3
   - Verify drag handles (GripVertical icons) are visible
   - Test actual drag functionality - can items be reordered?
   - Check for visual feedback during drag
   - Verify context alert box appears

4. **Question 4 (Matching):**
   - Advance to Q4
   - Verify two-column layout (Terms | Definitions)
   - Test clicking on definitions
   - Check if matches are recorded and displayed
   - Verify 4-star difficulty indicator

5. **Question 5 (Back to Multiple Choice):**
   - Verify mastery level has updated (should show percentage)
   - Complete and move to video section

**Screenshot Points:**
- Q1 with metadata banner
- Q2 multi-select
- Q3 drag-drop interface
- Q4 matching interface
- Hint system in action
- Feedback after correct answer
- Feedback after incorrect answer with "Try Again"

---

### Video Assessment Experience
**Expected Features (CRITICAL - claimed as implemented):**
- Practice mode toggle (top banner)
- 8 structured questions with conversational flow
- Question metadata:
  - Progress bar showing X/8
  - Learning objective badge
  - Time limit badge
- Split-screen layout:
  - Left: Prompt, faculty video, key terms, rubric criteria
  - Right: Recording interface
- Audience context (persistent amber badge)
- Key terms tracking with checkmarks
- Recording features:
  - Audio level indicator (real-time bar)
  - Live transcript (appearing as you "speak")
  - Time progress bar
  - RECORDING badge
- Post-recording:
  - Transcript review
  - Detected key terms summary (green badges)
  - Practice mode feedback (if in practice)
  - Re-record option

**Test Steps:**
1. **Video Section Entry:**
   - Verify practice mode toggle exists at top
   - Check if it shows "Assessment Mode" by default
   - Toggle practice mode - does text change?
   - Verify question counter shows "Question 1 of 8"

2. **Question 1 Interface:**
   - Verify split-screen layout
   - Left side checks:
     - Amber "Target Audience" badge visible?
     - Question prompt text readable?
     - Faculty video placeholder present?
     - "Key Terms to Address" section with badges?
     - "Evaluation Criteria" list present?
   - Right side checks:
     - "Ready to Record" state visible?
     - Time limit shown in corner?
     - "Start Recording" button present?

3. **Recording Simulation:**
   - Click "Start Recording"
   - Verify RECORDING badge appears (top-left, red)
   - Check timer updates (should count up)
   - Verify audio level bar animates
   - Check if "Live Transcript" section populates with text
   - Watch key terms - do checkmarks appear as terms are detected?
   - Wait or click "Stop Recording"

4. **Post-Recording State:**
   - Verify "Recording Complete" with green checkmark
   - Check transcript review card appears
   - Verify detected key terms show as green badges
   - If practice mode: check for blue practice feedback alert
   - Verify "Re-record" and "Next Question" buttons

5. **Navigate Through All 8 Questions:**
   - Click through all 8 questions
   - Verify each has unique prompts and audiences
   - Check progress bar updates
   - Complete assessment

**Screenshot Points:**
- Practice mode toggle
- Question 1 split-screen layout
- Recording in progress (with live transcript)
- Audio level indicator
- Post-recording with transcript review
- Detected key terms
- Practice mode feedback

---

### Student Report View
**Expected Features (CRITICAL - claimed as impressive):**
- Large gradient score circle (overall score)
- Award badge overlay
- Mini stats bar (4 metrics)
- "No Retake Required" badge
- Assessment method breakdown (Written/Objective/Video)
- Theological areas breakdown (4 areas with colored bars)
- Course-by-course breakdown (11 courses)
- Each course card showing:
  - Course code and name
  - Score percentage
  - Status badge (Excellent/At Benchmark/Needs Review)
  - Progress bar with color
- Tabbed feedback section
- Strengths & Growth split-view with icons
- Growth Plan CTA card

**Test Steps:**
1. Navigate back to dashboard
2. Click on a completed report
3. **Header Section:**
   - Verify large circular score badge (gradient green)
   - Check for award icon in corner
   - Verify 4 mini stat cards below
   - Check for "No Retake Required" badge

4. **SLO Dimension Cards:**
   - Count dimension cards (should be 3)
   - Verify each has icon, label, score
   - Check progress bars

5. **Assessment Method Breakdown:**
   - Verify 3 cards (Written/Objective/Video)
   - Check scores and progress bars

6. **Theological Areas:**
   - Verify 4 areas listed with colored dots
   - Check horizontal progress bars

7. **Course Breakdown:**
   - Count course cards (should be 11)
   - Verify color coding varies (green/blue/amber)
   - Check status badges
   - Test hover effect

8. **Feedback Tabs:**
   - Click "Question Feedback" tab
   - Verify accordion with detailed feedback
   - Click "Strengths & Growth" tab
   - Verify split-view layout with green/blue cards
   - Check Growth Plan CTA card at bottom

**Screenshot Points:**
- Report header with score circle
- Assessment method breakdown
- Theological areas section
- Course-by-course cards (show 3-4)
- Strengths & Growth split view
- Growth Plan CTA

---

## FACULTY USER FLOW

### Faculty Dashboard
**Expected Features:**
- Welcome message with faculty name (Dr. Sarah Chen)
- Active assessments list
- Quick stats (students, completion rate, review pending)
- Action buttons (Create Assessment, Review Submissions, Configure AI)

**Test Steps:**
1. Navigate to home and select "Faculty" role
2. Verify faculty dashboard loads
3. Count available actions
4. Click "Create New Assessment"

**Screenshot Points:** Faculty dashboard

---

### Assessment Builder (3-Step Wizard)
**Expected Features:**
- Progress indicator (1. Context → 2. Questions → 3. Rubric)
- Step 1: Assessment details form
- Step 2: Question list with types and actions
- Step 3: Rubric configuration

**Test Steps:**
1. **Step 1 - Context:**
   - Fill in assessment title
   - Select cohort
   - Set due date
   - Click "Continue to Questions"

2. **Step 2 - Questions:**
   - Verify existing questions are listed
   - Check question type badges (Objective/Video Response)
   - Verify question details are visible
   - Click "Continue to Rubric"

3. **Step 3 - Rubric:**
   - Verify rubric template selector
   - Check rubric criteria list with weights
   - Verify evaluation settings checkboxes
   - Click "Publish Assessment"

**Screenshot Points:**
- Step 1 form
- Step 2 questions list
- Step 3 rubric configuration

---

### Faculty Workbench (AI Calibration)
**Expected Features:**
- Rubric builder with weighted criteria
- Strictness/tone/verbosity sliders
- Sample management placeholder
- Agreement metrics

**Test Steps:**
1. From faculty dashboard, click "Configure AI Workbench"
2. Verify rubric builder interface
3. Check sliders for tone/strictness
4. Verify sample section exists

**Screenshot Points:** Workbench interface

---

### Results Review
**Expected Features:**
- Student list with filters
- Individual student cards with scores
- Cohort statistics
- At-risk indicators

**Test Steps:**
1. Navigate to "Review Submissions"
2. Verify student list
3. Check filtering options
4. View cohort stats

**Screenshot Points:** Results view

---

## ADVISOR USER FLOW

### Advisor Dashboard
**Expected Features:**
- Advisee list with status categories
- Priority alerts
- Recent activity feed
- Student cards with key metrics

**Test Steps:**
1. Select "Formation Advisor" role
2. Verify advisee list loads
3. Check status categorization
4. Click on a student

**Screenshot Points:** Advisor dashboard

---

### Growth Plan Management
**Expected Features:**
- Student header with key info
- Intervention tracking by category
- Milestone progress
- Notes section
- Timeline view

**Test Steps:**
1. View individual growth plan
2. Verify interventions are listed
3. Check milestone tracking
4. Test adding notes

**Screenshot Points:** Growth plan view

---

## CRITICAL ISSUES TO VERIFY

### Visual Appeal
- [ ] Gradient backgrounds used effectively
- [ ] Shadow effects add depth
- [ ] Color coding is consistent and meaningful
- [ ] Typography hierarchy is clear
- [ ] Spacing and padding feel professional
- [ ] Animations are smooth (not janky)
- [ ] Icons enhance understanding

### Information Density
- [ ] Each screen provides valuable insights
- [ ] Metrics are meaningful (not just placeholder numbers)
- [ ] Visual hierarchy guides attention
- [ ] Data is organized logically
- [ ] Empty states are handled well

### Interactivity
- [ ] Hover effects provide feedback
- [ ] Buttons respond immediately
- [ ] Transitions are smooth
- [ ] Loading states are handled
- [ ] Error states are clear

### Feature Completeness
- [ ] Claimed features actually work
- [ ] Features provide real value (not just cosmetic)
- [ ] User can complete entire flow
- [ ] Edge cases are handled

---

## VERIFICATION APPROACH

1. **Navigate through each flow systematically**
2. **Take screenshots at each major step**
3. **Document what works vs. what's broken/missing**
4. **Note visual/UX issues**
5. **Create prioritized fix list**

---

## RESULTS WILL BE DOCUMENTED IN:
`TEST_RESULTS.md` - Detailed findings with screenshots
