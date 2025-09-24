# Quickstart: Modern Admin Panel Frontend Boilerplate

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+)
- Basic knowledge of React and TypeScript

## Quick Start

### 1. Installation

```bash
# Install dependencies
npm install

# Install Shadcn/UI components
npx shadcn-ui@latest init
```

### 2. Development Server

```bash
# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### 3. Verify Installation

Navigate to the following pages to ensure everything works:

- **Login**: `http://localhost:3000/auth/login`
- **Dashboard**: `http://localhost:3000/dashboard`
- **Theme Settings**: Click the floating theme toggle button

## User Acceptance Testing

### Story 1: First Login Experience

**Given** a new salon owner accesses the system  
**When** they navigate to `/auth/login` and enter valid credentials  
**Then** they should see:

- [ ] Clean, professional login form with consistent theming
- [ ] Successful redirect to dashboard after authentication
- [ ] Sidebar navigation with salon-specific menu items
- [ ] Floating theme toggle button in bottom-right corner

**Test Steps**:

1. Open `http://localhost:3000/auth/login`
2. Enter test credentials (email: `owner@salon.com`, password: `password123`)
3. Click login button
4. Verify redirect to dashboard
5. Check all navigation menu items are visible

### Story 2: Theme Switching

**Given** a staff member is using the system  
**When** they click the floating theme toggle  
**Then** the interface should:

- [ ] Switch between light and dark modes instantly (<240ms)
- [ ] Maintain current work without data loss
- [ ] Update all components consistently
- [ ] Persist preference in localStorage

**Test Steps**:

1. Navigate to any page in the application
2. Click the floating theme toggle button (bottom-right)
3. Verify instant theme switching
4. Check localStorage for saved preference
5. Refresh page and confirm theme persists

### Story 3: Dashboard Analytics

**Given** a salon manager needs to check business metrics  
**When** they access the dashboard  
**Then** they should see:

- [ ] Charts and analytics with consistent visual styling
- [ ] Key performance indicators (KPIs)
- [ ] Responsive layout on different screen sizes
- [ ] Theme-consistent colors and typography

**Test Steps**:

1. Navigate to `/dashboard`
2. Verify charts render correctly
3. Check KPI widgets display data
4. Test responsive behavior (resize browser)
5. Switch themes and verify consistent styling

### Story 4: Theme Customization

**Given** a user wants to customize their interface  
**When** they access theme settings via the floating button  
**Then** they can:

- [ ] Select color mode (light/dark/system)
- [ ] Choose skin style (default/bordered)
- [ ] Adjust layout density (compact/wide/comfortable)
- [ ] Toggle sidebar behavior (vertical/collapsed/horizontal)
- [ ] See changes applied immediately

**Test Steps**:

1. Click floating theme toggle to open settings
2. Test each color mode option
3. Try different skin styles
4. Adjust density settings
5. Change layout options
6. Verify immediate visual feedback

### Story 5: Accessibility Features

**Given** users with accessibility needs  
**When** they interact with the system  
**Then** it should support:

- [ ] Keyboard navigation for all interactive elements
- [ ] Screen reader compatibility with ARIA labels
- [ ] High contrast mode toggle
- [ ] Reduced motion preferences
- [ ] Focus indicators visible on all controls

**Test Steps**:

1. Navigate using only keyboard (Tab, Enter, Arrow keys)
2. Test with screen reader (if available)
3. Enable high contrast mode in theme settings
4. Toggle reduced motion preference
5. Verify focus indicators are visible

## Performance Validation

### Core Metrics

Run these tests to ensure performance targets:

```bash
# Run lighthouse audit
npm run lighthouse

# Expected targets:
# - First Contentful Paint: <1.5s
# - Largest Contentful Paint: <2.5s
# - Theme switching: <240ms
```

### Bundle Size Check

```bash
# Analyze bundle size
npm run analyze

# Expected targets:
# - Initial bundle: <500KB
# - Theme-related code: <50KB
```

## Component Testing

### Theme System Integration

```bash
# Test theme token integration
npm run test:theme

# Verify:
# - Design tokens load correctly
# - CSS custom properties update
# - Component theme inheritance works
```

### UI Component Consistency

```bash
# Test component theme adaptation
npm run test:components

# Verify:
# - All components respond to theme changes
# - Accessibility attributes are present
# - Proper TypeScript types are enforced
```

## Common Issues & Troubleshooting

### Theme Not Switching

**Problem**: Theme toggle doesn't change appearance  
**Solution**:

1. Check browser console for errors
2. Verify CSS custom properties are loaded
3. Ensure JavaScript is enabled
4. Clear localStorage and try again

### Layout Issues on Mobile

**Problem**: Components don't display correctly on mobile  
**Solution**:

1. Check responsive breakpoints in Tailwind config
2. Verify viewport meta tag is present
3. Test on actual mobile devices, not just browser resize

### Performance Issues

**Problem**: Slow theme switching or page loads  
**Solution**:

1. Run `npm run analyze` to check bundle size
2. Check for unnecessary re-renders in React DevTools
3. Verify CSS custom properties aren't causing reflows

## Development Workflow

### Daily Development

1. **Start development server**: `npm run dev`
2. **Run tests continuously**: `npm run test:watch`
3. **Check TypeScript**: `npm run type-check`
4. **Format code**: `npm run format`

### Before Committing

```bash
# Run full validation
npm run validate

# This runs:
# - TypeScript type checking
# - ESLint code quality
# - Jest unit tests
# - Accessibility tests
```

### Adding New Components

1. Create component in `src/components/`
2. Add Storybook story for visual testing
3. Include accessibility tests
4. Verify theme integration works
5. Add to component library documentation

## Next Steps

After verifying the quickstart:

1. **Customize theme tokens** in `tailwind.config.js`
2. **Add business-specific features** to dashboard
3. **Integrate with backend API** using TanStack Query
4. **Extend component library** with salon-specific components
5. **Configure deployment pipeline** for production

## Support

- **Documentation**: See `/docs` folder for detailed guides
- **Component Library**: Visit Storybook at `http://localhost:6006`
- **Type Definitions**: Check `src/types/` for TypeScript interfaces
- **Theme Guide**: Reference `modern_salon_saas_dashboard_theme_guide_spec.md`

## Success Criteria Checklist

Complete this checklist to verify successful setup:

**Installation & Setup**:

- [ ] Dependencies installed without errors
- [ ] Development server starts successfully
- [ ] All pages render without console errors
- [ ] TypeScript compilation passes

**Core Functionality**:

- [ ] Authentication flow works (login/signup/forgot password)
- [ ] Dashboard displays with charts and KPIs
- [ ] Sidebar navigation functions correctly
- [ ] All theme options work as expected

**Theme System**:

- [ ] Light/dark mode switching works instantly
- [ ] All component variants (default/bordered) display correctly
- [ ] Layout options (vertical/collapsed/horizontal) function
- [ ] Density settings (compact/wide/comfortable) apply properly
- [ ] Theme preferences persist across sessions

**Accessibility**:

- [ ] All interactive elements accessible via keyboard
- [ ] Focus indicators visible and consistent
- [ ] High contrast mode improves readability
- [ ] Reduced motion preference is respected
- [ ] ARIA labels present on complex components

**Performance**:

- [ ] Initial page load under 3 seconds
- [ ] Theme switching under 240ms
- [ ] No layout shifts during theme changes
- [ ] Bundle size under 500KB for initial load

**Responsive Design**:

- [ ] Mobile layout (320px-768px) functions properly
- [ ] Tablet layout (768px-1024px) displays correctly
- [ ] Desktop layout (1024px+) utilizes space well
- [ ] All breakpoints handle theme switching

**Testing**:

- [ ] Unit tests pass for theme system
- [ ] Component tests verify theme integration
- [ ] Accessibility tests meet WCAG AA standards
- [ ] Performance tests meet target metrics
