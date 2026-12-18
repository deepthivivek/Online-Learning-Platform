import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const uiUxDesignerFoundationModules: CourseModule[] = [
      {
        id: 'ux-mod-1',
        title: 'Module 1: UI/UX Foundations & Figma Systems',
        description:
          'Master user flows, wireframing, Figma Auto Layout, reusable variants, and interactive prototyping.',
        lessons: [
          {
            id: 'ux-figma-foundations',
            title: 'Figma Interface, Frames, Constraints & Auto Layout',
            durationSec: 2400,
            videoUrl: VIDEOS.FIGMA_KEVIN,
            summary:
              'Focused design-engineering guide to Figma frames, spacing grids, Auto Layout alignment, and responsive constraints.',
            objectives: [
              'Structure responsive Figma screens with Auto Layout frames that mirror CSS Flexbox cleanly.',
              'Define shared color, text, and spacing styles for rapid visual consistency.',
              'Export crisp vector assets and exact spacing measurements for developers.',
            ],
            keyTakeaways: [
              'Frames act like HTML containers—use Auto Layout instead of manual pixel positioning.',
              'Map Figma Hug/Fill/Fixed sizing directly to CSS `fit-content`, `flex: 1`, and fixed tokens.',
              'Establish an 8px spacing scale (4, 8, 12, 16, 24, 32, 48) across every component.',
              'Name design tokens by semantic intent (`surface-card`, `text-muted`) rather than raw hex names.',
            ],
            conceptNotes: [
              {
                heading: 'Design-to-CSS Spacing Scale',
                body: 'Align Figma Auto Layout gaps directly to a consistent 4px/8px CSS variable scale.',
                codeSnippet: `:root {
  --space-2: 0.5rem;   /* 8px */
  --space-4: 1rem;     /* 16px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Set up a clean Figma workspace oriented around responsive UI frames.',
                'Distinguish Frames from Groups when building adaptive page layouts.',
                'Apply constraints so headers and cards stretch cleanly across viewport widths.',
                'Nest Auto Layout frames with consistent gap and padding tokens.',
                'Align Hug Contents and Fill Container rules directly to CSS Flexbox mental models.',
                'Build reusable Button and Card components with clean variant properties.',
                'Inspect spacing, typography specs, and contrast cleanly in Dev Mode.',
                'Hand off pixel-clear responsive layouts cleanly to engineering teams.',
              ],
              2400
            ),
          },
          {
            id: 'ux-web-design-figma',
            title: 'End-to-End Web Design Systems in Figma',
            durationSec: 5400,
            videoUrl: VIDEOS.FIGMA_WEB,
            summary:
              'Full web UI design course taking a product from discovery wireframes and visual hierarchy to responsive desktop and mobile mockups in Figma.',
            objectives: [
              'De-risk navigation and clarity with low-fidelity user-flow wireframes before visual polish.',
              'Design cohesive component libraries covering hover, active, empty, loading, and error states.',
              'Adapt multi-column desktop interfaces cleanly down to single-column mobile screens.',
            ],
            keyTakeaways: [
              'Always design empty, loading, and error states alongside the ideal happy path.',
              'Whitespace is an active structural grouping tool—not wasted screen real estate.',
              'Limit primary focal accent colors (10% budget) so primary CTAs stand out effortlessly.',
              'Keep primary navigation labels crisp, plain-language, and scannable on one line.',
            ],
            conceptNotes: [
              {
                heading: 'The 60-30-10 Visual Hierarchy Rule',
                body: 'Balance calm backgrounds, structured cards, and high-intent primary CTA accents.',
                codeSnippet: `/* 60% Calm canvas: bg-slate-50 (#F8FAFC)
   30% Crisp cards & hairline borders: bg-white + border-slate-200
   10% Focal action accents: bg-slate-900 / text-sky-700 */`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define user goals, information architecture, and step-by-step navigation flows.',
                'Sketch rapid low-fidelity wireframes to validate hierarchy without color distractions.',
                'Establish a restrained 60-30-10 color palette with accessible contrast pairs.',
                'Design crisp card components with clear scannable titles, metadata, and actions.',
                'Create realistic empty states, skeleton loaders, and inline validation alerts.',
                'Scale desktop 12-column page designs smoothly to 375px mobile layouts.',
                'Prototype clickable screen transitions to test flows with real users.',
                'Package a clean component library ready for production implementation.',
              ],
              5400
            ),
          },
          {
            id: 'ux-ui-design-course',
            title: 'Product UI Design, Hierarchy & Interactive Prototyping',
            durationSec: 7200,
            videoUrl: VIDEOS.FIGMA_UI,
            summary:
              'Comprehensive UI/UX design course exploring Gestalt grouping principles, mobile ergonomics, microcopy clarity, and interactive Figma prototypes.',
            objectives: [
              'Apply Gestalt proximity, similarity, and visual containment to reduce cognitive load.',
              'Write clear, plain-language button labels and step hints that never confuse first-time visitors.',
              'Run quick 5-minute usability walkthroughs to catch confusing flows early.',
            ],
            keyTakeaways: [
              'Proximity beats heavy boxes—tightly group related labels/inputs and separate unrelated sections.',
              'Prefer plain action verbs ("Watch First Lesson", "Save Note") over vague jargon.',
              'Eliminate redundant chrome, fake status pills, and competing primary buttons per view.',
              'Test clickable prototypes with fresh eyes to spot navigation dead ends immediately.',
            ],
            conceptNotes: [
              {
                heading: 'One Clear Primary CTA Hierarchy',
                body: 'Pair one high-contrast primary action with subtle bordered secondary controls.',
                codeSnippet: `<div className="flex items-center gap-3">
  <button className="bg-slate-900 text-white px-4 py-2 rounded-lg">Start Lesson</button>
  <button className="border border-slate-200 text-slate-700 px-4 py-2 rounded-lg">View Notes</button>
</div>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Apply Gestalt proximity and visual containment to organize complex screens cleanly.',
                'Distinguish primary, secondary, and destructive action styling consistently.',
                'Improve first-time user clarity using clear step breadcrumbs and plain microcopy.',
                'Design ergonomic mobile tap targets (>= 44px) with comfortable thumb reach.',
                'Avoid visual badge/pill clutter by rendering metadata cleanly inline.',
                'Prototype interactive tabs, accordions, and modal dialogs in Figma.',
                'Observe where real users hesitate during lightweight usability tests.',
                'Refine spacing, contrast, and label clarity iteratively.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'ux-mod-2',
        title: 'Module 2: Typography, Color & Visual Systems',
        description:
          'Craft readable editorial type scales, tabular numerals, fluid `clamp()` sizing, and cohesive CSS design tokens.',
        lessons: [
          {
            id: 'ux-fluid-typography',
            title: 'Fluid Typography with CSS `clamp()` & Tabular Numerals',
            durationSec: 960,
            videoUrl: VIDEOS.FLUID_TYPO,
            summary:
              'Master fluid viewport-responsive type scaling (`clamp`), optimal reading line measure (`60–68ch`), and `tabular-nums` alignment for live metrics.',
            objectives: [
              'Compute fluid CSS `clamp(min, preferred, max)` headings that respect user browser zoom.',
              'Apply `font-variant-numeric: tabular-nums` on timers, ratings, and scoreboards.',
              'Constrain long-form study guides and descriptions to `60–68ch` for comfortable reading.',
            ],
            keyTakeaways: [
              'Always mix `rem` into the preferred `clamp()` expression (e.g. `1rem + 2vw`) so browser zoom works!',
              'Pure `vw` font sizes break WCAG zoom accessibility—never set `font-size: 4vw` alone.',
              '`tabular-nums` eliminates horizontal width jitter in live countdowns and scrubbers.',
              'Set generous `1.5–1.65` line-height for body text and tight `-0.02em` tracking on display headings.',
            ],
            conceptNotes: [
              {
                heading: 'Zoom-Safe Fluid Heading & Tabular Numbers',
                body: 'Combine `rem` + `vw` inside `clamp()` and enforce uniform digit cells for live counters.',
                codeSnippet: `h1 {
  font-size: clamp(1.75rem, 1.1rem + 2.2vw, 2.75rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
}
.timer {
  font-variant-numeric: tabular-nums;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand why rigid media-query step jumps feel jarring between mobile and desktop.',
                'Write fluid CSS clamp(min, preferred, max) rules for smooth headline scaling.',
                'Verify WCAG zoom compatibility by combining rem with vw in the middle expression.',
                'Keep body paragraphs readable with 16px+ base sizing and 65ch line measures.',
                'Eliminate jittering clocks and counters using font-variant-numeric: tabular-nums.',
                'Pair expressive display headings with neutral readable UI sans-serif body fonts.',
                'Balance vertical rhythm using consistent line-height multiples.',
                'Test fluid type scaling from 320px phones up to 1440px monitors.',
              ],
              960
            ),
          },
          {
            id: 'ux-css-architecture',
            title: 'Design Tokens & Modern CSS Layout Foundations',
            durationSec: 10800,
            videoUrl: VIDEOS.CSS_FULL,
            summary:
              'Translate Figma design systems into resilient Tailwind / CSS custom-property tokens covering surfaces, hairline borders, shadows, and interactive states.',
            objectives: [
              'Organize color, radius, and surface elevation tokens for predictable light/dark contrast.',
              'Use subtle 1px hairline borders over heavy blurry drop-shadows for crisp engineering UI.',
              'Ensure concentric border-radius curves (`r_inner = r_outer - padding`) on nested cards.',
            ],
            keyTakeaways: [
              'Concentric border radii (`16px` outer - `8px` padding = `8px` inner) look noticeably cleaner.',
              'Crisp 1px borders (`border-slate-200`) communicate containment more cleanly than muddy shadows.',
              'Keep all buttons in horizontal toolbars on a single line (`whitespace-nowrap shrink-0`).',
              'Use subtle hover backgrounds and clean focus rings on every interactive surface.',
            ],
            conceptNotes: [
              {
                heading: 'Concentric Card Geometry',
                body: 'Calculate inner element radius directly from outer radius minus padding.',
                codeSnippet: `.outer-card { border-radius: 16px; padding: 8px; }
.inner-banner { border-radius: 8px; /* 16px - 8px = 8px */ }`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Translate Figma color and spacing variables cleanly into CSS tokens.',
                'Design crisp card surfaces using subtle 1px hairline borders instead of heavy shadows.',
                'Apply concentric border-radius math across nested media frames and panels.',
                'Ensure toolbar links and buttons never wrap awkwardly onto two lines.',
                'Style consistent hover, active, selected, and disabled interactive states.',
                'Build sticky sidebars and clean scrollable panels without layout overflow.',
                'Respect prefers-reduced-motion on animated drawers and tab switches.',
                'Verify visual polish across desktop, tablet, and mobile breakpoints.',
              ],
              10800
            ),
          },
        ],
      },
];
