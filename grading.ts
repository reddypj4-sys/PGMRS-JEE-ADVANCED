import type { GradedQuestion, PhysicsExam, PhysicsQuestion } from "@/types/jee";

export function hasAnswer(val: string | string[] | null | undefined): boolean {
  if (Array.isArray(val)) return val.length > 0;
  return val !== undefined && val !== null && String(val).trim() !== "";
}

export function gradePhysicsQuestion(
  q: PhysicsQuestion,
  studentAnswer: string | string[] | null | undefined
): { status: GradedQuestion["status"]; marksAwarded: number } {
  if (!hasAnswer(studentAnswer)) {
    return { status: "unattempted", marksAwarded: 0 };
  }

  if (q.type === "numerical") {
    const stu = parseFloat(String(studentAnswer));
    const cor = parseFloat(String(q.correctAnswer));
    if (!Number.isNaN(stu) && Math.abs(stu - cor) <= 0.05) {
      return { status: "correct", marksAwarded: q.positiveMarks };
    }
    return { status: "wrong", marksAwarded: -q.negativeMarks };
  }

  if (q.type === "mcq_multiple") {
    const correctSet = new Set(
      Array.isArray(q.correctAnswer) ? q.correctAnswer : [String(q.correctAnswer)]
    );
    const chosen = Array.isArray(studentAnswer)
      ? studentAnswer
      : [String(studentAnswer)];
    if (chosen.some((opt) => !correctSet.has(opt))) {
      return { status: "wrong", marksAwarded: -q.negativeMarks };
    }
    if (chosen.length === correctSet.size) {
      return { status: "correct", marksAwarded: q.positiveMarks };
    }
    // JEE Advanced partial marking: +1 per correct option if zero wrong options selected
    return { status: "partial", marksAwarded: chosen.length };
  }

  // Single-Correct MCQ
  return String(studentAnswer) === String(q.correctAnswer)
    ? { status: "correct", marksAwarded: q.positiveMarks }
    : { status: "wrong", marksAwarded: -q.negativeMarks };
}

export function gradeExamPaper(
  exam: PhysicsExam,
  answers: Record<string, string | string[]>
) {
  let score = 0;
  let maxMarks = 0;
  let correctCount = 0;
  let attemptedCount = 0;
  const weakSet = new Set<string>();

  const breakdown: GradedQuestion[] = exam.questions.map((q) => {
    maxMarks += q.positiveMarks;
    const ans = answers[q.id] ?? null;
    const { status, marksAwarded } = gradePhysicsQuestion(q, ans);
    score += marksAwarded;
    if (status !== "unattempted") attemptedCount += 1;
    if (status === "correct") correctCount += 1;
    else weakSet.add(q.topic || "Physics");

    return {
      ...q,
      studentAnswer: ans,
      status,
      marksAwarded
    };
  });

  const accuracy = attemptedCount
    ? Math.round((correctCount / attemptedCount) * 100)
    : 0;

  return {
    score,
    max_marks: maxMarks,
    accuracy,
    correct_count: correctCount,
    attempted_count: attemptedCount,
    total_questions: exam.questions.length,
    weak_topics: Array.from(weakSet),
    breakdown
  };
}
