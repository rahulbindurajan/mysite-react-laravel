## Installation Guide

Follow these steps to install and run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/rahulbindurajan/mysite-react-laravel.git
```

### 2. Go to Project Directory

```bash
cd mysite-react-laravel
```

### 3. Install PHP Dependencies

Make sure **Composer** is installed, then run:

```bash
composer install
```

### 4. Install Node Dependencies

```bash
npm install
```

### 5. Create Environment File

```bash
cp .env.example .env
```

### 6. Generate Application Key

```bash
php artisan key:generate
```

### 7. Configure Database

Open the `.env` file and update your database details:

```
DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password
```

### 8. Run Database Migrations

```bash
php artisan migrate
```

### 9. Start Development Server

Run Laravel server:

```bash
php artisan serve
```

Run React/Vite development server:

```bash
npm run dev
```

### 10. Open in Browser

Visit:

```
http://127.0.0.1:8000
```
