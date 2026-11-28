export type UserRole = "teacher" | "student";
export type ExamType = "JEE Main" | "JEE Advanced";
export type QuestionType = "mcq_single" | "mcq_multiple" | "numerical";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
}

export interface PhysicsQuestion {
  id: string;
  type: QuestionType;
  topic: string;
  positiveMarks: number;
  negativeMarks: number;
  text: string;
  options: string[];
  correctAnswer: string | string[];
  solution: string;
}

export interface PhysicsExam {
  id: string;
  teacher_id: string;
  teacher_name: string;
  title: string;
  exam_type: ExamType;
  chapter: string;
  duration_minutes: number;
  instructions?: string;
  questions: PhysicsQuestion[];
  created_at: string;
}

export interface GradedQuestion extends PhysicsQuestion {
  studentAnswer: string | string[] | null;
  status: "correct" | "wrong" | "partial" | "unattempted";
  marksAwarded: number;
}

export interface ExamSubmission {
  id: string;
  exam_id: string;
  exam_title: string;
  exam_type: ExamType;
  student_id: string;
  student_name: string;
  score: number;
  max_marks: number;
  accuracy: number;
  correct_count: number;
  attempted_count: number;
  total_questions: number;
  weak_topics: string[];
  breakdown: GradedQuestion[];
  submitted_at: string;
}

export interface PortalNotification {
  id: string;
  target_role: UserRole;
  title: string;
  message: string;
  exam_id?: string | null;
  read_by: string[];
  created_at: string;
}
