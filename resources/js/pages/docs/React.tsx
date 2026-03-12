import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-blue-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-indigo-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-violet-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-purple-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-pink-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-rose-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-sky-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-amber-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'what-is-react',
        title: '1. What is React?',
        content: [
            {
                heading: 'React in simple words',
                code: `React = JavaScript library for building UI.

Instead of writing HTML pages, you write "components".
Each component is a function that returns HTML-like code (JSX).

Plain HTML way:
  index.html → about.html → contact.html  (separate files)

React way:
  App.tsx → shows different components based on route
           → no full page reload
           → feels fast like a native app`,
            },
            {
                heading: 'This project uses React with TypeScript (.tsx files)',
                code: `// .tsx = TypeScript + JSX (HTML inside JavaScript)
// .ts  = TypeScript only (no HTML)
// .jsx = JavaScript + JSX
// .js  = plain JavaScript

// In this project all React files are .tsx`,
            },
        ],
    },
    {
        id: 'component',
        title: '2. Components (Building Blocks)',
        content: [
            {
                heading: 'A component is just a function',
                code: `// Simplest component
function Hello() {
    return <h1>Hello World</h1>;
}

// Arrow function style (same thing)
const Hello = () => {
    return <h1>Hello World</h1>;
}

// Short return (one line)
const Hello = () => <h1>Hello World</h1>;`,
            },
            {
                heading: 'Component rules',
                code: `// 1. Name MUST start with capital letter
function myComponent() { }   // ❌ wrong
function MyComponent() { }   // ✅ correct

// 2. Must return ONE root element
return (
    <div>           // ← one root
        <h1>Title</h1>
        <p>Text</p>
    </div>
);

// Or use Fragment (no extra div in HTML)
return (
    <>
        <h1>Title</h1>
        <p>Text</p>
    </>
);`,
            },
            {
                heading: 'Export (so other files can use it)',
                code: `// Default export (one per file)
export default function MyPage() {
    return <div>Hello</div>;
}

// Named export (multiple per file)
export function Button() {
    return <button>Click</button>;
}

// Import in another file
import MyPage from './MyPage';           // default
import { Button } from './components';   // named`,
            },
        ],
    },
    {
        id: 'jsx',
        title: '3. JSX (HTML inside JavaScript)',
        content: [
            {
                heading: 'JSX differences from HTML',
                code: `// HTML uses: class
// JSX uses:  className
<div class="box">         // ❌ HTML
<div className="box">     // ✅ JSX

// HTML uses: for (in label)
// JSX uses:  htmlFor
<label for="name">        // ❌ HTML
<label htmlFor="name">    // ✅ JSX

// Self-closing tags must close
<input>                   // ❌ HTML
<input />                 // ✅ JSX
<br>                      // ❌
<br />                    // ✅

// Inline styles use object, not string
<div style="color: red">           // ❌ HTML
<div style={{ color: 'red' }}>     // ✅ JSX`,
            },
            {
                heading: 'Use JavaScript inside JSX with { }',
                code: `const name = 'Rahul';
const age = 22;

return (
    <div>
        <p>Hello {name}</p>              // variables
        <p>Age: {age + 1}</p>            // expressions
        <p>{2 + 2}</p>                   // math
        <p>{name.toUpperCase()}</p>      // methods
        <p>{'hello'.length}</p>          // string methods
    </div>
);`,
            },
        ],
    },
    {
        id: 'props',
        title: '4. Props (Pass Data to Components)',
        content: [
            {
                heading: 'Send and receive props',
                code: `// Parent sends props
<UserCard name="Rahul" age={22} isAdmin={true} />

// Child receives props
function UserCard({ name, age, isAdmin }) {
    return (
        <div>
            <p>{name}</p>
            <p>{age}</p>
            {isAdmin && <p>Admin User</p>}
        </div>
    );
}`,
            },
            {
                heading: 'Props with TypeScript types',
                code: `// Define types for props
type UserCardProps = {
    name: string;
    age: number;
    isAdmin?: boolean;   // ? means optional
};

function UserCard({ name, age, isAdmin = false }: UserCardProps) {
    return <p>{name} - {age}</p>;
}`,
            },
            {
                heading: 'children prop (wrap content)',
                code: `function Card({ children }: { children: React.ReactNode }) {
    return (
        <div className="border p-4 rounded">
            {children}
        </div>
    );
}

// Usage:
<Card>
    <h1>Title</h1>
    <p>Any content here</p>
</Card>`,
            },
        ],
    },
    {
        id: 'state',
        title: '5. State (Data That Changes)',
        content: [
            {
                heading: 'useState hook',
                code: `import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    //     ^value  ^setter    ^initial value

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Add</button>
            <button onClick={() => setCount(count - 1)}>Sub</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}`,
            },
            {
                heading: 'State with string (input field)',
                code: `function NameInput() {
    const [name, setName] = useState('');

    return (
        <div>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name"
            />
            <p>Hello, {name}!</p>
        </div>
    );
}`,
            },
            {
                heading: 'State with object',
                code: `const [user, setUser] = useState({ name: '', email: '' });

// Update one field (spread the rest)
setUser({ ...user, name: 'Rahul' });`,
            },
            {
                heading: 'State with boolean (toggle)',
                code: `const [isOpen, setIsOpen] = useState(false);

<button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
{isOpen && <div>Content here</div>}`,
            },
        ],
    },
    {
        id: 'events',
        title: '6. Events',
        content: [
            {
                heading: 'Common event handlers',
                code: `// Click
<button onClick={() => alert('clicked')}>Click</button>

// Input change
<input onChange={(e) => setValue(e.target.value)} />

// Form submit
<form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>

// Mouse hover
<div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>

// Key press
<input onKeyDown={(e) => { if (e.key === 'Enter') submit(); }} />`,
            },
            {
                heading: 'Event function vs inline',
                code: `// Inline (simple)
<button onClick={() => setCount(count + 1)}>Add</button>

// Function (cleaner for complex logic)
function handleClick() {
    setCount(count + 1);
    console.log('clicked');
}
<button onClick={handleClick}>Add</button>

// IMPORTANT: don't call the function directly
<button onClick={handleClick}>   // ✅ correct
<button onClick={handleClick()}> // ❌ wrong (runs on render)`,
            },
        ],
    },
    {
        id: 'lists',
        title: '7. Lists & Conditions',
        content: [
            {
                heading: 'Render a list with .map()',
                code: `const fruits = ['Apple', 'Mango', 'Banana'];

return (
    <ul>
        {fruits.map((fruit) => (
            <li key={fruit}>{fruit}</li>
            //  ^^^ key is required for lists!
        ))}
    </ul>
);

// List of objects
const users = [{ id: 1, name: 'Rahul' }, { id: 2, name: 'KR' }];

return (
    <ul>
        {users.map((user) => (
            <li key={user.id}>{user.name}</li>
        ))}
    </ul>
);`,
            },
            {
                heading: 'Conditional rendering',
                code: `const isLoggedIn = true;

// Ternary (if/else)
{isLoggedIn ? <p>Welcome!</p> : <p>Please login</p>}

// && (show only if true)
{isLoggedIn && <p>Welcome!</p>}

// if/else before return
function Page({ isLoggedIn }) {
    if (!isLoggedIn) {
        return <p>Please login</p>;
    }
    return <p>Welcome!</p>;
}`,
            },
        ],
    },
    {
        id: 'hooks',
        title: '8. Common Hooks',
        content: [
            {
                heading: 'useEffect — run code on load or change',
                code: `import { useEffect, useState } from 'react';

// Run once on page load
useEffect(() => {
    console.log('Page loaded');
}, []);   // ← empty [] = run once

// Run when value changes
useEffect(() => {
    console.log('count changed to', count);
}, [count]);  // ← run when count changes

// Fetch data on load
useEffect(() => {
    fetch('/api/users')
        .then(res => res.json())
        .then(data => setUsers(data));
}, []);`,
            },
            {
                heading: 'useRef — access DOM element directly',
                code: `import { useRef } from 'react';

function Form() {
    const inputRef = useRef(null);

    function focusInput() {
        inputRef.current.focus();   // focus the input
    }

    return (
        <div>
            <input ref={inputRef} />
            <button onClick={focusInput}>Focus</button>
        </div>
    );
}`,
            },
            {
                heading: 'useMemo — cache expensive calculation',
                code: `import { useMemo } from 'react';

const expensiveResult = useMemo(() => {
    return heavyCalculation(data);
}, [data]);  // only recalculate when data changes`,
            },
        ],
    },
    {
        id: 'typescript',
        title: '9. React + TypeScript',
        content: [
            {
                heading: 'Type common things',
                code: `// String, number, boolean
const [name, setName] = useState<string>('');
const [count, setCount] = useState<number>(0);
const [isOpen, setIsOpen] = useState<boolean>(false);

// Array
const [items, setItems] = useState<string[]>([]);

// Object
type User = { id: number; name: string; email: string };
const [user, setUser] = useState<User | null>(null);

// Props
type ButtonProps = {
    label: string;
    onClick: () => void;
    disabled?: boolean;
};
function Button({ label, onClick, disabled = false }: ButtonProps) {
    return <button onClick={onClick} disabled={disabled}>{label}</button>;
}`,
            },
            {
                heading: 'Event types',
                code: `// Input change event
onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}

// Button click event
onClick={(e: React.MouseEvent<HTMLButtonElement>) => handleClick()}

// Form submit event
onSubmit={(e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); }}`,
            },
        ],
    },
    {
        id: 'inertia',
        title: '10. React with Inertia.js (This Project)',
        content: [
            {
                heading: 'Every page is a React component in resources/js/pages/',
                code: `// resources/js/pages/dashboard.tsx
export default function Dashboard({ user, posts }: { user: User, posts: Post[] }) {
    return (
        <div>
            <h1>Hello {user.name}</h1>
        </div>
    );
}
// Props come from the Laravel controller automatically`,
            },
            {
                heading: 'Navigate without page reload',
                code: `import { Link } from '@inertiajs/react';

<Link href="/about">About</Link>       // like <a> but no full reload
<Link href="/dashboard" method="post"> // POST link
<Link href="/users/1" method="delete"> // DELETE link`,
            },
            {
                heading: 'useForm — submit forms to Laravel',
                code: `import { useForm } from '@inertiajs/react';

const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
});

function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/users');   // sends POST to Laravel route
}

return (
    <form onSubmit={submit}>
        <input value={data.name} onChange={e => setData('name', e.target.value)} />
        {errors.name && <p className="text-red-500">{errors.name}</p>}
        <button disabled={processing}>Submit</button>
    </form>
);`,
            },
            {
                heading: 'usePage — access shared props (like auth user)',
                code: `import { usePage } from '@inertiajs/react';

function Navbar() {
    const { auth } = usePage().props;

    return (
        <nav>
            {auth.user ? <p>Hello {auth.user.name}</p> : <a href="/login">Login</a>}
        </nav>
    );
}`,
            },
        ],
    },
    {
        id: 'tips',
        title: '11. Common Errors & Tips',
        content: [
            {
                heading: 'Each child in a list must have a unique key',
                code: `// ❌ Missing key
{items.map(item => <li>{item}</li>)}

// ✅ With key
{items.map(item => <li key={item.id}>{item.name}</li>)}`,
            },
            {
                heading: 'Cannot update state of unmounted component',
                code: `// Always clean up useEffect if doing async work
useEffect(() => {
    let active = true;
    fetchData().then(data => {
        if (active) setData(data);
    });
    return () => { active = false; };  // cleanup
}, []);`,
            },
            {
                heading: 'Too many re-renders',
                code: `// ❌ Calling setter directly in render
const [count, setCount] = useState(0);
setCount(count + 1);  // infinite loop!

// ✅ Only call setter in event handlers or useEffect
<button onClick={() => setCount(count + 1)}>Add</button>`,
            },
            {
                heading: 'Vite not updating? Clear cache',
                code: `# Stop server, then:
npm run dev`,
            },
        ],
    },
];

export default function ReactDocs() {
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
                            React Notes
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">React 19</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">TypeScript</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">Inertia v2</span>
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
