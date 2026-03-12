import { useState } from 'react';

const sectionColors = [
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-orange-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-rose-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-amber-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-yellow-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-lime-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-emerald-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-teal-400', hover: 'hover:bg-slate-800' },
    { bg: 'bg-slate-900', border: 'border-slate-800', title: 'text-cyan-400', hover: 'hover:bg-slate-800' },
];

const sections = [
    {
        id: 'what',
        title: '1. What is Git?',
        content: [
            {
                heading: 'Git in simple words',
                code: `Git = version control system.
It tracks every change you make to your code.

Without Git:                   With Git:
  project_v1.zip                 git commit → saves a snapshot
  project_v2.zip                 git log    → see all history
  project_final.zip              git revert → go back to any point
  project_FINAL2.zip             git branch → work on features safely`,
            },
            {
                heading: 'Setup (first time only)',
                code: `git config --global user.name "Your Name"
git config --global user.email "you@email.com"

# Check config
git config --list`,
            },
        ],
    },
    {
        id: 'basics',
        title: '2. Basic Commands',
        content: [
            {
                heading: 'Start / clone a repo',
                code: `# Start new repo in current folder
git init

# Clone existing repo from GitHub/GitLab
git clone https://github.com/user/repo.git

# Clone into specific folder name
git clone https://github.com/user/repo.git myfolder`,
            },
            {
                heading: 'The 3-step commit cycle',
                code: `# Step 1 — Check what changed
git status

# Step 2 — Stage files (add to commit)
git add filename.php          # specific file
git add .                     # all changed files

# Step 3 — Commit (save snapshot)
git commit -m "your message here"

# Shortcut: stage + commit in one
git commit -am "message"      # only works for tracked files`,
            },
            {
                heading: 'View history',
                code: `git log                       # full history
git log --oneline             # compact one-line view
git log --oneline --graph     # with branch graph
git show abc1234              # show specific commit`,
            },
        ],
    },
    {
        id: 'branch',
        title: '3. Branches',
        content: [
            {
                heading: 'Branch commands',
                code: `# List branches
git branch                    # local branches
git branch -a                 # all (local + remote)

# Create branch
git branch feature-login

# Switch to branch
git checkout feature-login
git switch feature-login      # newer syntax

# Create + switch in one
git checkout -b feature-login
git switch -c feature-login   # newer syntax

# Delete branch
git branch -d feature-login   # safe delete
git branch -D feature-login   # force delete`,
            },
            {
                heading: 'Merge branch',
                code: `# Go to main branch first
git checkout main

# Merge feature branch into main
git merge feature-login

# Delete feature branch after merge
git branch -d feature-login`,
            },
        ],
    },
    {
        id: 'remote',
        title: '4. Remote (GitHub / GitLab)',
        content: [
            {
                heading: 'Push & Pull',
                code: `# Link local repo to remote
git remote add origin https://github.com/user/repo.git

# First push (set upstream)
git push -u origin main

# Push after that
git push

# Pull latest from remote
git pull

# Fetch (download but don't merge)
git fetch`,
            },
            {
                heading: 'Check remote',
                code: `git remote -v                 # list remotes
git remote remove origin      # remove remote link`,
            },
        ],
    },
    {
        id: 'undo',
        title: '5. Undo & Fix Mistakes',
        content: [
            {
                heading: 'Undo staged / unstaged changes',
                code: `# Unstage a file (keep changes)
git restore --staged filename.php

# Discard changes in working directory (permanent!)
git restore filename.php

# Undo last commit (keep changes staged)
git reset --soft HEAD~1

# Undo last commit (keep changes unstaged)
git reset --mixed HEAD~1

# Undo last commit (delete changes — careful!)
git reset --hard HEAD~1`,
            },
            {
                heading: 'Fix last commit message',
                code: `git commit --amend -m "corrected message"
# Only use this before pushing!`,
            },
            {
                heading: 'Revert (safe undo — creates new commit)',
                code: `git revert abc1234            # undo a specific commit safely
# This is safe to use even after pushing`,
            },
        ],
    },
    {
        id: 'stash',
        title: '6. Stash (Save Work Temporarily)',
        content: [
            {
                heading: 'Stash commands',
                code: `# Save current changes temporarily
git stash

# Save with a label
git stash push -m "work in progress login"

# List stashes
git stash list

# Apply last stash (keep in stash list)
git stash apply

# Apply and remove from list
git stash pop

# Apply specific stash
git stash apply stash@{2}

# Delete a stash
git stash drop stash@{0}

# Clear all stashes
git stash clear`,
            },
        ],
    },
    {
        id: 'gitignore',
        title: '7. .gitignore',
        content: [
            {
                heading: 'What to ignore',
                code: `# .gitignore file — files Git should NOT track

# Environment & secrets
.env
.env.local

# Dependencies (can be reinstalled)
node_modules/
vendor/

# Build output
/public/build/
/dist/

# System files
.DS_Store
Thumbs.db

# IDE files
.idea/
.vscode/

# Log files
*.log
storage/logs/`,
            },
            {
                heading: 'Remove already tracked file from git',
                code: `# If you added .env to .gitignore but it was already committed:
git rm --cached .env
git commit -m "remove .env from tracking"`,
            },
        ],
    },
    {
        id: 'workflow',
        title: '8. Daily Workflow',
        content: [
            {
                heading: 'Typical day working on a project',
                code: `# 1. Pull latest changes
git pull

# 2. Create a feature branch
git switch -c feature-navbar

# 3. Work on code...

# 4. Check what changed
git status
git diff

# 5. Stage and commit
git add .
git commit -m "add navbar component"

# 6. Push to remote
git push -u origin feature-navbar

# 7. Create Pull Request on GitHub/GitLab UI

# 8. After merge, clean up
git switch main
git pull
git branch -d feature-navbar`,
            },
            {
                heading: 'Most used commands summary',
                code: `git status          # what changed?
git add .           # stage all
git commit -m ""    # save snapshot
git push            # upload to remote
git pull            # download from remote
git log --oneline   # see history
git branch          # list branches
git switch -c name  # create + switch branch
git merge name      # merge branch`,
            },
        ],
    },
];

export default function GitDocs() {
    const [activeSection, setActiveSection] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <header className="bg-slate-950/80 backdrop-blur border-b border-slate-800 sticky top-0 z-10">
                <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
                    <div>
                        <a href="/" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">← Back to Portfolio</a>
                        <h1 className="text-2xl font-bold mt-1 text-white">Git Notes</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">Git</span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">Version Control</span>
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
