import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-indigo-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-violet-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-blue-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-rose-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-amber-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-sky-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-purple-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-pink-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'install',
        title: '1. Create a New Laravel Project',
        content: [
            { heading: 'Install Laravel (first time only)', code: `composer global require laravel/installer` },
            { heading: 'Create new project', code: `laravel new myproject` },
            { heading: 'Or using Composer directly', code: `composer create-project laravel/laravel myproject` },
            { heading: 'Start the project', code: `cd myproject\ncomposer run dev` },
            { heading: 'Open in browser', code: `http://localhost:8000` },
        ],
    },
    {
        id: 'structure',
        title: '2. Folder Structure',
        content: [
            {
                heading: 'Key folders and files',
                code: `myproject/
├── app/
│   ├── Http/
│   │   └── Controllers/     ← your controllers go here
│   └── Models/              ← database models
├── database/
│   └── migrations/          ← create/edit tables here
├── resources/
│   └── js/
│       └── pages/           ← React pages go here
├── routes/
│   └── web.php              ← all URL routes
├── .env                     ← DB credentials & settings
└── composer.json            ← PHP dependencies`,
            },
        ],
    },
    {
        id: 'env',
        title: '3. .env Setup (Database)',
        content: [
            {
                heading: 'Edit .env file for database',
                code: `DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_PORT=3306\nDB_DATABASE=your_database_name\nDB_USERNAME=root\nDB_PASSWORD=`,
            },
            { heading: 'After editing .env, run migrations', code: `php artisan migrate` },
        ],
    },
    {
        id: 'routes',
        title: '4. Routes (web.php)',
        content: [
            {
                heading: 'Basic route types',
                code: `// Closure route (quick/simple)
Route::get('/hello', function () {
    return 'Hello World';
});

// Controller-based route (recommended)
Route::get('/users', [UserController::class, 'index']);
Route::post('/users', [UserController::class, 'store']);
Route::put('/users/{id}', [UserController::class, 'update']);
Route::delete('/users/{id}', [UserController::class, 'destroy']);

// Inertia shortcut (no controller, just a React page)
Route::inertia('/about', 'about');

// Route with parameter
Route::get('/user/{id}', [UserController::class, 'show']);

// Named route
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

// Protected route group (login required)
Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);
});`,
            },
            { heading: 'See all registered routes', code: `php artisan route:list` },
        ],
    },
    {
        id: 'controller',
        title: '5. Controllers',
        content: [
            { heading: 'Create a controller', code: `php artisan make:controller UserController` },
            {
                heading: 'Controller example',
                code: `<?php
namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;
use App\\Models\\User;

class UserController extends Controller
{
    public function index()
    {
        $users = User::all();
        return inertia('users/index', ['users' => $users]);
    }

    public function show($id)
    {
        $user = User::find($id);
        return inertia('users/show', ['user' => $user]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'  => 'required',
            'email' => 'required|email|unique:users',
        ]);
        User::create($request->all());
        return redirect('/users');
    }

    public function update(Request $request, $id)
    {
        User::find($id)->update($request->all());
        return redirect('/users');
    }

    public function destroy($id)
    {
        User::find($id)->delete();
        return redirect('/users');
    }
}`,
            },
        ],
    },
    {
        id: 'model',
        title: '6. Models & Migrations',
        content: [
            { heading: 'Create model + migration at once', code: `php artisan make:model Post -m` },
            {
                heading: 'Migration file (database/migrations/)',
                code: `public function up(): void
{
    Schema::create('posts', function (Blueprint $table) {
        $table->id();                        // AUTO_INCREMENT id
        $table->string('title');             // VARCHAR
        $table->text('body');                // TEXT
        $table->string('image')->nullable(); // nullable column
        $table->foreignId('user_id');        // foreign key
        $table->timestamps();                // created_at, updated_at
    });
}`,
            },
            { heading: 'Run migration', code: `php artisan migrate` },
            {
                heading: 'Model file (app/Models/Post.php)',
                code: `<?php
namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Post extends Model
{
    protected $fillable = ['title', 'body', 'user_id'];
}`,
            },
        ],
    },
    {
        id: 'eloquent',
        title: '7. Eloquent ORM (Database Queries)',
        content: [
            {
                heading: 'Common queries',
                code: `$users = User::all();                              // get all
$user  = User::find(1);                            // get by id
$users = User::where('active', 1)->get();          // with condition
$users = User::where('name', 'like', '%rahul%')->get(); // search
$users = User::orderBy('name', 'asc')->get();      // order
$count = User::count();                            // count

User::create(['name' => 'Rahul', 'email' => 'r@r.com']); // insert

$user->update(['name' => 'New Name']);             // update
User::find(1)->delete();                           // delete`,
            },
        ],
    },
    {
        id: 'inertia',
        title: '8. Inertia.js (Laravel + React)',
        content: [
            {
                heading: 'Send data from Laravel to React',
                code: `return inertia('dashboard', [\n    'user'  => $user,\n    'posts' => $posts,\n]);`,
            },
            {
                heading: 'Receive in React page',
                code: `export default function Dashboard({ user, posts }) {\n    return <h1>Hello {user.name}</h1>;\n}`,
            },
            {
                heading: 'Navigate (no full reload)',
                code: `import { Link } from '@inertiajs/react';\n\n<Link href="/about">About</Link>`,
            },
            {
                heading: 'Submit a form',
                code: `import { useForm } from '@inertiajs/react';

const { data, setData, post } = useForm({ name: '', email: '' });

function submit(e) {
    e.preventDefault();
    post('/users');
}`,
            },
        ],
    },
    {
        id: 'artisan',
        title: '9. Artisan Commands Cheatsheet',
        content: [
            {
                heading: 'Project & Server',
                code: `composer run dev                        # start Laravel + Vite together
php artisan serve                       # start only Laravel server
npm run dev                             # start only Vite (React)`,
            },
            {
                heading: 'Make / Generate Files',
                code: `php artisan make:controller PostController
php artisan make:model Post
php artisan make:model Post -m          # model + migration
php artisan make:migration add_image_to_posts_table
php artisan make:seeder UserSeeder
php artisan make:middleware CheckAge`,
            },
            {
                heading: 'Database',
                code: `php artisan migrate                      # run all pending migrations
php artisan migrate:rollback            # undo last migration
php artisan migrate:fresh               # drop all tables & re-run
php artisan migrate:fresh --seed        # fresh + seed dummy data
php artisan migrate:status              # see which migrations ran
php artisan db:seed                     # run seeders`,
            },
            {
                heading: 'Routes',
                code: `php artisan route:list                  # show all routes
php artisan route:clear                 # clear route cache
php artisan route:cache                 # cache routes (for production)`,
            },
            {
                heading: 'Cache & Config',
                code: `php artisan config:clear                # clear config cache
php artisan config:cache                # cache config (for production)
php artisan cache:clear                 # clear app cache
php artisan view:clear                  # clear compiled views
php artisan optimize:clear              # clear ALL caches at once`,
            },
            {
                heading: 'Useful Others',
                code: `php artisan tinker                       # interactive PHP shell
php artisan storage:link                # link storage to public
php artisan key:generate                # generate APP_KEY in .env
php artisan about                       # show app info & versions`,
            },
        ],
    },
    {
        id: 'validation',
        title: '10. Validation',
        content: [
            {
                heading: 'Validate in controller',
                code: `$request->validate([
    'name'     => 'required|min:2|max:100',
    'email'    => 'required|email|unique:users',
    'password' => 'required|min:8|confirmed',
    'age'      => 'nullable|integer|min:1',
    'image'    => 'nullable|image|max:2048',
]);`,
            },
            {
                heading: 'Common validation rules',
                code: `required         must be present
nullable         can be null/empty
string           must be a string
integer          must be a number
email            valid email format
min:8            minimum length 8
max:100          maximum length 100
unique:users     must not exist in users table
confirmed        must match field_confirmation
image            must be an image file
in:a,b,c         must be one of these values`,
            },
        ],
    },
    {
        id: 'tips',
        title: '11. Common Errors & Tips',
        content: [
            {
                heading: 'When things break — run these first',
                code: `php artisan optimize:clear              # clears all cache
php artisan config:clear
php artisan route:clear
php artisan view:clear`,
            },
            {
                heading: '.env changed? Run this',
                code: `php artisan config:clear`,
            },
            {
                heading: 'Class not found error',
                code: `composer dump-autoload`,
            },
            {
                heading: 'Check Laravel logs',
                code: `# file: storage/logs/laravel.log`,
            },
        ],
    },
];

export default function LaravelDocs() {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">

            {/* Header */}
            <header className="bg-slate-950/80 backdrop-blur border-b border-slate-800 sticky top-0 z-10">
                <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
                    <div>
                        <a href="/" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                            ← Back to Portfolio
                        </a>
                        <h1 className="text-2xl font-bold mt-1 text-white">
                            Laravel Notes
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">Laravel 12</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">PHP 8.2</span>
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-5xl px-6 py-10 flex gap-8">

                {/* Sidebar */}
                <aside className="hidden md:block w-60 shrink-0">
                    <div className="sticky top-24 space-y-1">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Contents</p>
                        {sections.map((s, i) => {
                            const color = sectionColors[i % sectionColors.length];
                            return (
                                <a
                                    key={s.id}
                                    href={`#${s.id}`}
                                    className={`block text-xs font-medium py-1.5 px-3 rounded-lg transition-all ${color.title} ${color.hover}`}
                                >
                                    {s.title}
                                </a>
                            );
                        })}
                    </div>
                </aside>

                {/* Main content */}
                <main className="flex-1 space-y-4">
                    {sections.map((section, i) => {
                        const color = sectionColors[i % sectionColors.length];
                        const isOpen = activeSection === section.id;

                        return (
                            <div
                                key={section.id}
                                id={section.id}
                                className={`rounded-2xl border ${color.border} overflow-hidden shadow-sm`}
                            >
                                {/* Section header */}
                                <button
                                    className={`w-full text-left px-6 py-4 font-bold text-sm flex justify-between items-center ${color.bg} ${color.hover} transition-colors`}
                                    onClick={() => setActiveSection(isOpen ? null : section.id)}
                                >
                                    <span className={color.title}>{section.title}</span>
                                    <span className={`text-xl font-light ${color.title}`}>{isOpen ? '−' : '+'}</span>
                                </button>

                                {/* Section body */}
                                {isOpen && (
                                    <div className="bg-slate-900 px-6 pb-6 pt-4 space-y-5">
                                        {section.content.map((item, j) => (
                                            <div key={j}>
                                                <p className={`text-xs font-semibold mb-2 uppercase tracking-wide ${color.title}`}>
                                                    {item.heading}
                                                </p>
                                                <pre className="bg-gray-950 text-green-400 text-xs rounded-xl p-4 overflow-x-auto leading-relaxed whitespace-pre-wrap border border-gray-800">
                                                    <code>{item.code}</code>
                                                </pre>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </main>
            </div>
        </div>
    );
}
