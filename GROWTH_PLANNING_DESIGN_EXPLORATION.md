# Growth Planning: Design Exploration
## A User-Centered Framework for Formation Planning

---

## Conceptual Model

### The Two-Screen Paradigm

**Growth Planning** (Discovery & Composition)
- *Metaphor*: Shopping cart, care planning workspace, playlist builder
- *Purpose*: Explore, select, arrange, and propose interventions
- *State*: Draft, pending approval, iterative
- *User Role*: Active composer, decision-maker

**Growth Plan** (Execution & Tracking)
- *Metaphor*: Orders, active care plan, published playlist
- *Purpose*: Execute, track, complete interventions
- *State*: Committed, active, historical
- *User Role*: Executor, progress tracker

### The Planning Journey

```
Assessment Results → Growth Planning Session → Approval → Active Growth Plan → Completion & Reflection
     ↓                      ↓                      ↓            ↓
  Insights           Intervention Cart         Advisor      Execution
  Generated          + Scheduling              Reviews      & Tracking
```

---

## User Flows

### 1. Entering Growth Planning Mode

**Trigger Scenarios**:
- New assessment completed → "Plan Your Growth" CTA
- Advisor assigns planning task → Notification prompt
- Student self-initiates → "Update My Plan" from dashboard
- Periodic review cycle → "It's time to review your plan"

**Entry Experience**:
```
[Assessment Results Summary]
├── Key Strengths (celebrate wins)
├── Growth Areas (3-5 focus areas with insights)
├── Personalized Message from Advisor
└── [Start Planning] button → Enter planning workspace
```

### 2. The Planning Workspace

**Screen Layout**:

```
┌─────────────────────────────────────────────────────────┐
│ Growth Planning Session                    [Save Draft] │
│ Based on: Christology Assessment (Nov 2024)  [Submit] │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ┌───────────────┐  ┌─────────────────────────────────┐ │
│ │  INTERVENTION  │  │    PLANNING WORKSPACE          │ │
│ │   CATALOG     │  │                                 │ │
│ │               │  │  ┌──────────────────────────┐  │ │
│ │  [Filters]    │  │  │  Your Formation Plan     │  │ │
│ │               │  │  │  12 weeks | 3 goals      │  │ │
│ │  Required (2) │  │  └──────────────────────────┘  │ │
│ │  • Reading    │  │                                 │ │
│ │  • Session    │  │  Week 1-2: ███████             │ │
│ │               │  │  Week 3-4: ████████            │ │
│ │  Recommended  │  │  Week 5-6: █████               │ │
│ │  (5)          │  │  ...                            │ │
│ │               │  │                                 │ │
│ │  Optional (8) │  │  [Calendar View] [List View]   │ │
│ │               │  │                                 │ │
│ └───────────────┘  └─────────────────────────────────┘ │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐ │
│ │  🤖 Planning Assistant                              │ │
│ │  "Your workload looks heavy in Week 3. Consider     │ │
│ │   moving the Moral Theology session to Week 5?"     │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 3. Intervention Catalog (Left Panel)

**Organization & Discovery**:

```
FILTERS & SORTING
├── By Requirement Level
│   ├── Required (2) 🔴
│   ├── Recommended (5) 🟡
│   └── Optional (8) ⚪
├── By Category
│   ├── Theological Development
│   ├── Pastoral Formation
│   ├── Communication Skills
│   └── Spiritual Formation
├── By Format
│   ├── Readings (6)
│   ├── Group Sessions (4)
│   ├── One-on-one Mentoring (3)
│   ├── Practice Exercises (2)
│   └── Reflective Writing (2)
├── By Time Commitment
│   ├── 1-2 hours/week
│   ├── 3-5 hours/week
│   └── 6+ hours/week
└── By Duration
    ├── 1-2 weeks
    ├── 3-4 weeks
    └── Ongoing
```

**Intervention Card Design**:

```
┌─────────────────────────────────────────┐
│ 🔴 REQUIRED                             │
│                                         │
│ Christology Deep-Dive Reading           │
│ ⏱ 4 weeks | 3-4 hrs/week               │
│                                         │
│ 📊 Addresses:                           │
│ • Christological Foundations (62%)     │
│ • Theological Articulation (Low)       │
│                                         │
│ 📖 "The Person of Christ" by Macleod   │
│ Weekly reflection prompts + discussion  │
│                                         │
│ 👤 Assigned by: Fr. Michael Torres     │
│                                         │
│ [+ Add to Plan] [Learn More]           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ 🟡 RECOMMENDED                          │
│                                         │
│ Patristic Christology Seminar           │
│ ⏱ 2 weeks | 2 hrs/week                 │
│                                         │
│ 📊 Addresses:                           │
│ • Historical Context (58%)              │
│ • Ecumenical Councils                   │
│                                         │
│ 👥 Group session with Dr. Stefano      │
│ Explore Nicaea & Chalcedon              │
│                                         │
│ 💡 Alternative to: One-on-one tutoring  │
│                                         │
│ [+ Add to Plan] [Propose Alternative]  │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ ⚪ OPTIONAL                             │
│                                         │
│ Orthodox Christology Perspectives       │
│ ⏱ Self-paced | 2-3 hrs                 │
│                                         │
│ 📊 Enrichment:                          │
│ • Ecumenical Understanding              │
│ • Comparative Theology                  │
│                                         │
│ 📚 Supplementary reading + video        │
│                                         │
│ [+ Add to Plan]                         │
└─────────────────────────────────────────┘
```

**Intelligent Recommendations**:
- "Based on your assessment, these interventions are prioritized for you"
- "Students with similar profiles found this intervention helpful"
- "This complements your existing strengths in Ecclesiology"

### 4. Planning Workspace (Right Panel)

**Two Views: Calendar & List**

**Calendar View**:
```
FORMATION PLAN CALENDAR
Week of Nov 11-17                    Workload: ████████░ Heavy
├── MON: Christology Reading (2hrs)
├── WED: Group Seminar (1.5hrs)
├── FRI: Reflection Paper Draft (1hr)
└── Total: 4.5 hrs                   ⚠️ Conflict with Parish duties

Week of Nov 18-24                    Workload: █████░░░░ Moderate
├── MON: Christology Reading (2hrs)
├── THU: Advisor Check-in (1hr)
└── Total: 3 hrs                     ✅ Balanced

Week of Nov 25-Dec 1                 Workload: ███░░░░░░ Light
├── TUE: Reading (2hrs)
└── Total: 2 hrs                     💡 Room for additional activities

[Drag & drop interventions to reschedule]
```

**List View with Prioritization**:
```
YOUR FORMATION PLAN (6 interventions)

HIGH PRIORITY
├── 🔴 Christology Deep-Dive Reading
│   Week 1-4 | Status: In Cart | 12 hrs total
│   [Remove] [Reschedule] [Details]
│
└── 🔴 Moral Theology Review Session
    Week 2 | Status: In Cart | 1.5 hrs
    [Remove] [Reschedule] [Details]

MEDIUM PRIORITY
├── 🟡 Pastoral Communication Practice
│   Week 3-6 | Status: In Cart | 8 hrs total
│   [Remove] [Reschedule] [Details]
│
└── 🟡 Patristic Seminar
    Week 2-3 | Status: In Cart | 4 hrs total
    ⚠️ Overlaps with heavy workload period
    [Remove] [Reschedule] [Details]

OPTIONAL ENRICHMENT
├── ⚪ Incarnation Theology Reading
│   Week 5 | Status: In Cart | 3 hrs
│   [Remove] [Reschedule] [Details]
│
└── ⚪ Ecumenical Dialogue Workshop
    Week 6 | Status: In Cart | 2 hrs
    [Remove] [Reschedule] [Details]

────────────────────────────────────────
SUMMARY
• Total Duration: 6 weeks
• Total Time Commitment: 30.5 hours
• Required: 2 | Recommended: 2 | Optional: 2
• Average weekly load: 5 hrs
────────────────────────────────────────
```

### 5. The Planning Assistant (AI/Rule-Based)

**Intelligent Guidance**:

```
🤖 PLANNING ASSISTANT

Current Insights:
├── ⚠️ Workload Concern
│   Week 3 has 7.5 hours of interventions + your
│   regular coursework. Consider spreading these out.
│   [Auto-balance] [Ignore]
│
├── 💡 Optimization Suggestion
│   The Patristic Seminar and Christology Reading
│   complement each other. Schedule them in parallel
│   for deeper integration.
│   [Apply suggestion]
│
├── 📅 Scheduling Conflict
│   Your Moral Theology session conflicts with
│   parish duties on Nov 18. Alternative times:
│   Nov 20 (3:30pm) | Nov 21 (2:00pm)
│   [View alternatives]
│
└── ✨ Missing Opportunity
    You haven't selected any pastoral formation
    interventions yet. Your assessment identified this
    as a growth area. [View options]

────────────────────────────────────────
BALANCE SCORE: 7/10 (Good)
✅ Required interventions included
✅ Workload is manageable
⚠️ Could use more pastoral focus
────────────────────────────────────────

[Ask Assistant] - Natural language queries
"When is the best time to schedule mentoring sessions?"
"What should I prioritize if I only have 3 hrs/week?"
```

**Auto-Balance Feature**:
When clicked, the system:
1. Analyzes time constraints (coursework, parish duties, personal commitments)
2. Distributes interventions across optimal weeks
3. Respects dependencies (e.g., reading before discussion)
4. Maintains academic calendar awareness (midterms, holy days)
5. Proposes balanced schedule for review

### 6. Adding Interventions

**Interaction Flow**:
```
User clicks [+ Add to Plan] on intervention card
↓
Modal appears with scheduling options
┌─────────────────────────────────────┐
│ Add to Your Formation Plan          │
│                                     │
│ Christology Deep-Dive Reading       │
│ ⏱ 4 weeks | 3-4 hrs/week          │
│                                     │
│ When should we schedule this?      │
│ ○ Start immediately (Nov 11)       │
│ ○ Start after current interventions│
│ ● Custom start date: [Nov 18 ▼]   │
│                                     │
│ 📊 Impact Preview:                 │
│ • Adds 14 hours over 4 weeks       │
│ • Week 1: +3.5 hrs (Moderate)      │
│ • Week 2: +4 hrs (Heavy) ⚠️        │
│ • Week 3: +3.5 hrs (Moderate)      │
│ • Week 4: +3 hrs (Light)           │
│                                     │
│ 💡 Suggestion: Move to Week 3      │
│    to balance workload better      │
│                                     │
│ [Cancel] [Add to Plan]             │
└─────────────────────────────────────┘
```

**Immediate Visual Feedback**:
- Intervention appears in workspace with highlight animation
- Calendar updates with new time blocks
- Workload bars adjust
- Planning Assistant recalculates suggestions

### 7. Proposing Alternatives

**User-Initiated Alternatives**:

```
User clicks [Propose Alternative] on recommended intervention
↓
Alternative Proposal Interface
┌─────────────────────────────────────────────┐
│ Propose Alternative Intervention            │
│                                             │
│ Instead of: Patristic Christology Seminar   │
│                                             │
│ I would like to:                            │
│ ○ Substitute with another intervention     │
│ ● Create a custom intervention             │
│ ○ Skip (provide rationale)                 │
│                                             │
│ ┌─────────────────────────────────────┐   │
│ │ Custom Intervention Proposal         │   │
│ │                                      │   │
│ │ Title: Independent Study - Eastern   │   │
│ │ Patristic Christology                │   │
│ │                                      │   │
│ │ Description:                         │   │
│ │ [Text area with rich editor]         │   │
│ │                                      │   │
│ │ Time Commitment: [4] hours/week      │   │
│ │ Duration: [3] weeks                  │   │
│ │                                      │   │
│ │ Addresses these growth areas:        │   │
│ │ ☑ Christological Foundations         │   │
│ │ ☑ Historical Context                 │   │
│ │ ☐ Pastoral Sensitivity               │   │
│ │                                      │   │
│ │ Resources/Plan:                      │   │
│ │ • Reading list: [attach/link]        │   │
│ │ • Deliverables: Weekly summaries     │   │
│ │ • Assessment: Final synthesis paper  │   │
│ │                                      │   │
│ │ Rationale:                           │   │
│ │ I prefer independent study to group  │   │
│ │ format, and want to explore Eastern  │   │
│ │ Orthodox perspectives more deeply... │   │
│ │                                      │   │
│ └─────────────────────────────────────┘   │
│                                             │
│ Approval needed from:                       │
│ ☑ Formation Advisor (Fr. Torres)            │
│ ☑ Subject Expert (Dr. Stefano)              │
│                                             │
│ [Cancel] [Submit for Approval]              │
└─────────────────────────────────────────────┘
```

**Pre-populated Alternatives**:
```
Instead of: Group Seminar (1.5 hrs/week)
Choose alternative:
┌─────────────────────────────────┐
│ ○ One-on-one tutoring           │
│   2 hrs/week | More personalized│
│   ✅ Pre-approved by advisor    │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ ○ Video lecture series          │
│   Self-paced | Flexible timing  │
│   ⚠️ Requires advisor approval  │
└─────────────────────────────────┘
```

### 8. Workload Balancing Intelligence

**Multi-Factor Analysis**:

```
WORKLOAD CALCULATOR

Input Factors:
├── Formation Interventions (from planning workspace)
├── Academic Coursework (from registrar system)
├── Parish Duties (from field education)
├── Personal Commitments (user-entered calendar)
└── Historical Performance (past completion rates)

Analysis Dimensions:
├── Time Availability
│   ├── Total hours available per week
│   ├── Peak vs. flexible hours
│   └── Protected study time blocks
│
├── Cognitive Load
│   ├── Reading-heavy weeks
│   ├── Writing deadlines
│   └── Multiple concurrent topics
│
├── Energy Management
│   ├── Front-loading vs. distributed effort
│   ├── Recovery periods after intensive work
│   └── Spiritual practices balance
│
└── Strategic Sequencing
    ├── Prerequisite knowledge
    ├── Thematic clustering
    └── Assessment preparation timing

Output: Balanced Schedule + Recommendations
```

**Workload Visualization**:

```
WEEKLY WORKLOAD PROJECTION

Week 1 (Nov 11-17)     ████████░ 8hrs  Heavy
├── Coursework: 4hrs
├── Formation: 3.5hrs
├── Parish: 0.5hrs
└── ⚠️ Consider: Move 1 intervention to Week 2

Week 2 (Nov 18-24)     ██████░░░ 6hrs  Moderate  ✅
├── Coursework: 3hrs
├── Formation: 2hrs
├── Parish: 1hr

Week 3 (Nov 25-Dec 1)  ████░░░░░ 4hrs  Light
├── Coursework: 2hrs
├── Formation: 1.5hrs
├── Parish: 0.5hrs
└── 💡 Opportunity: Add enrichment activity

Week 4 (Dec 2-8)       ███████░░ 7hrs  Moderate  ✅
├── Coursework: 4hrs
├── Formation: 2.5hrs
├── Parish: 0.5hrs

────────────────────────────────────────
SUSTAINABILITY SCORE: 8/10  ✅ Excellent
Average weekly load: 6.25 hrs
Peak week: 8 hrs (manageable)
Buffer time: 12 hrs available for flexibility
────────────────────────────────────────
```

**Smart Scheduling Rules**:
1. **Avoid clustering**: Don't schedule >3 readings in same week
2. **Recovery time**: Leave gaps after intensive interventions
3. **Deadline awareness**: Don't front-load weeks with major coursework due dates
4. **Natural sequences**: Schedule related topics in logical order
5. **Energy rhythms**: Consider weekly patterns (e.g., Fridays often lighter)

### 9. Collaborative Review & Approval

**Submit for Approval Flow**:

```
User clicks [Submit for Approval]
↓
Pre-submission Checklist
┌─────────────────────────────────────┐
│ Ready to Submit Your Plan?          │
│                                     │
│ ✅ All required interventions added │
│ ✅ Workload is balanced             │
│ ⚠️ 2 recommendations not included   │
│ ℹ️  1 custom intervention proposed  │
│                                     │
│ Your plan will be reviewed by:      │
│ • Fr. Michael Torres (Advisor)      │
│ • Dr. Troy Stefano (for custom)     │
│                                     │
│ Add a note for your advisor:        │
│ ┌─────────────────────────────┐   │
│ │ [Optional message]           │   │
│ │ I'm proposing independent    │   │
│ │ study because...             │   │
│ └─────────────────────────────┘   │
│                                     │
│ Expected review time: 2-3 days      │
│                                     │
│ [Back to Edit] [Submit Plan]        │
└─────────────────────────────────────┘
```

**Advisor Review Interface** (separate view):

```
STUDENT FORMATION PLAN REVIEW
Liam O'Brien | Year 4 | Submitted Nov 8, 2024

Plan Overview:
├── Duration: 6 weeks (Nov 11 - Dec 22)
├── Total commitment: 30.5 hours
├── Interventions: 6 (2 req, 2 rec, 1 custom, 1 opt)
└── Workload balance: 8/10 ✅

┌─────────────────────────────────────────────┐
│ REQUIRES YOUR REVIEW                        │
│                                             │
│ 🔸 Custom Intervention Proposal             │
│   Independent Study - Eastern Patristics    │
│   ├── Rationale: [view student's note]      │
│   ├── Addresses: Christological growth area │
│   ├── Time: 4hrs/week × 3 weeks             │
│   └── Replaces: Patristic Seminar (group)   │
│                                             │
│   SME Input needed from: Dr. Stefano        │
│   [Request SME Review]                      │
│                                             │
│   Your action:                              │
│   ○ Approve                                 │
│   ○ Approve with modifications              │
│   ○ Request more information                │
│   ○ Decline (suggest alternative)           │
│                                             │
│   [Add feedback] [Decide]                   │
└─────────────────────────────────────────────┘

Standard Interventions:
├── ✅ Christology Deep-Dive Reading (req)
├── ✅ Moral Theology Review (req)
├── ✅ Pastoral Communication Practice (rec)
└── ✅ Incarnation Theology Reading (opt)

Missing Recommended:
├── ⚠️ Scripture & Christology Integration
└── ⚠️ Conciliar Documents Study

💬 Advisor Notes:
┌─────────────────────────────────────┐
│ [Text area for feedback]            │
│ Liam, I appreciate your initiative  │
│ with the Eastern Patristics proposal│
│ I'd like Dr. Stefano to review...   │
└─────────────────────────────────────┘

[Request Changes] [Approve Plan]
```

**Approval States**:
```
Draft → Submitted → Under Review → Approved/Needs Revision
                         ├── Advisor reviewing
                         ├── SME reviewing (if custom interventions)
                         └── Student notified of decision
```

**Notification to Student**:
```
🎉 Your Formation Plan has been approved!

Fr. Torres reviewed your plan and left this message:
"Excellent work on the planning. I approved your
 Eastern Patristics proposal after consulting with
 Dr. Stefano. Looking forward to your progress!"

Modifications made:
• Moral Theology session moved to Week 3 (scheduling)
• Added resource: Vatican II document on ecumenism

Your plan is now active. View it here: [Go to My Plan]

Next steps:
1. Review your calendar and set reminders
2. Gather materials for Week 1 interventions
3. Schedule your first check-in (Week 2)
```

### 10. Plan Activation & Transition

**Checkout Experience**:

```
Plan Approved → Activation Screen
┌─────────────────────────────────────────────┐
│ 🎉 Your Formation Plan is Ready!            │
│                                             │
│ Plan Summary:                               │
│ • 6 interventions over 6 weeks              │
│ • Starts: Monday, November 11               │
│ • First check-in: November 22               │
│                                             │
│ ┌─────────────────────────────────────┐   │
│ │ WEEK 1 PREVIEW (Nov 11-17)          │   │
│ │                                      │   │
│ │ 📖 Start Christology Reading         │   │
│ │    Chapter 5-6 by Wednesday          │   │
│ │                                      │   │
│ │ 📝 Reflection prompt ready           │   │
│ │                                      │   │
│ │ 🔔 Reminders set for Mon, Wed, Fri   │   │
│ └─────────────────────────────────────┘   │
│                                             │
│ Preparation checklist:                      │
│ ☑ Materials downloaded/ordered              │
│ ☑ Calendar reminders set                    │
│ ☐ Review Fr. Torres' feedback               │
│ ☐ Set up weekly review routine              │
│                                             │
│ [Set Up Workspace] [Go to Active Plan]      │
└─────────────────────────────────────────────┘
```

**Transition to Growth Plan Screen**:
- Planning workspace transforms into execution dashboard
- Interventions become active tasks with progress tracking
- Calendar becomes action-oriented (what to do today/this week)
- New features appear: completion marking, reflection prompts, check-in scheduling

---

## Visual Design Concepts

### Color System

**Status & Requirement Colors**:
```
Required:       Red (#DC2626)     - Urgent, mandatory
Recommended:    Amber (#F59E0B)   - Important, advised
Optional:       Slate (#64748B)   - Enrichment, flexible
In Progress:    Blue (#2563EB)    - Active work
Completed:      Green (#16A34A)   - Finished, celebrated
Needs Approval: Purple (#9333EA)  - Pending review
```

**Workload Intensity**:
```
Light:    Green gradient   - Room for more
Moderate: Blue gradient    - Balanced, ideal
Heavy:    Amber gradient   - Manageable but full
Overload: Red gradient     - Needs adjustment
```

### Interaction Patterns

**Drag & Drop Scheduling**:
- Visual feedback: ghost image follows cursor
- Drop zones: calendar weeks highlight on hover
- Collision detection: warns if conflicts arise
- Snapping: auto-aligns to time blocks
- Undo/redo: easy mistake correction

**Progressive Disclosure**:
- Intervention cards: collapsed → expanded → full details
- Planning assistant: minimized → suggestions → detailed analysis
- Calendar: week view → day view → hour-by-hour

**Micro-interactions**:
- ✨ Sparkle animation when plan is balanced
- 🎯 Target icon pulses for required items
- 📊 Charts animate when workload recalculates
- ✅ Satisfying check animation on approval
- 💡 Lightbulb bounces for helpful suggestions

### Responsive Behaviors

**Mobile Adaptation**:
```
Desktop: Side-by-side catalog + workspace
Tablet:  Tabbed interface, swipeable
Mobile:  Vertical flow, bottom sheet for adding
```

**Accessibility**:
- Keyboard shortcuts: `A` to add, `R` to remove, `S` to schedule
- Screen reader: Announces workload changes, conflicts
- High contrast mode: Maintains all visual distinctions
- Focus indicators: Clear, consistent throughout

---

## Advanced Features

### 1. Plan Templates

**Pre-built Starting Points**:
```
📋 FORMATION PLAN TEMPLATES

Based on your assessment profile:

┌─────────────────────────────────────┐
│ Intensive Theological Remediation   │
│ ⏱ 8 weeks | 6-8 hrs/week           │
│                                     │
│ Focus: Deep content knowledge gaps  │
│ • 3 Reading intensives              │
│ • 2 Group seminars                  │
│ • Weekly advisor check-ins          │
│                                     │
│ Best for: Major knowledge gaps      │
│ [Preview] [Use Template]            │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ Balanced Growth & Enhancement       │
│ ⏱ 6 weeks | 4-5 hrs/week           │
│                                     │
│ Focus: Steady, sustainable progress │
│ • 2 Core readings                   │
│ • 1 Pastoral practice               │
│ • 1 Enrichment activity             │
│                                     │
│ Best for: Moderate improvement needs│
│ [Preview] [Use Template]            │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ Pastoral-Focused Development        │
│ ⏱ 5 weeks | 3-4 hrs/week           │
│                                     │
│ Focus: Applied ministry skills      │
│ • Practice-based interventions      │
│ • Mentored experiences              │
│ • Minimal reading load              │
│                                     │
│ Best for: Applied skills emphasis   │
│ [Preview] [Use Template]            │
└─────────────────────────────────────┘

Or start from scratch: [Blank Plan]
```

### 2. Collaborative Planning Session

**Live Co-Planning with Advisor**:
```
┌─────────────────────────────────────┐
│ 🟢 Fr. Torres is viewing your plan  │
│ [Start video call] [Chat]           │
└─────────────────────────────────────┘

Shared workspace with:
• Real-time cursor tracking ("Fr. Torres is viewing...")
• Live comments and reactions
• Instant updates when either party makes changes
• Voice/video overlay for discussion
• Shared decision-making on final selection
```

### 3. Peer Inspiration

**Anonymous Plan Sharing**:
```
💡 SEE WHAT OTHERS ARE DOING

Students with similar profiles chose:
├── 78% included Patristic Christology
├── 65% paired reading with group discussion
└── 52% added pastoral practice component

Anonymous peer reviews:
"The Eastern Patristics independent study was
 challenging but deeply rewarding. Highly recommend!"
- Year 4 Seminarian

[Browse more insights]
```

### 4. Adaptive Re-planning

**Mid-Plan Adjustments**:
```
Your plan is active, but life happens...

⚠️ REPLANNING NEEDED?

Trigger events:
├── Fell behind schedule
├── New assessment completed (new areas identified)
├── Personal circumstances changed
└── Advisor recommends course correction

[Quick Adjustment] - Reschedule without re-approval
[Major Revision] - Enter planning mode, resubmit
[Pause Plan] - Temporary hold, resume later
```

### 5. Success Prediction

**AI-Powered Insights**:
```
🎯 SUCCESS LIKELIHOOD: 85%

Factors supporting success:
✅ Realistic time commitment
✅ Strong prerequisite knowledge
✅ Balanced workload distribution
✅ Aligned with your learning preferences

Potential challenges:
⚠️ Week 3 has competing deadlines
💡 Suggestion: Start Week 1 intervention early
   to create buffer time

Students with similar plans:
├── 82% completed successfully
├── 15% needed one extension
└── 3% required major adjustments

[View detailed analysis]
```

---

## Technical Considerations

### Data Model

**Planning Session (Draft State)**:
```json
{
  "sessionId": "plan_2024_nov_liam_001",
  "status": "draft | submitted | under_review | approved | active",
  "student": {
    "id": "student_001",
    "name": "Liam O'Brien",
    "year": 4
  },
  "basedOn": {
    "assessmentId": "assess_christology_2024_10",
    "completedDate": "2024-10-28",
    "growthAreas": ["christological_foundations", "theological_articulation"]
  },
  "interventions": [
    {
      "id": "int_001",
      "type": "required | recommended | optional | custom",
      "title": "Christology Deep-Dive Reading",
      "category": "theological_development",
      "timeCommitment": {
        "hoursPerWeek": 3.5,
        "durationWeeks": 4,
        "totalHours": 14
      },
      "schedule": {
        "startDate": "2024-11-11",
        "endDate": "2024-12-06",
        "weeklyBlocks": [...]
      },
      "addresses": ["christological_foundations"],
      "assignedBy": "advisor_001",
      "status": "in_cart | scheduled | pending_approval"
    }
  ],
  "customProposals": [
    {
      "id": "custom_001",
      "replacesInterventionId": "int_005",
      "rationale": "...",
      "approvalNeeded": ["advisor_001", "sme_002"],
      "status": "pending | approved | declined"
    }
  ],
  "workloadAnalysis": {
    "weeklyBreakdown": [...],
    "balanceScore": 8,
    "warnings": ["heavy_week_3"],
    "suggestions": [...]
  },
  "approvalWorkflow": {
    "submittedDate": "2024-11-08",
    "reviewers": [...],
    "feedback": [...],
    "finalStatus": "approved",
    "activationDate": "2024-11-11"
  }
}
```

### Integration Points

**Systems to Connect**:
```
Growth Planning Platform
├── Assessment Engine (results → recommendations)
├── Intervention Library (catalog → selection)
├── Academic Calendar (conflicts → scheduling)
├── Registrar System (coursework → workload)
├── Field Education (parish duties → availability)
├── Advisor Dashboard (approval → workflow)
├── Active Growth Plan (activation → tracking)
└── Analytics Engine (predictions → insights)
```

### Performance Considerations

**Responsive Planning**:
- Workload recalculation: < 100ms
- Schedule conflict detection: Real-time
- Auto-balance algorithm: < 500ms
- Calendar rendering: Virtualized for large plans
- Drag-and-drop: 60fps smooth interaction

---

## User Testing Scenarios

### Scenario 1: First-Time Planner
**Profile**: Year 2 seminarian, first growth plan after initial assessment
**Goals**: Understand process, feel supported, create balanced plan
**Success**: Completes plan with <3 advisor revisions, feels confident

### Scenario 2: Complex Needs
**Profile**: Year 4 with multiple growth areas, heavy coursework
**Goals**: Create realistic plan, propose alternative interventions
**Success**: Balances 6+ interventions without overwhelm, alternatives approved

### Scenario 3: Mid-Year Adjustment
**Profile**: Year 3 needing plan revision after new assessment
**Goals**: Quickly adjust existing plan, maintain continuity
**Success**: Updates plan in <15 minutes, minimal disruption

### Scenario 4: Collaborative Planning
**Profile**: Student working with advisor in real-time session
**Goals**: Co-create plan together, immediate feedback loop
**Success**: Both feel ownership, plan finalized in one session

---

## Success Metrics

**Planning Phase**:
- Time to complete initial plan: Target <45 minutes
- Plans requiring revision: Target <30%
- Student satisfaction with process: Target >4.5/5
- Workload balance score: Target >7/10 average

**Execution Phase**:
- Plan completion rate: Target >85%
- On-time intervention completion: Target >75%
- Student-initiated adjustments: Target <2 per plan
- Advisor approval time: Target <3 days

**Long-term**:
- Subsequent assessment improvement: Measurable gains
- Student agency perception: Pre/post surveys
- Advisor workload efficiency: Time savings vs. manual planning

---

## Next Steps for Prototype

1. **Core Planning Workspace**: Catalog + cart + calendar
2. **Smart Scheduling**: Drag-and-drop with conflict detection
3. **Workload Visualization**: Real-time balance calculation
4. **Approval Workflow**: Submit → review → activate flow
5. **Planning Assistant MVP**: Rule-based suggestions (pre-AI)

Then iterate with:
- Custom intervention proposals
- Collaborative real-time editing
- Advanced AI predictions
- Mobile responsive design
