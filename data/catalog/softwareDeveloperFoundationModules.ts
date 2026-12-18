import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const softwareDeveloperFoundationModules: CourseModule[] = [
      {
        id: 'sd-mod-1',
        title: 'Module 1: Developer Tooling, Git & Linux CLI',
        description:
          'Navigate Unix environments fluently, manage processes/permissions, and collaborate safely using Git branching and pull requests.',
        lessons: [
          {
            id: 'sd-git-github',
            title: 'Git & GitHub Workflows — Branching, Rebasing & PRs',
            durationSec: 3600,
            videoUrl: VIDEOS.GIT_CRASH,
            summary:
              'Complete Git & GitHub crash course covering commits, staging, feature branches, merge conflict resolution, rebasing, and clean team pull requests.',
            objectives: [
              'Create focused feature branches and write atomic, descriptive commits.',
              'Resolve merge conflicts cleanly and understand when to merge vs rebase.',
              'Recover safely from local mistakes using `git status`, `git diff`, and `git reflog`.',
            ],
            keyTakeaways: [
              'Never force-push rewritten history onto shared `main` branches.',
              'Keep pull requests small and focused so code reviewers can catch subtle logic bugs.',
              'Run tests locally before pushing commits to avoid blocking CI pipelines.',
              '`git reflog` records local HEAD movements and rescues accidentally reset commits.',
            ],
            conceptNotes: [
              {
                heading: 'Clean Feature Branch Workflow',
                body: 'Sync `main`, create a scoped branch, review staged diffs before committing, and open a pull request.',
                codeSnippet: `git checkout main && git pull origin main
git checkout -b feat/progress-sync
git add -p
git commit -m "Persist lesson timestamps safely"`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand distributed version control snapshots and how Git tracks content hashes.',
                'Initialize repositories, stage selective changes, and inspect diffs before committing.',
                'Create feature branches to isolate experimental work from stable releases.',
                'Push branches to GitHub and collaborate through structured pull request reviews.',
                'Resolve three-way merge conflicts accurately without losing teammate edits.',
                'Compare git merge vs git rebase to maintain a readable commit history.',
                'Inspect historical bugs using git log and git blame across changed files.',
                'Recover lost commits cleanly with git reflog and reset strategies.',
              ],
              3600
            ),
          },
          {
            id: 'sd-linux-cli',
            title: 'Linux Command Line, Shells, Processes & Permissions',
            durationSec: 18000,
            videoUrl: VIDEOS.LINUX_FULL,
            summary:
              'Full 5+ hour Linux engineering course covering file systems, pipes, grep/sed/awk, Unix permissions, systemd processes, SSH, and shell scripting.',
            objectives: [
              'Navigate directories, search logs with `grep`/`find`, and chain commands with Unix pipes.',
              'Manage Unix file ownership (`chown`), permission bits (`chmod`), and process signals.',
              'Write defensive Bash automation scripts with `set -euo pipefail`.',
            ],
            keyTakeaways: [
              'Everything in Linux—devices, sockets, directories—exposes a consistent file descriptor interface.',
              'Compose small single-purpose tools (`grep | sort | uniq -c`) instead of writing ad-hoc scripts.',
              'Apply least-privilege permissions (`600` for SSH keys, `755` for executables) rather than `777`.',
              'Use `ps`, `top`, `ss`, and `journalctl` to diagnose CPU, memory, and port conflicts quickly.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Shell Scripting & Log Triage',
                body: 'Enable strict mode in Bash scripts and combine pipes to summarize error logs rapidly.',
                codeSnippet: `#!/usr/bin/env bash
set -euo pipefail

grep -i "ERROR" /var/log/app.log | awk '{print $1, $2}' | sort | uniq -c | head -n 10`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore the Linux filesystem hierarchy: /etc, /var, /usr, /home, and /proc.',
                'Navigate filesystems quickly and manage files, symlinks, and wildcards cleanly.',
                'Redirect stdout, stderr, and stdin streams cleanly through Unix pipes.',
                'Search codebases and multi-gigabyte logs using grep, ripgrep, find, and awk.',
                'Understand user/group/other read-write-execute bits with chmod and chown.',
                'Monitor running processes, background jobs, and memory pressure with ps and top.',
                'Inspect network sockets, ports, DNS lookups, and SSH remote server sessions.',
                'Automate repetitive developer tasks using defensive Bash scripts.',
              ],
              18000
            ),
          },
        ],
      },
      {
        id: 'sd-mod-2',
        title: 'Module 2: Core Programming, OOP & Static Typing',
        description:
          'Build clean, modular software with Python, Object-Oriented architecture, interfaces, and defensive type safety.',
        lessons: [
          {
            id: 'sd-python-core',
            title: 'Python Programming — Control Flow, Modules & File I/O',
            durationSec: 16200,
            videoUrl: VIDEOS.PYTHON_FULL,
            summary:
              'Full beginner-to-confident Python engineering course covering data types, control flow, functions, virtual environments, file I/O, and exception handling.',
            objectives: [
              'Structure readable functions with explicit type hints and clear return contracts.',
              'Isolate dependencies per project using virtual environments (`venv`).',
              'Handle files and external JSON safely with context managers (`with open(...)`).',
            ],
            keyTakeaways: [
              'Context managers (`with ...`) guarantee file handles and network sockets close even on errors.',
              'Avoid mutable default arguments like `def append(item, arr=[])`—default to `None`.',
              'Use sets and dicts for O(1) membership lookups instead of scanning lists repeatedly.',
              'Write specific `except ValueError` handlers instead of swallowing all errors with bare `except:`.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Context Manager & Type Hints',
                body: 'Pair `with open` with typed dataclasses and explicit exceptions so failures remain traceable.',
                codeSnippet: `from pathlib import Path
import json

def load_config(path: Path) -> dict[str, str]:
    with path.open('r', encoding='utf-8') as f:
        return json.load(f)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Install Python and configure isolated virtual environments per project.',
                'Work cleanly with strings, numbers, lists, tuples, dictionaries, and sets.',
                'Structure readable conditionals, loops, comprehensions, and helper functions.',
                'Trace scope rules and avoid mutable default parameter traps in Python functions.',
                'Handle expected runtime failures cleanly using try, except, else, and finally.',
                'Read and write CSV and JSON files safely using context managers.',
                'Organize reusable modules and packages with clean entry guards.',
                'Build a complete CLI utility combining file I/O, parsing, and unit checks.',
              ],
              16200
            ),
          },
          {
            id: 'sd-oop-design',
            title: 'Object-Oriented Programming & Clean Class Architecture',
            durationSec: 7200,
            videoUrl: VIDEOS.PYTHON_OOP,
            summary:
              'Deep dive into Object-Oriented Programming: classes, encapsulation, inheritance vs composition, polymorphism, and clean SOLID module boundaries.',
            objectives: [
              'Encapsulate invariants inside cohesive classes rather than scattering mutation across scripts.',
              'Prefer composition over deep inheritance hierarchies when modeling evolving software.',
              'Design polymorphic interfaces so components swap cleanly during testing.',
            ],
            keyTakeaways: [
              'Prefer composition ("has-a") over multi-level inheritance ("is-a") to avoid rigid coupling.',
              'Keep constructors simple and validate object invariants up front.',
              'Dependency injection lets tests swap real payment/email clients for fast in-memory fakes.',
              'Small cohesive classes with clear responsibilities are far easier to refactor safely.',
            ],
            conceptNotes: [
              {
                heading: 'Composition Over Deep Inheritance',
                body: 'Inject collaborator interfaces rather than subclassing concrete providers.',
                codeSnippet: `class NotificationService:
    def __init__(self, sender):
        self._sender = sender

    def notify_completion(self, email: str, course: str) -> None:
        self._sender.send(email, f"Completed {course}")`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Model real-world entities cleanly using classes, attributes, and methods.',
                'Enforce encapsulation and invariant validation inside constructors and properties.',
                'Distinguish class-level attributes from per-instance state safely.',
                'Compare inheritance hierarchies against flexible object composition patterns.',
                'Apply polymorphism and duck typing to decouple callers from concrete implementations.',
                'Override special dunder methods (__repr__, __eq__) for clean debugging and equality.',
                'Refactor procedural scripts into cohesive domain objects with single responsibilities.',
                'Write unit-testable services using constructor dependency injection.',
              ],
              7200
            ),
          },
          {
            id: 'sd-typescript-contracts',
            title: 'Static Typing, Interfaces & Defensive Error Handling',
            durationSec: 10800,
            videoUrl: VIDEOS.TS_FULL,
            summary:
              'Strengthen software reliability across JavaScript teams using TypeScript interfaces, strict null safety, generics, and Result-style error handling.',
            objectives: [
              'Prevent null/undefined crashes at compile time using strict null checking.',
              'Encode business rules directly into union types so invalid states cannot compile.',
              'Return explicit Result objects for expected domain errors instead of hidden throws.',
            ],
            keyTakeaways: [
              'Strict typing acts as living documentation and catches refactoring breakages immediately.',
              'Make illegal states unrepresentable by replacing boolean flags with tagged union variants.',
              'Validate all external environment vars and network JSON at application startup.',
              'Exhaustive switch checks with `never` notify you whenever a new union case is added.',
            ],
            conceptNotes: [
              {
                heading: 'Explicit Result Union Pattern',
                body: 'Return typed success/error results so callers are forced by the compiler to handle failures.',
                codeSnippet: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function divide(a: number, b: number): Result<number> {
  if (b === 0) return { ok: false, error: 'Division by zero' };
  return { ok: true, value: a / b };
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Eliminate null-pointer surprises with strictNullChecks and optional chaining.',
                'Define domain boundaries cleanly using readonly properties and interfaces.',
                'Model expected error outcomes cleanly with tagged union Result types.',
                'Verify exhaustive branch handling at compile time using never assertions.',
                'Write reusable typed data structures and utility functions with generics.',
                'Separate trusted internal domain models from untrusted external DTOs.',
                'Refactor untyped JavaScript modules incrementally to strict TypeScript.',
                'Combine static checks with unit tests to eliminate production regressions.',
              ],
              10800
            ),
          },
        ],
      },
];
