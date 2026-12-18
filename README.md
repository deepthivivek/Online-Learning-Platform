# Kestrel Academy — Online Learning Platform

An interactive, client-persisted Online Learning Platform built with **React**, **Next.js**, **TypeScript**, **Tailwind CSS**, **React Router (`HashRouter`)**, and **Lucide React**. Every lesson position, note, completion status, quiz score, and study streak persists reliably in `localStorage` across page reloads.

---

## Key Features

- **Course Catalog (`#/`)**
  - 10 full career-track courses (*Full Stack Developer, Frontend Developer, Backend Engineer, Software Developer, Data Scientist, AI Engineer, Cloud & DevOps Engineer, Data Structures & Algorithms, System Design & Databases, UI/UX Designer*) across 3 difficulty levels (*Beginner, Intermediate, Advanced*).
  - Instant search across titles, instructors, categories, and topics.
  - Category and difficulty filters, sorting (*Popular, Top Rated, Newest, Shortest/Longest*), and switchable **Paginated** and **Load More** browsing modes with loading and empty states.
- **Course Detail Page (`#/course/:courseId`)**
  - Course overview, progress bar, **Videos / Notes / Quizzes** tabs, dynamic primary CTA (*Start Learning / Continue Lesson / View Certificate*), and quick completion preview button.
  - Interactive **Syllabus Accordion** showing lesson durations, completion checkmarks, and quiz links.
  - **Instructor Card** with credentials, bio, and student/course metrics.
- **Custom Video Player (`#/learn/:courseId/:lessonId`)**
  - YouTube IFrame API integration with custom controls (Play/Pause, Spacebar & arrow seek, timeline scrubber with clamped hover timestamp, `-10s` / `+10s`, speed `0.75x`–`2x`, volume & mute, Captions toggle, Fullscreen).
  - Automatic direct YouTube embed fallback (on timeout or embed error `153`/`2`/`5`) plus an external **Open Lecture on YouTube** link.
  - Saves playback timestamp to `localStorage` every 2 seconds and resumes automatically on reload; auto-completes lessons at ≥90% watched alongside a manual completion toggle.
- **Synchronized Transcript & Timestamped Notes**
  - Transcript panel highlights the active line in sync with `currentTime`, smoothly auto-scrolls, and seeks the video when clicked.
  - Timestamped notes tagged with live video time support creating, seeking on timestamp click, inline editing, and deleting.
- **Multi-Format Quiz Engine (`#/quiz/:courseId/:quizId`)**
  - Live countdown timer (warning state under 30s, auto-submit at `00:00`, cleaned up on unmount).
  - **Multiple Choice**, **Multi-Select** (exact match), and **Drag-to-Order** (drag-and-drop plus accessible Up/Down buttons).
  - Instant **Check Answer** feedback with explanations, persisted best scores, question-by-question breakdown, and full **Retake Quiz** reset.
- **Progress Dashboard (`#/dashboard`), Sign In (`#/login`) & Printable Certificate (`#/certificate/:courseId`)**
  - **Continue Learning** row, SVG **Completion Rings**, and **35-Day Study Streak Calendar**.
  - Local multi-profile sign-in/switch (with isolated `guest` and per-account workspaces in `localStorage`).
  - Landscape printable certificate (`@media print`) unlocked at 100% completion (or previewable via the demo unlock action) with editable learner name and deterministic Certificate ID.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Routing:** `react-router-dom` (`HashRouter`) for reload-safe client routes
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`app/globals.css` kept minimal)
- **Icons:** `lucide-react`
- **Persistence:** Browser `localStorage` with defensive schema validation & isolated learner workspaces

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:3000)
npm run dev

# 3. Type-check, lint, and build for production
npx tsc --noEmit
npm run lint
npm run build
```

---

## Suggested Walkthrough Checklist

1. **Catalog & Filtering (`#/`)**: Search for a course (e.g., `"Full Stack"` or `"AI"`), filter by category or level, sort results, and browse all 10 career courses.
2. **Course Syllabus (`#/course/full-stack-developer`)**: Switch between **Videos**, **Notes**, and **Quizzes**, expand/collapse modules, inspect the Instructor Card, and start a lesson.
3. **Video Player & Notes (`#/learn/full-stack-developer/fs-html-semantics`)**: Test Play/Pause, speed (`1.5x`), Captions, transcript seek, and adding/editing/deleting timestamped notes; reload to verify persistence.
4. **Quiz Engine (`#/quiz/...`)**: Complete Multiple Choice, Multi-Select, and Drag-to-Order questions, click **Check Answer**, submit, inspect breakdown, and click **Retake Quiz**.
5. **Learner Profiles & Dashboard (`#/login`, `#/dashboard`)**: Switch between demo learners or sign out to Guest mode and confirm workspaces stay isolated.
6. **Printable Certificate (`#/certificate/full-stack-developer`)**: Customize the **Learner Name** and preview **Print / Save as PDF** in landscape orientation.
7. **Reset Demo**: Click **Reset Demo** in the footer to restore the default seeded learner state.

---

## Pushing to GitHub

Before pushing, confirm temporary/local folders (such as `.aistudio/`, `.next/`, and `tsconfig.tsbuildinfo`) remain excluded via `.gitignore`.

```bash
git init
git add .
git commit -m "feat: build Kestrel Academy online learning platform"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
