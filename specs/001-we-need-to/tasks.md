# Tasks: Modern Admin Panel Frontend Boilerplate

**Input**: Design documents from `/specs/001-we-need-to/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)

```
1. Load plan.md from feature directory
   → Tech stack: TypeScript 5.x, Next.js 15, Shadcn/UI, Tailwind CSS, Zustand
   → Structure: Frontend web application - essential boilerplate only
2. Load updated spec.md:
   → ESSENTIAL REQUIREMENTS: Auth pages, basic dashboard, sidebar nav, simple theme toggle
   → SCOPE LIMITATION: No complex charts, no advanced theming UI, placeholder pages only
3. Generate tasks by category: Setup, Theme Foundation, Auth System, Layout, Basic Pages
4. Apply task rules: Different files = [P] for parallel, keep tasks simple and focused
```

## Format: `[ID] [P?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions

- **Frontend structure**: `src/app/`, `src/components/`, `src/lib/`, `src/hooks/`, `src/stores/`
- **Tests**: `__tests__/`, `src/**/*.test.tsx`
- Paths assume Next.js 15 App Router structure

---

## Phase 3.1: Project Setup & Foundation

- [ ] **T001** Initialize Next.js 15 project with TypeScript and essential dependencies
  - Create package.json with Next.js 15, TypeScript 5.x, Tailwind CSS, Shadcn/UI
  - Configure tsconfig.json, next.config.js, tailwind.config.js
  - Create folder structure: `src/app/`, `src/components/`, `src/lib/`, `src/hooks/`, `src/stores/`

- [ ] **T002** [P] Install and configure Shadcn/UI with default theme integration
  - Run `npx shadcn-ui@latest init`
  - Configure components.json to auto-inherit theme styling
  - Install essential components: Button, Input, Card
  - Ensure components.json points to theme-aware CSS variables

- [ ] **T003** [P] Setup development tooling
  - Configure ESLint with Next.js rules
  - Setup Prettier for code formatting
  - Add basic scripts: dev, build, lint, type-check
  - Create .gitignore and environment files

---

## Phase 3.2: Default Theme System (Critical Path)

- [ ] **T004** Create default theme system with light/dark presets
  - Create `src/lib/theme-config.ts` with default light/dark theme presets
  - Create `src/styles/globals.css` with CSS custom properties for both themes
  - Configure Tailwind to use CSS custom properties (--color-primary, --color-background, etc.)
  - Ensure all default values are set for future Shadcn components

- [ ] **T005** [P] Implement simple theme store with Zustand
  - Create `src/stores/theme-store.ts` with light/dark mode state
  - Implement toggleTheme action and localStorage persistence
  - Create `src/hooks/use-theme.ts` hook for theme consumption
  - Add theme initialization on app startup

- [ ] **T006** [P] Create theme provider and apply theme classes
  - Create `src/providers/theme-provider.tsx` to wrap the app
  - Implement theme class application to document element
  - Add theme initialization from localStorage or system preference
  - Ensure smooth theme transitions

---

## Phase 3.3: Authentication Pages

- [ ] **T007** [P] Create authentication page layouts
  - Create `src/app/auth/login/page.tsx` with centered form layout
  - Create `src/app/auth/signup/page.tsx` with registration form
  - Create `src/app/auth/forgot-password/page.tsx` with reset form
  - All pages use default theme styling and responsive design

- [ ] **T008** [P] Build authentication form components
  - Create `src/components/auth/login-form.tsx` using Shadcn Button and Input
  - Create `src/components/auth/signup-form.tsx` with validation states
  - Create `src/components/auth/forgot-password-form.tsx` with email input
  - Forms automatically inherit theme styling without additional config

- [ ] **T009** [P] Add basic form validation with Zod
  - Create `src/lib/validations/auth.ts` with login/signup schemas
  - Add form validation to authentication components
  - Implement basic error handling and loading states
  - No complex state management - just local form state

---

## Phase 3.4: Layout System & Navigation

- [ ] **T010** Create responsive sidebar navigation component
  - Create `src/components/layout/sidebar.tsx` with theme-aware styling
  - Add menu items: Dashboard (active), Calendar, Quick Sale, Clients, Staff, Services, Settings (placeholders)
  - Implement basic expand/collapse functionality
  - Use Shadcn components that auto-inherit theme

- [ ] **T011** [P] Build simple top navigation header
  - Create `src/components/layout/header.tsx` with user profile section
  - Add basic breadcrumb or page title display
  - Include simple user avatar placeholder and logout button
  - Responsive design with mobile hamburger menu hook for sidebar

- [ ] **T012** [P] Create main layout wrapper
  - Create `src/components/layout/main-layout.tsx` combining header and sidebar
  - Implement responsive layout with proper spacing
  - Add ARIA landmarks for accessibility
  - Handle sidebar collapse state management

---

## Phase 3.5: Simple Theme Toggle & Dashboard

- [ ] **T013** [P] Create floating theme toggle button
  - Create `src/components/theme/theme-toggle.tsx` with simple light/dark switch
  - Position as floating button in bottom-right corner
  - Use Shadcn Button component with icon (sun/moon)
  - Connect to theme store toggle action - no complex UI

- [ ] **T014** Build basic dashboard page with placeholder content
  - Create `src/app/dashboard/page.tsx` with welcome message and basic cards
  - Add 2-3 placeholder cards using Shadcn Card component
  - Include simple stats placeholders (no charts - just numbers)
  - Ensure all components inherit theme automatically
  - Add proper page metadata and title

- [ ] **T015** [P] Create root layout and routing
  - Create `src/app/layout.tsx` with theme provider and global styles
  - Configure proper font loading and metadata
  - Add redirect logic from root to /dashboard or /auth/login
  - Ensure theme persistence across page navigation

---

## Phase 3.6: Essential Testing & Polish

- [ ] **T016** [P] Add basic component tests
  - Create `__tests__/components/theme-toggle.test.tsx` for theme switching
  - Create `__tests__/components/auth-forms.test.tsx` for form validation
  - Test theme persistence and auto-inheritance of Shadcn components
  - Use React Testing Library with simple test cases

- [ ] **T017** [P] Create integration test for basic user flow
  - Create `__tests__/integration/basic-flow.test.tsx`
  - Test: visit login → navigate to dashboard → toggle theme → check persistence
  - Verify sidebar navigation and responsive behavior
  - Ensure all components maintain theme consistency

- [ ] **T018** [P] Final polish and documentation
  - Update README.md with setup instructions and theme system overview
  - Add basic TypeScript types for theme and navigation
  - Verify all Shadcn components auto-inherit theme without configuration
  - Clean up unused imports and add basic performance optimization

---

## Dependencies

### Critical Path (Must complete in order):

1. **Setup** (T001-T003) → **Theme Foundation** (T004-T006) → **All Other Components**
2. **Theme System** (T004-T006) is critical path - blocks all UI components
3. **Layout Components** (T010-T012) → **Dashboard Page** (T014-T015)
4. **Core Implementation** (T001-T015) → **Testing & Polish** (T016-T018)

### Parallel Execution Blocks:

- **Block 1**: T002, T003 (Setup tools)
- **Block 2**: T005, T006 (Theme store and provider after T004)
- **Block 3**: T007, T008, T009 (Auth pages and forms)
- **Block 4**: T010, T011, T012 (Layout components)
- **Block 5**: T013, T015 (Theme toggle and routing)
- **Block 6**: T016, T017, T018 (Testing and polish)

---

## Parallel Execution Examples

### Initial Setup (After T001):

```bash
# Launch T002-T003 together:
Task: "Install and configure Shadcn/UI with theme integration"
Task: "Setup development tooling and scripts"
```

### Auth System (After theme foundation):

```bash
# Launch T007-T009 together:
Task: "Create authentication page layouts in src/app/auth/"
Task: "Build authentication form components in src/components/auth/"
Task: "Add basic form validation with Zod schemas"
```

### Layout System (After theme foundation):

```bash
# Launch T010-T012 together:
Task: "Create sidebar navigation in src/components/layout/sidebar.tsx"
Task: "Build top navigation header in src/components/layout/header.tsx"
Task: "Create main layout wrapper in src/components/layout/main-layout.tsx"
```

---

## Simple PR Strategy

### Recommended Small PRs:

- **PR #1**: Project Setup & Theme Foundation (T001-T006)
- **PR #2**: Authentication System (T007-T009)
- **PR #3**: Layout & Navigation (T010-T012)
- **PR #4**: Dashboard & Theme Toggle (T013-T015)
- **PR #5**: Testing & Polish (T016-T018)

### Alternative 3-PR Strategy:

- **PR #1**: Foundation & Theme System (T001-T006)
- **PR #2**: Auth, Layout & Dashboard (T007-T015)
- **PR #3**: Testing & Documentation (T016-T018)

---

## Key Simplifications

### What's Included (Essential Boilerplate):

✅ Next.js 15 + TypeScript setup
✅ Default theme system (light/dark) with CSS custom properties
✅ Shadcn/UI auto-theme inheritance
✅ Basic auth pages (login, signup, forgot password)
✅ Simple dashboard with placeholder content
✅ Responsive sidebar navigation with menu placeholders
✅ Floating theme toggle button
✅ Basic testing and documentation

### What's Excluded (Will be added later):

❌ Complex charts or analytics
❌ Advanced theme customization UI
❌ Additional pages beyond auth and dashboard
❌ Complex state management beyond theme
❌ API integration (future enhancement)
❌ Advanced authentication logic
❌ Complex form workflows

---

## Validation Checklist

### Essential Requirements Met:

- [x] Default theme system with light/dark presets
- [x] Simple floating toggle for theme switching
- [x] Future Shadcn components auto-inherit theme styling
- [x] Authentication pages (login, signup, forgot password)
- [x] Basic dashboard page with theme-aware layout
- [x] Sidebar navigation with menu placeholders
- [x] Simple top navigation bar

### Task Quality:

- [x] Each task is focused and specific
- [x] File paths are clearly defined
- [x] Dependencies are minimal and clear
- [x] Parallel tasks are truly independent
- [x] No complex features that exceed boilerplate scope
- [x] Theme system ensures future Shadcn components work automatically

---

## Notes

- **Theme System is Critical**: T004-T006 must complete first for all UI components to work
- **Keep It Simple**: This is a boilerplate foundation, not a complete admin panel
- **Future-Ready**: Theme system designed so new Shadcn components auto-inherit styling
- **No Complex Logic**: Focus on structure and visual consistency, not business logic
- **Placeholder Pages**: Only Dashboard is implemented; others are navigation placeholders
- **Mobile-First**: All components use responsive design patterns
- **Performance**: Target <240ms theme switching, basic performance optimizations
