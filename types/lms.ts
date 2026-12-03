export type CourseCategory =
  | 'Web Development'
  | 'AI & Machine Learning'
  | 'Data Structures'
  | 'System Design'
  | 'UI/UX';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Instructor {
  name: string;
  role: string;
  company: string;
  bio: string;
  initials: string;
  coursesCount: number;
  studentsCount: number;
}

export interface TranscriptSegment {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
}

export interface LessonConceptNote {
  heading: string;
  body: string;
  codeSnippet?: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationSec: number;
  videoUrl: string;
  summary: string;
  objectives: string[];
  keyTakeaways: string[];
  conceptNotes: LessonConceptNote[];
  transcript: TranscriptSegment[];
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export type QuestionType = 'multiple-choice' | 'multi-select' | 'drag-to-order';

export interface QuizOption {
  id: string;
  text: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  type: 'multiple-choice';
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface MultiSelectQuestion {
  id: string;
  type: 'multi-select';
  prompt: string;
  options: QuizOption[];
  correctOptionIds: string[];
  explanation: string;
}

export interface DragToOrderQuestion {
  id: string;
  type: 'drag-to-order';
  prompt: string;
  items: QuizOption[];
  correctOrder: string[];
  explanation: string;
}

export type QuizQuestion =
  | MultipleChoiceQuestion
  | MultiSelectQuestion
  | DragToOrderQuestion;

export interface Quiz {
  id: string;
  title: string;
  description: string;
  timeLimitSec: number;
  passingScorePercent: number;
  questions: QuizQuestion[];
}

export type CoverMotif =
  | 'grid-architecture'
  | 'neural-lattice'
  | 'graph-nodes'
  | 'distributed-mesh'
  | 'typographic-planes'
  | 'compiler-waves'
  | 'storage-b-tree'
  | 'vector-embedding'
  | 'database-tables'
  | 'container-cluster';

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  rating: number;
  enrolledCount: number;
  durationMinutes: number;
  updatedAt: string;
  coverGradient: string;
  coverAccent: string;
  coverMotif: CoverMotif;
  instructor: Instructor;
  modules: CourseModule[];
  quizzes: Quiz[];
}

export interface TimestampedNote {
  id: string;
  courseId: string;
  lessonId: string;
  timestampSec: number;
  text: string;
  updatedAt: string;
}

export interface QuizQuestionResult {
  questionId: string;
  prompt: string;
  type: QuestionType;
  isCorrect: boolean;
  userAnswerSummary: string;
  correctAnswerSummary: string;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  courseId: string;
  quizId: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  timeTakenSec: number;
  completedAt: string;
  breakdown: QuizQuestionResult[];
}

export interface CourseProgressRecord {
  completedLessonIds: string[];
  lessonPositionsSec: Record<string, number>;
  lastLessonId?: string;
  completedAt?: string;
}

export interface LearnerProfile {
  name: string;
  email: string;
  track: string;
  isSignedIn: boolean;
  signedInAt?: string;
}

export interface LearnerWorkspace {
  courseProgress: Record<string, CourseProgressRecord>;
  notes: TimestampedNote[];
  quizAttempts: QuizAttempt[];
  studyActivity: Record<string, number>; // YYYY-MM-DD -> count of study events
}

export interface SavedLearnerSummary {
  name: string;
  email: string;
  track: string;
  signedInAt?: string;
}

export interface LearnerState {
  learnerName: string;
  learnerProfile: LearnerProfile;
  courseProgress: Record<string, CourseProgressRecord>;
  notes: TimestampedNote[];
  quizAttempts: QuizAttempt[];
  studyActivity: Record<string, number>; // YYYY-MM-DD -> count of study events
  workspaces?: Record<string, LearnerWorkspace>;
  savedProfiles?: SavedLearnerSummary[];
}
