# Modern Admin Panel Boilerplate

A production-ready admin panel boilerplate built with Next.js 15, featuring a comprehensive salon theme system, authentication pages, responsive dashboard layout, and automated theme inheritance for all Shadcn/UI components.

## ✨ Key Features

- **🎨 Auto-Theme Inheritance**: All Shadcn components automatically inherit salon theme styling without additional configuration
- **🚀 Modern Tech Stack**: Next.js 15 App Router, React 18, TypeScript 5.x
- **🎭 Complete Theme System**: Light/dark mode with <240ms switching, CSS custom properties
- **🔐 Authentication Pages**: Login, signup, forgot password with Zod validation
- **📱 Responsive Layout**: Collapsible sidebar, breadcrumb navigation, mobile-first design
- **♿ Accessibility**: ARIA landmarks, high contrast mode, reduced motion support
- **🧪 Testing Ready**: Jest + React Testing Library with component and integration tests
- **🛠️ Developer Experience**: ESLint, Prettier, TypeScript strict mode

## 🎨 Theme System

The boilerplate includes a comprehensive theme system based on salon design tokens:

- **Color Modes**: Light, Dark, and System preference
- **Skins**: Default and Bordered variants
- **Density**: Compact, Comfortable, and Wide spacing
- **Accessibility**: High contrast and reduced motion options
- **CSS Custom Properties**: Runtime theme switching with <240ms performance

### Theme Colors

```css
--color-primary: #6C5CE7 (Purple)
--color-accent: #FF7BAC (Pink)
--color-success: #22C55E (Green)
--color-warning: #F59E0B (Orange)
--color-error: #EF4444 (Red)
```

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd admin-panel-boilerplate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## 📱 Pages & Routes

### Authentication Pages
- `/login` - User login with email/password validation
- `/signup` - User registration with confirmation
- `/forgot-password` - Password reset request

### Dashboard Pages
- `/dashboard` - Main dashboard with stats and activity
- `/dashboard/users` - User management table
- `/dashboard/settings` - Theme and profile settings

## 🎯 Theme Configuration

The theme system is powered by Zustand store with persistence:

```typescript
import { useThemeStore } from '@/lib/theme-store'

const { 
  config, 
  setColorMode, 
  setSkin, 
  setDensity, 
  toggleSidebar 
} = useThemeStore()
```

### Theme Tokens

All design tokens are defined in `src/lib/theme-config.ts`:

- **Colors**: Primary, accent, success, warning, error
- **Spacing**: 4px base scale (4, 8, 16, 24, 32, 48px)
- **Typography**: Inter font family with 14px base size
- **Layout**: Sidebar (280px), collapsed (64px), header (64px)
- **Radius**: 8px border radius for consistency

## 🧩 Components

### Layout Components
- `DashboardLayout` - Main layout wrapper with sidebar and header
- `Sidebar` - Collapsible navigation with theme-aware styling
- `Header` - Top navigation with theme toggle and user menu

### UI Components (Shadcn/UI)
- `Button` - Various variants with salon theme integration
- `Card` - Content containers with theme-aware borders
- `Input` - Form inputs with validation styling
- `Form` - Form components with Zod validation

## 🎨 Styling

The project uses a hybrid approach:

1. **CSS Custom Properties** - For runtime theme switching
2. **Tailwind Classes** - For utility-first styling
3. **Salon Theme Tokens** - For design system consistency

### Custom Tailwind Classes

```css
bg-salon-primary     /* Primary theme color */
bg-salon-surface     /* Surface background */
text-salon-text      /* Primary text color */
rounded-salon        /* Theme border radius */
w-sidebar           /* Sidebar width */
ml-sidebar-collapsed /* Collapsed sidebar margin */
```

## 🔧 Customization

### Adding New Theme Colors

1. Update `salonThemeTokens` in `src/lib/theme-config.ts`
2. Add CSS custom properties in `src/styles/globals.css`
3. Extend Tailwind config in `tailwind.config.js`

### Creating New Pages

1. Create page component in `src/app/[route]/page.tsx`
2. Wrap with `DashboardLayout` for dashboard pages
3. Add navigation link in `src/components/layout/sidebar.tsx`

### Custom Components

All components should use the salon theme tokens:

```tsx
<div className="bg-salon-surface text-salon-text p-4 rounded-salon">
  <h2 className="text-salon-primary">Themed Component</h2>
</div>
```

## 🚀 Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Test the build**
   ```bash
   npm run start
   ```

3. **Deploy to your platform**
   - Vercel: Connect repository for automatic deployment
   - Netlify: Upload `out` folder (if using static export)
   - Docker: Use provided Dockerfile

## 📋 TODO / Future Enhancements

- [ ] Backend API integration
- [ ] User authentication system
- [ ] Database integration
- [ ] Role-based permissions
- [ ] Email notifications
- [ ] Data visualization charts
- [ ] File upload components
- [ ] Advanced form components
- [ ] Mobile app version
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Shadcn/UI](https://ui.shadcn.com/) - UI component library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Zod](https://github.com/colinhacks/zod) - Schema validation
- [React Hook Form](https://react-hook-form.com/) - Form handling