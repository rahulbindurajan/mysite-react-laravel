import { Head, Link, usePage } from '@inertiajs/react';

const skillColors = [
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-indigo-500' },
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-red-500' },
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-yellow-500' },
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-cyan-500' },
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-teal-500' },
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-blue-500' },
    { bg: 'bg-slate-50 dark:bg-slate-900', border: 'border-slate-200 dark:border-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-orange-500' },
];

const skills = ['PHP', 'Laravel', 'JavaScript', 'React', 'Tailwind CSS', 'MySQL', 'Git'];

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-slate-950 text-slate-100">

                {/* Navbar */}
                <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-10">
                    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                        <span className="text-lg font-bold text-white tracking-tight">Rahul KR</span>
                        <nav className="flex items-center gap-6 text-sm">
                            <a href="#about" className="text-slate-400 hover:text-white transition-colors">About</a>
                            <a href="#skills" className="text-slate-400 hover:text-white transition-colors">Skills</a>
                            <a href="#contact" className="text-slate-400 hover:text-white transition-colors">Contact</a>
                            {auth.user ? (
                                <Link href="/dashboard" className="rounded bg-indigo-600 px-4 py-1.5 text-sm text-white hover:bg-indigo-500 transition-colors">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href="/login" className="text-slate-400 hover:text-white transition-colors">
                                        Login
                                    </Link>
                                    {canRegister && (
                                        <Link href="/register" className="rounded bg-indigo-600 px-4 py-1.5 text-sm text-white hover:bg-indigo-500 transition-colors">
                                            Register
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <section className="mx-auto max-w-5xl px-6 py-32">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-indigo-400">PHP Developer</p>
                    <h1 className="mb-6 text-6xl font-bold tracking-tight text-white">
                        Rahul KR
                    </h1>
                    <p className="mb-10 max-w-lg text-lg text-slate-400 leading-relaxed">
                        Experienced PHP Developer specializing in Laravel, React, and full-stack web development.
                    </p>
                    <div className="flex gap-4">
                        <a
                            href="#contact"
                            className="rounded bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
                        >
                            Get in touch
                        </a>
                        <a
                            href="#about"
                            className="rounded border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
                        >
                            Learn more
                        </a>
                    </div>
                </section>

                {/* About */}
                <section id="about" className="border-t border-slate-800">
                    <div className="mx-auto max-w-5xl px-6 py-20">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">About</p>
                        <h2 className="mb-6 text-3xl font-bold text-white">About Me</h2>
                        <p className="max-w-2xl text-slate-400 leading-relaxed text-base">
                            I'm an experienced PHP developer with strong expertise in building web applications.
                            I specialize in Laravel, React, and modern full-stack development.
                            I enjoy writing clean, efficient code and delivering reliable solutions for real-world problems.
                        </p>
                    </div>
                </section>

                {/* Skills */}
                <section id="skills" className="border-t border-slate-800">
                    <div className="mx-auto max-w-5xl px-6 py-20">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">Expertise</p>
                        <h2 className="mb-2 text-3xl font-bold text-white">Skills</h2>
                        <p className="mb-10 text-sm text-slate-500">Click Docs to view my notes for each skill</p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                            {skills.map((skill, i) => {
                                const color = skillColors[i % skillColors.length];
                                return (
                                    <div
                                        key={skill}
                                        className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-4 hover:border-slate-600 transition-colors"
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className={`w-2 h-2 rounded-full ${color.dot}`}></span>
                                            <span className="text-sm font-semibold text-slate-200">{skill}</span>
                                        </div>
                                        <Link
                                            href={`/docs/${skill.toLowerCase().replace(' ', '-')}`}
                                            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                                        >
                                            Docs →
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="border-t border-slate-800">
                    <div className="mx-auto max-w-5xl px-6 py-20">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">Contact</p>
                        <h2 className="mb-2 text-3xl font-bold text-white">Get in Touch</h2>
                        <p className="mb-8 text-slate-400">Feel free to reach out via email.</p>
                        <a
                            href="mailto:sendtorahulkr@gmail.com"
                            className="inline-flex items-center gap-3 rounded border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-medium text-slate-200 hover:border-indigo-500 hover:text-white transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            sendtorahulkr@gmail.com
                        </a>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-slate-800">
                    <div className="mx-auto max-w-5xl px-6 py-6 text-center text-sm text-slate-500">
                        &copy; {new Date().getFullYear()} Rahul KR. All rights reserved.
                    </div>
                </footer>

            </div>
        </>
    );
}
