# Tawjih - Student Management and Course Selection Platform

## Overview

Tawjih is a comprehensive web platform designed to help students manage their academic journey and course selections. The platform consists of two main components:
- A modern React + TypeScript frontend (`new-frontend-tawjih`)
- A Laravel 12 backend API (`tawjih-backend-laravel`)

## 🚀 Features

### **Student Management System**
- **Multi-step Registration Process**
  - Personal information with bi-lingual support (French/Arabic)
  - Parent and guardian information management
  - Academic background and transcript tracking
  - Document uploads (CIN, photos, academic certificates)
  - Form pre-filling for returning users

- **User Authentication & Authorization**
  - Role-based access control (Student, Admin, Employee, Secretary)
  - Secure JWT-based authentication via Laravel Sanctum
  - Session management and automatic data recovery

- **Academic Tools**
  - Course catalog browsing and filtering
  - University application submission and tracking
  - Subscription and payment management
  - Academic counselor assignment system

- **Administrative Dashboard**
  - Student application processing and approval workflows
  - Document verification and status tracking
  - University and course management
  - Analytics and reporting tools
  - Bulk operations for administrative tasks

## 🛠️ Tech Stack

### Frontend (`new-frontend-tawjih`)
- **React 18.3.1** with TypeScript for type safety
- **Vite** for fast development and building
- **Redux Toolkit** for centralized state management
- **React Router 7** for client-side routing
- **React Hook Form** with Yup validation
- **Tailwind CSS** for responsive styling
- **i18next** for internationalization (French/Arabic)
- **Lucide React** for consistent iconography
- **Axios** for API communication

### Backend (`tawjih-backend-laravel`)
- **Laravel 12.0** with PHP 8.2+
- **Laravel Sanctum** for API authentication
- **MySQL** database with Eloquent ORM
- **RESTful API** architecture
- **File upload handling** for documents
- **CORS configuration** for cross-origin requests
- **Database migrations and seeders**

## 📋 Prerequisites

- **Node.js** >= 18.x
- **PHP** >= 8.2
- **Composer** >= 2.x
- **MySQL** >= 8.0
- **Git** for version control

## ⚡ Quick Start

### 1. Backend Setup

```bash
# Clone the repository
git clone https://github.com/Martinien-dot/tawjih-complete.git
cd tawjih-complete/tawjih-backend-laravel

# Install PHP dependencies
composer install

# Copy and configure environment
cp .env.example .env
# Edit .env with your database credentials

# Generate application key
php artisan key:generate

# Run migrations and seed data
php artisan migrate --seed

# Start the development server
php artisan serve
# Backend will be available at http://localhost:8000
```

### 2. Frontend Setup

```bash
# Navigate to the frontend directory
cd ../new-frontend-tawjih

# Install Node.js dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env file (see configuration below)

# Start the development server
npm run dev
# Frontend will be available at http://localhost:5173
```

## ⚙️ Environment Configuration

### Backend (.env)
```env
APP_NAME=Tawjih
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tawjih_db
DB_USERNAME=your_username
DB_PASSWORD=your_password

# Sanctum Configuration
SANCTUM_STATEFUL_DOMAINS=localhost:5173,127.0.0.1:5173
SESSION_DRIVER=database
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=Tawjih
VITE_DEBUG=true
```

## 📁 Project Structure

### Frontend Structure (`new-frontend-tawjih/`)
```
new-frontend-tawjih/
├── public/                    # Static assets
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── auth/            # Authentication components
│   │   ├── inscription/     # Multi-step registration forms
│   │   ├── layout/          # Layout and navigation components
│   │   └── ui/              # Generic UI components
│   ├── pages/               # Route-based page components
│   │   ├── auth/           # Login, register pages
│   │   ├── student/        # Student dashboard and features
│   │   ├── admin/          # Admin panel pages
│   │   ├── employee/       # Employee management pages
│   │   └── secretaire/     # Secretary workflow pages
│   ├── store/              # Redux store configuration
│   │   ├── slices/         # Redux Toolkit slices
│   │   └── hooks.ts        # Typed Redux hooks
│   ├── services/           # API service layer
│   ├── models/             # TypeScript interfaces
│   ├── router/             # React Router configuration
│   ├── i18n/               # Internationalization files
│   └── utils/              # Utility functions
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

### Backend Structure (`tawjih-backend-laravel/`)
```
tawjih-backend-laravel/
├── app/
│   ├── Http/
│   │   ├── Controllers/     # API Controllers
│   │   │   ├── AuthController.php
│   │   │   ├── EtudiantController.php
│   │   │   ├── UniversiteController.php
│   │   │   └── ... (other controllers)
│   │   └── Middleware/      # Custom middleware
│   ├── Models/             # Eloquent models
│   │   ├── User.php
│   │   ├── Etudiant.php
│   │   ├── Universite.php
│   │   └── ... (other models)
│   └── Policies/           # Authorization policies
├── database/
│   ├── migrations/         # Database schema migrations
│   └── seeders/           # Database seeders
├── routes/
│   ├── api.php            # API routes
│   └── web.php            # Web routes
├── config/
│   ├── cors.php           # CORS configuration
│   ├── sanctum.php        # Sanctum authentication config
│   └── ... (other config files)
└── composer.json          # PHP dependencies
```

## 🔧 Development Scripts

### Frontend Commands
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

### Backend Commands
```bash
php artisan serve              # Start development server
php artisan migrate           # Run database migrations
php artisan migrate:fresh --seed  # Fresh migration with seeding
php artisan make:controller   # Generate controller
php artisan make:model       # Generate model
php artisan make:migration   # Generate migration
```

## 🌐 API Endpoints

### Authentication
- `POST /api/v1/register` - User registration
- `POST /api/v1/login` - User login
- `POST /api/v1/logout` - User logout
- `GET /api/v1/user` - Get authenticated user

### Student Management
- `GET /api/v1/etudiants` - List students
- `POST /api/v1/etudiants` - Create student record
- `GET /api/v1/etudiants/{id}` - Get student details
- `PUT /api/v1/etudiants/{id}` - Update student
- `GET /api/v1/user/etudiants/{userId}` - Get student by user ID

### Universities & Courses
- `GET /api/v1/universites` - List universities
- `GET /api/v1/branches` - List academic branches
- `GET /api/v1/options` - Get course options

### Administrative
- `GET /api/v1/candidatures` - List applications
- `POST /api/v1/candidatures` - Submit application
- `GET /api/v1/abonnements` - List subscriptions

## 🚀 Deployment

### Production Build

#### Frontend
```bash
# Build the application
npm run build

# Preview the build locally
npm run preview

# Deploy the dist/ folder to your web server
```

#### Backend
```bash
# Install production dependencies
composer install --optimize-autoloader --no-dev

# Generate optimized autoload files
composer dump-autoload --optimize

# Cache configuration for better performance
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Run migrations in production
php artisan migrate --force
```

## 🔒 Security Features

- **CSRF Protection** via Laravel Sanctum
- **SQL Injection Prevention** through Eloquent ORM
- **XSS Protection** with input validation and sanitization
- **File Upload Security** with type and size validation
- **Rate Limiting** on API endpoints
- **CORS Configuration** for secure cross-origin requests

## 🌍 Internationalization

The application supports multiple languages:
- **French (fr)** - Primary language
- **Arabic (ar)** - Secondary language with RTL support

Translation files are located in `src/i18n/` directory.

## 🤝 Contributing

1. **Fork** the repository
2. **Create** your feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow TypeScript best practices for frontend
- Use PSR-12 coding standards for PHP backend
- Write meaningful commit messages
- Add tests for new features
- Update documentation when needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Contact

For support, please contact:
- **Email**: [your-email@example.com](mailto:your-email@example.com)
- **GitHub Issues**: [Create an issue](https://github.com/Martinien-dot/tawjih-complete/issues)

## 🙏 Acknowledgments

- **Laravel Community** for the excellent framework and documentation
- **React & Vite Teams** for the modern development experience
- **Tailwind CSS** for the utility-first CSS framework
- **All Contributors** who have participated in this project

---

**Built with ❤️ by the Tawjih Development Team**
