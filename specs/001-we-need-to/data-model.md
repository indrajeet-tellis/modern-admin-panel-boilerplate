# Data Model: Modern Admin Panel Frontend Boilerplate

## Core Entities

### User Entity

**Purpose**: Represents salon staff and owners using the admin panel
**Fields**:

- `id`: string (unique identifier)
- `email`: string (authentication credential)
- `name`: string (display name)
- `role`: 'owner' | 'staff' | 'manager' (authorization level)
- `avatar?`: string (profile image URL)
- `createdAt`: Date
- `lastLogin?`: Date

**Validation Rules**:

- Email must be valid format and unique
- Name required, 2-50 characters
- Role must be one of specified values
- Avatar must be valid URL if provided

**State Transitions**:

- Draft → Active (after email verification)
- Active → Suspended (for policy violations)
- Active → Inactive (voluntary deactivation)

### Theme Configuration Entity

**Purpose**: User's personalized theme settings and preferences
**Fields**:

- `userId`: string (foreign key to User)
- `colorMode`: 'light' | 'dark' | 'system' (theme appearance)
- `skin`: 'default' | 'bordered' (visual style variant)
- `layout`: 'vertical' | 'collapsed' | 'horizontal' (navigation layout)
- `density`: 'compact' | 'wide' | 'comfortable' (spacing preference)
- `focusMode`: boolean (hide non-essential UI)
- `highContrast`: boolean (accessibility enhancement)
- `reducedMotion`: boolean (accessibility preference)
- `sidebarCollapsed`: boolean (navigation state)
- `updatedAt`: Date

**Validation Rules**:

- All enum fields must match specified values
- Boolean fields default to false
- userId must reference existing user
- UpdatedAt automatically set on changes

**Relationships**:

- Belongs to one User (one-to-one relationship)
- Persists in localStorage for quick access
- Syncs to backend when available

### Navigation Menu Entity

**Purpose**: Salon-specific menu structure and navigation state
**Fields**:

- `menuId`: string (unique menu identifier)
- `label`: string (display name)
- `route`: string (navigation path)
- `icon`: string (icon identifier)
- `badge?`: number (notification count)
- `children?`: NavigationMenu[] (submenu items)
- `permissions`: string[] (required permissions)
- `order`: number (display order)

**Validation Rules**:

- Label required, 1-30 characters
- Route must start with '/' and be valid path
- Icon must be valid icon identifier
- Badge must be positive integer if provided
- Order must be unique within parent level

**Default Menu Structure**:

```typescript
{
  dashboard: { label: 'Dashboard', route: '/dashboard', icon: 'home', order: 1 },
  calendar: { label: 'Calendar', route: '/calendar', icon: 'calendar', order: 2 },
  quickSale: { label: 'Quick Sale', route: '/quick-sale', icon: 'zap', order: 3 },
  clients: { label: 'Clients', route: '/clients', icon: 'users', order: 4 },
  staff: { label: 'Staff', route: '/staff', icon: 'user-check', order: 5 },
  services: { label: 'Services', route: '/services', icon: 'scissors', order: 6 },
  settings: { label: 'Settings', route: '/settings', icon: 'settings', order: 7 }
}
```

### Dashboard Widget Entity

**Purpose**: Configurable dashboard components showing business metrics
**Fields**:

- `widgetId`: string (unique widget identifier)
- `type`: 'chart' | 'metric' | 'table' | 'progress' (widget type)
- `title`: string (widget display title)
- `position`: { x: number, y: number, width: number, height: number } (grid layout)
- `dataSource`: string (API endpoint or data key)
- `configuration`: Record<string, any> (widget-specific config)
- `permissions`: string[] (visibility permissions)
- `refreshInterval?`: number (auto-refresh seconds)

**Validation Rules**:

- Title required, 1-50 characters
- Position coordinates must be positive integers
- DataSource must be valid endpoint or key
- RefreshInterval minimum 30 seconds if specified

**Widget Types Configuration**:

- Chart: chartType, colors, axes, legends
- Metric: value, unit, comparison, trend
- Table: columns, sorting, pagination
- Progress: current, target, unit, color

### UI Component State Entity

**Purpose**: Reusable interface elements with theme-aware states
**Fields**:

- `componentId`: string (component identifier)
- `variant`: string (style variant)
- `size`: 'sm' | 'md' | 'lg' | 'xl' (size variant)
- `state`: 'default' | 'hover' | 'active' | 'disabled' | 'loading' (interaction state)
- `themeTokens`: Record<string, string> (CSS custom property mappings)
- `ariaLabel?`: string (accessibility label)
- `testId?`: string (testing identifier)

**Validation Rules**:

- ComponentId required, kebab-case format
- Variant must be defined in component schema
- Size must be valid size value
- State must be valid interaction state
- ThemeTokens must reference valid CSS properties

**Component Categories**:

- Form: Input, Select, Checkbox, Radio, Button
- Layout: Card, Modal, Drawer, Sidebar, Header
- Data: Table, List, Chart, Badge, Tag
- Feedback: Alert, Toast, Progress, Spinner
- Navigation: Menu, Breadcrumb, Tabs, Pagination

## Relationships

### User ↔ Theme Configuration

- One-to-one relationship
- Theme config created on user registration
- Cascades delete when user is removed

### User ↔ Dashboard Widgets

- One-to-many relationship
- User can have multiple customized widgets
- Widgets inherit user permissions

### Navigation Menu ↔ User Role

- Many-to-many through permissions
- Menu items filtered by user role
- Dynamic menu generation based on permissions

### UI Components ↔ Theme Tokens

- Components reference theme tokens via CSS custom properties
- Theme changes automatically cascade to all components
- No direct coupling between components and specific theme values

## State Management Schema

### Global Theme Store

```typescript
interface ThemeStore {
  config: ThemeConfiguration
  tokens: Record<string, string>
  actions: {
    updateTheme: (updates: Partial<ThemeConfiguration>) => void
    resetTheme: () => void
    applyPreset: (preset: string) => void
  }
}
```

### Authentication Store

```typescript
interface AuthStore {
  user: User | null
  isLoading: boolean
  error: string | null
  actions: {
    login: (email: string, password: string) => Promise<void>
    logout: () => void
    updateProfile: (updates: Partial<User>) => Promise<void>
  }
}
```

### Navigation Store

```typescript
interface NavigationStore {
  currentPath: string
  menuItems: NavigationMenu[]
  sidebarCollapsed: boolean
  actions: {
    navigate: (path: string) => void
    toggleSidebar: () => void
    updateBadge: (menuId: string, count: number) => void
  }
}
```

## Data Persistence Strategy

### Local Storage

- Theme configuration for immediate loading
- Navigation state (sidebar collapsed)
- User preferences (language, timezone)
- Form drafts for improved UX

### Session Storage

- Current authentication state
- Temporary form data
- Page-specific UI state

### Future Backend Integration

- User profiles and authentication
- Dashboard widget configurations
- Business data and analytics
- Cross-device theme synchronization

## Validation Schemas (Zod)

### User Schema

```typescript
const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(2).max(50),
  role: z.enum(['owner', 'staff', 'manager']),
  avatar: z.string().url().optional(),
  createdAt: z.date(),
  lastLogin: z.date().optional(),
})
```

### Theme Configuration Schema

```typescript
const ThemeConfigSchema = z.object({
  userId: z.string().uuid(),
  colorMode: z.enum(['light', 'dark', 'system']),
  skin: z.enum(['default', 'bordered']),
  layout: z.enum(['vertical', 'collapsed', 'horizontal']),
  density: z.enum(['compact', 'wide', 'comfortable']),
  focusMode: z.boolean().default(false),
  highContrast: z.boolean().default(false),
  reducedMotion: z.boolean().default(false),
  sidebarCollapsed: z.boolean().default(false),
  updatedAt: z.date(),
})
```

### Navigation Menu Schema

```typescript
const NavigationMenuSchema = z.object({
  menuId: z.string(),
  label: z.string().min(1).max(30),
  route: z.string().startsWith('/'),
  icon: z.string(),
  badge: z.number().positive().optional(),
  children: z.array(z.lazy(() => NavigationMenuSchema)).optional(),
  permissions: z.array(z.string()),
  order: z.number().int().positive(),
})
```
