# Growth Plan Screen Documentation

## Overview
The Student Growth Plan screen provides a personalized formation roadmap for seminary students, tracking interventions, milestones, and advisor meetings. Accessible at `/student-growth-plan`.

## User Journey

### Entry Point
- **From**: Student Dashboard (`/student-dashboard`)
- **Action**: Click "View Full Growth Plan" button in Growth Plan tab
- **Landing**: Growth Plan screen with overall progress overview

### Exit Points
- Home button (top-left) → Student Dashboard
- "Back to Dashboard" button (bottom) → Student Dashboard

## Screen Structure

### Header
- **Title**: "My Growth Plan"
- **Subtitle**: "Personalized formation roadmap"
- **Student Info**: Formation advisor name displayed (Fr. Michael Torres)
- **Navigation**: Home icon button

### Overall Progress Card
Prominent hero section displaying:
- **Circular Progress Indicator**: 58% completion with gradient background
- **Milestone Counter**: 7 of 12 milestones completed
- **Active Interventions Badge**: Count of in-progress interventions
- **Status Badge**: "On Track" indicator

### Main Content (Tabbed Interface)

#### Tab 1: Interventions
Interventions grouped by status:

**In Progress**
- Reading assignments with progress bars
- Pastoral practice sessions
- Each shows: title, description, category, priority, due date, assigner, progress %

**Pending**
- Upcoming review sessions
- Scheduled activities not yet started

**Completed**
- Finished assignments with green checkmark indicators

**Intervention Card Components**:
- Title and priority badge (High/Medium)
- Category badge (Theological Development, Pastoral Formation, Academic Review)
- Due date with clock icon
- Assigned by (faculty/advisor name)
- Progress bar (0-100%) or completion indicator

#### Tab 2: Milestones
Numbered milestone cards (1-3) showing:
- **Title**: Remediation/training goal
- **Target Date**: Completion deadline
- **Status**: In-progress, Pending, or Completed
- **Progress Bar**: Visual completion indicator (20-75%)
- **Numbered Badge**: Sequential milestone identifier with status-based color

#### Tab 3: Upcoming Meetings
Meeting cards displaying:
- **Title**: Meeting type (Formation Advisor Check-in, Review Session)
- **Date & Time**: Scheduled appointment details
- **Type Badge**: One-on-one or Group Session
- **Action**: "Add to Calendar" button
- **Additional**: "Schedule New Meeting" option for requesting appointments

### Footer Card
- **Prompt**: "Questions about your growth plan?"
- **Guidance**: Contact formation advisor message
- **Action**: "Back to Dashboard" button

## Data Structure

### Static Mock Data (student-growth-plan.tsx:19-113)
```
- Student info (name, year, advisor)
- Overall progress (58%)
- Milestone tracking (7/12)
- 4 interventions with varying statuses
- 3 milestones with target dates
- 2 upcoming meetings
```

## Features & Logic

### Category Classification
Four intervention categories with color coding:
- **Theological Development** → Blue
- **Pastoral Formation** → Rose
- **Communication Skills** → Purple
- **Academic Review** → Amber

### Status Management
Three status states with visual indicators:
- **Completed** → Green badge, checkmark, no progress bar
- **In-Progress** → Blue badge, progress bar visible
- **Pending** → Gray badge, 0% progress or minimal progress

### Priority Levels
- **High Priority** → Red badge, prominently displayed
- **Medium Priority** → No special badge

### Progress Tracking
- Interventions: Individual progress percentages (0-100%)
- Milestones: Aggregated progress toward goals
- Overall: Calculated from completed milestones (7/12 = 58%)

## Technical Implementation

### Framework & Routing
- React with TypeScript
- React Router for navigation (`useNavigate` hook)
- File-based routing via `vite-plugin-pages`
- Component location: `prototype-runner/src/artifacts/student-growth-plan.tsx`

### UI Components (shadcn/ui)
- `Card`, `CardHeader`, `CardContent` - Layout containers
- `Button` - Navigation and actions
- `Badge` - Status and category indicators
- `Progress` - Visual progress bars
- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` - Tabbed interface
- Lucide React icons - Visual iconography

### Styling
- Tailwind CSS with gradient backgrounds
- Color-coded badges for categories/statuses
- Responsive grid layouts
- Hover effects for interactivity
- Shadow elevation for card hierarchy

## User Flows

### Viewing Interventions
1. Land on Growth Plan screen (default: Interventions tab)
2. Scroll through status-grouped interventions
3. Review details: description, due date, progress
4. Identify high-priority items via red badges

### Tracking Milestones
1. Click "Milestones" tab
2. View 3 sequential milestones with numbered badges
3. Check progress bars for completion status
4. Note target dates for planning

### Managing Meetings
1. Click "Upcoming Meetings" tab
2. View scheduled meetings with date/time
3. Click "Add to Calendar" for reminders
4. Click "Schedule New Meeting" to request advisor time

### Navigation
1. Click home icon → Return to dashboard
2. Click "Back to Dashboard" → Return to dashboard
3. Both preserve student context

## Key Insights

### Purpose
Centralized view of student formation progress, combining academic remediation, pastoral development, and advisor support in a single interface.

### User Context
- **Target User**: Seminary student (Year 4 - Liam O'Brien)
- **Use Case**: Monitor personal growth plan, track intervention completion, prepare for advisor meetings
- **Frequency**: Regular check-ins, especially before meetings

### Design Principles
- **Clarity**: Status-based organization for quick scanning
- **Progress Transparency**: Multiple progress indicators (%, milestones, badges)
- **Action-Oriented**: Clear due dates and priorities
- **Support Access**: Easy advisor contact and meeting scheduling

### Current Limitations
- Static mock data (no backend integration)
- No edit/update functionality
- No filtering or search capabilities
- No historical view of completed interventions
- Calendar integration not implemented
