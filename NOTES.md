# My Learning Notes - Laravel + React
> I know PHP. This file helps me understand Laravel and React step by step.

---

## THIS PROJECT USES: Laravel 12 (latest, 2025)
- PHP ^8.2
- Inertia.js ^2.0
- Laravel Fortify ^1.30
- Laravel Wayfinder ^0.1.9

---

## LARAVEL VERSION HISTORY & DIFFERENCES

| Version | Year | Key Changes |
|---------|------|-------------|
| Laravel 5.x | 2015-2019 | Very popular, most tutorials online use this |
| Laravel 6.x | 2019 | LTS (Long Term Support), semantic versioning started |
| Laravel 7.x | 2020 | Route caching, Blade improvements |
| Laravel 8.x | 2020 | Model factories, job batching |
| Laravel 9.x | 2022 | PHP 8 required, Symfony 6 |
| Laravel 10.x | 2023 | PHP 8.1 required, typed properties |
| Laravel 11.x | 2024 | Slim app structure (fewer files by default) |
| Laravel 12.x | 2025 | Starter kits (React/Vue), Inertia v2, Wayfinder |

### BIGGEST CHANGES: Old vs New

#### 1. Folder Structure (Laravel 11+)
```
Old Laravel (5-10):            New Laravel (11+):
app/Http/Kernel.php     -->    REMOVED (middleware in bootstrap/app.php)
app/Http/Middleware/    -->    Less files, cleaner
config/ (many files)   -->    Fewer config files by default
routes/api.php         -->    Not created by default (add manually)
```

#### 2. Routing
```php
// OLD way (Laravel 5-8) - routes/web.php had Route::resource() by default
// routes/api.php was auto-created

// NEW way (Laravel 11+) - routes/api.php not auto-created
// Add API routes manually if needed
php artisan install:api
```

#### 3. Middleware
```php
// OLD (Laravel 5-10) - app/Http/Kernel.php
protected $middleware = [
    \App\Http\Middleware\CheckForMaintenanceMode::class,
];

// NEW (Laravel 11+) - bootstrap/app.php
->withMiddleware(function (Middleware $middleware) {
    $middleware->append(MyMiddleware::class);
})
```

#### 4. Controllers
```php
// OLD - Controllers extended a base class by default
class UserController extends Controller {  // always had base Controller
    public function index() { ... }
}

// NEW (Laravel 11+) - same, but base Controller is much simpler
// No AuthorizesRequests, DispatchesJobs traits by default
```

#### 5. Models & Database - mostly same
```php
// No big changes here, Eloquent works the same way
User::all();         // works in all versions
User::find(1);       // works in all versions
User::where()->get(); // works in all versions
```

#### 6. This project also uses (new tools):
- **Inertia.js v2** -- connects Laravel to React without API (new in this project)
- **Laravel Wayfinder** -- auto-generates route helpers in TypeScript
  (so you write `dashboard()` instead of `/dashboard` in React)
- **Laravel Fortify** -- handles login/register/auth logic behind the scenes

### IMPORTANT FOR LEARNING:
> Most YouTube tutorials and old Stack Overflow answers use Laravel 5, 6, 7, or 8.
> The concepts are the same (routes, controllers, models, migrations).
> Only the file locations and some config methods changed.
> If a tutorial says "go to Kernel.php" -- that file doesn't exist in Laravel 11+.

---

## TABLE OF CONTENTS
1. [Laravel Basics](#laravel-basics)
2. [Laravel Folder Structure](#laravel-folder-structure)
3. [Routes](#routes)
4. [Controllers](#controllers)
5. [Views (Blade)](#views-blade)
6. [Database & Migrations](#database--migrations)
7. [Eloquent ORM](#eloquent-orm)
8. [Inertia.js (connects Laravel + React)](#inertiajs)
9. [React Basics](#react-basics)
10. [React + TypeScript](#react--typescript)
11. [Tailwind CSS](#tailwind-css)
12. [This Project Structure](#this-project-structure)

---

## LARAVEL BASICS

Laravel is a PHP framework. If you know PHP, Laravel just gives you structure and tools.

### PHP vs Laravel comparison:

```
// Plain PHP - connect to DB
$conn = mysqli_connect("localhost", "root", "", "mydb");
$result = mysqli_query($conn, "SELECT * FROM users");

// Laravel - same thing
$users = User::all();
```

```
// Plain PHP - handle a form
if ($_POST['name']) {
    echo "Hello " . $_POST['name'];
}

// Laravel - same thing (cleaner)
public function store(Request $request) {
    $name = $request->name;
    return "Hello " . $name;
}
```

---

## LARAVEL FOLDER STRUCTURE

```
mysite/
|-- app/
|   |-- Http/
|   |   |-- Controllers/     <-- Your controllers go here
|   |-- Models/              <-- Your database models go here
|
|-- database/
|   |-- migrations/          <-- Create/modify tables here (like SQL CREATE TABLE)
|
|-- resources/
|   |-- js/                  <-- All React files go here
|   |   |-- pages/           <-- Each page is a React component
|   |   |-- components/      <-- Reusable UI pieces
|   |-- views/
|       |-- app.blade.php    <-- Main HTML shell (don't touch much)
|
|-- routes/
|   |-- web.php              <-- All your URL routes (like index.php switch-case)
|
|-- .env                     <-- Database credentials, app settings
|-- composer.json            <-- PHP dependencies (like package.json for PHP)
```

---

## ROUTES

File: `routes/web.php`

Routes = which URL goes to which function. Like a front-controller in plain PHP.

```php
// Show a page
Route::get('/about', function () {
    return inertia('about'); // loads resources/js/pages/about.tsx
});

// With a controller
Route::get('/users', [UserController::class, 'index']);

// POST route (for forms)
Route::post('/users', [UserController::class, 'store']);

// Route with a parameter
Route::get('/user/{id}', [UserController::class, 'show']);
```

Common HTTP methods:
- `Route::get()`    -- Load a page (like opening a URL)
- `Route::post()`   -- Submit a form
- `Route::put()`    -- Update something
- `Route::delete()` -- Delete something

---

### TYPES OF ROUTING IN LARAVEL

#### 1. Closure Route (inline function, no controller)
```php
Route::get('/hello', function () {
    return 'Hello World';
});
```
> Simple, used for quick pages. Not good for big apps.

#### 2. Controller-based Route ← THIS IS WHAT YOU SELECTED
```php
Route::get('/users', [UserController::class, 'index']);
//                    ^^^^^^^^^^^^^^^^^^^^^^^^^^^
//                    [ControllerClass, 'methodName']
```
> Most common in real projects. Logic lives in the Controller file.
> `UserController::class` = `App\Http\Controllers\UserController`
> `'index'` = the method inside that controller to call

#### 3. Inertia Shortcut Route (no controller needed)
```php
Route::inertia('/about', 'about');
// directly renders resources/js/pages/about.tsx
```
> Used when the page has no backend logic, just shows a React page.

#### 4. Route with Parameter
```php
Route::get('/user/{id}', [UserController::class, 'show']);
// /user/5  --> calls show($id) with $id = 5
```

#### 5. Route Group (shared middleware/prefix)
```php
Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::get('/profile', [ProfileController::class, 'index']);
    // both routes require login
});
```

#### 6. Named Route
```php
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
// use in React: href={route('dashboard')}
```

### SUMMARY TABLE

| Type | Syntax | Use when |
|------|--------|----------|
| Closure | `Route::get('/path', function(){})` | Quick test/simple page |
| Controller-based | `Route::get('/path', [Controller::class, 'method'])` | Real pages with logic |
| Inertia shortcut | `Route::inertia('/path', 'PageName')` | Static React page, no logic |
| With parameter | `Route::get('/path/{id}', [...])` | Show one item by ID |
| Group | `Route::middleware([...])->group(...)` | Protect multiple routes |
| Named | `->name('name')` | Reference route by name |

---

## CONTROLLERS

File: `app/Http/Controllers/UserController.php`

Controllers handle what happens when a route is visited.

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    // Show all users
    public function index()
    {
        $users = User::all();
        return inertia('users/index', ['users' => $users]);
        //                             ^ sends data to React page
    }

    // Show one user
    public function show($id)
    {
        $user = User::find($id);
        return inertia('users/show', ['user' => $user]);
    }

    // Save a new user
    public function store(Request $request)
    {
        $request->validate([
            'name'  => 'required',
            'email' => 'required|email|unique:users',
        ]);

        User::create($request->all());
        return redirect('/users');
    }
}
```

Create a controller via terminal:
```bash
php artisan make:controller UserController
```

---

## VIEWS (BLADE)

Laravel's template engine is called Blade. Files end in `.blade.php`.

In this project we use Inertia + React, so we mostly write React files.
The only Blade file we use is `resources/views/app.blade.php` (the shell).

Basic Blade syntax (good to know):
```blade
{{-- This is a comment --}}

{{ $name }}              {{-- Print a variable (auto escapes HTML) --}}
{!! $html !!}            {{-- Print raw HTML (be careful) --}}

@if ($user)
    Hello {{ $user->name }}
@else
    Guest
@endif

@foreach ($users as $user)
    {{ $user->name }}
@endforeach

@extends('layouts.app')   {{-- use a layout --}}
@section('content')
    ...
@endsection
```

---

## DATABASE & MIGRATIONS

Migrations = PHP files that create or change database tables.
Think of them as version control for your database.

Create a migration:
```bash
php artisan make:migration create_posts_table
```

Example migration file (`database/migrations/xxxx_create_posts_table.php`):
```php
public function up(): void
{
    Schema::create('posts', function (Blueprint $table) {
        $table->id();                        // AUTO_INCREMENT id
        $table->string('title');             // VARCHAR
        $table->text('body');                // TEXT
        $table->foreignId('user_id');        // Foreign key
        $table->timestamps();               // created_at, updated_at
    });
}
```

Run migrations (creates the tables):
```bash
php artisan migrate
```

Other useful commands:
```bash
php artisan migrate:rollback   # undo last migration
php artisan migrate:fresh      # drop all tables and re-run
php artisan migrate:status     # see which migrations ran
```

---

## ELOQUENT ORM

Eloquent = Laravel's way to talk to the database without writing SQL.

File: `app/Models/User.php`

```php
// Plain SQL vs Eloquent

// SELECT * FROM users
$users = User::all();

// SELECT * FROM users WHERE id = 5
$user = User::find(5);

// SELECT * FROM users WHERE active = 1
$users = User::where('active', 1)->get();

// INSERT INTO users (name, email) VALUES (...)
User::create(['name' => 'Rahul', 'email' => 'rahul@example.com']);

// UPDATE users SET name = 'KR' WHERE id = 5
$user = User::find(5);
$user->name = 'KR';
$user->save();

// DELETE FROM users WHERE id = 5
User::find(5)->delete();
```

Model file example:
```php
<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $fillable = ['title', 'body', 'user_id'];
    // $fillable = which columns can be mass-assigned (for security)
}
```

Create a model:
```bash
php artisan make:model Post
php artisan make:model Post -m   # with migration file
```

---

## INERTIA.JS

Inertia connects Laravel (backend) with React (frontend).
No need for a separate API. Laravel sends data directly to React pages.

How it works:
```
Browser visits /dashboard
  --> Laravel route calls Controller
      --> Controller returns: inertia('dashboard', ['user' => $user])
          --> Inertia loads: resources/js/pages/dashboard.tsx
              --> React component receives $user as a prop
```

In Laravel (Controller):
```php
return inertia('dashboard', [
    'user' => $user,
    'posts' => $posts,
]);
```

In React (resources/js/pages/dashboard.tsx):
```tsx
export default function Dashboard({ user, posts }) {
    return (
        <div>
            <h1>Hello {user.name}</h1>
        </div>
    );
}
```

Navigate between pages (like `<a>` but no full reload):
```tsx
import { Link } from '@inertiajs/react';

<Link href="/about">About</Link>
```

Submit a form:
```tsx
import { useForm } from '@inertiajs/react';

const { data, setData, post } = useForm({ name: '', email: '' });

function submit(e) {
    e.preventDefault();
    post('/users'); // sends POST request to Laravel
}
```

---

## REACT BASICS

React = JavaScript library for building UI. Instead of HTML files, you write components.

### What is a Component?
A component is just a function that returns HTML-like code (called JSX).

```tsx
// Simple component
function Hello() {
    return <h1>Hello World</h1>;
}
```

### Props (passing data to a component)
```tsx
// Parent sends data
<UserCard name="Rahul" age={22} />

// Child receives it
function UserCard({ name, age }) {
    return (
        <div>
            <p>{name}</p>
            <p>{age}</p>
        </div>
    );
}
```

### State (data that can change)
```tsx
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);  // count starts at 0

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Add</button>
        </div>
    );
}
```

### Lists
```tsx
const fruits = ['Apple', 'Mango', 'Banana'];

return (
    <ul>
        {fruits.map((fruit) => (
            <li key={fruit}>{fruit}</li>
        ))}
    </ul>
);
```

### Conditions
```tsx
const isLoggedIn = true;

return (
    <div>
        {isLoggedIn ? <p>Welcome back!</p> : <p>Please log in</p>}
    </div>
);
```

### Events
```tsx
function handleClick() {
    alert('Button clicked!');
}

return <button onClick={handleClick}>Click me</button>;
```

---

## REACT + TYPESCRIPT

This project uses TypeScript (.tsx files). TypeScript = JavaScript with types.

```tsx
// Without TypeScript
function Greet({ name }) { ... }

// With TypeScript (define what type name is)
function Greet({ name }: { name: string }) { ... }

// More complex types
type User = {
    id: number;
    name: string;
    email: string;
};

function UserCard({ user }: { user: User }) {
    return <p>{user.name}</p>;
}
```

You don't need to learn all TypeScript at once. Just know:
- `string` = text
- `number` = number
- `boolean` = true/false
- `string[]` = array of strings
- `?` = optional  e.g. `name?: string`

---

## TAILWIND CSS

Tailwind = CSS framework using utility classes. No need to write custom CSS.

```tsx
// Instead of writing CSS:
// .box { background: blue; padding: 16px; border-radius: 8px; }

// You write classes directly:
<div className="bg-blue-500 p-4 rounded-lg">Hello</div>
```

Common classes:
```
Layout:
  flex             display: flex
  grid             display: grid
  hidden           display: none
  w-full           width: 100%
  max-w-4xl        max-width: 56rem
  mx-auto          margin left+right: auto (center)

Spacing:
  p-4              padding: 1rem (16px)
  px-6             padding left+right: 1.5rem
  py-4             padding top+bottom: 1rem
  m-4              margin: 1rem
  mb-4             margin-bottom: 1rem
  gap-4            gap between flex/grid items

Text:
  text-sm          font-size: small
  text-lg          font-size: large
  text-xl          font-size: extra large
  font-bold        font-weight: bold
  font-medium      font-weight: medium
  text-gray-500    color: gray
  text-center      text-align: center

Colors:
  bg-white         background white
  bg-gray-900      background dark gray
  text-white       text white
  border-gray-300  border gray

Borders:
  border           add a border
  border-t         border top only
  rounded          border-radius small
  rounded-lg       border-radius large

Dark mode:
  dark:bg-gray-900   applies only in dark mode
```

Responsive (mobile first):
```
sm:   small screens (640px+)
md:   medium screens (768px+)
lg:   large screens (1024px+)

Example:
  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
  = 1 column on mobile, 2 on tablet, 4 on desktop
```

---

## THIS PROJECT STRUCTURE

This project = Laravel 11 + Inertia.js + React + TypeScript + Tailwind CSS

Key files to know:
```
routes/web.php                          -- Add new URL routes here
app/Http/Controllers/                   -- Add controllers here
app/Models/                             -- Database models
database/migrations/                    -- Create tables here
resources/js/pages/welcome.tsx          -- Front page (what you edited)
resources/js/pages/dashboard.tsx        -- Dashboard page
resources/js/pages/auth/login.tsx       -- Login page
resources/js/pages/auth/register.tsx    -- Register page
resources/views/app.blade.php           -- Main HTML shell
.env                                    -- DB credentials (DB_DATABASE, DB_USERNAME etc.)
```

Useful artisan commands:
```bash
php artisan serve              # start local server (if not using XAMPP)
php artisan make:model Post    # create a model
php artisan make:controller PostController  # create a controller
php artisan make:migration create_posts_table  # create a migration
php artisan migrate            # run migrations
php artisan route:list         # see all routes
php artisan tinker             # interactive PHP shell to test things
```

---

## QUICK WORKFLOW - How to add a new page

1. Add a route in `routes/web.php`:
```php
Route::get('/blog', [BlogController::class, 'index']);
```

2. Create a controller:
```bash
php artisan make:controller BlogController
```

3. In the controller, return an Inertia page:
```php
public function index() {
    return inertia('blog');
}
```

4. Create the React page file:
`resources/js/pages/blog.tsx`
```tsx
export default function Blog() {
    return (
        <div>
            <h1>Blog</h1>
        </div>
    );
}
```

5. Visit `/blog` in your browser.

---

---

## HOW TO START THE PROJECT

Run this command in the project folder to start everything (Laravel + React + Vite):

```bash
composer run dev
```

This runs multiple things at once:
- `php artisan serve`  -- starts the Laravel backend server
- `npm run dev`        -- starts Vite (compiles React/TypeScript/Tailwind in real time)

After running, open your browser and go to:
```
http://localhost:8000
```

> Always run `composer run dev` before working on the project.
> Keep the terminal open while working — closing it stops the server.

---

*Keep updating this file as you learn more.*
