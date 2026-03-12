import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-blue-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-sky-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-indigo-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-violet-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-purple-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-pink-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'basics',
        title: '1. MySQL Basics',
        content: [
            {
                heading: 'What is MySQL',
                code: `MySQL = relational database management system (RDBMS).
Data is stored in tables (like Excel sheets).
Tables have rows (records) and columns (fields).

Database
  └── Table: users
        ├── id | name   | email
        ├── 1  | Rahul  | r@r.com
        └── 2  | KR     | kr@kr.com`,
            },
            {
                heading: 'Login to MySQL (terminal)',
                code: `mysql -u root -p
# enter password when prompted

# Or if no password
mysql -u root`,
            },
        ],
    },
    {
        id: 'database',
        title: '2. Database Commands',
        content: [
            {
                heading: 'Manage databases',
                code: `-- Show all databases
SHOW DATABASES;

-- Create database
CREATE DATABASE myapp;

-- Use a database
USE myapp;

-- Show current database
SELECT DATABASE();

-- Delete database (careful!)
DROP DATABASE myapp;`,
            },
        ],
    },
    {
        id: 'tables',
        title: '3. Tables',
        content: [
            {
                heading: 'Create a table',
                code: `CREATE TABLE users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    age        INT,
    is_active  BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
            },
            {
                heading: 'Common data types',
                code: `INT              -- whole number (1, 2, 100)
BIGINT           -- large whole number
FLOAT / DOUBLE   -- decimal number
VARCHAR(255)     -- string with max length
TEXT             -- long text (no max)
BOOLEAN          -- true / false (stored as 1/0)
DATE             -- 2025-03-12
DATETIME         -- 2025-03-12 10:30:00
TIMESTAMP        -- auto-updates on insert/update
JSON             -- JSON data (MySQL 5.7+)`,
            },
            {
                heading: 'Modify & delete tables',
                code: `-- Show all tables
SHOW TABLES;

-- See table structure
DESCRIBE users;
DESC users;

-- Add a column
ALTER TABLE users ADD COLUMN phone VARCHAR(20);

-- Modify a column
ALTER TABLE users MODIFY COLUMN name VARCHAR(200);

-- Rename a column
ALTER TABLE users RENAME COLUMN old_name TO new_name;

-- Delete a column
ALTER TABLE users DROP COLUMN phone;

-- Delete table
DROP TABLE users;

-- Empty table (keep structure)
TRUNCATE TABLE users;`,
            },
        ],
    },
    {
        id: 'crud',
        title: '4. CRUD (Insert, Select, Update, Delete)',
        content: [
            {
                heading: 'INSERT — add data',
                code: `-- Insert one row
INSERT INTO users (name, email, password)
VALUES ('Rahul', 'r@r.com', 'hashed_password');

-- Insert multiple rows
INSERT INTO users (name, email, password) VALUES
    ('Rahul', 'r@r.com', 'pass1'),
    ('KR',    'kr@kr.com', 'pass2'),
    ('Ali',   'ali@ali.com', 'pass3');`,
            },
            {
                heading: 'SELECT — read data',
                code: `-- Get all columns
SELECT * FROM users;

-- Get specific columns
SELECT id, name, email FROM users;

-- With condition
SELECT * FROM users WHERE id = 1;
SELECT * FROM users WHERE name = 'Rahul';
SELECT * FROM users WHERE age > 18;

-- Multiple conditions
SELECT * FROM users WHERE age > 18 AND is_active = 1;
SELECT * FROM users WHERE city = 'Kerala' OR city = 'Mumbai';

-- Order results
SELECT * FROM users ORDER BY name ASC;
SELECT * FROM users ORDER BY created_at DESC;

-- Limit results
SELECT * FROM users LIMIT 10;
SELECT * FROM users LIMIT 10 OFFSET 20;  -- pagination

-- Search (like LIKE)
SELECT * FROM users WHERE name LIKE '%rahul%';
SELECT * FROM users WHERE email LIKE '%@gmail.com';`,
            },
            {
                heading: 'UPDATE — modify data',
                code: `-- Update one field
UPDATE users SET name = 'New Name' WHERE id = 1;

-- Update multiple fields
UPDATE users
SET name = 'New Name', email = 'new@email.com'
WHERE id = 1;

-- ⚠️ Without WHERE = updates ALL rows!
UPDATE users SET is_active = 0;  -- disables ALL users`,
            },
            {
                heading: 'DELETE — remove data',
                code: `-- Delete one row
DELETE FROM users WHERE id = 1;

-- Delete with condition
DELETE FROM users WHERE is_active = 0;

-- ⚠️ Without WHERE = deletes ALL rows!
DELETE FROM users;`,
            },
        ],
    },
    {
        id: 'joins',
        title: '5. JOINs',
        content: [
            {
                heading: 'Table relationships example',
                code: `-- users table        posts table
-- id | name          id | title      | user_id
-- 1  | Rahul         1  | Hello      | 1
-- 2  | KR            2  | Laravel    | 1
                       3  | React      | 2`,
            },
            {
                heading: 'INNER JOIN — matching rows in both tables',
                code: `SELECT users.name, posts.title
FROM posts
INNER JOIN users ON posts.user_id = users.id;

-- Result:
-- name  | title
-- Rahul | Hello
-- Rahul | Laravel
-- KR    | React`,
            },
            {
                heading: 'LEFT JOIN — all rows from left + matches from right',
                code: `SELECT users.name, posts.title
FROM users
LEFT JOIN posts ON posts.user_id = users.id;

-- Shows all users even if they have no posts (NULL)`,
            },
            {
                heading: 'Aliases (cleaner queries)',
                code: `SELECT u.name, p.title
FROM posts p
INNER JOIN users u ON p.user_id = u.id
WHERE u.id = 1
ORDER BY p.created_at DESC;`,
            },
        ],
    },
    {
        id: 'aggregate',
        title: '6. Aggregate Functions',
        content: [
            {
                heading: 'COUNT, SUM, AVG, MIN, MAX',
                code: `SELECT COUNT(*) FROM users;               -- total rows
SELECT COUNT(*) FROM users WHERE age > 18; -- count with filter

SELECT SUM(price) FROM orders;             -- total sum
SELECT AVG(age) FROM users;                -- average
SELECT MIN(age) FROM users;                -- minimum
SELECT MAX(age) FROM users;                -- maximum

-- Group by
SELECT city, COUNT(*) as total
FROM users
GROUP BY city;

-- Having (filter after GROUP BY)
SELECT city, COUNT(*) as total
FROM users
GROUP BY city
HAVING total > 5;`,
            },
        ],
    },
    {
        id: 'indexes',
        title: '7. Indexes & Keys',
        content: [
            {
                heading: 'Primary & Foreign Keys',
                code: `-- Primary key (unique identifier per row)
id INT AUTO_INCREMENT PRIMARY KEY

-- Foreign key (links to another table)
CREATE TABLE posts (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    title   VARCHAR(255) NOT NULL,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
-- ON DELETE CASCADE = delete posts when user is deleted`,
            },
            {
                heading: 'Indexes (speed up queries)',
                code: `-- Add index
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_user_id ON posts(user_id);

-- Show indexes
SHOW INDEX FROM users;

-- Remove index
DROP INDEX idx_email ON users;`,
            },
        ],
    },
    {
        id: 'laravel',
        title: '8. MySQL in Laravel (Eloquent)',
        content: [
            {
                heading: 'In Laravel you never write raw SQL (mostly)',
                code: `// Migration creates the table
Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('email')->unique();
    $table->timestamps();
});

// Eloquent = PHP instead of SQL
User::all();                                // SELECT * FROM users
User::find(1);                              // SELECT * WHERE id = 1
User::where('age', '>', 18)->get();         // SELECT * WHERE age > 18
User::where('name', 'like', '%Rahul%')->get();
User::orderBy('name')->limit(10)->get();
User::count();
User::create(['name' => 'Rahul']);
User::find(1)->update(['name' => 'New']);
User::find(1)->delete();`,
            },
            {
                heading: 'Raw SQL in Laravel (when needed)',
                code: `use Illuminate\\Support\\Facades\\DB;

DB::select('SELECT * FROM users WHERE id = ?', [1]);
DB::insert('INSERT INTO users (name) VALUES (?)', ['Rahul']);
DB::update('UPDATE users SET name = ? WHERE id = ?', ['KR', 1]);
DB::delete('DELETE FROM users WHERE id = ?', [1]);`,
            },
        ],
    },
    {
        id: 'tips',
        title: '9. Tips & Common Mistakes',
        content: [
            {
                heading: 'Always use WHERE in UPDATE and DELETE',
                code: `-- ❌ VERY DANGEROUS — affects ALL rows
UPDATE users SET password = 'hacked';
DELETE FROM users;

-- ✅ Always specify which row
UPDATE users SET password = 'new' WHERE id = 1;
DELETE FROM users WHERE id = 1;`,
            },
            {
                heading: 'Use LIMIT when testing',
                code: `-- When testing a query, limit results first
SELECT * FROM users LIMIT 5;
-- Then remove LIMIT when you're sure`,
            },
            {
                heading: 'Backup before big changes',
                code: `# Export database
mysqldump -u root -p mydb > backup.sql

# Import database
mysql -u root -p mydb < backup.sql`,
            },
        ],
    },
];

export default function MysqlDocs() {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <header className="bg-slate-950/80 backdrop-blur border-b border-slate-800 sticky top-0 z-10">
                <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
                    <div>
                        <a href="/" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">← Back to Portfolio</a>
                        <h1 className="text-2xl font-bold mt-1 text-white">MySQL Notes</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">MySQL</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">SQL</span>
                    </div>
                </div>
            </header>
            <div className="mx-auto max-w-5xl px-6 py-10 flex gap-8">
                <aside className="hidden md:block w-60 shrink-0">
                    <div className="sticky top-24 space-y-1">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Contents</p>
                        {sections.map((s, i) => {
                            const color = sectionColors[i % sectionColors.length];
                            return <a key={s.id} href={`#${s.id}`} className={`block text-xs font-medium py-1.5 px-3 rounded-lg transition-all ${color.title} ${color.hover}`}>{s.title}</a>;
                        })}
                    </div>
                </aside>
                <main className="flex-1 space-y-4">
                    {sections.map((section, i) => {
                        const color = sectionColors[i % sectionColors.length];
                        const isOpen = activeSection === section.id;
                        return (
                            <div key={section.id} id={section.id} className={`rounded-2xl border ${color.border} overflow-hidden shadow-sm`}>
                                <button className={`w-full text-left px-6 py-4 font-bold text-sm flex justify-between items-center ${color.bg} ${color.hover} transition-colors`} onClick={() => setActiveSection(isOpen ? null : section.id)}>
                                    <span className={color.title}>{section.title}</span>
                                    <span className={`text-xl font-light ${color.title}`}>{isOpen ? '−' : '+'}</span>
                                </button>
                                {isOpen && (
                                    <div className="bg-slate-900 px-6 pb-6 pt-4 space-y-5">
                                        {section.content.map((item, j) => (
                                            <div key={j}>
                                                <p className={`text-xs font-semibold mb-2 uppercase tracking-wide ${color.title}`}>{item.heading}</p>
                                                <pre className="bg-gray-950 text-green-400 text-xs rounded-xl p-4 overflow-x-auto leading-relaxed whitespace-pre-wrap border border-gray-800"><code>{item.code}</code></pre>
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
