import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const fullStackDeveloperFoundationModules: CourseModule[] = [
      {
        id: 'fs-mod-1',
        title: 'Module 1: Web Foundations — HTML5 & Modern CSS',
        description:
          'Build accessible semantic document trees, responsive forms, Flexbox/Grid layouts, and adaptive spacing systems.',
        lessons: [
          {
            id: 'fs-html-semantics',
            title: 'Semantic HTML5, Forms & Document Architecture',
            durationSec: 14400,
            videoUrl: VIDEOS.HTML_FULL,
            summary:
              'Complete HTML5 course covering semantic landmarks, accessible forms, native validation, tables, media elements, and document metadata.',
            objectives: [
              'Replace generic <div> soup with <header>, <nav>, <main>, <article>, and <footer> landmarks.',
              'Build accessible forms using explicit <label for>, fieldsets, and native constraint attributes.',
              'Structure responsive metadata, OpenGraph tags, and semantic tables cleanly.',
            ],
            keyTakeaways: [
              'Semantic landmarks enable screen-reader skip navigation and improve SEO document clarity.',
              'Every form control must pair with a programmatic <label> or aria-label.',
              'Use <button type="button|submit"> for actions and <a href> strictly for navigation.',
              'Validate form inputs on both client attributes and server request schemas.',
            ],
            conceptNotes: [
              {
                heading: 'Accessible Landmark & Form Pattern',
                body: 'Structure pages with one <main> landmark and connect labels directly to inputs so assistive technologies announce every control accurately.',
                codeSnippet: `<main id="checkout">
  <form action="/api/orders" method="post">
    <label for="customer-email">Work Email</label>
    <input id="customer-email" name="email" type="email" required autocomplete="email" />
    <button type="submit">Place Order</button>
  </form>
</main>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand why semantic HTML landmarks matter for browsers, search engines, and assistive tools.',
                'Set up the HTML5 doctype, viewport meta tags, and character encoding correctly.',
                'Use headings h1 through h6 in strict hierarchical order without skipping levels.',
                'Author lists, links, figures, and responsive images with descriptive alt attributes.',
                'Structure tabular financial and metric data using thead, tbody, and th scope attributes.',
                'Build interactive forms with input types, select menus, fieldsets, and client-side constraints.',
                'Organize page regions with header, nav, main, aside, and footer elements.',
                'Audit a complete multi-section web page for valid HTML semantics and keyboard reachability.',
              ],
              14400
            ),
          },
          {
            id: 'fs-css-responsive',
            title: 'CSS Layout Engine — Box Model, Flexbox & Grid',
            durationSec: 19800,
            videoUrl: VIDEOS.CSS_FULL,
            summary:
              'Comprehensive CSS bootcamp spanning specificity, box-sizing, Flexbox alignment, CSS Grid page layouts, custom properties, and responsive media queries.',
            objectives: [
              'Predict cascade specificity and inherit CSS custom properties cleanly across components.',
              'Combine Flexbox for 1D toolbars with CSS Grid for 2D responsive card and dashboard layouts.',
              'Use fluid units (rem, %, minmax, clamp) without fixed-width horizontal overflow.',
            ],
            keyTakeaways: [
              'Always set `box-sizing: border-box` globally so padding never breaks grid widths.',
              'Flexbox excels along a single axis while CSS Grid controls rows and columns simultaneously.',
              '`repeat(auto-fit, minmax(min(100%, 280px), 1fr))` creates responsive grids without brittle breakpoints.',
              'Animate only `transform` and `opacity` to avoid triggering browser layout reflows.',
            ],
            conceptNotes: [
              {
                heading: 'Responsive Fluid Grid Pattern',
                body: 'Use `minmax(min(100%, 280px), 1fr)` so cards wrap smoothly across mobile, tablet, and widescreen viewports without horizontal scrollbars.',
                codeSnippet: `.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore how the CSS cascade, inheritance, and selector specificity resolve competing rules.',
                'Master the box model: content, padding, border, margin collapsing, and border-box sizing.',
                'Use rem, em, vh, vw, and CSS custom properties for maintainable spacing and color tokens.',
                'Align navigation bars and button groups cleanly using Flexbox main and cross axes.',
                'Design multi-column page layouts with CSS Grid tracks, gap spacing, and grid-template-areas.',
                'Make interfaces adapt from 320px mobile screens to wide desktops using mobile-first queries.',
                'Style crisp hover, focus-visible, and disabled interactive states for accessibility.',
                'Compose dark/light theme tokens and GPU-friendly transitions without layout thrashing.',
              ],
              19800
            ),
          },
        ],
      },
      {
        id: 'fs-mod-2',
        title: 'Module 2: JavaScript & TypeScript Core',
        description:
          'Master modern ES6+ JavaScript, DOM events, async/await fetch flows, and end-to-end TypeScript static contracts.',
        lessons: [
          {
            id: 'fs-javascript-core',
            title: 'JavaScript Programming, DOM & Async Runtime',
            durationSec: 16200,
            videoUrl: VIDEOS.JS_FULL,
            summary:
              'Full JavaScript engineering course covering closures, array pipelines, DOM event delegation, Promises, async/await, and REST fetch error handling.',
            objectives: [
              'Write pure, predictable transformations using map, filter, reduce, and destructuring.',
              'Handle user interactions efficiently with DOM queries and event delegation.',
              'Build resilient async network calls with try/catch, AbortController, and response validation.',
            ],
            keyTakeaways: [
              'Check `response.ok` explicitly with `fetch()`, because HTTP 404/500 does not reject the Promise.',
              'Use closures and block-scoped `const`/`let` to eliminate accidental shared global mutation.',
              'Event delegation attaches one listener to a parent container rather than hundreds of child nodes.',
              'Cancel stale async searches using `AbortController` to avoid out-of-order UI updates.',
            ],
            conceptNotes: [
              {
                heading: 'Cancellation-Safe Async Fetch',
                body: 'Always guard fetch requests against non-2xx responses and abort stale requests when filters change quickly.',
                codeSnippet: `async function fetchCourses(query: string, signal: AbortSignal) {
  const res = await fetch(\`/api/courses?q=\${encodeURIComponent(query)}\`, { signal });
  if (!res.ok) throw new Error(\`Request failed: \${res.status}\`);
  return res.json();
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Initialize variables with const and let and trace lexical scope across functions and blocks.',
                'Transform collections cleanly using arrow functions, map, filter, reduce, and Object entries.',
                'Understand closures, execution context, and how callbacks retain outer lexical environments.',
                'Query and mutate DOM elements safely without triggering XSS via innerHTML.',
                'Handle browser events cleanly using event bubbling and parent-level event delegation.',
                'Trace Promise states—pending, fulfilled, rejected—and compose concurrent work with Promise.all.',
                'Write readable async/await data loaders with proper try/catch/finally cleanup.',
                'Persist client preferences safely in localStorage wrapped in defensive JSON parse guards.',
              ],
              16200
            ),
          },
          {
            id: 'fs-typescript-safety',
            title: 'TypeScript Full Course — Type Safety & Generics',
            durationSec: 18000,
            videoUrl: VIDEOS.TS_FULL,
            summary:
              'Complete TypeScript course covering strict compiler flags, interfaces vs type aliases, discriminated unions, generics, utility types, and runtime type narrowing.',
            objectives: [
              'Enable `strict` mode and eliminate unsafe `any` escape hatches across full-stack codebases.',
              'Model API responses and UI state machines with discriminated unions and exhaustive `never` checks.',
              'Author reusable generic hooks, repository helpers, and mapped utility types.',
            ],
            keyTakeaways: [
              'TypeScript erases types at compile time—always validate untrusted JSON boundaries at runtime.',
              'Discriminated unions (`status: "loading" | "error" | "ready"`) eliminate impossible UI states.',
              'Use `unknown` instead of `any` for external inputs and narrow safely via type predicates.',
              'Built-in `Pick`, `Omit`, `Partial`, and `Record` keep DTO definitions DRY and accurate.',
            ],
            conceptNotes: [
              {
                heading: 'Discriminated Union State Machine',
                body: 'Represent async view states as a tagged union so TypeScript narrows available fields automatically in each branch.',
                codeSnippet: `type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };

function renderCount(state: AsyncState<string[]>): string {
  if (state.status === 'loading') return 'Loading...';
  if (state.status === 'error') return state.message;
  return \`\${state.data.length} items\`;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Configure tsconfig.json with strict null checks and noImplicitAny for strong guarantees.',
                'Define structural interfaces and type aliases for domain models and API payloads.',
                'Use union and intersection types to compose flexible function signatures cleanly.',
                'Narrow unknown values using typeof, instanceof, in checks, and custom type guards.',
                'Model state machines with discriminated unions and verify exhaustiveness using never.',
                'Write generic functions and React props with constrained type parameters.',
                'Derive form update types effortlessly using Pick, Omit, Partial, and ReturnType.',
                'Bridge compile-time types with runtime validation before writing to databases.',
              ],
              18000
            ),
          },
        ],
      },
];
