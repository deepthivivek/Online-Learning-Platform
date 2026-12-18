import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { uiUxDesignerFoundationModules } from './uiUxDesignerFoundationModules';

export const uiUxDesignerCourse: Course = {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer & Design Engineer',
    subtitle:
      'Complete UI/UX roadmap: Figma Wireframing & Auto Layout, Typography & Color Tokens, CSS Grid & Container Queries, and WCAG AA Accessibility.',
    description:
      'Bridge visual product design and crisp production frontend implementation. This four-module UI/UX Designer & Design Engineer roadmap takes you from Figma frames, components, and prototyping through typographic scales and color systems, responsive Grid and Container Query layouts, and WCAG 2.1 AA inclusive accessibility.',
    category: 'UI/UX',
    level: 'Beginner',
    rating: 4.9,
    enrolledCount: 37400,
    durationMinutes: 1310,
    updatedAt: '2026-10-17',
    coverGradient: 'from-rose-950 via-slate-900 to-orange-950',
    coverAccent: '#FB7185',
    coverMotif: 'typographic-planes',
    instructor: {
      name: 'Soren Lindqvist',
      role: 'Design Systems Director',
      company: 'Nordic Studio',
      bio: 'Led cross-functional design engineering teams building accessible component libraries, editorial typography, and Figma-to-code systems.',
      initials: 'SL',
      coursesCount: 3,
      studentsCount: 47900,
    },
    modules: [
      ...uiUxDesignerFoundationModules,
      {
        id: 'ux-mod-3',
        title: 'Module 3: Responsive Grids & Container-Driven Components',
        description:
          'Architect adaptable multi-column Grid pages and context-independent Container Query widgets.',
        lessons: [
          {
            id: 'ux-grid-systems',
            title: 'Modular CSS Grid Tracks & Spatial Balance',
            durationSec: 1200,
            videoUrl: VIDEOS.CSS_GRID,
            summary:
              'Design flexible 12-column editorial grids, asymmetric workspace split layouts, and self-wrapping responsive card catalogs.',
            objectives: [
              'Build adaptive 1/2/3-column catalog grids without overflowing narrow screens.',
              'Create asymmetric 8-col main + 4-col sticky sidebar course & lesson workspaces cleanly.',
              'Use `grid-template-rows` and `subgrid` principles to align card footers horizontally.',
            ],
            keyTakeaways: [
              'Keep `flex-1` / `mt-auto` on card footers so CTA buttons align cleanly across grid rows.',
              'Pair `minmax(0, 1fr)` on grid tracks so wide `<pre>` code blocks never stretch column widths.',
              'Use sticky `lg:top-24` sidebars cleanly while letting mobile stack vertically in reading order.',
              'Test both narrow 320px phones and ultra-wide 1440px monitors for balanced whitespace.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Asymmetric Course Workspace Grid',
                body: 'Use `minmax(0, 1fr)` or `min-w-0` so code blocks inside main columns never blow out sidebars.',
                codeSnippet: `.workspace {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 2rem;
  align-items: start;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why 2D CSS Grid outperforms nested float and Flexbox row hacks.',
                'Create 12-column asymmetric workspace grids for lessons and sticky sidebars.',
                'Prevent long preformatted code snippets from expanding grid columns with minmax(0, 1fr).',
                'Align card CTA footers horizontally across mixed-length descriptions.',
                'Collapse multi-column desktop workspaces cleanly into single-column mobile order.',
                'Combine CSS Grid gaps with responsive padding across breakpoints.',
                'Test zero horizontal scrollbar integrity at 320px, 768px, and 1280px.',
                'Ship structured, balanced editorial web interfaces.',
              ],
              1200
            ),
          },
          {
            id: 'ux-container-queries',
            title: 'Component-Scoped Design with Container Queries',
            durationSec: 1080,
            videoUrl: VIDEOS.CONTAINER_Q,
            summary:
              'Engineer portable UI components that automatically adjust internal density and layout based on their parent container width.',
            objectives: [
              'Set `container-type: inline-size` on component wrappers cleanly.',
              'Switch compact sidebar cards vs wide catalog cards using `@container (min-width: ...)` rules.',
              'Combine container queries with fluid `cqi` spacing cleanly.',
            ],
            keyTakeaways: [
              'Design-system components stay clean everywhere—catalog grids, dashboards, or narrow drawers.',
              'Test container query breakpoints at real sidebar widths (~300px) and main column widths (~700px).',
              'Use inline-size containment rather than size containment so height still grows with text naturally.',
              'Always verify readable line lengths inside wide horizontal card variants.',
            ],
            conceptNotes: [
              {
                heading: 'Inline-Size Container Wrapper',
                body: 'Use `inline-size` containment so height adapts freely to localized text wrapping.',
                codeSnippet: `.course-tile-wrap { container-type: inline-size; }
@container (min-width: 520px) {
  .course-tile { flex-direction: row; align-items: center; }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Identify why viewport media queries break portable design system widgets.',
                'Enable inline-size container containment safely without collapsing height.',
                'Write clean @container min-width rules for horizontal card expansions.',
                'Scale internal padding and headings proportionally using container query units.',
                'Nest components flexibly inside 3-column catalogs and narrow sidebars.',
                'Maintain accessible 44px button targets across both compact and expanded modes.',
                'Verify fallback behavior on legacy browser baselines.',
                'Build truly modular component libraries ready for any screen slot.',
              ],
              1080
            ),
          },
        ],
      },
      {
        id: 'ux-mod-4',
        title: 'Module 4: Accessibility (WCAG AA) & Inclusive Engineering',
        description:
          'Ensure every product meets WCAG 2.1 AA contrast, dual-coded status, keyboard focus, and screen-reader usability.',
        lessons: [
          {
            id: 'ux-wcag-a11y',
            title: 'Complete Web Accessibility — Contrast, Focus & Screen Readers',
            durationSec: 5400,
            videoUrl: VIDEOS.WCAG_A11Y,
            summary:
              'Comprehensive accessibility engineering course covering color contrast, semantic ARIA states, focus management, keyboard navigation, and screen-reader testing.',
            objectives: [
              'Achieve >= 4.5:1 contrast for normal text and >= 3:1 for large text and active UI borders.',
              'Build keyboard-accessible tabs, accordions, skip links, and live announcement regions.',
              'Dual-code every success/warning/error indicator with icon + explicit text label.',
            ],
            keyTakeaways: [
              'Color alone must NEVER carry meaning—pair green/amber/red states with icons and text.',
              'Preserve crisp `:focus-visible` outlines (`outline: 2px solid ...`) on every interactive element.',
              'Maintain >= 44×44px touch targets on mobile buttons, toggles, and filter controls.',
              'Verify every primary flow works 100% by keyboard alone without touching a mouse.',
            ],
            conceptNotes: [
              {
                heading: 'Dual-Coded Accessible Status Indicator',
                body: 'Pair color with explicit icon + text so color-blind users and screen readers interpret states unambiguously.',
                codeSnippet: `<span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
  <span>Passed (80%)</span>
</span>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Audit real web apps from the perspective of keyboard, low-vision, and screen-reader users.',
                'Verify WCAG AA text and UI component contrast ratios systematically.',
                'Eliminate color-only status dots by pairing semantic icons and clear text.',
                'Keep crisp :focus-visible keyboard indicators visible across light and dark surfaces.',
                'Implement WAI-ARIA tablists, accordions, and polite aria-live status announcements.',
                'Size interactive buttons and checkboxes to comfortable 44px hit areas.',
                'Support reduced-motion preferences so vestibular motion triggers never cause discomfort.',
                'Bake accessibility checks directly into design handoff and engineering code reviews.',
              ],
              5400
            ),
          },
          {
            id: 'ux-wcag-pour',
            title: 'The 4 WCAG POUR Principles & Keyboard Ergonomics',
            durationSec: 900,
            videoUrl: VIDEOS.WCAG_POUR,
            summary:
              'Apply Perceivable, Operable, Understandable, and Robust (POUR) principles as a crisp audit framework for every UI feature.',
            objectives: [
              'Evaluate any interface rapidly across Perceivable, Operable, Understandable, and Robust pillars.',
              'Provide clear inline form error messages linked via `aria-describedby`.',
              'Guarantee robust semantic markup across assistive technologies.',
            ],
            keyTakeaways: [
              'Perceivable: captions on videos, alt text on images, strong contrast ratios.',
              'Operable: full keyboard reachability, visible focus, no keyboard traps, comfortable targets.',
              'Understandable: plain-language labels, predictable navigation, helpful validation recovery.',
              'Robust: valid native HTML semantics and properly paired ARIA state attributes.',
            ],
            conceptNotes: [
              {
                heading: 'Accessible Inline Validation Pattern',
                body: 'Connect field validation errors programmatically with `aria-invalid` and `aria-describedby`.',
                codeSnippet: `<input
  id="learner-email"
  aria-invalid={Boolean(error)}
  aria-describedby={error ? 'email-error' : undefined}
/>
{error && <p id="email-error" role="alert" className="text-xs text-rose-700">{error}</p>}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Break down WCAG into its four memorable pillars: Perceivable, Operable, Understandable, Robust.',
                'Check Perceivable criteria: transcripts, captions, contrast, and text resizing.',
                'Verify Operable criteria: full Tab navigation, skip links, and zero keyboard traps.',
                'Improve Understandable criteria with consistent step breadcrumbs and clear error recovery.',
                'Validate Robust markup so screen readers parse controls reliably across browsers.',
                'Link form validation messages directly to inputs via aria-describedby.',
                'Avoid time-limited surprises without clear pause or extension controls.',
                'Adopt POUR checklists as a lightweight habit on every design and PR.',
              ],
              900
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-uiux-designer',
        title: 'UI/UX Designer & Design Engineer Quiz',
        description:
          'Verify Figma Auto Layout, fluid typography, tabular numerals, WCAG AA accessibility, grid geometry, and motion.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ux-1',
            type: 'multiple-choice',
            prompt:
              'Why should live quiz timers, counters, and metrics use `font-variant-numeric: tabular-nums`?',
            options: [
              { id: 'a', text: 'Every digit 0–9 shares uniform horizontal width so updating values do not jitter sideways' },
              { id: 'b', text: 'It increases contrast ratio automatically to 7:1' },
              { id: 'c', text: 'It forces headings to uppercase' },
              { id: 'd', text: 'It disables custom web fonts' },
            ],
            correctOptionId: 'a',
            explanation:
              'Uniform character width stops numbers and neighboring labels from shifting horizontally each tick.',
          },
          {
            id: 'q-ux-2',
            type: 'multi-select',
            prompt: 'Which rules uphold inclusive WCAG AA UI/UX engineering? (Select all that apply)',
            options: [
              { id: 'a', text: 'Pairing semantic red/green states with explicit icons and text labels' },
              { id: 'b', text: 'Preserving crisp `:focus-visible` keyboard outlines' },
              { id: 'c', text: 'Ensuring normal body text reaches >= 4.5:1 contrast and touch targets reach >= 44px' },
              { id: 'd', text: 'Indicating pass/fail solely with a 6px colored dot' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Icon+text pairing, visible focus rings, contrast, and ample target sizing guarantee usability across vision and motor needs.',
          },
          {
            id: 'q-ux-3',
            type: 'drag-to-order',
            prompt: 'Order the 60-30-10 visual surface ratio from largest area to smallest focal accent:',
            items: [
              { id: 'ux-2', text: '30% Structural card surfaces and clean hairline dividers' },
              { id: 'ux-3', text: '10% High-intent primary actions and active focal accents' },
              { id: 'ux-1', text: '60% Calm dominant neutral background canvas' },
            ],
            correctOrder: ['ux-1', 'ux-2', 'ux-3'],
            explanation:
              'Restrained neutral canvases let crisp cards stand out cleanly while reserving bold focal accent strictly for primary CTAs.',
          },
          {
            id: 'q-ux-4',
            type: 'multiple-choice',
            prompt:
              'An outer card has `border-radius: 16px` and `padding: 8px`. What inner element radius maintains concentric curve harmony?',
            options: [
              { id: 'a', text: '8px (`r_outer - padding`)' },
              { id: 'b', text: '24px' },
              { id: 'c', text: '32px' },
              { id: 'd', text: '0px only' },
            ],
            correctOptionId: 'a',
            explanation:
              'Matching `r_inner = r_outer - padding` ensures nested corners share identical center geometry.',
          },
          {
            id: 'q-ux-5',
            type: 'multiple-choice',
            prompt:
              'Why must fluid CSS `clamp()` font sizes mix `rem` with `vw` (e.g., `1rem + 2vw`) instead of pure `vw`?',
            options: [
              { id: 'a', text: 'Pure `vw` ignores user browser text-zoom preferences; adding `rem` keeps zoom accessible' },
              { id: 'b', text: 'Pure `vw` only works inside `<table>` tags' },
              { id: 'c', text: '`rem` turns fonts italic automatically' },
              { id: 'd', text: 'Browsers block `clamp()` unless `rem` comes first' },
            ],
            correctOptionId: 'a',
            explanation:
              'Including a `rem`-scaled component preserves browser zoom responsiveness for low-vision readers.',
          },
        ],
      },
    ],
};
