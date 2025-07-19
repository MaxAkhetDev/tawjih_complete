# Tawjih - Student Management and Course Selection Platform

## Overview

Tawjih is a comprehensive web platform designed to help students manage their academic journey and course selections. The platform consists of two main components:
- A React-based frontend (`tawjih-admin-react`)
- A Laravel-based backend (`tawjih-backend-laravel`)

## Features

- **User Authentication & Authorization**
  - Student, Admin, and other role-based access
  - Secure login and registration
  - JWT-based authentication

- **Student Management**
  - Personal information management
  - Academic record tracking
  - Document uploads (CIN, photos, etc.)
  - Parent and guardian information

- **Course Management**
  - Course catalog browsing
  - Application submission
  - Status tracking
  - Subscription management

- **Administrative Features**
  - User management
  - Student application processing
  - Course and university management
  - Reporting and analytics

## Tech Stack

### Frontend
- React.js
- Redux Toolkit for state management
- React Router for navigation
- Material-UI & Reactstrap for UI components
- Axios for API communication

### Backend
- Laravel 9+
- MySQL database
- RESTful API architecture
- JWT Authentication

## Prerequisites

- Node.js >= 14.x
- PHP >= 8.0
- Composer
- MySQL >= 5.7
- Git

## Installation

### Backend Setup

```bash
# Clone the repository
git clone https://github.com/Martinien-dot/tawjih-complete.git
cd tawjih-backend-laravel

# Install PHP dependencies
composer install

# Copy environment file and configure your database
cp .env.example .env

# Generate application key
php artisan key:generate

# Run migrations and seed the database
php artisan migrate --seed

# Start the development server
php artisan serve
```

### Frontend Setup

```bash
# Navigate to the frontend directory
cd ../tawjih-admin-react

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the development server
npm start
```

## Environment Configuration

### Backend (.env)
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_username
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_BASE_URL=http://localhost:8000
```

## Project Structure

### Frontend Structure
```
tawjih-admin-react/
├── public/
├── src/
│   ├── components/        # Reusable UI components
│   ├── context/          # React context providers
│   ├── layout/           # Layout components
│   ├── mes-composants/   # Feature components
│   │   ├── Slices/      # Redux slices
│   │   ├── client/      # Client-facing components
│   │   └── admin/       # Admin components
│   └── store.js         # Redux store configuration
```

### Backend Structure
```
tawjih-backend-laravel/
├── app/
│   ├── Http/
│   │   ├── Controllers/  # API Controllers
│   │   └── Middleware/   # Custom middleware
│   ├── Models/          # Eloquent models
│   └── Services/        # Business logic
├── database/
│   ├── migrations/      # Database migrations
│   └── seeders/        # Database seeders
└── routes/
    └── api.php         # API routes
```

## API Documentation

API documentation is available at `/api/documentation` when running the backend server.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please contact [your-email@example.com](mailto:your-email@example.com)

## Acknowledgments

- Thanks to all contributors who participated in this project
- Special thanks to the Laravel and React communities for their excellent documentation and tools
