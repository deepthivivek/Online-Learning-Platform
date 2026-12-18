import { LearnerProfile, LearnerState, LearnerWorkspace } from '@/types/lms';
import { getRelativeDateKey } from '@/utils/format';
import { DEMO_LEARNER_PROFILES } from './progressConstants';

export function emptyWorkspace(): LearnerWorkspace {
  return {
    courseProgress: {},
    notes: [],
    quizAttempts: [],
    studyActivity: {},
  };
}

export function getWorkspaceKey(
  profile: Pick<LearnerProfile, 'isSignedIn' | 'email' | 'name'>
): string {
  if (!profile.isSignedIn) return 'guest';
  const email = profile.email.trim().toLowerCase();
  if (email) return email;
  const name = profile.name.trim().toLowerCase();
  return name ? `local:${name}` : 'guest';
}

export function createSeedWorkspaces(
  nowIso: string,
  yesterdayIso: string
): Record<string, LearnerWorkspace> {
  const alexActivity: Record<string, number> = {};
  for (let i = 0; i < 5; i++) {
    alexActivity[getRelativeDateKey(i)] = i === 0 ? 3 : i === 2 ? 2 : 1;
  }
  alexActivity[getRelativeDateKey(9)] = 2;
  alexActivity[getRelativeDateKey(10)] = 1;
  alexActivity[getRelativeDateKey(14)] = 3;
  alexActivity[getRelativeDateKey(19)] = 1;
  alexActivity[getRelativeDateKey(24)] = 2;

  const mayaActivity: Record<string, number> = {
    [getRelativeDateKey(0)]: 2,
    [getRelativeDateKey(1)]: 2,
    [getRelativeDateKey(2)]: 1,
    [getRelativeDateKey(3)]: 3,
  };

  const samiraActivity: Record<string, number> = {
    [getRelativeDateKey(0)]: 2,
    [getRelativeDateKey(1)]: 1,
    [getRelativeDateKey(2)]: 2,
  };

  return {
    'alex.rivera@kestrel.dev': {
      courseProgress: {
        'full-stack-developer': {
          completedLessonIds: [
            'fs-html-semantics',
            'fs-css-responsive',
            'fs-javascript-core',
          ],
          lessonPositionsSec: {
            'fs-html-semantics': 1240,
            'fs-typescript-safety': 480,
          },
          lastLessonId: 'fs-typescript-safety',
        },
        'ui-ux-designer': {
          completedLessonIds: ['ux-figma-foundations'],
          lessonPositionsSec: {
            'ux-web-design-figma': 320,
          },
          lastLessonId: 'ux-web-design-figma',
        },
      },
      notes: [
        {
          id: 'note-seed-1',
          courseId: 'full-stack-developer',
          lessonId: 'fs-html-semantics',
          timestampSec: 600,
          text: 'Landmark rule: keep one <main> region per view and pair every input with an explicit <label for>.',
          updatedAt: yesterdayIso,
        },
        {
          id: 'note-seed-2',
          courseId: 'full-stack-developer',
          lessonId: 'fs-css-responsive',
          timestampSec: 950,
          text: 'Use repeat(auto-fit, minmax(min(100%, 280px), 1fr)) so course grids never trigger horizontal scrollbars.',
          updatedAt: nowIso,
        },
        {
          id: 'note-seed-3',
          courseId: 'full-stack-developer',
          lessonId: 'fs-typescript-safety',
          timestampSec: 480,
          text: 'Keep discriminated union return types `{ ok: true, value } | { ok: false, error }` across API handlers.',
          updatedAt: nowIso,
        },
      ],
      quizAttempts: [
        {
          id: 'attempt-seed-1',
          courseId: 'ui-ux-designer',
          quizId: 'quiz-uiux-designer',
          scorePercent: 80,
          correctCount: 4,
          totalCount: 5,
          passed: true,
          timeTakenSec: 108,
          completedAt: yesterdayIso,
          breakdown: [
            {
              questionId: 'q-ux-1',
              prompt:
                'Why should countdown timers and dashboard metrics use `font-variant-numeric: tabular-nums`?',
              type: 'multiple-choice',
              isCorrect: true,
              userAnswerSummary:
                'It assigns uniform horizontal width to digits 0–9 so live-updating values do not jitter horizontally',
              correctAnswerSummary:
                'It assigns uniform horizontal width to digits 0–9 so live-updating values do not jitter horizontally',
              explanation:
                'Tabular figures give every digit an identical horizontal cell width, preventing adjacent icons or labels from shifting left and right each second.',
            },
            {
              questionId: 'q-ux-2',
              type: 'multi-select',
              prompt:
                'Which practices meet WCAG 2.1 AA accessibility standards for keyboard and low-vision users? (Select all that apply)',
              isCorrect: true,
              userAnswerSummary:
                'Pairing semantic red/green states with explicit icons and text labels; Using `:focus-visible` rings instead of stripping outlines with `outline: none`; Maintaining at least 4.5:1 contrast for normal body text and 44px mobile touch targets',
              correctAnswerSummary:
                'Pairing semantic red/green states with explicit icons and text labels; Using `:focus-visible` rings instead of stripping outlines with `outline: none`; Maintaining at least 4.5:1 contrast for normal body text and 44px mobile touch targets',
              explanation:
                'Dual-coded status cues, visible keyboard focus indicators, and >=4.5:1 contrast/44px touch targets are WCAG pillars; bare color dots fail non-color-perception requirements.',
            },
            {
              questionId: 'q-ux-3',
              prompt:
                'Order the 60-30-10 color budget from largest visual area to smallest focal accent:',
              type: 'drag-to-order',
              isCorrect: false,
              userAnswerSummary:
                '30% Structural surfaces, card backdrops, and hairline borders → 60% Dominant neutral canvas background → 10% High-intent focal accents on primary actions and active states',
              correctAnswerSummary:
                '60% Dominant neutral canvas background → 30% Structural surfaces, card backdrops, and hairline borders → 10% High-intent focal accents on primary actions and active states',
              explanation:
                '60% neutral canvas establishes calm reading space, 30% structural surfaces group information, and 10% accent concentrates attention on primary actions.',
            },
            {
              questionId: 'q-ux-4',
              prompt:
                'An outer card has `border-radius: 16px` and `padding: 8px`. What inner `border-radius` creates concentric visual geometry for a nested banner?',
              type: 'multiple-choice',
              isCorrect: true,
              userAnswerSummary: '8px (r_outer - padding)',
              correctAnswerSummary: '8px (r_outer - padding)',
              explanation:
                'Concentric curves satisfy `r_inner = r_outer - padding` (`16px - 8px = 8px`), avoiding uneven corner gaps.',
            },
            {
              questionId: 'q-ux-5',
              prompt:
                'Why must fluid CSS `clamp()` font sizes mix `rem` with `vw` (e.g., `1rem + 2vw`) instead of pure `vw`?',
              type: 'multiple-choice',
              isCorrect: true,
              userAnswerSummary:
                'Pure `vw` ignores user browser text-zoom preferences; adding `rem` keeps zoom accessible',
              correctAnswerSummary:
                'Pure `vw` ignores user browser text-zoom preferences; adding `rem` keeps zoom accessible',
              explanation:
                'Including a `rem`-scaled component preserves browser zoom responsiveness for low-vision readers.',
            },
          ],
        },
      ],
      studyActivity: alexActivity,
    },
    'maya.lin@kestrel.dev': {
      courseProgress: {
        'ai-engineer': {
          completedLessonIds: ['ai-pytorch-core', 'ai-backprop-math'],
          lessonPositionsSec: {
            'ai-attention-mech': 420,
          },
          lastLessonId: 'ai-attention-mech',
        },
        'data-scientist': {
          completedLessonIds: ['ds-python-basics'],
          lessonPositionsSec: {
            'ds-numpy-pandas': 610,
          },
          lastLessonId: 'ds-numpy-pandas',
        },
      },
      notes: [
        {
          id: 'note-maya-1',
          courseId: 'ai-engineer',
          lessonId: 'ai-attention-mech',
          timestampSec: 420,
          text: 'Always scale dot-product attention scores by 1 / sqrt(d_k) before softmax to keep gradients stable.',
          updatedAt: nowIso,
        },
      ],
      quizAttempts: [],
      studyActivity: mayaActivity,
    },
    'samira.hassan@kestrel.dev': {
      courseProgress: {
        'backend-engineer': {
          completedLessonIds: ['be-node-express', 'be-fastapi-microservices'],
          lessonPositionsSec: {
            'be-redis-caching': 290,
          },
          lastLessonId: 'be-redis-caching',
        },
        'algorithms-dsa-mastery': {
          completedLessonIds: ['dsa-python-complete'],
          lessonPositionsSec: {
            'dsa-adt-foundations': 180,
          },
          lastLessonId: 'dsa-adt-foundations',
        },
      },
      notes: [
        {
          id: 'note-samira-1',
          courseId: 'backend-engineer',
          lessonId: 'be-redis-caching',
          timestampSec: 290,
          text: 'Pair Redis TTL jitter with single-flight locking to prevent cache stampedes on cold keys.',
          updatedAt: nowIso,
        },
      ],
      quizAttempts: [],
      studyActivity: samiraActivity,
    },
    guest: emptyWorkspace(),
  };
}

export function createSeedState(): LearnerState {
  const nowIso = new Date().toISOString();
  const yesterdayIso = new Date(Date.now() - 86400000).toISOString();
  const workspaces = createSeedWorkspaces(nowIso, yesterdayIso);
  const alexWorkspace = workspaces['alex.rivera@kestrel.dev'];

  return {
    learnerName: 'Alex Rivera',
    learnerProfile: {
      name: 'Alex Rivera',
      email: 'alex.rivera@kestrel.dev',
      track: 'Software Engineering Track',
      isSignedIn: true,
      signedInAt: nowIso,
    },
    courseProgress: alexWorkspace.courseProgress,
    notes: alexWorkspace.notes,
    quizAttempts: alexWorkspace.quizAttempts,
    studyActivity: alexWorkspace.studyActivity,
    workspaces,
    savedProfiles: DEMO_LEARNER_PROFILES.map((d) => ({
      name: d.name,
      email: d.email,
      track: d.track,
      signedInAt: nowIso,
    })),
  };
}
