import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-sky-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-blue-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-indigo-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-violet-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-purple-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'what',
        title: '1. What is Tailwind CSS?',
        content: [
            {
                heading: 'Tailwind vs normal CSS',
                code: `// Normal CSS — write separate .css file
.card {
    background: white;
    padding: 16px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

// Tailwind — write classes directly in HTML/JSX
<div className="bg-white p-4 rounded-lg shadow">

Both do the SAME thing. Tailwind is just faster.`,
            },
            {
                heading: 'How it works',
                code: `// Each class = one CSS property

bg-white       → background-color: white;
p-4            → padding: 1rem; (16px)
rounded-lg     → border-radius: 0.5rem;
shadow         → box-shadow: ...
text-gray-500  → color: rgb(107 114 128);
font-bold      → font-weight: 700;
flex           → display: flex;
hidden         → display: none;`,
            },
        ],
    },
    {
        id: 'spacing',
        title: '2. Spacing (Padding & Margin)',
        content: [
            {
                heading: 'Padding',
                code: `p-4        padding: all sides (1rem = 16px)
px-4       padding: left + right
py-4       padding: top + bottom
pt-4       padding: top only
pr-4       padding: right only
pb-4       padding: bottom only
pl-4       padding: left only

// Size scale (multiplied by 4px)
p-0   = 0px
p-1   = 4px
p-2   = 8px
p-3   = 12px
p-4   = 16px
p-5   = 20px
p-6   = 24px
p-8   = 32px
p-10  = 40px
p-12  = 48px
p-16  = 64px`,
            },
            {
                heading: 'Margin (same pattern as padding)',
                code: `m-4        margin: all sides
mx-4       margin: left + right
my-4       margin: top + bottom
mt-4       margin: top
mr-4       margin: right
mb-4       margin: bottom
ml-4       margin: left

mx-auto    margin: left + right auto (center element)`,
            },
            {
                heading: 'Gap (for flex/grid)',
                code: `gap-4      gap between all items
gap-x-4    gap between columns
gap-y-4    gap between rows`,
            },
        ],
    },
    {
        id: 'sizing',
        title: '3. Sizing (Width & Height)',
        content: [
            {
                heading: 'Width',
                code: `w-4        width: 1rem (16px)
w-full     width: 100%
w-screen   width: 100vw
w-auto     width: auto
w-1/2      width: 50%
w-1/3      width: 33.33%
w-1/4      width: 25%
w-2/3      width: 66.66%
w-fit      width: fit-content
w-max      width: max-content
max-w-sm   max-width: 24rem
max-w-md   max-width: 28rem
max-w-lg   max-width: 32rem
max-w-xl   max-width: 36rem
max-w-2xl  max-width: 42rem
max-w-4xl  max-width: 56rem
max-w-5xl  max-width: 64rem`,
            },
            {
                heading: 'Height',
                code: `h-4        height: 1rem
h-full     height: 100%
h-screen   height: 100vh
h-auto     height: auto
min-h-screen  min-height: 100vh`,
            },
        ],
    },
    {
        id: 'typography',
        title: '4. Typography',
        content: [
            {
                heading: 'Font size',
                code: `text-xs      font-size: 0.75rem  (12px)
text-sm      font-size: 0.875rem (14px)
text-base    font-size: 1rem     (16px) ← default
text-lg      font-size: 1.125rem (18px)
text-xl      font-size: 1.25rem  (20px)
text-2xl     font-size: 1.5rem   (24px)
text-3xl     font-size: 1.875rem (30px)
text-4xl     font-size: 2.25rem  (36px)
text-5xl     font-size: 3rem     (48px)`,
            },
            {
                heading: 'Font weight',
                code: `font-thin        font-weight: 100
font-light       font-weight: 300
font-normal      font-weight: 400
font-medium      font-weight: 500
font-semibold    font-weight: 600
font-bold        font-weight: 700
font-extrabold   font-weight: 800
font-black       font-weight: 900`,
            },
            {
                heading: 'Text alignment & decoration',
                code: `text-left       text-align: left
text-center     text-align: center
text-right      text-align: right

underline       text-decoration: underline
line-through    text-decoration: line-through
no-underline    text-decoration: none

uppercase       text-transform: uppercase
lowercase       text-transform: lowercase
capitalize      text-transform: capitalize

tracking-tight  letter-spacing: tight
tracking-wide   letter-spacing: wide
tracking-widest letter-spacing: widest

leading-tight   line-height: tight
leading-relaxed line-height: relaxed
leading-loose   line-height: loose`,
            },
        ],
    },
    {
        id: 'colors',
        title: '5. Colors',
        content: [
            {
                heading: 'Text & Background colors',
                code: `// Pattern: {property}-{color}-{shade}
// Shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

text-gray-500       color: gray (medium)
text-gray-900       color: gray (dark)
text-red-500        color: red
text-blue-600       color: blue
text-green-500      color: green
text-white          color: white
text-black          color: black

bg-white            background: white
bg-gray-50          background: very light gray
bg-gray-100         background: light gray
bg-gray-900         background: dark gray
bg-red-500          background: red
bg-blue-600         background: blue
bg-transparent      background: transparent`,
            },
            {
                heading: 'Gradient backgrounds',
                code: `// Direction
bg-gradient-to-r    left to right
bg-gradient-to-l    right to left
bg-gradient-to-t    bottom to top
bg-gradient-to-b    top to bottom
bg-gradient-to-br   top-left to bottom-right

// Colors
from-red-500
via-purple-500      (middle color — optional)
to-blue-500

// Example
<div className="bg-gradient-to-r from-purple-500 to-pink-500">`,
            },
            {
                heading: 'Opacity',
                code: `text-gray-500/50    // 50% opacity text
bg-black/30         // 30% opacity background
border-gray-200/80  // 80% opacity border`,
            },
        ],
    },
    {
        id: 'flexbox',
        title: '6. Flexbox',
        content: [
            {
                heading: 'Flex basics',
                code: `flex           display: flex
inline-flex    display: inline-flex

flex-row        flex-direction: row (default)
flex-col        flex-direction: column
flex-row-reverse
flex-col-reverse

flex-wrap       flex-wrap: wrap
flex-nowrap     flex-wrap: nowrap`,
            },
            {
                heading: 'Alignment',
                code: `// justify-content (main axis)
justify-start     justify-content: flex-start
justify-center    justify-content: center
justify-end       justify-content: flex-end
justify-between   justify-content: space-between
justify-around    justify-content: space-around

// align-items (cross axis)
items-start       align-items: flex-start
items-center      align-items: center
items-end         align-items: flex-end
items-stretch     align-items: stretch

// Common combo: center everything
<div className="flex items-center justify-center">`,
            },
            {
                heading: 'Flex grow/shrink',
                code: `flex-1         flex: 1 1 0% (take available space)
flex-auto      flex: 1 1 auto
flex-none      flex: none (fixed size)
shrink-0       flex-shrink: 0 (don't shrink)
grow           flex-grow: 1`,
            },
        ],
    },
    {
        id: 'grid',
        title: '7. Grid',
        content: [
            {
                heading: 'Grid basics',
                code: `grid                  display: grid
grid-cols-1           1 column
grid-cols-2           2 equal columns
grid-cols-3           3 equal columns
grid-cols-4           4 equal columns
grid-cols-12          12 columns

gap-4                 gap between cells

// Responsive grid (most common pattern)
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">`,
            },
            {
                heading: 'Span columns',
                code: `col-span-1     spans 1 column
col-span-2     spans 2 columns
col-span-full  spans all columns`,
            },
        ],
    },
    {
        id: 'borders',
        title: '8. Borders & Shadows',
        content: [
            {
                heading: 'Borders',
                code: `border              border: 1px solid
border-2            border: 2px solid
border-t            border-top only
border-b            border-bottom only
border-l            border-left only
border-r            border-right only

border-gray-200     border color
border-gray-800     dark border

rounded             border-radius: 0.25rem
rounded-md          border-radius: 0.375rem
rounded-lg          border-radius: 0.5rem
rounded-xl          border-radius: 0.75rem
rounded-2xl         border-radius: 1rem
rounded-3xl         border-radius: 1.5rem
rounded-full        border-radius: 9999px (circle/pill)`,
            },
            {
                heading: 'Shadows',
                code: `shadow-sm      small shadow
shadow         medium shadow
shadow-md      medium shadow
shadow-lg      large shadow
shadow-xl      extra large shadow
shadow-2xl     biggest shadow
shadow-none    no shadow`,
            },
        ],
    },
    {
        id: 'responsive',
        title: '9. Responsive Design',
        content: [
            {
                heading: 'Breakpoints (mobile first)',
                code: `// No prefix = all screen sizes (mobile first)
// sm:  = 640px and above
// md:  = 768px and above
// lg:  = 1024px and above
// xl:  = 1280px and above
// 2xl: = 1536px and above

// Example: text size changes by screen
<h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">

// Example: columns change by screen
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

// Example: hide on mobile, show on desktop
<div className="hidden md:block">Desktop only</div>
<div className="block md:hidden">Mobile only</div>`,
            },
        ],
    },
    {
        id: 'states',
        title: '10. Hover, Focus & Dark Mode',
        content: [
            {
                heading: 'Hover & Focus states',
                code: `hover:bg-gray-100       // on mouse hover
hover:text-blue-500     // text color on hover
hover:underline

focus:outline-none      // remove outline on focus
focus:ring-2            // add ring on focus
focus:ring-blue-500
focus:border-blue-500

active:bg-gray-200      // when clicked

// Example button
<button className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white px-4 py-2 rounded">`,
            },
            {
                heading: 'Dark mode',
                code: `// Add dark: prefix — applies only in dark mode
bg-white dark:bg-gray-900
text-gray-800 dark:text-gray-100
border-gray-200 dark:border-gray-800

// This project uses class-based dark mode
// Tailwind checks for .dark class on <html>`,
            },
            {
                heading: 'Transitions & Animations',
                code: `transition          transition: all 150ms
transition-colors   transition: color, background-color...
transition-all      transition: all properties
duration-150        150ms
duration-300        300ms
ease-in-out         ease timing

// Example
<button className="bg-blue-500 hover:bg-blue-700 transition-colors duration-300">

// Animations
animate-spin        continuous spin
animate-ping        ping effect
animate-pulse       pulse/fade in-out
animate-bounce      bounce up-down`,
            },
        ],
    },
];

export default function TailwindDocs() {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <header className="bg-slate-950/80 backdrop-blur border-b border-slate-800 sticky top-0 z-10">
                <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
                    <div>
                        <a href="/" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">← Back to Portfolio</a>
                        <h1 className="text-2xl font-bold mt-1 text-white">Tailwind CSS Notes</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">Tailwind v4</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">Utility CSS</span>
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
