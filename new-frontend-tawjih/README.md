# Tawjih Frontend - React + TypeScript Application

## 🎯 Overview

This is the modern frontend application for the Tawjih student management platform, built with React 18, TypeScript, and Vite for optimal performance and developer experience.

## ✨ Key Features

### **Multi-Step Registration System**
- **Step 1**: Personal Information (bilingual forms)
- **Step 2**: Parent/Guardian Information
- **Step 3**: Tutor Information
- **Step 4**: Academic Background (Baccalaureate)
- **Step 5**: Supplementary Information (Languages, Interests)
- **Step 6**: Final Review and Completion

### **State Management & Data Persistence**
- **Redux Toolkit** for centralized state management
- **Form pre-filling** for returning users
- **Auto-save functionality** to prevent data loss
- **Real-time validation** with React Hook Form

### **User Interface & Experience**
- **Responsive design** with Tailwind CSS
- **Dark/Light mode** support
- **Bilingual interface** (French/Arabic)
- **Accessible components** following WCAG guidelines
- **Loading states** and error handling

## 🛠️ Tech Stack

- **React 18.3.1** - Modern React with concurrent features
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **Redux Toolkit** - Predictable state container
- **React Router 7** - Client-side routing
- **React Hook Form** - Performant forms with easy validation
- **Tailwind CSS** - Utility-first CSS framework
- **i18next** - Internationalization framework
- **Axios** - HTTP client for API communication
- **Lucide React** - Beautiful & consistent icons

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.x
- npm or yarn package manager

### Installation

```bash
# Clone the repository (if not already done)
git clone https://github.com/Martinien-dot/tawjih-complete.git
cd tawjih-complete/new-frontend-tawjih

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Environment Configuration

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://localhost:8000
VITE_API_VERSION=v1

# Application Settings
VITE_APP_NAME=Tawjih
VITE_APP_VERSION=1.0.0

# Development Settings
VITE_DEBUG=true
VITE_MOCK_API=false
```

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── auth/               # Authentication components
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── ProtectedRoute.tsx
│   ├── inscription/        # Registration flow components
│   │   ├── PersonalInfoStep.tsx
│   │   ├── ParentInfoStep.tsx
│   │   ├── TuteurInfoStep.tsx
│   │   ├── BaccalaureatStep.tsx
│   │   ├── SupplementaryStep.tsx
│   │   ├── useInscriptionForm.ts
│   │   └── ValidationUtils.ts
│   ├── layout/             # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   └── ui/                 # Generic UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── LoadingSpinner.tsx
├── pages/                  # Route-based page components
│   ├── auth/              # Authentication pages
│   ├── student/           # Student dashboard pages
│   ├── admin/             # Admin panel pages
│   ├── employee/          # Employee pages
│   └── secretaire/        # Secretary pages
├── store/                 # Redux store configuration
│   ├── slices/           # Redux Toolkit slices
│   │   ├── authSlice.ts
│   │   ├── inscriptionSlice.ts
│   │   ├── etudiantSlice.ts
│   │   └── ...
│   ├── hooks.ts          # Typed Redux hooks
│   └── index.ts          # Store configuration
├── services/             # API service layer
│   ├── api.ts           # Axios configuration
│   ├── authApi.ts       # Authentication API
│   ├── inscriptionApi.ts # Registration API
│   └── ...
├── models/              # TypeScript interfaces
│   ├── Etudiant.ts     # Student models
│   ├── User.ts         # User models
│   └── ...
├── router/             # React Router configuration
│   ├── AppRouter.tsx   # Main router component
│   └── ProtectedRoute.tsx
├── i18n/               # Internationalization
│   ├── index.ts        # i18n configuration
│   ├── en.json         # English translations
│   ├── fr.json         # French translations
│   └── ar.json         # Arabic translations
├── utils/              # Utility functions
│   ├── validation.ts   # Form validation helpers
│   ├── formatters.ts   # Data formatting utilities
│   └── constants.ts    # Application constants
├── App.tsx             # Root application component
└── main.tsx            # Application entry point
```

## 🎨 Styling & Theming

### Tailwind CSS Configuration

The project uses Tailwind CSS with custom configuration:

```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        // Custom color palette
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Noto Sans Arabic', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server with HMR
npm run dev:host     # Start dev server accessible from network

# Building
npm run build        # Build for production
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors automatically
npm run format       # Format code with Prettier

# Type Checking
npm run type-check   # Run TypeScript compiler check
```

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1024px+)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

Key responsive features:
- Adaptive navigation menu
- Touch-friendly form inputs
- Optimized image loading
- Accessible mobile interactions

## 🌍 Internationalization (i18n)

The application supports multiple languages with RTL (Right-to-Left) support:

### Supported Languages
- **French (fr)** - Primary language
- **Arabic (ar)** - RTL support enabled
- **English (en)** - Available for international users

### Usage Example

```typescript
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t, i18n } = useTranslation();
  
  return (
    <div>
      <h1>{t('welcome.title')}</h1>
      <button onClick={() => i18n.changeLanguage('ar')}>
        العربية
      </button>
    </div>
  );
}
```

## 🔒 Authentication & Authorization

### Authentication Flow
1. User logs in with credentials
2. Backend returns JWT token via Laravel Sanctum
3. Token stored in HTTP-only cookies
4. Automatic token refresh on expiration

### Protected Routes
```typescript
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute requiredRole="student">
      <StudentDashboard />
    </ProtectedRoute>
  } 
/>
```

## 📊 State Management with Redux Toolkit

### Store Structure
```typescript
// store/index.ts
export const store = configureStore({
  reducer: {
    auth: authSlice,
    inscription: inscriptionSlice,
    etudiant: etudiantSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});
```

### Usage in Components
```typescript
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchEtudiantData } from '../store/slices/inscriptionSlice';

function StudentProfile() {
  const dispatch = useAppDispatch();
  const { personalInfo, loading } = useAppSelector(state => state.inscription);

  useEffect(() => {
    dispatch(fetchEtudiantData(userId));
  }, [dispatch, userId]);

  return (
    <div>
      {loading ? <LoadingSpinner /> : <ProfileForm data={personalInfo} />}
    </div>
  );
}
```

## 🧪 Testing

### Testing Stack
- **Vitest** - Fast unit test runner
- **React Testing Library** - Testing utilities for React
- **MSW** - Mock service worker for API mocking

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📈 Performance Optimization

### Code Splitting
- Route-based code splitting with React.lazy()
- Component-level lazy loading for heavy components
- Dynamic imports for third-party libraries

### Bundle Optimization
- Tree shaking with Vite
- Asset optimization and compression
- Progressive loading strategies

### Performance Monitoring
```typescript
// utils/performance.ts
export const measurePerformance = (name: string, fn: () => void) => {
  const start = performance.now();
  fn();
  const end = performance.now();
  console.log(`${name} took ${end - start} milliseconds`);
};
```

## 🚀 Deployment

### Production Build

```bash
# Create production build
npm run build

# Test production build locally
npm run preview
```

### Environment Variables for Production

```env
VITE_API_URL=https://api.tawjih.ma
VITE_APP_NAME=Tawjih
VITE_DEBUG=false
```

### Deployment Platforms
- **Vercel** - Recommended for easy deployment
- **Netlify** - Alternative with good CI/CD
- **Traditional hosting** - Upload `dist/` folder

## 🔧 Development Guidelines

### Code Style
- Use TypeScript strict mode
- Follow ESLint and Prettier configurations
- Write meaningful component and function names
- Add JSDoc comments for complex functions

### Component Structure
```typescript
// components/MyComponent.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';

interface MyComponentProps {
  title: string;
  onSubmit: (data: FormData) => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, onSubmit }) => {
  const { t } = useTranslation();

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {/* Component content */}
    </div>
  );
};

export default MyComponent;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Run tests: `npm run test`
5. Commit changes: `git commit -m 'Add amazing feature'`
6. Push to branch: `git push origin feature/amazing-feature`
7. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For frontend-specific issues:
- Check the console for error messages
- Verify API connection settings
- Review component props and state
- Check browser compatibility

---

**Happy coding! 🚀**
