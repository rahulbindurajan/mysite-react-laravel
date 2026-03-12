import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-yellow-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-amber-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-orange-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-lime-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-sky-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-blue-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-violet-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-pink-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'basics',
        title: '1. Variables & Data Types',
        content: [
            {
                heading: 'var vs let vs const',
                code: `var name = "old way";     // avoid — function scoped, can redeclare
let age  = 22;            // use for values that change
const PI = 3.14;          // use for values that don't change

// const with objects/arrays — object itself can't change, but contents can
const user = { name: "Rahul" };
user.name = "KR";         // ✅ allowed
user = {};                // ❌ error`,
            },
            {
                heading: 'Data types',
                code: `let str    = "Hello";        // String
let num    = 42;             // Number (int + float same type)
let float  = 3.14;           // Number
let bool   = true;           // Boolean
let empty  = null;           // Null (intentionally empty)
let undef  = undefined;      // Undefined (not assigned)
let arr    = [1, 2, 3];      // Array
let obj    = { key: "val" }; // Object

// Check type
typeof "hello"     // "string"
typeof 42          // "number"
typeof true        // "boolean"
typeof null        // "object" (quirk of JS!)
typeof undefined   // "undefined"
Array.isArray([])  // true`,
            },
        ],
    },
    {
        id: 'strings',
        title: '2. Strings',
        content: [
            {
                heading: 'Template literals (best way)',
                code: `const name = "Rahul";
const age  = 22;

// Old way (concatenation)
"Hello " + name + ", age " + age;

// Modern way (template literal) ← use this
\`Hello \${name}, age \${age}\`
\`Result: \${2 + 2}\`
\`\${name.toUpperCase()}\``,
            },
            {
                heading: 'Common string methods',
                code: `const str = "Hello World";

str.length             // 11
str.toLowerCase()      // "hello world"
str.toUpperCase()      // "HELLO WORLD"
str.includes("World")  // true
str.startsWith("Hello")// true
str.endsWith("World")  // true
str.replace("World", "JS")  // "Hello JS"
str.replaceAll("l", "L")    // "HeLLo WorLd"
str.trim()             // remove spaces
str.split(" ")         // ["Hello", "World"]
str.slice(0, 5)        // "Hello"
str.indexOf("World")   // 6
str.padStart(10, "0")  // "00000Hello" ... (10 chars)`,
            },
        ],
    },
    {
        id: 'arrays',
        title: '3. Arrays',
        content: [
            {
                heading: 'Array methods (most important)',
                code: `const nums = [1, 2, 3, 4, 5];

// Add / Remove
nums.push(6);              // add to end
nums.pop();                // remove from end
nums.unshift(0);           // add to start
nums.shift();              // remove from start

// Find
nums.includes(3);          // true
nums.indexOf(3);           // 2
nums.find(n => n > 3);     // 4 (first match)
nums.findIndex(n => n > 3);// 3 (index of first match)

// Transform
nums.map(n => n * 2);      // [2, 4, 6, 8, 10]
nums.filter(n => n > 2);   // [3, 4, 5]
nums.reduce((sum, n) => sum + n, 0); // 15

// Other
nums.sort((a, b) => a - b);  // sort numbers ascending
nums.reverse();              // reverse
nums.slice(1, 3);            // [2, 3] (copy part)
nums.splice(1, 2);           // remove 2 items at index 1
nums.join(", ");             // "1, 2, 3, 4, 5"
nums.flat();                 // flatten nested arrays
[...nums, 6, 7];             // spread — merge/copy`,
            },
            {
                heading: 'Destructuring arrays',
                code: `const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first = 1, second = 2, rest = [3, 4, 5]

// Swap values
let a = 1, b = 2;
[a, b] = [b, a];   // a = 2, b = 1`,
            },
        ],
    },
    {
        id: 'objects',
        title: '4. Objects',
        content: [
            {
                heading: 'Object basics',
                code: `const user = {
    name: "Rahul",
    age: 22,
    address: {
        city: "Kerala",
        country: "India",
    },
    greet() {
        return \`Hello, I'm \${this.name}\`;
    },
};

user.name              // "Rahul"
user["name"]           // "Rahul" (same)
user.address.city      // "Kerala"
user.greet()           // "Hello, I'm Rahul"`,
            },
            {
                heading: 'Destructuring objects',
                code: `const { name, age } = user;           // extract
const { name: userName } = user;     // rename while extracting
const { name, ...rest } = user;      // rest = everything else

// In function parameters
function greet({ name, age }) {
    return \`\${name} is \${age}\`;
}
greet(user);`,
            },
            {
                heading: 'Spread & Object methods',
                code: `// Copy / merge objects
const updated = { ...user, age: 23 };  // copy + override age

Object.keys(user)    // ["name", "age", "address", "greet"]
Object.values(user)  // ["Rahul", 22, {...}, fn]
Object.entries(user) // [["name","Rahul"], ["age",22], ...]`,
            },
        ],
    },
    {
        id: 'functions',
        title: '5. Functions',
        content: [
            {
                heading: 'Function types',
                code: `// Function declaration (hoisted)
function add(a, b) {
    return a + b;
}

// Function expression
const add = function(a, b) {
    return a + b;
};

// Arrow function ← most common in React/modern JS
const add = (a, b) => a + b;
const square = n => n * n;    // single param — no ()
const greet = () => "Hello";  // no params`,
            },
            {
                heading: 'Default & rest params',
                code: `// Default parameter
function greet(name = "Guest") {
    return \`Hello \${name}\`;
}
greet();          // "Hello Guest"
greet("Rahul");   // "Hello Rahul"

// Rest params (collect remaining args)
function sum(...nums) {
    return nums.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4);  // 10`,
            },
        ],
    },
    {
        id: 'async',
        title: '6. Async JavaScript',
        content: [
            {
                heading: 'Promises',
                code: `// Promise
fetch('/api/users')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));`,
            },
            {
                heading: 'async / await (cleaner way)',
                code: `async function getUsers() {
    try {
        const response = await fetch('/api/users');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

// Arrow function async
const getUsers = async () => {
    const res = await fetch('/api/users');
    return await res.json();
};`,
            },
            {
                heading: 'setTimeout / setInterval',
                code: `// Run once after delay (ms)
setTimeout(() => {
    console.log("1 second later");
}, 1000);

// Run repeatedly
const interval = setInterval(() => {
    console.log("every 2 seconds");
}, 2000);

// Stop interval
clearInterval(interval);`,
            },
        ],
    },
    {
        id: 'dom',
        title: '7. DOM (Browser Only)',
        content: [
            {
                heading: 'Select & modify elements',
                code: `// Select
document.getElementById("myId")
document.querySelector(".myClass")    // first match
document.querySelectorAll("p")        // all <p>

// Modify
element.textContent = "New text";
element.innerHTML   = "<b>Bold</b>";
element.style.color = "red";
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("open");

// Create & append
const div = document.createElement("div");
div.textContent = "New element";
document.body.appendChild(div);`,
            },
            {
                heading: 'Events',
                code: `const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
    alert("clicked!");
});

// Common events
// click, dblclick, mouseover, mouseout
// keydown, keyup, keypress
// submit, change, input, focus, blur
// load, resize, scroll`,
            },
        ],
    },
    {
        id: 'modern',
        title: '8. Modern JS (ES6+)',
        content: [
            {
                heading: 'Useful modern features',
                code: `// Optional chaining (?.)
user?.address?.city       // no error if null

// Nullish coalescing (??)
const name = user.name ?? "Guest";  // use "Guest" if null/undefined

// Logical assignment
x ||= "default";    // x = x || "default"
x &&= "new";        // x = x && "new"
x ??= "fallback";   // x = x ?? "fallback"

// Short circuit
const name = isLoggedIn && user.name;   // name or false
const label = name || "Guest";          // name or "Guest"`,
            },
            {
                heading: 'Modules (import / export)',
                code: `// Export
export const PI = 3.14;
export function add(a, b) { return a + b; }
export default function App() { }  // default

// Import
import App from './App';               // default
import { PI, add } from './math';      // named
import * as math from './math';        // all
import App, { PI } from './App';       // both`,
            },
        ],
    },
    {
        id: 'tips',
        title: '9. Tips & Common Mistakes',
        content: [
            {
                heading: 'Equality gotchas',
                code: `// == (loose) vs === (strict) — always use ===
0 == false       // true  ← confusing
0 === false      // false ← correct
"" == false      // true
"" === false     // false
null == undefined  // true
null === undefined // false`,
            },
            {
                heading: 'this keyword',
                code: `// Arrow functions don't have their own 'this'
// Regular functions do

const obj = {
    name: "Rahul",
    greet: function() {
        return this.name;    // ✅ works
    },
    greetArrow: () => {
        return this.name;    // ❌ undefined (this = window)
    },
};`,
            },
            {
                heading: 'console helpers',
                code: `console.log("basic output");
console.error("red error");
console.warn("yellow warning");
console.table([{name:"Rahul"},{name:"KR"}]);  // table view
console.time("label");   // start timer
console.timeEnd("label");// stop timer`,
            },
        ],
    },
    {
        id: 'classes',
        title: '10. Classes (OOP)',
        content: [
            {
                heading: 'Class basics',
                code: `class Animal {
    constructor(name, sound) {
        this.name  = name;
        this.sound = sound;
    }

    speak() {
        return \`\${this.name} says \${this.sound}\`;
    }

    static create(name, sound) {   // static = call on class, not object
        return new Animal(name, sound);
    }
}

const dog = new Animal("Dog", "Woof");
dog.speak();                       // "Dog says Woof"
Animal.create("Cat", "Meow");      // static method`,
            },
            {
                heading: 'Inheritance (extends)',
                code: `class Dog extends Animal {
    constructor(name) {
        super(name, "Woof");       // call parent constructor
        this.tricks = [];
    }

    learn(trick) {
        this.tricks.push(trick);
    }
}

const rex = new Dog("Rex");
rex.speak();                       // "Rex says Woof"
rex.learn("sit");`,
            },
            {
                heading: 'Private fields (ES2022)',
                code: `class BankAccount {
    #balance = 0;                  // private field

    deposit(amount) {
        this.#balance += amount;
    }

    get amount() {                 // getter
        return this.#balance;
    }
}

const acc = new BankAccount();
acc.deposit(100);
acc.amount;                        // 100
acc.#balance;                      // ❌ SyntaxError`,
            },
        ],
    },
    {
        id: 'error',
        title: '11. Error Handling',
        content: [
            {
                heading: 'try / catch / finally',
                code: `try {
    const data = JSON.parse("invalid json");
} catch (error) {
    console.error(error.message);  // SyntaxError: Unexpected token...
} finally {
    console.log("always runs");    // runs whether error or not
}`,
            },
            {
                heading: 'Throw custom errors',
                code: `function divide(a, b) {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
}

try {
    divide(10, 0);
} catch (e) {
    console.error(e.message);      // "Cannot divide by zero"
}`,
            },
            {
                heading: 'Async error handling',
                code: `// With .catch()
fetch('/api/data')
    .then(res => res.json())
    .catch(err => console.error(err));

// With try/catch + async/await
async function load() {
    try {
        const res  = await fetch('/api/data');
        const data = await res.json();
        return data;
    } catch (err) {
        console.error("Failed:", err.message);
    }
}`,
            },
        ],
    },
    {
        id: 'storage',
        title: '12. localStorage & sessionStorage',
        content: [
            {
                heading: 'localStorage (persists after tab close)',
                code: `// Save
localStorage.setItem("name", "Rahul");
localStorage.setItem("user", JSON.stringify({ id: 1, name: "Rahul" }));

// Read
const name = localStorage.getItem("name");           // "Rahul"
const user = JSON.parse(localStorage.getItem("user")); // object

// Remove
localStorage.removeItem("name");

// Clear all
localStorage.clear();`,
            },
            {
                heading: 'sessionStorage (clears when tab is closed)',
                code: `sessionStorage.setItem("token", "abc123");
sessionStorage.getItem("token");       // "abc123"
sessionStorage.removeItem("token");`,
            },
        ],
    },
    {
        id: 'json',
        title: '13. JSON',
        content: [
            {
                heading: 'JSON basics',
                code: `// Object → JSON string
const user = { name: "Rahul", age: 22 };
const json = JSON.stringify(user);
// '{"name":"Rahul","age":22}'

// Pretty print
JSON.stringify(user, null, 2);
// {
//   "name": "Rahul",
//   "age": 22
// }

// JSON string → Object
const obj = JSON.parse('{"name":"Rahul","age":22}');
obj.name;   // "Rahul"`,
            },
        ],
    },
    {
        id: 'math-date',
        title: '14. Math & Date',
        content: [
            {
                heading: 'Math object',
                code: `Math.round(4.6)     // 5
Math.floor(4.9)     // 4  (round down)
Math.ceil(4.1)      // 5  (round up)
Math.abs(-5)        // 5  (absolute)
Math.max(1, 5, 3)   // 5
Math.min(1, 5, 3)   // 1
Math.pow(2, 10)     // 1024
Math.sqrt(16)       // 4
Math.random()       // 0.0 to 0.99...
Math.floor(Math.random() * 10)  // random 0-9`,
            },
            {
                heading: 'Date object',
                code: `const now = new Date();

now.getFullYear()   // 2025
now.getMonth()      // 0-11 (0 = January!)
now.getDate()       // 1-31 (day of month)
now.getDay()        // 0-6 (0 = Sunday)
now.getHours()      // 0-23
now.getMinutes()    // 0-59

// Format
now.toLocaleDateString()    // "3/12/2026"
now.toLocaleTimeString()    // "10:30:00 AM"
now.toISOString()           // "2026-03-12T05:00:00.000Z"

// Timestamp (ms since 1970)
Date.now()`,
            },
        ],
    },
];

export default function JavascriptDocs() {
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
                            JavaScript Notes
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">ES2024</span>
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
