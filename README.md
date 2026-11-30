# Kestrel Academy — Online Learning Platform

An interactive, client-persisted Online Learning Platform built with **React**, **Next.js**, **TypeScript**, **Tailwind CSS**, **React Router (`HashRouter`)**, and **Lucide React**. Every lesson position, note, completion status, quiz score, and study streak persists reliably in `localStorage` across page reloads.

---

## Key Features

- **Course Catalog (`#/`)**
  - 8 realistic technical & design courses across 5 categories (*Web Development, AI & Machine Learning, Data Structures, System Design, UI/UX*) and 3 difficulty levels (*Beginner, Intermediate, Advanced*).
  - Debounced instant search across titles, instructors, categories, and topics.
  - Multi-select category filters, difficulty level filter, minimum rating filter, and sorting (*Most Popular, Highest Rated, Newest, Duration*).
  - Switchable **Paginated** and **Infinite Scroll** browsing modes, skeleton loading states, and empty-state reset.
- **Course Detail Page (`#/course/:courseId`)**
  - Course overview, progress bar, dynamic primary CTA (*Start Course / Continue Learning / View Certificate*), and quick demo completion button.
  - Interactive **Syllabus Accordion** showing lesson durations, completion checkmarks, and quiz links.
  - **Instructor Card** with credentials, bio, and student/course metrics.
- **Custom Video Player (`#/learn/:courseId/:lessonId`)**
  - Custom control bar (native controls hidden): Play/Pause (plus Spacebar & stage click), timeline scrubber with hover timestamp preview, `-10s` / `+10s` skip buttons, playback speed (`0.75x`–`2x`), volume & mute, Closed Captions (`CC`) toggle, and Fullscreen toggle.
  - Automatic HTML5 `<canvas>` animated educational visual fallback if network video playback is unavailable.
  - Saves playback timestamp to `localStorage` every 2 seconds and resumes automatically on reload; auto-completes lessons at ≥90% watched alongside a manual completion toggle.
- **Synchronized Transcript & Timestamped Notes**
  - Transcript panel highlights the active line in sync with `currentTime`, smoothly auto-scrolls (pausing briefly on manual scroll), and seeks the video when any line is clicked.
  - Timestamped notes tagged with live video time (`MM:SS`) support creating (via button or `Enter`), seeking on timestamp click, inline editing, and deleting.
- **Multi-Format Quiz Engine (`#/quiz/:courseId/:quizId`)**
  - Live countdown timer (warning state under 30s, auto-submit at `00:00`).
  - **Multiple Choice**, **Multi-Select** (exact match), and **Drag-to-Order** (drag-and-drop with drop indicators + accessible Up/Down buttons).
  - Instant `"Check Answer"` feedback with explanations, persisted best scores, question-by-question breakdown, and full `"Retake Quiz"` reset.
- **Progress Dashboard (`#/dashboard`)**
  - **Continue Learning** row with completion progress and one-click resume.
  - SVG **Completion Rings** for overall platform mastery and per-category progress.
  - **35-Day Study Streak Heatmap Calendar** tracking current streak, longest streak, and active days.
- **Printable Certificate (`#/certificate/:courseId`)**
  - Unlocked at 100% completion (or previewable anytime via `"Demo: Complete Course / Unlock Certificate"`).
  - Editable learner name, deterministic Certificate ID, instructor signature, and landscape `@media print` styling via `"Print / Save as PDF"`.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Routing:** `react-router-dom` (`HashRouter`) for reload-safe client routes
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`
- **Persistence:** Browser `localStorage` with defensive schema recovery & initial demo seed

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Run linter
npm run lint
```

---

## Suggested Loom / MP4 Demo Walkthrough Checklist

1. **Catalog & Filtering (`#/`)**: Search for a topic (e.g., `"React"` or `"RAG"`), toggle category multi-select chips, switch sorting, and toggle between **Paginated** and **Infinite Scroll** modes.
2. **Course Syllabus (`#/course/react-nextjs-architecture`)**: Expand/collapse modules, inspect the Instructor Card, and click **Continue Learning**.
3. **Custom Video Player & Notes (`#/learn/...`)**: Toggle Play/Pause, adjust playback speed (`1.5x`), toggle **CC** captions, click a transcript line to seek, add a new timestamped note, reload the page to verify resume timestamp & saved notes persist.
4. **Quiz Engine (`#/quiz/...`)**: Complete Multiple Choice, Multi-Select, and Drag-to-Order questions, click **Check Answer** for instant feedback, submit the quiz to inspect the breakdown, and test **Retake Quiz**.
5. **Progress Dashboard (`#/dashboard`)**: Show the **Continue Learning** row, SVG **Completion Rings**, and **35-Day Streak Calendar**.
6. **Printable Certificate (`#/certificate/...`)**: Click **Demo: Complete Course / Unlock Certificate**, customize the **Learner Name**, and trigger **Print / Save as PDF** to preview the clean landscape certificate.
7. **Reset Demo Data**: Click **Reset Demo Data** in the footer to restore the initial seeded state.

---

## Pushing to GitHub

```bash
git init
git add .
git commit -m "feat: build Kestrel Academy online learning platform"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
