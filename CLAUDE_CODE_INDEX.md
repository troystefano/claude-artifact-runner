# Claude Code Prototype Runner Index

**Directory:** `/home/hcai/precision-learning-os/prototype-runner`

## Overview
This is a Claude Artifact Runner project - a pre-configured React environment that replicates the component library available in Claude's web artifact window. Use existing components rather than recreating them.

## Tech Stack
- **React 18** with TypeScript
- **Vite 7** (dev server & build tool)
- **Tailwind CSS 3** for styling
- **Shadcn UI** (50+ pre-installed components)
- **React Router** with file-based routing
- **Radix UI** primitives (underlying Shadcn components)

## Key Libraries Available
- **Recharts** (`recharts`) - Charts and data visualizations
- **Lucide React** (`lucide-react`) - Icon library
- **React Hook Form** (`react-hook-form`) - Form handling
- **Zod** (`zod`) - Schema validation
- **date-fns** (`date-fns`) - Date utilities
- **class-variance-authority** - Component variants
- **Sonner** (`sonner`) - Toast notifications
- **next-themes** - Theme switching

## Project Structure
```
src/
├── artifacts/        # YOUR CODE GOES HERE - Main artifact files
│   ├── index.tsx    # Home page route (/)
│   └── *.tsx        # Additional pages (file-based routing)
├── components/
│   ├── ui/          # Pre-installed Shadcn UI components (50+ available)
│   └── layout.tsx   # App layout wrapper
├── lib/
│   └── utils.ts     # cn() utility for className merging
├── main.tsx         # App entry point
└── index.css        # Tailwind config & global styles
```

## How to Work with This Project

### 1. Creating New Artifacts
- Place all prototype code in `src/artifacts/` directory
- `index.tsx` becomes the home route `/`
- Other files become routes: `dashboard.tsx` → `/dashboard`
- Each artifact should be a default export

### 2. Importing Components
Always use the `@/` path alias:
```tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
```

### 3. Available UI Components (src/components/ui/)
All Shadcn UI components are pre-installed:

**Layout & Structure:**
- `card` - Card container with Header, Title, Description, Content, Footer
- `separator` - Horizontal/vertical dividers
- `scroll-area` - Scrollable areas
- `resizable` - Resizable panels
- `aspect-ratio` - Maintain aspect ratios

**Forms & Inputs:**
- `button` - Button with variants (default, destructive, outline, secondary, ghost, link)
- `input` - Text input field
- `textarea` - Multi-line text input
- `label` - Form labels
- `checkbox` - Checkbox input
- `radio-group` - Radio button groups
- `select` - Dropdown select
- `switch` - Toggle switch
- `slider` - Range slider
- `input-otp` - OTP/PIN input
- `form` - Form wrapper with validation (React Hook Form + Zod)
- `calendar` - Date picker calendar
- `date-picker` - (via calendar + popover)

**Feedback:**
- `alert` - Alert messages (default, destructive variants)
- `toast` / `toaster` / `sonner` - Toast notifications
- `progress` - Progress bars
- `skeleton` - Loading skeletons
- `badge` - Status badges

**Overlays:**
- `dialog` - Modal dialogs
- `sheet` - Slide-in panels (drawer variant)
- `drawer` - Bottom drawer (mobile-friendly)
- `popover` - Popover menus
- `tooltip` - Hover tooltips
- `hover-card` - Rich hover cards
- `alert-dialog` - Confirmation dialogs

**Navigation:**
- `tabs` - Tabbed interfaces
- `navigation-menu` - Top navigation
- `menubar` - Menu bar
- `breadcrumb` - Breadcrumb navigation
- `pagination` - Page navigation

**Menus:**
- `dropdown-menu` - Dropdown menus
- `context-menu` - Right-click menus
- `command` - Command palette (⌘K style)

**Display:**
- `table` - Data tables
- `avatar` - User avatars
- `accordion` - Collapsible sections
- `collapsible` - Toggle content visibility
- `carousel` - Image/content carousels
- `chart` - Chart components (uses Recharts)

**Interaction:**
- `toggle` - Toggle buttons
- `toggle-group` - Toggle button groups

### 4. Common Patterns

#### Using the cn() utility:
```tsx
import { cn } from '@/lib/utils';

<div className={cn("base-classes", conditionalClass && "extra-classes", className)} />
```

#### Button variants:
```tsx
<Button variant="default">Primary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

#### Card composition:
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description text</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Main content */}
  </CardContent>
  <CardFooter>
    {/* Footer content */}
  </CardFooter>
</Card>
```

#### Form with validation:
```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const schema = z.object({
  email: z.string().email(),
});

const form = useForm({ resolver: zodResolver(schema) });

<Form {...form}>
  <FormField name="email" render={({ field }) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )} />
</Form>
```

#### Toast notifications:
```tsx
import { toast } from 'sonner';

toast.success('Operation successful');
toast.error('Something went wrong');
toast.info('Information');
toast.warning('Warning message');
```

#### Icons (Lucide React):
```tsx
import { Mail, Lock, Github, Check, X, ChevronRight } from 'lucide-react';

<Mail className="h-4 w-4" />
```

#### Charts (Recharts):
```tsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
// Or use the chart component wrapper from src/components/ui/chart.tsx
```

#### Navigation between pages:
```tsx
import { Link } from 'react-router-dom';

<Link to="/dashboard">Go to Dashboard</Link>

// Programmatic navigation:
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/dashboard');
```

### 5. Development Workflow

**Run dev server:**
```bash
npm run dev
# Opens at http://localhost:5173
```

**Build for production:**
```bash
npm run build              # Multi-file build
npm run build:single       # Single HTML file
npm run build:strict       # With TypeScript checking
```

**Preview build:**
```bash
npm run preview
```

### 6. Styling Guidelines
- Use Tailwind utility classes directly in components
- Use `cn()` utility to merge conditional classes
- Shadcn components use CSS variables for theming (see `src/index.css`)
- Tailwind config: `tailwind.config.mjs`

### 7. Key Conventions
- **Path alias:** Always use `@/` for imports (maps to `src/`)
- **TypeScript:** Project uses TypeScript - prefer `.tsx` for components
- **Component naming:** Use PascalCase for component files
- **Default exports:** Artifacts should use default exports
- **Styling:** Prefer Tailwind classes over custom CSS

### 8. When to Use What

**Need a form?**
→ Use `form` + `input`/`select`/`checkbox` + `react-hook-form` + `zod`

**Need a modal?**
→ Use `dialog` for desktop, `drawer` for mobile-friendly

**Need a data table?**
→ Use `table` component

**Need charts/graphs?**
→ Use `chart` component (wrapper for Recharts) or Recharts directly

**Need icons?**
→ Import from `lucide-react`

**Need notifications?**
→ Use `toast` from `sonner`

**Need date handling?**
→ Use `date-fns` + `calendar` component

**Need routing?**
→ File-based: create new `.tsx` in `src/artifacts/`
→ Programmatic: use `useNavigate()` from `react-router-dom`

## Quick Reference
- All components have TypeScript types defined
- Components follow Radix UI patterns (composable, accessible)
- Tailwind configured with CSS variables for easy theming
- No need to install additional UI libraries - everything is pre-configured

## Important Notes
- **Don't recreate components** - Check `src/components/ui/` first
- **Don't install duplicate packages** - Check `package.json` dependencies
- Components are production-ready and accessible
- All components support className prop for custom styling
- Dark mode ready (via next-themes)

## Commands Quick Reference
```bash
npm run dev              # Start dev server
npm run build            # Build multi-file
npm run build:single     # Build single HTML
npm run preview          # Preview build
npm run lint             # Run ESLint
```

---
**For full documentation:** See README.md in project root
**Official Shadcn docs:** https://ui.shadcn.com
