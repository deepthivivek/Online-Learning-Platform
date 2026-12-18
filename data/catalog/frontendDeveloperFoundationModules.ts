import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const frontendDeveloperFoundationModules: CourseModule[] = [
      {
        id: 'fe-mod-1',
        title: 'Module 1: HTML5 & Responsive CSS Architecture',
        description:
          'Build semantic document structures, CSS Grid & Flexbox layouts, fluid typography, and container-aware components.',
        lessons: [
          {
            id: 'fe-html-foundations',
            title: 'Semantic HTML5, Forms & Document Structure',
            durationSec: 14400,
            videoUrl: VIDEOS.HTML_FULL,
            summary:
              'Complete semantic HTML5 tutorial covering headings, landmarks, native inputs, validation attributes, tables, and responsive media.',
            objectives: [
              'Choose native HTML elements (`<button>`, `<details>`, `<dialog>`, `<nav>`) over clickable `<div>` elements.',
              'Write clean accessible forms with associated `<label>` elements and `autocomplete` hints.',
              'Ensure logical heading hierarchy and valid DOM nesting.',
            ],
            keyTakeaways: [
              'Native `<button>` elements provide Enter/Space activation, tab focus, and screen-reader roles automatically.',
              'Use `<a>` for links that change URLs and `<button>` for actions that mutate UI or submit forms.',
              'Always provide descriptive `alt` text on informative images and `alt=""` on decorative icons.',
              'Keep one clear `<h1>` per view and increment heading levels sequentially without skipping.',
            ],
            conceptNotes: [
              {
                heading: 'Native Button vs Clickable Div',
                body: 'Always prefer native `<button>` so keyboard navigation and screen-reader semantics work out of the box.',
                codeSnippet: `<button type="button" aria-expanded={open} onClick={toggle}>
  Show Module Details
</button>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Examine why semantic HTML gives accessibility and SEO for free before writing any CSS.',
                'Configure page head metadata, titles, favicons, and responsive viewport tags.',
                'Build crisp document outlines using h1–h6 headings and section landmarks.',
                'Structure navigation menus, breadcrumb lists, and article content cleanly.',
                'Render responsive images with explicit width/height attributes to prevent CLS shifts.',
                'Author accessible forms using labels, fieldsets, legends, and native input types.',
                'Leverage native HTML interactive elements like details, summary, and dialog.',
                'Validate markup cleanly for keyboard-only and screen-reader usability.',
              ],
              14400
            ),
          },
          {
            id: 'fe-css-mastery',
            title: 'Complete CSS — Cascade, Flexbox, Grid & Animations',
            durationSec: 19800,
            videoUrl: VIDEOS.CSS_FULL,
            summary:
              'Full 5.5-hour CSS masterclass covering specificity, custom properties, box model, Flexbox alignment, CSS Grid layouts, and compositor-safe transitions.',
            objectives: [
              'Design layout systems using Flexbox for 1D rows and CSS Grid for 2D page structures.',
              'Prevent horizontal overflow across 320px mobile screens and desktop monitors.',
              'Keep animations locked to `transform` and `opacity` for smooth 60fps rendering.',
            ],
            keyTakeaways: [
              'Set `min-width: 0` on flex/grid children when truncating long titles or code blocks.',
              'Use CSS custom properties (`--surface`, `--accent`) for consistent theming.',
              'Avoid fixed pixel widths on containers; prefer `max-width` paired with percentage/flex sizing.',
              'Respect `prefers-reduced-motion: reduce` whenever adding UI transitions.',
            ],
            conceptNotes: [
              {
                heading: 'Flex & Grid Truncation Fix',
                body: 'Grid and Flex items default to `min-width: auto`, which prevents `truncate` unless `min-w-0` is set.',
                codeSnippet: `.flex-row { display: flex; align-items: center; gap: 0.75rem; }
.flex-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Untangle CSS selector specificity, cascade layers, and inheritance rules.',
                'Master margin collapsing, box-sizing: border-box, and clean spacing scales.',
                'Control typography line-height, measure (65ch), and color contrast cleanly.',
                'Build sticky toolbars, navigation headers, and centered cards with Flexbox.',
                'Compose multi-column responsive page templates cleanly with CSS Grid.',
                'Style crisp keyboard focus-visible rings without breaking mouse aesthetics.',
                'Animate micro-interactions using GPU-composited transform and opacity properties.',
                'Support reduced-motion preferences gracefully across interactive components.',
              ],
              19800
            ),
          },
          {
            id: 'fe-css-grid-queries',
            title: 'CSS Grid Tracks & Container Queries',
            durationSec: 1200,
            videoUrl: VIDEOS.CONTAINER_Q,
            summary:
              'Learn modern component-driven responsiveness using CSS Grid `auto-fit` tracks paired with `@container` queries.',
            objectives: [
              'Isolate component layouts inside `@container` blocks so cards adapt inside any sidebar or grid column.',
              'Combine `clamp()` fluid sizing with Grid `minmax()` tracks for zero-overflow cards.',
              'Replace brittle viewport-only media queries on reusable design-system widgets.',
            ],
            keyTakeaways: [
              'Media queries check the browser window; container queries measure the component wrapper width.',
              'Avoid setting `container-type: inline-size` without testing intrinsic shrinking behaviors.',
              'Pair `minmax(min(100%, 280px), 1fr)` with `auto-fit` for adaptive multi-column grids.',
              'Keep card density crisp so headers and badges stay legible at narrow container sizes.',
            ],
            conceptNotes: [
              {
                heading: 'Container-Driven Card Layout',
                body: 'Switch cards from stacked to horizontal automatically based on available parent width.',
                codeSnippet: `.card-slot { container-type: inline-size; }
@container (min-width: 460px) {
  .course-card { display: grid; grid-template-columns: 180px 1fr; }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand why viewport media queries break when components live inside sidebars.',
                'Declare inline-size containment on reusable wrapper slots cleanly.',
                'Write @container width queries to shift card stacks to horizontal rows.',
                'Combine CSS Grid auto-fit and minmax() for fluid responsive galleries.',
                'Apply cqi container query units for proportional inner spacing and headings.',
                'Audit containment side effects on intrinsic sizing and dropdown overlays.',
                'Support clean progressive fallback layouts for older browsers.',
                'Ship modular cards that look balanced in grids, drawers, and full-bleed heroes.',
              ],
              1200
            ),
          },
        ],
      },
      {
        id: 'fe-mod-2',
        title: 'Module 2: Accessibility & Browser Standards',
        description:
          'Engineer inclusive WCAG 2.1 AA experiences alongside performant browser observers for infinite scroll and lazy media.',
        lessons: [
          {
            id: 'fe-a11y-engineering',
            title: 'Web Accessibility (a11y) — ARIA, Keyboard & Screen Readers',
            durationSec: 5400,
            videoUrl: VIDEOS.WCAG_A11Y,
            summary:
              'Full practical Web Accessibility course covering WCAG contrast ratios, keyboard tab order, ARIA roles/states, focus trapping, and live announcements.',
            objectives: [
              'Verify 4.5:1 text contrast, 44px touch targets, and crisp `:focus-visible` outlines.',
              'Implement accessible tab lists, accordions, and modal dialogs using WAI-ARIA patterns.',
              'Announce dynamic filter/save feedback politely via `aria-live="polite"`.',
            ],
            keyTakeaways: [
              'First rule of ARIA: use native HTML semantics before adding `role=` attributes.',
              'Never strip focus outlines with `outline: none` without a clear `:focus-visible` replacement.',
              'Never communicate status (pass/fail/error) using color alone—pair color with icons and text.',
              'Test complete interactive flows using only Tab, Shift+Tab, Enter, Space, and Arrow keys.',
            ],
            conceptNotes: [
              {
                heading: 'Accessible Accordion Toggle Button',
                body: 'Expose expand/collapse state clearly with `aria-expanded` and `aria-controls`.',
                codeSnippet: `<button
  type="button"
  aria-expanded={expanded}
  aria-controls={panelId}
  onClick={onToggle}
>
  {module.title}
</button>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore how screen readers, switch controls, and keyboard-only users navigate pages.',
                'Test semantic landmarks, skip-to-content links, and logical DOM tab order.',
                'Verify WCAG AA color contrast ratios (>=4.5:1 normal text, >=3:1 large UI components).',
                'Build keyboard-friendly focus-visible styles without cluttering mouse clicks.',
                'Wire aria-expanded, aria-selected, and aria-controls on tabs and accordions.',
                'Use aria-live polite regions to announce save confirmations and filter updates.',
                'Ensure touch targets meet 44x44px comfortable spacing on mobile devices.',
                'Audit real pages using keyboard walkthroughs and accessibility inspectors.',
              ],
              5400
            ),
          },
          {
            id: 'fe-intersection-obs',
            title: 'Browser Observers — Lazy Loading & Infinite Scroll',
            durationSec: 900,
            videoUrl: VIDEOS.INTERSECTION_OBS,
            summary:
              'Replace expensive scroll-event listeners with asynchronous `IntersectionObserver` sentinels for smooth infinite scrolling and lazy rendering.',
            objectives: [
              'Configure `rootMargin` and `threshold` on `IntersectionObserver` cleanly inside React effects.',
              'Disconnect observers reliably on unmount or mode switches to eliminate memory leaks.',
              'Prevent duplicate page fetches during fast scrolling.',
            ],
            keyTakeaways: [
              '`IntersectionObserver` runs off the main scroll thread, preventing scroll-jank.',
              'Set a positive `rootMargin` (e.g., `150px`) so the next page preloads before users hit the bottom.',
              'Always return `() => observer.disconnect()` from `useEffect` cleanup functions.',
              'Give users an explicit toggle between Infinite Scroll and numbered Pagination for accessibility.',
            ],
            conceptNotes: [
              {
                heading: 'React IntersectionObserver Sentinel',
                body: 'Observe a bottom sentinel ref with `rootMargin` preloading and disconnect on cleanup.',
                codeSnippet: `useEffect(() => {
  const el = sentinelRef.current;
  if (!el || !hasMore) return;
  const obs = new IntersectionObserver(
    (entries) => { if (entries[0]?.isIntersecting) loadMore(); },
    { rootMargin: '140px' }
  );
  obs.observe(el);
  return () => obs.disconnect();
}, [hasMore, loadMore]);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why raw window scroll handlers calling getBoundingClientRect cause layout thrash.',
                'Instantiate IntersectionObserver with viewport root, rootMargin, and threshold options.',
                'Observe a sentinel footer element to trigger infinite catalog loading cleanly.',
                'Pre-fetch upcoming items smoothly using positive bottom rootMargin offsets.',
                'Guard against duplicate concurrent triggers when scroll bounces near the threshold.',
                'Apply once-only reveal animations cleanly by calling observer.unobserve(entry.target).',
                'Disconnect observers properly inside React useEffect cleanup callbacks.',
                'Combine infinite scroll with an accessible pagination toggle for keyboard users.',
              ],
              900
            ),
          },
        ],
      },
];
