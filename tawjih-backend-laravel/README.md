# Tawjih Backend - Laravel 12 API

## 🎯 Overview

This is the backend API for the Tawjih student management platform, built with Laravel 12 and providing a comprehensive RESTful API for student registration, university applications, and administrative management.

## ✨ Key Features

### **Authentication & Authorization**
- **Laravel Sanctum** for API token authentication
- **Role-based access control** (Student, Admin, Employee, Secretary)
- **CSRF protection** and secure session management
- **JWT-like tokens** with automatic expiration

### **Student Management System**
- **Multi-step registration** with data persistence
- **Document upload handling** (photos, CIN, certificates)
- **Parent and guardian information** management
- **Academic background tracking** (Baccalaureate records)
- **University application processing**

### **Administrative Features**
- **Student application review** and approval workflows
- **Document verification** and status tracking
- **University and course catalog** management
- **Counselor assignment** system
- **Bulk operations** for administrative efficiency

### **Data Management**
- **Eloquent ORM** for database interactions
- **Database migrations** for version control
- **Seeders** for initial data setup
- **File storage** with secure access controls

## 🛠️ Tech Stack

- **Laravel 12.0** - Modern PHP framework
- **PHP 8.2+** - Latest PHP features and performance
- **MySQL 8.0+** - Robust relational database
- **Laravel Sanctum** - API authentication
- **Eloquent ORM** - Database abstraction layer
- **Laravel Migration** - Database version control
- **Composer** - PHP dependency management

## 🚀 Quick Start

### Prerequisites
- PHP >= 8.2
- Composer >= 2.x
- MySQL >= 8.0
- Node.js >= 18.x (for asset compilation)

### Installation

```bash
# Clone the repository
git clone https://github.com/Martinien-dot/tawjih-complete.git
cd tawjih-complete/tawjih-backend-laravel

# Install PHP dependencies
composer install

# Copy environment configuration
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure your database in .env file
# Then run migrations with seeders
php artisan migrate --seed

# Start the development server
php artisan serve
```

The API will be available at `http://localhost:8000`

### Environment Configuration

```env
# Application
APP_NAME=Tawjih
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tawjih_db
DB_USERNAME=your_username
DB_PASSWORD=your_password

# Authentication
SESSION_DRIVER=database
SESSION_LIFETIME=120
SANCTUM_STATEFUL_DOMAINS=localhost:5173,127.0.0.1:5173

# File Storage
FILESYSTEM_DISK=local
```

## 📁 Project Structure

```
app/
├── Http/
│   ├── Controllers/           # API Controllers
│   │   ├── AuthController.php # Authentication endpoints
│   │   ├── EtudiantController.php # Student management
│   │   ├── UniversiteController.php # University management
│   │   ├── CandidatureController.php # Applications
│   │   ├── AbonnementController.php # Subscriptions
│   │   └── ... (other controllers)
│   ├── Middleware/           # Custom middleware
│   │   ├── AdminMiddleware.php
│   │   ├── StudentMiddleware.php
│   │   └── SecretaryMiddleware.php
│   └── Requests/            # Form request validation
├── Models/                  # Eloquent models
│   ├── User.php            # User authentication model
│   ├── Etudiant.php        # Student model
│   ├── Parentmp.php        # Parent model
│   ├── Tuteur.php          # Tutor model
│   ├── Baccalaureat.php    # Academic background
│   ├── Universite.php      # University model
│   ├── Candidature.php     # Application model
│   └── ... (other models)
├── Policies/               # Authorization policies
└── Services/               # Business logic services

database/
├── migrations/             # Database schema migrations
│   ├── 2024_01_01_000000_create_users_table.php
│   ├── 2024_01_02_000000_create_etudiants_table.php
│   ├── 2024_01_03_000000_create_universites_table.php
│   └── ... (other migrations)
├── seeders/               # Database seeders
│   ├── DatabaseSeeder.php
│   ├── UserSeeder.php
│   ├── UniversiteSeeder.php
│   └── ... (other seeders)
└── factories/             # Model factories for testing

routes/
├── api.php               # API routes
├── web.php               # Web routes
└── console.php           # Artisan commands

config/
├── sanctum.php           # Sanctum configuration
├── cors.php              # CORS settings
├── database.php          # Database configuration
└── ... (other config files)
```

## 🌐 API Endpoints

### Authentication Endpoints
```bash
POST   /api/v1/register     # User registration
POST   /api/v1/login        # User login
POST   /api/v1/logout       # User logout
GET    /api/v1/user         # Get authenticated user info
```

### Student Management
```bash
GET    /api/v1/etudiants              # List all students (admin/employee)
POST   /api/v1/etudiants              # Create student record
GET    /api/v1/etudiants/{id}         # Get student details
PUT    /api/v1/etudiants/{id}         # Update student information
DELETE /api/v1/etudiants/{id}         # Delete student record
GET    /api/v1/user/etudiants/{userId} # Get student by user ID
```

### Parent & Family Information
```bash
GET    /api/v1/parentmps     # List parent records
POST   /api/v1/parentmps     # Create parent record
PUT    /api/v1/parentmps/{id} # Update parent information
POST   /api/v1/peremere      # Create parent record (alternative endpoint)
GET    /api/v1/peremere/{id} # Get parent information
```

### Academic Information
```bash
GET    /api/v1/baccalaureats     # List baccalaureate records
POST   /api/v1/baccalaureats     # Create baccalaureate record
PUT    /api/v1/baccalaureats/{id} # Update academic information
POST   /api/v1/bacnotes          # Submit baccalaureate grades
GET    /api/v1/bacnotes/{id}     # Get baccalaureate grades
```

### University & Course Management
```bash
GET    /api/v1/universites    # List universities
POST   /api/v1/universites    # Create university (admin only)
PUT    /api/v1/universites/{id} # Update university
GET    /api/v1/branches       # List academic branches
GET    /api/v1/options        # Get course options
```

### Application Management
```bash
GET    /api/v1/candidatures/{etudiant_id} # Get student applications
POST   /api/v1/candidatures               # Submit new application
PUT    /api/v1/candidatures/{id}          # Update application
DELETE /api/v1/candidatures/{id}          # Delete application
```

### Supplementary Information
```bash
POST   /api/v1/supinfo        # Submit supplementary information
GET    /api/v1/supinfo/{id}   # Get supplementary info by student ID
GET    /api/v1/langues        # List available languages
GET    /api/v1/loisirs        # List available interests/hobbies
```

### Administrative Endpoints
```bash
GET    /api/v1/conseillers                    # List counselors (admin/secretary)
GET    /api/v1/conseillers/{id}/etudiants     # Get counselor's students
POST   /api/v1/assignations                  # Assign counselor to student
GET    /api/v1/abonnements                   # List subscriptions
POST   /api/v1/abonnements                   # Create subscription
```

## 🔒 Authentication & Authorization

### Sanctum Configuration

Laravel Sanctum is configured for SPA authentication:

```php
// config/sanctum.php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', sprintf(
    '%s%s',
    'localhost,localhost:3000,127.0.0.1,127.0.0.1:8000,::1',
    Sanctum::currentApplicationUrlWithPort()
))),

'middleware' => [
    'verify_csrf_token' => App\Http\Middleware\VerifyCsrfToken::class,
    'encrypt_cookies' => App\Http\Middleware\EncryptCookies::class,
],
```

### Role-Based Middleware

```php
// app/Http/Middleware/AdminMiddleware.php
public function handle(Request $request, Closure $next)
{
    if (!$request->user() || $request->user()->role !== 'admin') {
        return response()->json(['message' => 'Unauthorized'], 403);
    }
    return $next($request);
}
```

### Usage in Routes

```php
// routes/api.php
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::apiResource('universites', UniversiteController::class);
    Route::apiResource('users', UserController::class);
});

Route::middleware(['auth:sanctum', 'student'])->group(function () {
    Route::get('candidatures/{etudiant_id}', [CandidatureController::class, 'index']);
    Route::post('candidatures', [CandidatureController::class, 'store']);
});
```

## 📊 Database Schema

### Core Tables

#### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'student', 'employee', 'secretaire') DEFAULT 'student',
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

#### Etudiants Table
```sql
CREATE TABLE etudiants (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255) NOT NULL,
    nom_ar VARCHAR(255),
    prenom_ar VARCHAR(255),
    cne VARCHAR(255) UNIQUE,
    cin VARCHAR(255) UNIQUE,
    date_naissance DATE,
    genre ENUM('masculin', 'feminin'),
    email VARCHAR(255),
    tel VARCHAR(255),
    -- ... other fields
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Relationships

```php
// app/Models/Etudiant.php
class Etudiant extends Model
{
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function parentmps()
    {
        return $this->hasMany(Parentmp::class);
    }

    public function baccalaureats()
    {
        return $this->hasMany(Baccalaureat::class);
    }

    public function candidatures()
    {
        return $this->hasMany(Candidature::class);
    }
}
```

## 🔧 Artisan Commands

### Development Commands

```bash
# Database operations
php artisan migrate              # Run pending migrations
php artisan migrate:fresh --seed # Fresh migration with seeding
php artisan migrate:rollback     # Rollback last migration
php artisan db:seed              # Run database seeders

# Code generation
php artisan make:controller StudentController --api
php artisan make:model Student -mfr  # Model with migration, factory, resource
php artisan make:request CreateStudentRequest
php artisan make:middleware CheckStudentRole

# Caching (production)
php artisan config:cache         # Cache configuration
php artisan route:cache          # Cache routes
php artisan view:cache           # Cache views
php artisan optimize:clear       # Clear all caches
```

### Custom Commands

```bash
# Clear application cache
php artisan cache:clear

# Generate API documentation
php artisan l5-swagger:generate

# Queue operations
php artisan queue:work           # Process queued jobs
php artisan queue:restart        # Restart queue workers
```

## 📁 File Storage

### Configuration

```php
// config/filesystems.php
'disks' => [
    'local' => [
        'driver' => 'local',
        'root' => storage_path('app'),
        'throw' => false,
    ],
    
    'public' => [
        'driver' => 'local',
        'root' => storage_path('app/public'),
        'url' => env('APP_URL').'/storage',
        'visibility' => 'public',
        'throw' => false,
    ],
],
```

### File Upload Handling

```php
// app/Http/Controllers/EtudiantController.php
public function store(Request $request)
{
    $request->validate([
        'photo' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        'cin_recto' => 'required|file|mimes:pdf,jpeg,png,jpg|max:5120',
        'cin_verso' => 'required|file|mimes:pdf,jpeg,png,jpg|max:5120',
    ]);

    $photoPath = $request->file('photo')->store('photos', 'public');
    $cinRectoPath = $request->file('cin_recto')->store('documents', 'public');
    
    // Save paths to database...
}
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
php artisan test

# Run specific test file
php artisan test --filter StudentRegistrationTest

# Run tests with coverage
php artisan test --coverage

# Database testing
php artisan test --env=testing
```

### Test Structure

```php
// tests/Feature/StudentRegistrationTest.php
class StudentRegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_student_can_register()
    {
        $response = $this->postJson('/api/v1/etudiants', [
            'nom' => 'Doe',
            'prenom' => 'John',
            'email' => 'john@example.com',
            // ... other fields
        ]);

        $response->assertStatus(201)
                ->assertJsonStructure(['id', 'nom', 'prenom']);
    }
}
```

## 🚀 Deployment

### Production Setup

```bash
# Install dependencies (production only)
composer install --optimize-autoloader --no-dev

# Generate optimized autoloader
composer dump-autoload --optimize

# Cache configuration for better performance
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Run migrations in production
php artisan migrate --force

# Set proper permissions
chmod -R 755 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

### Environment Variables (Production)

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api.tawjih.ma

DB_CONNECTION=mysql
DB_HOST=your-production-host
DB_DATABASE=tawjih_production
DB_USERNAME=your-production-user
DB_PASSWORD=your-secure-password

# Session & Cache
CACHE_DRIVER=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=redis

# File Storage
FILESYSTEM_DISK=s3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=your-bucket-name
```

## 📈 Performance Optimization

### Database Optimization

```php
// Use database indexes
Schema::table('etudiants', function (Blueprint $table) {
    $table->index(['cne', 'cin']);
    $table->index('created_at');
});

// Eager loading to prevent N+1 queries
$etudiants = Etudiant::with(['parentmps', 'baccalaureats'])->get();
```

### Caching Strategies

```php
// Cache expensive queries
$universities = Cache::remember('universities', 3600, function () {
    return Universite::with('branches')->get();
});

// Cache API responses
Route::get('/api/v1/universites', function () {
    return Cache::remember('api.universites', 1800, function () {
        return UniversiteResource::collection(Universite::all());
    });
});
```

## 🔒 Security Best Practices

### Data Validation

```php
// app/Http/Requests/CreateEtudiantRequest.php
class CreateEtudiantRequest extends FormRequest
{
    public function rules()
    {
        return [
            'nom' => 'required|string|max:255|regex:/^[\pL\s\-]+$/u',
            'prenom' => 'required|string|max:255|regex:/^[\pL\s\-]+$/u',
            'email' => 'required|email|unique:etudiants,email',
            'cin' => 'required|string|size:8|unique:etudiants,cin',
            'cne' => 'required|string|size:10|unique:etudiants,cne',
        ];
    }
}
```

### SQL Injection Prevention

```php
// Always use Eloquent ORM or prepared statements
$student = Etudiant::where('cin', $request->cin)->first(); // ✅ Safe
$students = DB::select('SELECT * FROM etudiants WHERE cin = ?', [$cin]); // ✅ Safe

// Never use raw queries with user input
$students = DB::select("SELECT * FROM etudiants WHERE cin = '$cin'"); // ❌ Dangerous
```

## 🤝 Contributing

### Development Guidelines

1. **Follow PSR-12** coding standards
2. **Write tests** for new features
3. **Use type hints** where possible
4. **Document API endpoints** in controllers
5. **Follow Laravel conventions** for naming

### Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Write tests for your changes
4. Ensure all tests pass: `php artisan test`
5. Update documentation if needed
6. Commit changes: `git commit -m 'Add amazing feature'`
7. Push to branch: `git push origin feature/amazing-feature`
8. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For backend-specific issues:
- Check Laravel logs in `storage/logs/laravel.log`
- Verify database connection and migrations
- Review API endpoint documentation
- Check authentication and authorization settings

---

**Built with ❤️ using Laravel 12**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
