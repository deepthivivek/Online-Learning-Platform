import {
  Course,
  CourseModule,
  Lesson,
  Quiz,
  QuizQuestion,
  TranscriptSegment,
} from '@/types/lms';

/**
 * Verified full-length YouTube courses & deep technical lectures (all oEmbed-verified).
 * Zero 1-minute overview clips: every resource is a real multi-minute or multi-hour lecture.
 */
export const VIDEOS = {
  // Web, Frontend & Full Stack
  HTML_FULL: 'https://www.youtube.com/embed/kUMe1FH4CHE',
  CSS_FULL: 'https://www.youtube.com/embed/OXGznpKZ_sA',
  JS_FULL: 'https://www.youtube.com/embed/jS4aFq5-91M',
  FULLSTACK_BEG: 'https://www.youtube.com/embed/nu_pCVPKzTk',
  TS_FULL: 'https://www.youtube.com/embed/SpwzRDUQ1GI',
  REACT_TS: 'https://www.youtube.com/embed/FJDVKeh7RJI',
  REACT_BEG: 'https://www.youtube.com/embed/SqcY0GlETPk',
  REACT_USE: 'https://www.youtube.com/embed/zdNF9FJWJ8o',
  REACT_SPLIT: 'https://www.youtube.com/embed/JU6sl_yyZqs',
  NEXT_FULL: 'https://www.youtube.com/embed/1WmNXEVia8I',
  NODE_EXPRESS: 'https://www.youtube.com/embed/Oe421EPjeBE',
  EXPRESS_CRASH: 'https://www.youtube.com/embed/L72fhGm1tfE',
  EVENT_LOOP: 'https://www.youtube.com/embed/8aGhZQkoFbQ',
  CSS_GRID: 'https://www.youtube.com/embed/7kVeCqQCxlk',
  FLUID_TYPO: 'https://www.youtube.com/embed/dg488RrpNTc',
  CONTAINER_Q: 'https://www.youtube.com/embed/2rlWBZ17Wes',
  WCAG_A11Y: 'https://www.youtube.com/embed/e2nkq3h1P68',
  WCAG_POUR: 'https://www.youtube.com/embed/KMB_2Htl9dg',
  INTERSECTION_OBS: 'https://www.youtube.com/embed/2IbRtjez6ag',

  // Software Engineering, Linux, Git, DevOps & Cloud
  GIT_CRASH: 'https://www.youtube.com/embed/mAFoROnOfHs',
  LINUX_FULL: 'https://www.youtube.com/embed/RY5JxooCMs0',
  DEVOPS_BEG: 'https://www.youtube.com/embed/j5Zsa_eOXeY',
  DOCKER_3H: 'https://www.youtube.com/embed/3c-iBn73dDE',
  DOCKER_COMPOSE: 'https://www.youtube.com/embed/SXwC9fSwct8',
  DOCKER_K8S: 'https://www.youtube.com/embed/Wf2eSG3owoA',
  K8S_4H: 'https://www.youtube.com/embed/X48VuDVv0do',
  TERRAFORM_FULL: 'https://www.youtube.com/embed/7xngnjfIlK4',
  AWS_CCP: 'https://www.youtube.com/embed/7HKot-brXFE',
  GH_ACTIONS: 'https://www.youtube.com/embed/Tz7FsunBbfQ',

  // Backend, System Design, Databases & Data Engineering
  SYS_DESIGN: 'https://www.youtube.com/embed/C842vFY5kRo',
  SYS_ALGOS: 'https://www.youtube.com/embed/xbgzl2maQUU',
  RATE_LIMIT: 'https://www.youtube.com/embed/YXkOdWBwqaA',
  CONSISTENT_HASH: 'https://www.youtube.com/embed/UF9Iqmg94tk',
  RAFT_DIST: 'https://www.youtube.com/embed/uXEYuDwm7e4',
  REDIS_FULL: 'https://www.youtube.com/embed/XCsS_NVAa1g',
  FASTAPI_MICRO: 'https://www.youtube.com/embed/Cy9fAvsXGZA',
  KAFKA_3H: 'https://www.youtube.com/embed/CU44hKLMg7k',
  POSTGRES_FULL: 'https://www.youtube.com/embed/qw--VYLpxG4',
  SQL_FULL: 'https://www.youtube.com/embed/-fW2X7fh7Yg',
  PG_INDEXING: 'https://www.youtube.com/embed/-qNSXK7s7_w',
  BTREE_BPTREE: 'https://www.youtube.com/embed/a1Z40OC553Y',
  ACID_MVCC: 'https://www.youtube.com/embed/pomxJOFVcQs',
  INDEX_ANTIPATTERN: 'https://www.youtube.com/embed/oebtXK16WuU',
  PYSPARK_FULL: 'https://www.youtube.com/embed/_C8kWso4ne4',

  // Python, Data Science, Machine Learning & AI Engineering
  PYTHON_FULL: 'https://www.youtube.com/embed/eWRfhZUzrAc',
  PYTHON_OOP: 'https://www.youtube.com/embed/Ej_02ICOIgs',
  PYTHON_DS_12H: 'https://www.youtube.com/embed/CMEWVn1uZpQ',
  DATA_ANALYSIS_PY: 'https://www.youtube.com/embed/EsDFiZPljYo',
  ML_BEG_FULL: 'https://www.youtube.com/embed/NWONeJKn6kc',
  ML_2024_FULL: 'https://www.youtube.com/embed/bmmQA8A-yUA',
  LINEAR_REG: 'https://www.youtube.com/embed/aFDOzpTeg0s',
  GRAD_DESC: 'https://www.youtube.com/embed/sDv4f4s2SB8',
  DECISION_TREE: 'https://www.youtube.com/embed/_L39rN6gz7Y',
  PYTORCH_FULL: 'https://www.youtube.com/embed/GIsg-ZUy0MY',
  BACKPROP_INT: 'https://www.youtube.com/embed/Ilg3gGewQ5U',
  ATTENTION: 'https://www.youtube.com/embed/eMlx5fFNoYc',
  TRANSFORMERS: 'https://www.youtube.com/embed/wjZofJX0v4M',
  LLM_DEEP: 'https://www.youtube.com/embed/7xTGNNLPyMI',
  RAG_SCRATCH: 'https://www.youtube.com/embed/sVcwVQRHIc8',
  LANGGRAPH_FULL: 'https://www.youtube.com/embed/jGg_1h0qzaM',
  VECTOR_DB: 'https://www.youtube.com/embed/gl1r1XV0SLw',
  AI_BLOCKS: 'https://www.youtube.com/embed/Dddv7P_k60o',

  // Data Structures & Algorithms
  DSA_PY_12H: 'https://www.youtube.com/embed/ybe6EGe_wjo',
  DSA_GOOGLE_8H: 'https://www.youtube.com/embed/RBSGKlAvoiM',
  DP_ANIMATED: 'https://www.youtube.com/embed/66hDgWottdA',
  TRIE_IMPL: 'https://www.youtube.com/embed/oobqoCJlHA0',
  BST_INTRO: 'https://www.youtube.com/embed/JfSdGQdAzq8',
  PQ_HEAP: 'https://www.youtube.com/embed/wptevk0bshY',
  BFS_DFS: 'https://www.youtube.com/embed/pcKY4hjDrxk',
  DAG_TOPO: 'https://www.youtube.com/embed/TXkDpqjDMHA',
  DIJKSTRA: 'https://www.youtube.com/embed/GazC3A4OQTE',
  UNION_FIND: 'https://www.youtube.com/embed/ibjEGG7ylHk',

  // UI/UX & Figma
  FIGMA_WEB: 'https://www.youtube.com/embed/D56hs0Twfco',
  FIGMA_UI: 'https://www.youtube.com/embed/jwCmIBJ8Jtc',
  FIGMA_KEVIN: 'https://www.youtube.com/embed/eZJOSK4gXl4',
} as const;

export function makeChapterTranscript(lines: string[], durationSec = 3600): TranscriptSegment[] {
  const safeCount = Math.max(1, lines.length);
  const step = Math.max(15, Math.floor(durationSec / safeCount));
  return lines.map((text, idx) => ({
    id: `seg-${idx + 1}`,
    startSec: idx * step,
    endSec: idx === safeCount - 1 ? Math.max((idx + 1) * step, durationSec) : (idx + 1) * step,
    text,
  }));
}

function normalizeTranscriptSegments(
  segments: TranscriptSegment[],
  lessonTitle: string,
  durationSec: number
): TranscriptSegment[] {
  const valid = Array.isArray(segments)
    ? segments.filter((s) => s && typeof s.text === 'string' && s.text.trim().length > 0)
    : [];

  if (valid.length >= 8) {
    return valid
      .map((seg, idx) => {
        const startSec = Number.isFinite(seg.startSec) && seg.startSec >= 0 ? seg.startSec : idx * 30;
        const endSec =
          Number.isFinite(seg.endSec) && seg.endSec > startSec ? seg.endSec : startSec + 30;
        return {
          id: seg.id || `seg-${idx + 1}`,
          startSec,
          endSec,
          text: seg.text.trim(),
        };
      })
      .sort((a, b) => a.startSec - b.startSec);
  }

  const fallbackLines = [
    `Welcome to ${lessonTitle}.`,
    ...valid.map((s) => s.text.trim()),
    'Explore the core architecture concepts and hands-on coding exercises in this session.',
    'Review edge cases, failure modes, and debugging checklists in the study guide.',
    'Bookmark important video chapters with timestamped notes for fast revision.',
    'Complete all module lessons and pass the final course quiz to unlock your certificate.',
  ];
  while (fallbackLines.length < 8) {
    fallbackLines.push(`Module milestone ${fallbackLines.length + 1} for ${lessonTitle}.`);
  }

  const step = Math.max(15, Math.floor(Math.max(300, durationSec) / fallbackLines.length));
  return fallbackLines.map((text, idx) => ({
    id: `seg-${idx + 1}`,
    startSec: idx * step,
    endSec: (idx + 1) * step,
    text,
  }));
}

function normalizeLesson(lesson: Lesson): Lesson {
  const safeDuration =
    Number.isFinite(lesson.durationSec) && lesson.durationSec >= 300 ? lesson.durationSec : 1800;
  const safeTitle = lesson.title?.trim() || 'Technical Lecture';
  const safeVideo =
    lesson.videoUrl && lesson.videoUrl.startsWith('http') ? lesson.videoUrl : VIDEOS.FULLSTACK_BEG;

  const baseTakeaways =
    Array.isArray(lesson.keyTakeaways) && lesson.keyTakeaways.length > 0
      ? [...lesson.keyTakeaways]
      : [`Apply ${safeTitle} patterns safely in production projects.`];
  while (baseTakeaways.length < 4) {
    baseTakeaways.push(`Verify ${safeTitle} invariants and boundary cases before shipping.`);
  }

  return {
    id: lesson.id,
    title: safeTitle,
    durationSec: safeDuration,
    videoUrl: safeVideo,
    summary: lesson.summary?.trim() || `Complete deep-dive lecture for ${safeTitle}.`,
    objectives:
      Array.isArray(lesson.objectives) && lesson.objectives.length > 0
        ? lesson.objectives
        : [`Master the full mechanics, code patterns, and edge cases of ${safeTitle}.`],
    keyTakeaways: baseTakeaways.slice(0, 4),
    conceptNotes:
      Array.isArray(lesson.conceptNotes) && lesson.conceptNotes.length > 0
        ? lesson.conceptNotes
        : [
            {
              heading: 'Core Architecture Principle',
              body: lesson.summary?.trim() || `Technical overview of ${safeTitle}.`,
            },
          ],
    transcript: normalizeTranscriptSegments(lesson.transcript, safeTitle, safeDuration),
  };
}

function normalizeModule(mod: CourseModule): CourseModule {
  return {
    id: mod.id,
    title: mod.title?.trim() || 'Curriculum Module',
    description: mod.description?.trim() || 'Structured career topics and practical takeaways.',
    lessons: Array.isArray(mod.lessons) ? mod.lessons.map(normalizeLesson) : [],
  };
}

function normalizeQuestion(q: QuizQuestion): QuizQuestion {
  const safeExplanation =
    q.explanation?.trim() || 'Review the corresponding lesson study guide for the underlying rule.';
  if (q.type === 'drag-to-order') {
    return {
      ...q,
      explanation: safeExplanation,
      items: Array.isArray(q.items) ? q.items : [],
      correctOrder: Array.isArray(q.correctOrder) ? q.correctOrder : [],
    };
  }
  return {
    ...q,
    explanation: safeExplanation,
    options: Array.isArray(q.options) ? q.options : [],
  };
}

function normalizeQuiz(quiz: Quiz): Quiz {
  return {
    id: quiz.id,
    title: quiz.title?.trim() || 'Course Mastery Assessment',
    description: quiz.description?.trim() || 'Check your mastery across every module of the course.',
    timeLimitSec:
      Number.isFinite(quiz.timeLimitSec) && quiz.timeLimitSec >= 60 ? quiz.timeLimitSec : 240,
    passingScorePercent:
      Number.isFinite(quiz.passingScorePercent) && quiz.passingScorePercent > 0
        ? Math.min(100, Math.max(1, Math.round(quiz.passingScorePercent)))
        : 70,
    questions: Array.isArray(quiz.questions) ? quiz.questions.map(normalizeQuestion) : [],
  };
}

export function normalizeCourse(course: Course): Course {
  const normalizedModules = Array.isArray(course.modules) ? course.modules.map(normalizeModule) : [];
  const computedTotalMinutes = Math.round(
    normalizedModules.reduce(
      (sum, mod) => sum + mod.lessons.reduce((ls, l) => ls + l.durationSec / 60, 0),
      0
    )
  );

  const initials =
    course.instructor?.initials?.trim() ||
    course.instructor?.name
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') ||
    'KA';

  return {
    ...course,
    rating: Number.isFinite(course.rating)
      ? Math.min(5, Math.max(0, Number(course.rating.toFixed(1))))
      : 4.8,
    enrolledCount: Number.isFinite(course.enrolledCount) ? course.enrolledCount : 15000,
    durationMinutes:
      computedTotalMinutes > 0
        ? computedTotalMinutes
        : Number.isFinite(course.durationMinutes)
          ? course.durationMinutes
          : 600,
    coverGradient: course.coverGradient || 'from-slate-900 via-slate-800 to-sky-900',
    coverAccent: course.coverAccent || '#0284C7',
    instructor: {
      name: course.instructor?.name || 'Kestrel Faculty',
      role: course.instructor?.role || 'Principal Engineer',
      company: course.instructor?.company || 'Kestrel Academy',
      bio: course.instructor?.bio || 'Senior engineering educator and systems architect.',
      initials,
      coursesCount: course.instructor?.coursesCount || 1,
      studentsCount: course.instructor?.studentsCount || 25000,
    },
    modules: normalizedModules,
    quizzes: Array.isArray(course.quizzes) ? course.quizzes.map(normalizeQuiz) : [],
  };
}
