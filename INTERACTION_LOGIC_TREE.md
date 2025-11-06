# Interaction Logic Tree - Complete Path Verification

## Purpose
Map every clickable element to verify paths either:
1. Navigate to a new view (✓ Valid termination)
2. Trigger a state change (✓ Valid action)
3. Return to previous view (✓ Valid return)
4. Do nothing (❌ BROKEN - needs fix)

---

## ROOT: Landing Page (/)

### Visible Elements:
- [Role Card: Student] → `/student-dashboard`
- [Role Card: Faculty] → `/faculty-dashboard`
- [Role Card: Advisor] → `/advisor-dashboard`

### Verification:
```
✓ All 3 paths defined in routes?
✓ All 3 dashboards exist as components?
✓ Navigation calls useNavigate()?
```

---

## STUDENT PATH TREE

### Node: Student Dashboard (`/student-dashboard`)

**Visible Elements:**
1. [Home Icon] → `/` (return to landing)
2. [Assessment Card: "Systematic Theology - Christology Assessment"] → `/student-assessment`
3. [Assessment Card: "Moral Theology - Social Ethics"] → ❓ (is this interactive?)
4. [Report Card: "Ecclesiology Assessment Results"] → `/student-report`
5. [Report Card: "Trinity Assessment Results"] → ❓ (is this interactive?)
6. [Growth Plan Button] → ❓ (where does this go?)

**Expected Paths:**
- ✓ `/student-assessment` exists
- ✓ `/student-report` exists
- ❓ Are multiple assessments clickable or just first one?
- ❌ Growth Plan button probably goes nowhere

**Verification Needed:**
```typescript
// In student-dashboard.tsx - check if onClick handlers exist for ALL cards
// Are there multiple assessments with navigation?
// Is growth plan button functional?
```

---

### Node: Student Assessment (`/student-assessment`)

**Phase 1: Objective Questions**

**Visible Elements:**
1. [Home Icon] → `/student-dashboard` (return)
2. [Hint Button] → Triggers state change (shows hint)
3. [Submit Answer Button] → Triggers state change (shows feedback)
4. [Try Again Button] (if wrong) → Resets question state
5. [Next Question Button] (if correct) → Advances to next question
6. [Previous Button] (if not first question) → Goes to previous question
7. [Continue to Video Questions] (after last objective Q) → Advances to video phase

**Logic Flow:**
```
Q1 → Q2 → Q3 → Q4 → Q5 → Video Phase
 ↑                           ↓
 └─── Previous Button ───────┘
```

**State Transitions:**
- Answer selected → Submit enabled
- Submit clicked → Feedback shows
- If correct → Next button shows
- If incorrect → Try Again shows
- Try Again clicked → Feedback hides, can resubmit

**Verification Needed:**
```typescript
// Check all 5 questions have proper next/previous logic
// Verify last objective Q navigates to video
// Confirm hint button works for all Qs with hints
// Test Try Again actually resets state
```

**Phase 2: Video Questions**

**Visible Elements:**
1. [Home Icon] → `/student-dashboard` (return - but should this be allowed mid-assessment?)
2. [Practice Mode Toggle] → Changes isPracticeMode state
3. [Start Recording Button] → Changes isRecording state, starts timers
4. [Stop Recording Button] → Stops recording, shows transcript
5. [Re-record Button] → Resets to pre-recording state
6. [Next Question Button] → Advances to next video Q
7. [Complete Assessment Button] (last Q) → Goes to complete phase

**Logic Flow:**
```
Video Q1 → Q2 → Q3 → Q4 → Q5 → Q6 → Q7 → Q8 → Complete
         (no back button - intentional?)
```

**State Machine:**
```
Ready → Recording → Recorded
  ↑         ↓           ↓
  └── Re-record ────────┘
                         ↓
                     Next/Complete
```

**Verification Needed:**
```typescript
// All 8 questions cycle correctly?
// Re-record properly resets state?
// Complete button only on Q8?
// No back button in video section - is this intentional?
// Home button during assessment - should show confirmation?
```

**Phase 3: Complete**

**Visible Elements:**
1. [Return to Dashboard Button] → `/student-dashboard`

**Verification:** ✓ Simple termination path

---

### Node: Student Report (`/student-report`)

**Visible Elements:**
1. [Home Icon] → `/student-dashboard` (return)
2. [Back to Dashboard Button] → `/student-dashboard` (duplicate of home)
3. [View Growth Plan Button] → ❓ (where does this go?)
4. [Tab: Question Feedback] → Shows feedback panel
5. [Tab: Strengths & Growth] → Shows insights panel
6. [Accordion Items] (in feedback tab) → Expand/collapse

**Verification Needed:**
```typescript
// Two buttons to dashboard - redundant but OK
// View Growth Plan button - does it navigate?
// Tabs work (state change, not navigation)
// Accordions expand/collapse
```

---

## FACULTY PATH TREE

### Node: Faculty Dashboard (`/faculty-dashboard`)

**Visible Elements:**
1. [Home Icon] → `/` (return to landing)
2. [Create New Assessment Button] → `/faculty-builder`
3. [Review Submissions Button] → `/faculty-results`
4. [Configure AI Workbench Button] → `/faculty-workbench`
5. [Assessment Card: View Details] → ❓ (where?)

**Verification Needed:**
```typescript
// Three main actions defined
// Assessment card clicks - do they navigate?
```

---

### Node: Faculty Builder (`/faculty-builder`)

**3-Step Wizard with Progress Indicator**

**Step 1: Context**
- [Home Icon] → `/faculty-dashboard`
- [Continue to Questions Button] → Advances to step 2 (state change)

**Step 2: Questions**
- [Home Icon] → `/faculty-dashboard`
- [Add Question Button] → ❓ (does it do anything?)
- [Import from Bank Button] → ❓ (does it do anything?)
- [Question Settings Icon] → ❓ (does it do anything?)
- [Question Delete Icon] → ❓ (does it do anything?)
- [Back Button] → Returns to step 1 (state change)
- [Continue to Rubric Button] → Advances to step 3 (state change)

**Step 3: Rubric**
- [Home Icon] → `/faculty-dashboard`
- [Open AI Workbench Button] → `/faculty-workbench`
- [Back Button] → Returns to step 2 (state change)
- [Save as Draft Button] → ❓ (does it do anything?)
- [Publish Assessment Button] → `/faculty-dashboard`

**State Flow:**
```
Context → Questions → Rubric → Publish → Dashboard
   ↑         ↑          ↑
   └─────────┴──────────┘ (Back buttons)
```

**Verification Needed:**
```typescript
// Step transitions work via tabs
// Back buttons work
// Publish returns to dashboard
// SUSPECT: Add/Import/Settings/Delete buttons are placeholders
```

---

### Node: Faculty Workbench (`/faculty-workbench`)

**Visible Elements:**
1. [Home Icon] → `/faculty-dashboard`
2. [Add Criterion Button] → Adds new criterion (state change)
3. [Delete Criterion Icon] → Removes criterion (state change)
4. [Tone Slider] → Changes tone value (state change)
5. [Strictness Slider] → Changes strictness (state change)
6. [Verbosity Slider] → Changes verbosity (state change)
7. [Sample Upload Button] → ❓ (does it work?)
8. [Save Configuration Button] → ❓ (does it do anything?)

**Verification Needed:**
```typescript
// Sliders actually update state?
// Add/Delete criterion actually works?
// Sample upload - placeholder?
// Save button - placeholder?
```

---

### Node: Faculty Results (`/faculty-results`)

**Visible Elements:**
1. [Home Icon] → `/faculty-dashboard`
2. [Student Filter Dropdown] → Filters list (state change)
3. [Search Box] → Filters list (state change)
4. [Student Card: View Details] → ❓ (where?)
5. [Student Card: Send Message] → ❓ (does it work?)

**Verification Needed:**
```typescript
// Filters work?
// Student cards clickable?
// Actions on cards functional?
```

---

## ADVISOR PATH TREE

### Node: Advisor Dashboard (`/advisor-dashboard`)

**Visible Elements:**
1. [Home Icon] → `/` (return to landing)
2. [Advisee Card Click] → `/advisor-growth-plan` (pass student ID?)
3. [Filter Tabs: All / On-Track / Needs Attention / At-Risk] → Filters list (state change)
4. [Schedule Meeting Button] → ❓ (does it work?)

**Verification Needed:**
```typescript
// Card click navigates with student context?
// Filters work?
// Schedule button functional?
```

---

### Node: Advisor Growth Plan (`/advisor-growth-plan`)

**Visible Elements:**
1. [Home Icon] → `/advisor-dashboard`
2. [Back to Advisees Button] → `/advisor-dashboard`
3. [Intervention Checkboxes] → Toggle completion (state change)
4. [Milestone Checkboxes] → Toggle completion (state change)
5. [Add Note Button] → ❓ (does it work?)
6. [Save Changes Button] → ❓ (does it work?)

**Verification Needed:**
```typescript
// Checkboxes update state?
// Add note functional?
// Save button functional?
```

---

## DEAD-END ANALYSIS

### Likely Non-Functional Elements (Need Fixing):

**HIGH PRIORITY - Core User Flows:**
1. ❌ Student Dashboard → Growth Plan button (no route)
2. ❌ Student Report → View Growth Plan button (no route)
3. ❌ Faculty Builder → Add/Import/Settings/Delete question buttons (placeholders)
4. ❌ Faculty Workbench → Sample Upload, Save Configuration (placeholders)
5. ❌ Faculty Results → View student details, Send message (placeholders)
6. ❌ Advisor Dashboard → Schedule meeting (placeholder)
7. ❌ Advisor Growth Plan → Add note, Save changes (placeholders)

**MEDIUM PRIORITY - Secondary Features:**
8. ❓ Multiple assessment cards - only first one clickable?
9. ❓ Multiple report cards - only first one clickable?
10. ❓ Home button during active assessment - should confirm before leaving?

**LOW PRIORITY - Polish:**
11. Empty states not handled (what if no assessments?)
12. Loading states not shown (what if data takes time?)
13. Error states not defined (what if navigation fails?)

---

## VALIDATION SCRIPT

```typescript
// Pseudo-code for systematic testing

function validateLogicTree() {
  // Landing Page
  assert(canNavigateTo('/student-dashboard'));
  assert(canNavigateTo('/faculty-dashboard'));
  assert(canNavigateTo('/advisor-dashboard'));

  // Student Path
  navigateTo('/student-dashboard');
  assert(canNavigateTo('/student-assessment'));
  assert(canNavigateTo('/student-report'));
  assert(hasInteractionButNoNavigation('growth-plan-button')); // FAIL

  // Student Assessment
  navigateTo('/student-assessment');
  assert(hintButtonChangesState());
  assert(submitButtonChangesState());
  assert(nextButtonAdvancesQuestion());
  assert(lastObjectiveGoesToVideo());
  assert(videoPhaseHas8Questions());
  assert(completeButtonReturnsHome());

  // Student Report
  navigateTo('/student-report');
  assert(tabsChangeState());
  assert(hasInteractionButNoNavigation('view-growth-plan-button')); // FAIL

  // Faculty Path
  navigateTo('/faculty-dashboard');
  assert(canNavigateTo('/faculty-builder'));
  assert(canNavigateTo('/faculty-results'));
  assert(canNavigateTo('/faculty-workbench'));

  // Faculty Builder
  navigateTo('/faculty-builder');
  assert(wizardStepsWork());
  assert(hasInteractionButNoAction('add-question-button')); // FAIL
  assert(publishReturnsHome());

  // Continue for all paths...
}
```

---

## SYSTEMATIC FIX PLAN

### Phase 1: Connect Core Paths (P0)
1. Create `student-growth-plan.tsx` component
2. Add route `/student-growth-plan` to router
3. Connect Growth Plan buttons in dashboard and report
4. Verify navigation works

### Phase 2: Fix Placeholder Buttons (P1)
1. Faculty builder: Implement add/delete question modals
2. Faculty workbench: Implement save configuration
3. Advisor: Implement add note functionality
4. Add confirmation dialogs where needed

### Phase 3: State Management (P2)
1. Verify all checkboxes update state
2. Verify all filters work
3. Verify all sliders update
4. Add persistence if needed

### Phase 4: Polish (P3)
1. Add empty states
2. Add loading states
3. Add error handling
4. Add navigation confirmations

---

## TESTING METHODOLOGY

1. **Click Every Button** - note where it goes or what it does
2. **Try Every Form Input** - verify state updates
3. **Follow Every Path** - from landing to logical conclusion
4. **Return from Every Path** - ensure can get back
5. **Test Edge Cases** - what happens at boundaries?

Example:
```
Landing → Student Dashboard → Assessment
         → Try to go Home (should work)
         → Complete 5 objective Qs (should go to video)
         → Complete 8 video Qs (should go to complete)
         → Return to Dashboard (should show completed)
```

---

## VERIFICATION CHECKLIST

For each path:
- [ ] Button exists visually
- [ ] Button has onClick handler
- [ ] Handler either navigates OR changes state
- [ ] Navigation goes to existing route
- [ ] State change is visible to user
- [ ] Can return to previous state/view
- [ ] No infinite loops
- [ ] No dead ends

Run this checklist on ALL elements in the logic tree above.
