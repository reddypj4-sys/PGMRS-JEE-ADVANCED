import type { PhysicsExam } from "@/types/jee";

export interface ChapterPYQPack {
  id: string;
  chapter: string;
  classLevel: "Class 11" | "Class 12";
  weightage: "High" | "Medium";
  examType: "JEE Main & Advanced";
  mainPyqCount: number;
  advPyqCount: number;
  durationMinutes: number;
  exam: PhysicsExam;
}

const makeExam = (
  id: string,
  chapter: string,
  duration: number,
  questions: PhysicsExam["questions"]
): PhysicsExam => ({
  id,
  teacher_id: "pgmrs-pyq-bank",
  teacher_name: "PGMRS JEE PYQ Archive",
  title: `${chapter} — Chapter-Wise JEE Main & Adv PYQ Test`,
  exam_type: "JEE Advanced",
  chapter,
  duration_minutes: duration,
  instructions:
    "Authentic chapter-wise JEE Main & JEE Advanced PYQ pattern: Single MCQ (+4/-1), Multi-Correct (+4 partial/-2), Numerical (+4/0).",
  questions,
  created_at: new Date().toISOString()
});

export const JEE_PHYSICS_CHAPTER_PYQS: ChapterPYQPack[] = [
  {
    id: "pyq-kinematics",
    chapter: "Kinematics & Laws of Motion",
    classLevel: "Class 11",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 120,
    advPyqCount: 38,
    durationMinutes: 20,
    exam: makeExam("pyq-kinematics", "Kinematics & Laws of Motion", 20, [
      {
        id: "kin-1",
        type: "mcq_single",
        topic: "Kinematics & Laws of Motion",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] A projectile is fired at angle $\\theta$ with the horizontal. For what angle of projection is its horizontal range equal to $4\\sqrt{3}$ times its maximum height?",
        options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$15^\\circ$"],
        correctAnswer: "0",
        solution: "$R = \\frac{4H}{\\tan\\theta} \\Rightarrow \\tan\\theta = \\frac{4H}{R} = \\frac{4}{4\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\theta = 30^\\circ$."
      },
      {
        id: "kin-2",
        type: "numerical",
        topic: "Kinematics & Laws of Motion",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Adv PYQ] A block of mass $2\\text{ kg}$ rests on a rough incline ($\\theta = 30^\\circ$, $\\mu_s = 0.7$). Take $g = 10\\text{ m/s}^2$. Find the static friction force (in N) acting on the block.",
        options: [],
        correctAnswer: "10",
        solution: "Driving component $mg\\sin 30^\\circ = 2\\times 10\\times 0.5 = 10\\text{ N}$. Max static friction $f_{\\max} = \\mu_s mg\\cos 30^\\circ \\approx 12.1\\text{ N} > 10\\text{ N}$, so static friction $= 10\\text{ N}$."
      }
    ])
  },
  {
    id: "pyq-wep",
    chapter: "Work, Energy & Power",
    classLevel: "Class 11",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 95,
    advPyqCount: 32,
    durationMinutes: 20,
    exam: makeExam("pyq-wep", "Work, Energy & Power", 20, [
      {
        id: "wep-1",
        type: "mcq_single",
        topic: "Work, Energy & Power",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] A particle moves in potential $U(x) = \\alpha x^2 - \\beta x^4$ ($\\alpha, \\beta > 0$). Stable equilibrium occurs at:",
        options: ["$x = 0$", "$x = \\sqrt{\\frac{\\alpha}{2\\beta}}$", "$x = \\sqrt{\\frac{\\alpha}{\\beta}}$", "$x = -\\sqrt{\\frac{\\alpha}{2\\beta}}$"],
        correctAnswer: "0",
        solution: "$\\frac{dU}{dx}=0$ gives $x=0$ and $x=\\pm\\sqrt{\\alpha/2\\beta}$. At $x=0$, $U''(0)=2\\alpha>0$ (stable minimum)."
      },
      {
        id: "wep-2",
        type: "numerical",
        topic: "Work, Energy & Power",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Adv PYQ] A $1\\text{ kg}$ particle is projected vertically up with speed $20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). At what height (in m) is its kinetic energy equal to one-third of its potential energy?",
        options: [],
        correctAnswer: "15",
        solution: "Total energy $E = \\frac{1}{2}(1)(20)^2 = 200\\text{ J}$. With $K = U/3$, $E = \\frac{4}{3}U \\Rightarrow U = 150\\text{ J} = mgh \\Rightarrow h = 15\\text{ m}$."
      }
    ])
  },
  {
    id: "pyq-rotational",
    chapter: "Rotational Motion",
    classLevel: "Class 11",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 118,
    advPyqCount: 54,
    durationMinutes: 25,
    exam: makeExam("pyq-rotational", "Rotational Motion", 25, [
      {
        id: "rot-1",
        type: "mcq_single",
        topic: "Rotational Motion",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] A uniform solid sphere rolls without slipping down a $30^\\circ$ incline. Its center-of-mass acceleration is:",
        options: ["$\\frac{5}{14}g$", "$\\frac{1}{2}g$", "$\\frac{5}{7}g$", "$\\frac{2}{7}g$"],
        correctAnswer: "0",
        solution: "$a = \\frac{g\\sin 30^\\circ}{1 + 2/5} = \\frac{5}{14}g$."
      },
      {
        id: "rot-2",
        type: "mcq_multiple",
        topic: "Rotational Motion",
        positiveMarks: 4,
        negativeMarks: 2,
        text: "[JEE Adv PYQ] A thin uniform rod of mass $M$ and length $L$ is pivoted freely at one end and released from horizontal. Which statements are CORRECT?",
        options: [
          "Initial angular acceleration is $\\frac{3g}{2L}$.",
          "Initial linear acceleration of the free tip is $\\frac{3g}{2}$.",
          "Initial vertical hinge reaction is $\\frac{Mg}{4}$.",
          "Mechanical energy is not conserved."
        ],
        correctAnswer: ["0", "1", "2"],
        solution: "$\\tau = Mg(L/2) = \\frac{ML^2}{3}\\alpha \\Rightarrow \\alpha = \\frac{3g}{2L}$ (A). Tip acceleration $L\\alpha = \\frac{3g}{2}$ (B). $a_{\\text{cm}} = \\frac{3g}{4} \\Rightarrow Mg - N = Ma_{\\text{cm}} \\Rightarrow N = \\frac{Mg}{4}$ (C)."
      }
    ])
  },
  {
    id: "pyq-gravitation",
    chapter: "Gravitation",
    classLevel: "Class 11",
    weightage: "Medium",
    examType: "JEE Main & Advanced",
    mainPyqCount: 84,
    advPyqCount: 24,
    durationMinutes: 20,
    exam: makeExam("pyq-gravitation", "Gravitation", 20, [
      {
        id: "grav-1",
        type: "mcq_single",
        topic: "Gravitation",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] A satellite orbits Earth at height $h = R$ (where $R$ is Earth's radius). What is the ratio of its orbital speed to the escape speed from Earth's surface?",
        options: ["$\\frac{1}{2}$", "$\\frac{1}{\\sqrt{2}}$", "$\\frac{1}{2\\sqrt{2}}$", "$\\frac{\\sqrt{2}}{3}$"],
        correctAnswer: "0",
        solution: "$v_o = \\sqrt{\\frac{GM}{2R}}$ and $v_e = \\sqrt{\\frac{2GM}{R}}$, so $\\frac{v_o}{v_e} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$."
      }
    ])
  },
  {
    id: "pyq-thermo",
    chapter: "Thermodynamics & KTG",
    classLevel: "Class 11",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 132,
    advPyqCount: 46,
    durationMinutes: 25,
    exam: makeExam("pyq-thermo", "Thermodynamics & KTG", 25, [
      {
        id: "th-1",
        type: "mcq_single",
        topic: "Thermodynamics & KTG",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] A Carnot engine operates between $600\\text{ K}$ and $300\\text{ K}$. If it absorbs $800\\text{ J}$ of heat from the source, how much work does it perform per cycle?",
        options: ["$400\\text{ J}$", "$200\\text{ J}$", "$600\\text{ J}$", "$300\\text{ J}$"],
        correctAnswer: "0",
        solution: "$\\eta = 1 - \\frac{300}{600} = 0.5$, so $W = \\eta Q_H = 0.5 \\times 800 = 400\\text{ J}$."
      },
      {
        id: "th-2",
        type: "numerical",
        topic: "Thermodynamics & KTG",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Adv PYQ] One mole of a monoatomic ideal gas undergoes an isobaric expansion where its temperature increases by $\\Delta T$. Find the ratio $\\frac{\\Delta Q}{\\Delta U}$ (give decimal to 2 places).",
        options: [],
        correctAnswer: "1.67",
        solution: "For isobaric process, $\\frac{\\Delta Q}{\\Delta U} = \\frac{C_p}{C_v} = \\gamma = \\frac{5}{3} \\approx 1.67$."
      }
    ])
  },
  {
    id: "pyq-shm-waves",
    chapter: "SHM & Waves",
    classLevel: "Class 11",
    weightage: "Medium",
    examType: "JEE Main & Advanced",
    mainPyqCount: 92,
    advPyqCount: 36,
    durationMinutes: 20,
    exam: makeExam("pyq-shm-waves", "SHM & Waves", 20, [
      {
        id: "shm-1",
        type: "mcq_single",
        topic: "SHM & Waves",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] An open organ pipe of length $L$ vibrates in its fundamental mode with frequency $f$. If one end is closed, its new fundamental frequency becomes:",
        options: ["$f/2$", "$f$", "$2f$", "$f/4$"],
        correctAnswer: "0",
        solution: "Open pipe $f_{\\text{open}} = \\frac{v}{2L}$; closed pipe $f_{\\text{closed}} = \\frac{v}{4L} = \\frac{f}{2}$."
      }
    ])
  },
  {
    id: "pyq-electrostatics",
    chapter: "Electrostatics & Capacitors",
    classLevel: "Class 12",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 145,
    advPyqCount: 58,
    durationMinutes: 25,
    exam: makeExam("pyq-electrostatics", "Electrostatics & Capacitors", 25, [
      {
        id: "elec-1",
        type: "mcq_single",
        topic: "Electrostatics & Capacitors",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Main PYQ] Two charges $+4q$ and $-q$ are at $x = 0$ and $x = d$. Net electric field is zero at:",
        options: ["$x = 2d$", "$x = \\frac{2d}{3}$", "$x = -d$", "$x = \\frac{d}{3}$"],
        correctAnswer: "0",
        solution: "$\\frac{4q}{x^2} = \\frac{q}{(x-d)^2} \\Rightarrow x = 2d$."
      },
      {
        id: "elec-2",
        type: "numerical",
        topic: "Electrostatics & Capacitors",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Adv PYQ] A $6\\,\\mu\\text{F}$ capacitor at $100\\text{ V}$ is connected in parallel with an uncharged $4\\,\\mu\\text{F}$ capacitor. Find the common potential (in V).",
        options: [],
        correctAnswer: "60",
        solution: "$V_c = \\frac{6\\times 100}{6+4} = 60\\text{ V}$."
      }
    ])
  },
  {
    id: "pyq-current",
    chapter: "Current Electricity",
    classLevel: "Class 12",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 128,
    advPyqCount: 41,
    durationMinutes: 20,
    exam: makeExam("pyq-current", "Current Electricity", 20, [
      {
        id: "cur-1",
        type: "numerical",
        topic: "Current Electricity",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Main PYQ] A copper wire of resistance $4\\,\\Omega$ is stretched uniformly to double its original length at constant volume. Find its new resistance (in $\\Omega$).",
        options: [],
        correctAnswer: "16",
        solution: "At constant volume, $R \\propto L^2$. Doubling $L$ multiplies $R$ by $2^2 = 4$, giving $4\\times 4 = 16\\,\\Omega$."
      }
    ])
  },
  {
    id: "pyq-magnetism",
    chapter: "Moving Charges & Magnetism",
    classLevel: "Class 12",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 114,
    advPyqCount: 49,
    durationMinutes: 25,
    exam: makeExam("pyq-magnetism", "Moving Charges & Magnetism", 25, [
      {
        id: "mag-1",
        type: "mcq_multiple",
        topic: "Moving Charges & Magnetism",
        positiveMarks: 4,
        negativeMarks: 2,
        text: "[JEE Adv PYQ] A charge $q$ of mass $m$ enters $\\vec{B} = B_0\\hat{k}$ with $\\vec{v} = v_x\\hat{i} + v_z\\hat{k}$. Select ALL correct statements:",
        options: [
          "Kinetic energy remains constant.",
          "Helical pitch is $p = \\frac{2\\pi m v_z}{qB_0}$.",
          "Radius of circular projection is $R = \\frac{m v_x}{q B_0}$.",
          "Magnetic force accelerates the charge along $+z$."
        ],
        correctAnswer: ["0", "1", "2"],
        solution: "Magnetic force is always perpendicular to $\\vec{v}$, doing zero work (A). $v_x$ sets circular radius $R = mv_x/(qB_0)$ (C), and $v_z$ gives pitch $v_z T = 2\\pi m v_z/(qB_0)$ (B)."
      }
    ])
  },
  {
    id: "pyq-emi-ac",
    chapter: "EMI & Alternating Current",
    classLevel: "Class 12",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 108,
    advPyqCount: 44,
    durationMinutes: 20,
    exam: makeExam("pyq-emi-ac", "EMI & Alternating Current", 20, [
      {
        id: "emi-1",
        type: "numerical",
        topic: "EMI & Alternating Current",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Main PYQ] In a series LCR circuit, $R = 30\\,\\Omega$, $X_L = 50\\,\\Omega$, and $X_C = 10\\,\\Omega$. Find the total impedance $Z$ (in $\\Omega$).",
        options: [],
        correctAnswer: "50",
        solution: "$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$."
      }
    ])
  },
  {
    id: "pyq-optics",
    chapter: "Ray & Wave Optics",
    classLevel: "Class 12",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 136,
    advPyqCount: 52,
    durationMinutes: 25,
    exam: makeExam("pyq-optics", "Ray & Wave Optics", 25, [
      {
        id: "opt-1",
        type: "numerical",
        topic: "Ray & Wave Optics",
        positiveMarks: 4,
        negativeMarks: 0,
        text: "[JEE Adv PYQ] In Young's double-slit experiment, $d = 1\\text{ mm}$, $D = 1\\text{ m}$, $\\lambda = 500\\text{ nm}$. Find the fringe width $\\beta$ in mm.",
        options: [],
        correctAnswer: "0.5",
        solution: "$\\beta = \\frac{\\lambda D}{d} = \\frac{500\\times 10^{-9}\\times 1}{10^{-3}} = 0.5\\text{ mm}$."
      }
    ])
  },
  {
    id: "pyq-modern",
    chapter: "Modern Physics & Semiconductors",
    classLevel: "Class 12",
    weightage: "High",
    examType: "JEE Main & Advanced",
    mainPyqCount: 152,
    advPyqCount: 50,
    durationMinutes: 25,
    exam: makeExam("pyq-modern", "Modern Physics & Semiconductors", 25, [
      {
        id: "mod-1",
        type: "mcq_single",
        topic: "Modern Physics & Semiconductors",
        positiveMarks: 4,
        negativeMarks: 1,
        text: "[JEE Adv PYQ] Light of wavelength $\\lambda$ gives max photoelectron KE $K$. At $\\lambda/2$, max KE is $3K$. Find the work function $\\phi$.",
        options: ["$\\frac{hc}{2\\lambda}$", "$\\frac{hc}{3\\lambda}$", "$\\frac{hc}{4\\lambda}$", "$\\frac{2hc}{3\\lambda}$"],
        correctAnswer: "0",
        solution: "$K = \\frac{hc}{\\lambda}-\\phi$ and $3K = \\frac{2hc}{\\lambda}-\\phi \\Rightarrow 3(\\frac{hc}{\\lambda}-\\phi) = \\frac{2hc}{\\lambda}-\\phi \\Rightarrow \\phi = \\frac{hc}{2\\lambda}$."
      }
    ])
  }
];
