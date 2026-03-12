import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-indigo-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-violet-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-purple-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-blue-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-sky-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-pink-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-rose-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'basics',
        title: '1. PHP Basics',
        content: [
            {
                heading: 'PHP syntax & variables',
                code: `<?php
// Every PHP file starts with <?php

// Variables start with $
$name   = "Rahul";
$age    = 22;
$price  = 9.99;
$active = true;

// Echo = print to screen
echo $name;
echo "Hello " . $name;    // . = string concat
echo "Age: $age";         // variables inside double quotes work

// Print with HTML
echo "<h1>Hello $name</h1>";`,
            },
            {
                heading: 'Data types',
                code: `$str   = "Hello";          // String
$int   = 42;               // Integer
$float = 3.14;             // Float
$bool  = true;             // Boolean
$null  = null;             // Null
$arr   = [1, 2, 3];        // Array

// Check type
var_dump($name);           // string(5) "Rahul"
gettype($age);             // "integer"`,
            },
        ],
    },
    {
        id: 'strings',
        title: '2. Strings',
        content: [
            {
                heading: 'Common string functions',
                code: `$str = "Hello World";

strlen($str);              // 11 — length
strtolower($str);          // "hello world"
strtoupper($str);          // "HELLO WORLD"
str_replace("World", "PHP", $str); // "Hello PHP"
trim("  hello  ");         // "hello" — remove spaces
substr($str, 0, 5);        // "Hello" — slice
strpos($str, "World");     // 6 — find position
str_contains($str, "World"); // true (PHP 8+)
str_starts_with($str, "Hello"); // true (PHP 8+)
str_ends_with($str, "World");   // true (PHP 8+)
explode(" ", $str);        // ["Hello", "World"]
implode(", ", ["a","b"]);  // "a, b"
ucfirst("hello");          // "Hello"
ucwords("hello world");    // "Hello World"`,
            },
        ],
    },
    {
        id: 'arrays',
        title: '3. Arrays',
        content: [
            {
                heading: 'Indexed array',
                code: `$fruits = ["Apple", "Mango", "Banana"];

$fruits[0];                // "Apple"
$fruits[] = "Orange";      // add to end
count($fruits);            // 4

// Loop
foreach ($fruits as $fruit) {
    echo $fruit;
}`,
            },
            {
                heading: 'Associative array (like object/dictionary)',
                code: `$user = [
    "name"  => "Rahul",
    "age"   => 22,
    "email" => "r@r.com",
];

$user["name"];             // "Rahul"
$user["city"] = "Kerala";  // add new key

// Loop
foreach ($user as $key => $value) {
    echo "$key: $value";
}`,
            },
            {
                heading: 'Useful array functions',
                code: `$nums = [3, 1, 4, 1, 5, 9];

sort($nums);               // sort ascending
rsort($nums);              // sort descending
array_push($nums, 10);     // add to end
array_pop($nums);          // remove from end
array_shift($nums);        // remove from start
array_unshift($nums, 0);   // add to start
in_array(5, $nums);        // true — check if exists
array_unique($nums);       // remove duplicates
array_reverse($nums);      // reverse
array_slice($nums, 0, 3);  // get part of array
array_merge($a, $b);       // merge two arrays

// Map, filter, reduce
array_map(fn($n) => $n * 2, $nums);
array_filter($nums, fn($n) => $n > 3);
array_reduce($nums, fn($carry, $n) => $carry + $n, 0);`,
            },
        ],
    },
    {
        id: 'conditions',
        title: '4. Conditions & Loops',
        content: [
            {
                heading: 'if / else / elseif',
                code: `$age = 18;

if ($age >= 18) {
    echo "Adult";
} elseif ($age >= 13) {
    echo "Teen";
} else {
    echo "Child";
}

// Ternary
$label = $age >= 18 ? "Adult" : "Minor";

// Null coalescing (PHP 7+)
$name = $user["name"] ?? "Guest";   // use "Guest" if null`,
            },
            {
                heading: 'match (PHP 8+)',
                code: `$status = "active";

$label = match($status) {
    "active"   => "Active User",
    "banned"   => "Banned",
    "pending"  => "Pending",
    default    => "Unknown",
};`,
            },
            {
                heading: 'Loops',
                code: `// for loop
for ($i = 0; $i < 5; $i++) {
    echo $i;
}

// while loop
$i = 0;
while ($i < 5) {
    echo $i;
    $i++;
}

// foreach (arrays)
foreach ($fruits as $fruit) {
    echo $fruit;
}

// foreach with key
foreach ($user as $key => $value) {
    echo "$key = $value";
}`,
            },
        ],
    },
    {
        id: 'functions',
        title: '5. Functions',
        content: [
            {
                heading: 'Define and call functions',
                code: `// Basic function
function greet($name) {
    return "Hello, $name!";
}
echo greet("Rahul");       // "Hello, Rahul!"

// Default parameter
function greet($name = "Guest") {
    return "Hello, $name!";
}
greet();                   // "Hello, Guest!"

// Type hints (PHP 7+)
function add(int $a, int $b): int {
    return $a + $b;
}

// Arrow function (PHP 7.4+)
$double = fn($n) => $n * 2;
$double(5);                // 10`,
            },
        ],
    },
    {
        id: 'oop',
        title: '6. OOP (Classes & Objects)',
        content: [
            {
                heading: 'Class basics',
                code: `class User {
    public string $name;
    public string $email;
    private int $age;      // private = only inside class

    // Constructor
    public function __construct(string $name, string $email, int $age) {
        $this->name  = $name;
        $this->email = $email;
        $this->age   = $age;
    }

    public function greet(): string {
        return "Hello, I'm $this->name";
    }

    public function getAge(): int {
        return $this->age;   // access private via method
    }
}

// Create object
$user = new User("Rahul", "r@r.com", 22);
echo $user->name;          // "Rahul"
echo $user->greet();       // "Hello, I'm Rahul"`,
            },
            {
                heading: 'Inheritance',
                code: `class Animal {
    public function speak(): string {
        return "...";
    }
}

class Dog extends Animal {
    public function speak(): string {
        return "Woof!";
    }
}

$dog = new Dog();
$dog->speak();             // "Woof!"`,
            },
        ],
    },
    {
        id: 'superglobals',
        title: '7. Superglobals & Forms',
        content: [
            {
                heading: 'Common superglobals',
                code: `$_GET["name"]        // data from URL ?name=Rahul
$_POST["email"]      // data from form POST
$_REQUEST            // GET + POST combined
$_SESSION["user"]    // session data
$_COOKIE["token"]    // cookie data
$_SERVER["REQUEST_METHOD"]  // "GET" or "POST"
$_SERVER["REQUEST_URI"]     // current URL path
$_FILES["photo"]     // uploaded file`,
            },
            {
                heading: 'Handle a form (plain PHP)',
                code: `if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name  = htmlspecialchars($_POST["name"]);  // sanitize!
    $email = htmlspecialchars($_POST["email"]);
    echo "Hello $name";
}`,
            },
        ],
    },
    {
        id: 'database',
        title: '8. Database (PDO / MySQLi)',
        content: [
            {
                heading: 'Connect with PDO (recommended)',
                code: `$pdo = new PDO(
    "mysql:host=localhost;dbname=mydb",
    "root",
    ""
);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);`,
            },
            {
                heading: 'Query with PDO (safe — prepared statements)',
                code: `// SELECT
$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$id]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);
$users = $stmt->fetchAll(PDO::FETCH_ASSOC);

// INSERT
$stmt = $pdo->prepare("INSERT INTO users (name, email) VALUES (?, ?)");
$stmt->execute([$name, $email]);

// UPDATE
$stmt = $pdo->prepare("UPDATE users SET name = ? WHERE id = ?");
$stmt->execute([$name, $id]);

// DELETE
$stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
$stmt->execute([$id]);`,
            },
            {
                heading: 'In Laravel, use Eloquent instead (much cleaner)',
                code: `// No need for PDO in Laravel!
User::all();
User::find(1);
User::create(['name' => 'Rahul']);
User::find(1)->delete();`,
            },
        ],
    },
    {
        id: 'modern',
        title: '9. Modern PHP (8.x Features)',
        content: [
            {
                heading: 'PHP 8 useful features',
                code: `// Named arguments (PHP 8.0)
function createUser(string $name, int $age = 0, bool $admin = false) {}
createUser(name: 'Rahul', admin: true);  // skip $age

// Constructor promotion (PHP 8.0)
class User {
    public function __construct(
        public string $name,
        public string $email,
        private int $age = 0,
    ) {}
}

// Nullsafe operator (PHP 8.0)
$city = $user?->address?->city;   // no error if null

// Match expression (PHP 8.0)
$result = match(true) {
    $age >= 18 => 'adult',
    $age >= 13 => 'teen',
    default    => 'child',
};

// Fibers (PHP 8.1) — like async
// Enums (PHP 8.1)
enum Status { case Active; case Banned; case Pending; }`,
            },
        ],
    },
    {
        id: 'tips',
        title: '10. Tips & Common Mistakes',
        content: [
            {
                heading: 'Always sanitize user input',
                code: `// Never do this
$name = $_POST["name"];
echo $name;                // XSS risk!

// Do this
$name = htmlspecialchars($_POST["name"]);
// or in Laravel, use $request->validated()`,
            },
            {
                heading: 'Use === not ==',
                code: `0 == "a"     // true  (loose comparison — BAD)
0 === "a"    // false (strict comparison — GOOD)

"1" == 1     // true
"1" === 1    // false`,
            },
            {
                heading: 'Error display (dev vs production)',
                code: `// Show errors (development only!)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// In Laravel — check .env
APP_DEBUG=true   // dev
APP_DEBUG=false  // production`,
            },
        ],
    },
];

export default function PhpDocs() {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">

            <header className="bg-slate-950/80 backdrop-blur border-b border-slate-800 sticky top-0 z-10">
                <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
                    <div>
                        <a href="/" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                            ← Back to Portfolio
                        </a>
                        <h1 className="text-2xl font-bold mt-1 text-white">
                            PHP Notes
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">PHP 8.2</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">OOP</span>
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-5xl px-6 py-10 flex gap-8">
                <aside className="hidden md:block w-60 shrink-0">
                    <div className="sticky top-24 space-y-1">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Contents</p>
                        {sections.map((s, i) => {
                            const color = sectionColors[i % sectionColors.length];
                            return (
                                <a key={s.id} href={`#${s.id}`}
                                    className={`block text-xs font-medium py-1.5 px-3 rounded-lg transition-all ${color.title} ${color.hover}`}>
                                    {s.title}
                                </a>
                            );
                        })}
                    </div>
                </aside>

                <main className="flex-1 space-y-4">
                    {sections.map((section, i) => {
                        const color = sectionColors[i % sectionColors.length];
                        const isOpen = activeSection === section.id;
                        return (
                            <div key={section.id} id={section.id} className={`rounded-2xl border ${color.border} overflow-hidden shadow-sm`}>
                                <button
                                    className={`w-full text-left px-6 py-4 font-bold text-sm flex justify-between items-center ${color.bg} ${color.hover} transition-colors`}
                                    onClick={() => setActiveSection(isOpen ? null : section.id)}
                                >
                                    <span className={color.title}>{section.title}</span>
                                    <span className={`text-xl font-light ${color.title}`}>{isOpen ? '−' : '+'}</span>
                                </button>
                                {isOpen && (
                                    <div className="bg-slate-900 px-6 pb-6 pt-4 space-y-5">
                                        {section.content.map((item, j) => (
                                            <div key={j}>
                                                <p className={`text-xs font-semibold mb-2 uppercase tracking-wide ${color.title}`}>{item.heading}</p>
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
