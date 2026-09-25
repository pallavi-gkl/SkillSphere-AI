"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  BookOpen,
  Play,
  Flame,
  Award,
  Network,
  Star,
  FileText,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  Download,
  Share2,
  Lock,
  Sparkles,
  UserPlus,
  TrendingUp,
  Trophy,
  Medal
} from "lucide-react";
import { jsPDF } from "jspdf";

export default function LmsPage() {
  const {
    activeLmsTab,
    setActiveLmsTab,
    courses,
    enrolledCourseIds,
    enrollCourse,
    updateCourseProgress,
    quizCompleted,
    completeQuiz,
    savedNotes,
    setSavedNotes,
    addXp,
    streak,
    incrementStreak,
    currentUser,
    saveCertificateInfo,
    nextCompetitorMessage,
    userRank,
    leaderboard,
    xp,
    level
  } = useApp();

  // Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizError, setQuizError] = useState(false);
  const [checkedInToday, setCheckedInToday] = useState(false);

  // Selected course for the Learn Lab view
  const [selectedCourseId, setSelectedCourseId] = useState("course-1");
  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const isActiveEnrolled = enrolledCourseIds.includes(activeCourse.id);

  // Enrolled courses (filtered list)
  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));

  // Syllabus / Lessons Mock Data
  const courseSyllabus: { [courseId: string]: string[] } = {
    "course-1": [
      "Introduction to Compound Component Patterns",
      "Managing Shared State via React Context",
      "Virtual DOM vs Fiber Reconciliation Lifecycle",
      "Custom Hook State Reducer Architectures",
      "Hydration Pipelines in React Server Components",
      "Managing Render Phases and Concurrent Modes",
      "TypeScript Type Checking for Interface Props",
      "Hydration Diagnostics and Debugging Tools",
      "Security Audits for Data mutations",
      "React Architecture Assessment Quiz"
    ],
    "course-2": [
      "Introduction to Transformer Architectures",
      "Prompt Engineering Paradigms and Logic",
      "RAG Implementations and Document Chunking",
      "Vector Database Embeddings and Top-K Search",
      "LangChain Pipeline Architectures and Schemas",
      "Agentic Reasoning Loops and Self-Correction",
      "Deploying Local LLMs (Llama-3 & Mistral)",
      "LLM Evaluation Benchmarks and Testing Metrics"
    ],
    "course-3": [
      "Design Systems Tokens and Typography Scales",
      "Backdrop Filters and Translucent Glassmorphism",
      "Keyframe CSS Micro-Animations and Easing",
      "Glow Borders and Neon SVG Gradients",
      "Responsive Flex Grid Layout Principles",
      "Figma Component Variables and Style Syncing",
      "Component Accessibility (A11y) Guidelines"
    ],
    "course-4": [
      "Next.js App Router Structure & Layouts",
      "Dynamic Server Rendering and Edge Caching",
      "SEO Metadata Optimization and Sitemap XML",
      "Route Parameters and Route Handlers API",
      "Secure Server Actions Mutation Handlers",
      "Middleware Route Guards and Redirect Controls",
      "Bundle Optimization and Web Vitals Diagnostics"
    ]
  };

  const activeSyllabus = courseSyllabus[activeCourse.id] || [];

  // Track which lessons have been checked completed by current user
  const [completedLessons, setCompletedLessons] = useState<{ [key: string | number]: boolean }>({});

  useEffect(() => {
    if (currentUser) {
      const storageKey = `skillsphere_lessons_${currentUser.uid}_${activeCourse.id}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setCompletedLessons(JSON.parse(saved));
      } else {
        // Pre-fill completed lessons based on current course progress
        const lessonCount = activeSyllabus.length;
        const completedCount = Math.round((activeCourse.progress / 100) * lessonCount);
        const prefilled: { [key: string]: boolean } = {};
        for (let i = 0; i < completedCount; i++) {
          prefilled[i] = true;
        }
        setCompletedLessons(prefilled);
        localStorage.setItem(storageKey, JSON.stringify(prefilled));
      }
    }
  }, [currentUser, activeCourse.id]);

  // Handle lesson checkbox completion logic
  const handleToggleLesson = (index: number) => {
    if (!currentUser) return;
    if (!isActiveEnrolled) {
      alert("Please enroll in this course first to track your progress!");
      return;
    }

    const isQuizLesson = index === activeSyllabus.length - 1 && activeCourse.id === "course-1";
    if (isQuizLesson && !quizCompleted) {
      alert("This assessment is locked. Please take and pass the Lesson Concept Check quiz below the video player first!");
      return;
    }

    const updated = { ...completedLessons, [index]: !completedLessons[index] };
    setCompletedLessons(updated);

    const storageKey = `skillsphere_lessons_${currentUser.uid}_${activeCourse.id}`;
    localStorage.setItem(storageKey, JSON.stringify(updated));

    const checkedCount = Object.values(updated).filter(Boolean).length;
    const computedProgress = Math.round((checkedCount / activeSyllabus.length) * 100);

    updateCourseProgress(activeCourse.id, computedProgress);

    if (updated[index]) {
      addXp(40, `Lesson Completed: ${activeSyllabus[index]}`);
    }
  };

  // Sync quiz completion with the final syllabus node
  useEffect(() => {
    if (quizCompleted && activeCourse.id === "course-1" && currentUser) {
      const quizIndex = activeSyllabus.length - 1;
      if (!completedLessons[quizIndex]) {
        const updated = { ...completedLessons, [quizIndex]: true };
        setCompletedLessons(updated);
        const storageKey = `skillsphere_lessons_${currentUser.uid}_${activeCourse.id}`;
        localStorage.setItem(storageKey, JSON.stringify(updated));

        const checkedCount = Object.values(updated).filter(Boolean).length;
        const computedProgress = Math.round((checkedCount / activeSyllabus.length) * 100);
        updateCourseProgress(activeCourse.id, computedProgress);
      }
    }
  }, [quizCompleted, activeCourse.id]);

  const tabs = [
    { id: "catalog", label: "Catalog" },
    { id: "video-lab", label: "Learn Lab" },
    { id: "progress", label: "Progress" },
    { id: "certificates", label: "Certificates" },
    { id: "skill-universe", label: "Skill Map" }
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "What is a primary benefit of React Server Components (RSC)?",
      options: [
        "They run entirely on the client browser.",
        "They decrease initial page bundle size by keeping logic on the server.",
        "They replace standard React hooks like useState.",
        "They make databases run slower."
      ],
      correctIndex: 1
    },
    {
      id: 2,
      question: "Which hook should be used to memoize a computed value in React?",
      options: ["useEffect", "useCallback", "useMemo", "useRef"],
      correctIndex: 2
    }
  ];

  const handleSelectAnswer = (qIdx: number, oIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
  };

  const handleSubmitQuiz = () => {
    const q1Correct = selectedAnswers[0] === quizQuestions[0].correctIndex;
    const q2Correct = selectedAnswers[1] === quizQuestions[1].correctIndex;

    if (q1Correct && q2Correct) {
      completeQuiz();
      setQuizSubmitted(true);
      setQuizError(false);
    } else {
      setQuizError(true);
      addXp(10, "Attempted Quiz (Incorrect answers)");
    }
  };

  const handleDailyCheckIn = () => {
    if (!checkedInToday) {
      incrementStreak();
      setCheckedInToday(true);
    }
  };

  const handleSaveNotes = () => {
    addXp(30, "Saved learning study notes");
    alert("Study notes saved to SkillSphere profile successfully!");
  };

  // Real PDF Download handler via jsPDF
  const handleDownloadCertificate = (course: (typeof courses)[0]) => {
    if (!currentUser) return;
    if (!enrolledCourseIds.includes(course.id)) {
      alert("You must enroll in this course before downloading a certificate.");
      return;
    }
    if (course.progress < 100) {
      alert("Complete 100% of the course to unlock your certificate.");
      return;
    }

    const certId = `SS-CERT-${course.id.toUpperCase()}-${Math.floor(Math.random() * 90000 + 10000)}`;
    const studentName = currentUser.displayName || "Student";

    saveCertificateInfo(course.id, certId);

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4"
    });

    doc.setLineWidth(1.5);
    doc.setDrawColor(99, 102, 241);
    doc.rect(10, 10, 277, 190);

    doc.setLineWidth(0.5);
    doc.setDrawColor(168, 85, 247);
    doc.rect(13, 13, 271, 184);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229);
    doc.text("SkillSphere AI", 148, 35, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);
    doc.text("UNIFIED EDUCATION & CAREER BLUEPRINTS", 148, 42, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.setTextColor(15, 23, 42);
    doc.text("CERTIFICATE OF COMPLETION", 148, 68, { align: "center" });

    doc.setFont("helvetica", "italic");
    doc.setFontSize(14);
    doc.setTextColor(100, 116, 139);
    doc.text("This credential is proudly presented to", 148, 85, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(79, 70, 229);
    doc.text(studentName.toUpperCase(), 148, 102, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.setTextColor(100, 116, 139);
    doc.text("for successfully completing the specialized professional syllabus in", 148, 118, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text(course.title, 148, 132, { align: "center" });

    const dateStr = new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Date of Issue: ${dateStr}`, 60, 162, { align: "center" });
    doc.text(`Certificate ID: ${certId}`, 230, 162, { align: "center" });

    doc.setFillColor(245, 158, 11);
    doc.ellipse(148, 162, 10, 10, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.text("GOLD", 148, 161, { align: "center" });
    doc.text("SEAL", 148, 165, { align: "center" });

    doc.save(`Certificate-${course.title.replace(/\s+/g, "_")}.pdf`);
  };

  // Motivational prompt per course
  const getMotivationalPrompt = (c: (typeof courses)[0]) => {
    if (!enrolledCourseIds.includes(c.id)) {
      return "📌 Enroll to start tracking your progress";
    }
    if (c.progress === 100) {
      return "🎓 Course Completed! Your certificate is ready.";
    }
    const syllabus = courseSyllabus[c.id] || [];
    const saved = localStorage.getItem(`skillsphere_lessons_${currentUser?.uid}_${c.id}`);
    const completedCount = saved ? Object.values(JSON.parse(saved)).filter(Boolean).length : 0;
    const remaining = syllabus.length - completedCount;
    if (c.progress === 0) return `⚡ ${syllabus.length} lessons to complete`;
    if (remaining === 1) return "🔥 Complete 1 more lesson to unlock certificate!";
    if (c.progress >= 80) return `🚀 ${c.progress}% complete — almost there!`;
    return `⚡ ${remaining} lessons remaining (${c.progress}% done)`;
  };

  // XP progress to next level
  const xpForCurrentLevel = (level - 1) * 1000;
  const xpForNextLevel = level * 1000;
  const xpProgress = xp - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const xpProgressPct = Math.min(Math.round((xpProgress / xpNeeded) * 100), 100);

  // Top 3 learners from leaderboard with streak
  const top3 = leaderboard.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Dynamic Motivation & Competitive Leaderboard Banner */}
      <div className="glass-panel rounded-2xl p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-indigo-500 dark:text-indigo-400 font-black uppercase">
            <Sparkles className="h-4 w-4 text-indigo-500 animate-spin" />
            <span>Academy Rank Telemetry</span>
          </div>
          <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {nextCompetitorMessage || `Welcome to the academy! Complete courses to rank.`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-orange-500/15 border border-orange-500/20 px-3 py-1 text-xs font-extrabold text-orange-500">
            <Flame className="h-3.5 w-3.5 fill-orange-500" />
            {streak} day streak
          </div>
          <div className="flex items-center gap-1 rounded-full bg-indigo-500/15 border border-indigo-500/20 px-3 py-1 text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
            Rank #{userRank}
          </div>
        </div>
      </div>

      {/* Page Title */}
      <div className="border-b border-[var(--card-border)] pb-4">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl flex items-center gap-2">
          <span>LMS Training Hub</span>
          <span className="rounded-full bg-purple-500/10 px-2.5 py-0.5 text-xs font-bold text-purple-500 border border-purple-500/20">
            Active
          </span>
        </h1>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Learn modern technologies, participate in video learning labs, and earn digital blockchain credentials.
        </p>
      </div>

      {/* Mobile sub-tabs selector */}
      <div className="flex border-b border-[var(--card-border)] lg:hidden overflow-x-auto space-x-1.5 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveLmsTab(tab.id)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeLmsTab === tab.id
                ? "bg-purple-500 text-white"
                : "bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-[var(--card-border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* CATALOG TAB */}
      {/* ═══════════════════════════════════════════ */}
      {activeLmsTab === "catalog" && (
        <div className="space-y-6">
          {/* Enrolled badge */}
          {enrolledCourseIds.length > 0 && (
            <div className="flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/20 px-4 py-2.5 text-xs font-semibold text-green-600 dark:text-green-400">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>You are enrolled in <strong>{enrolledCourseIds.length}</strong> of {courses.length} courses. Enrolled courses track progress and unlock certificates.</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {courses.map((course) => {
              const isEnrolled = enrolledCourseIds.includes(course.id);
              return (
                <div
                  key={course.id}
                  className={`glass-card rounded-2xl p-5 flex flex-col justify-between ${
                    isEnrolled ? "border border-purple-500/20" : ""
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl border border-purple-500/20">
                        {course.image}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isEnrolled && (
                          <span className="rounded-full bg-green-500/10 border border-green-500/20 px-2 py-0.5 text-[9px] font-black uppercase text-green-500">
                            Enrolled
                          </span>
                        )}
                        <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                          {course.level}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-1">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-slate-500">
                        by {course.provider} — <span className="text-indigo-500">{course.category}</span>
                      </p>
                    </div>

                    <div className="flex items-center space-x-1 mt-2 text-xs text-yellow-500 font-bold">
                      <Star className="h-3.5 w-3.5 fill-yellow-500" />
                      <span>{course.rating}</span>
                      <span className="text-slate-400 font-medium">({courseSyllabus[course.id]?.length || course.lessons} modules)</span>
                    </div>
                  </div>

                  {/* Progress & Action */}
                  <div className="mt-6 pt-4 border-t border-[var(--card-border)] space-y-4">
                    {isEnrolled && (
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                          <span className="truncate">{getMotivationalPrompt(course)}</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              course.progress === 100 ? "bg-green-500" : "bg-purple-500"
                            }`}
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {!isEnrolled ? (
                        <button
                          onClick={() => enrollCourse(course.id)}
                          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5"
                        >
                          <UserPlus className="h-3.5 w-3.5" />
                          <span>Enroll Now (+50 XP)</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            setActiveLmsTab("video-lab");
                          }}
                          className="flex-1 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-purple-500/10 hover:bg-purple-500 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Play className="h-3.5 w-3.5" />
                          <span>{course.progress > 0 ? "Resume Learning" : "Start Course"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════ */}
      {/* LEARN LAB TAB */}
      {/* ═══════════════════════════════════════════ */}
      {activeLmsTab === "video-lab" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Col: Player, Quiz and syllabus checklist */}
          <div className="lg:col-span-2 space-y-6">
            {/* Enrollment gating */}
            {!isActiveEnrolled && (
              <div className="glass-panel rounded-2xl p-5 text-center space-y-3 border border-indigo-500/20">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-2xl mx-auto">
                  <Lock className="h-6 w-6 text-indigo-400" />
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Enroll to Access This Course</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  You must enroll in <strong>{activeCourse.title}</strong> before you can access the learn lab, track progress, or earn a certificate.
                </p>
                <button
                  onClick={() => enrollCourse(activeCourse.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:scale-[1.01] transition-all"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Enroll in This Course (+50 XP)
                </button>
              </div>
            )}

            {/* Embedded Player */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-[var(--card-border)]">
              <div className="aspect-video w-full bg-black relative">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/Ke90Tje7VS0"
                  title="React JS Crash Course"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="p-4 space-y-1 bg-[var(--card-bg)]">
                <span className="text-[10px] font-bold text-purple-500 uppercase tracking-wide">Currently Studying</span>
                <h3 className="text-sm font-extrabold text-slate-800 dark:text-white leading-snug">
                  {activeCourse.title}
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {isActiveEnrolled
                    ? "Interactive Video Course. Mark syllabus checkpoints in the right panel to dynamically update your progress persistently!"
                    : "Enroll in this course to track your progress and earn a certificate."}
                </p>
              </div>
            </div>

            {/* Quiz assessment (for Course 1, enrolled only) */}
            {activeCourse.id === "course-1" && isActiveEnrolled && (
              <div className="glass-panel rounded-2xl p-5 space-y-6">
                <div>
                  <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="h-4.5 w-4.5 text-purple-500" />
                    React Architecture Concept Check
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Solve the questions below to unlock the final syllabus module and earn +150 XP.</p>
                </div>

                {!quizCompleted ? (
                  <div className="space-y-5">
                    {quizQuestions.map((q, qIdx) => (
                      <div key={q.id} className="space-y-2">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                          {qIdx + 1}. {q.question}
                        </p>
                        <div className="grid grid-cols-1 gap-2 pl-2">
                          {q.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              onClick={() => handleSelectAnswer(qIdx, oIdx)}
                              className={`text-left rounded-xl border px-3.5 py-2.5 text-xs transition-all ${
                                selectedAnswers[qIdx] === oIdx
                                  ? "border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400 font-semibold"
                                  : "border-[var(--card-border)] bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}

                    {quizError && (
                      <div className="flex items-center gap-2 rounded-xl bg-red-500/15 border border-red-500/25 p-3 text-xs text-red-600 dark:text-red-400 font-semibold">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>Some answers are incorrect. Please review the video details and try again.</span>
                      </div>
                    )}

                    <div className="pt-2 border-t border-[var(--card-border)]">
                      <button
                        onClick={handleSubmitQuiz}
                        disabled={selectedAnswers[0] === undefined || selectedAnswers[1] === undefined}
                        className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/10 hover:bg-purple-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 transition-all cursor-pointer"
                      >
                        Submit Answers
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-6 text-center space-y-3 bg-green-500/5 border border-green-500/10 rounded-2xl">
                    <CheckCircle className="h-10 w-10 text-green-500 fill-green-500/10" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white">Assessment Passed!</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
                        You scored 100%! +150 XP awarded, and the final syllabus node has been unlocked.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Col: Syllabus Checklist & Notepad */}
          <div className="space-y-6">
            {/* Course selector dropdown */}
            <div className="glass-panel rounded-2xl p-4 space-y-2">
              <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Select Course</h3>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.image} {c.title}
                  </option>
                ))}
              </select>
              {!isActiveEnrolled && (
                <p className="text-[10px] text-amber-500 font-semibold">⚠ Not enrolled — progress won&apos;t be tracked</p>
              )}
            </div>

            {/* Syllabus Checkpoints */}
            <div className="glass-panel rounded-2xl p-5 space-y-4">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="h-4.5 w-4.5 text-purple-500" />
                  Syllabus Checkpoints
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Toggle checkpoints to log progress dynamically.</p>
              </div>

              {/* Progress bar for active course */}
              {isActiveEnrolled && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>Course Progress</span>
                    <span>{activeCourse.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${activeCourse.progress === 100 ? "bg-green-500" : "bg-purple-500"}`}
                      style={{ width: `${activeCourse.progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">{getMotivationalPrompt(activeCourse)}</p>
                </div>
              )}

              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {activeSyllabus.map((lesson, idx) => {
                  const isChecked = !!completedLessons[idx];
                  const isQuiz = idx === activeSyllabus.length - 1 && activeCourse.id === "course-1";
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between rounded-xl border p-2.5 transition-all text-left ${
                        isChecked
                          ? "bg-green-500/5 border-green-500/10"
                          : isQuiz
                          ? "bg-slate-100/50 dark:bg-slate-900/40 border-dashed border-[var(--card-border)]"
                          : "border-[var(--card-border)] bg-[var(--card-bg)]"
                      }`}
                    >
                      <div className="flex items-start gap-2.5 max-w-[80%]">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleLesson(idx)}
                          className="mt-0.5 accent-purple-500"
                          disabled={!isActiveEnrolled}
                        />
                        <div className="space-y-0.5">
                          <p
                            className={`text-[11px] font-bold leading-tight ${
                              isChecked ? "text-slate-500 dark:text-slate-400 line-through" : "text-slate-700 dark:text-slate-200"
                            }`}
                          >
                            {lesson}
                          </p>
                          {isQuiz && !quizCompleted && (
                            <span className="text-[9px] font-bold text-purple-500 flex items-center gap-0.5">
                              <Lock className="h-2.5 w-2.5" />
                              Requires passing test below
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-slate-400 shrink-0">
                        {isChecked ? "✓" : "+40 XP"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Notebook */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col space-y-4">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="h-4.5 w-4.5 text-purple-500" />
                  Lecture Notebook
                </h3>
              </div>

              <textarea
                value={savedNotes}
                onChange={(e) => setSavedNotes(e.target.value)}
                placeholder="Type study notes here..."
                className="h-28 w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 p-3 text-xs focus:border-purple-500 focus:outline-none dark:bg-slate-900/60 dark:text-white leading-relaxed"
              />

              <button
                onClick={handleSaveNotes}
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:scale-[1.01] transition-all cursor-pointer"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════ */}
      {/* PROGRESS TAB — Enhanced Streak & Leaderboard */}
      {/* ═══════════════════════════════════════════ */}
      {activeLmsTab === "progress" && (
        <div className="space-y-6">
          {/* My Stats + Rank Progress */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="glass-card rounded-2xl p-4 border-l-4 border-orange-500">
              <span className="text-[10px] uppercase font-bold text-slate-400">My Streak</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Flame className="h-5 w-5 fill-orange-500 text-orange-500" />
                <p className="text-2xl font-black text-slate-800 dark:text-white">{streak} Days</p>
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">Keep going — don&apos;t break the chain!</p>
            </div>

            <div className="glass-card rounded-2xl p-4 border-l-4 border-indigo-500">
              <span className="text-[10px] uppercase font-bold text-slate-400">Current Rank</span>
              <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">#{userRank}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{nextCompetitorMessage.split(".")[0]}</p>
            </div>

            <div className="glass-card rounded-2xl p-4 border-l-4 border-purple-500">
              <span className="text-[10px] uppercase font-bold text-slate-400">Level Progress</span>
              <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">LVL {level}</p>
              <div className="mt-2 h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: `${xpProgressPct}%` }} />
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">{xpProgress} / {xpNeeded} XP to Level {level + 1}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Weekly calendar */}
            <div className="lg:col-span-2 glass-panel rounded-2xl p-5 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Weekly Attendance Streak</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Check in daily to accumulate multipliers and earn streak bonuses.</p>
                </div>
                <div className="flex items-center space-x-1 text-xs font-bold text-orange-500">
                  <Flame className="h-4.5 w-4.5 fill-orange-500" />
                  <span>{streak} Days</span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-3 text-center py-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => {
                  const completed = idx < 4 || (idx === 4 && checkedInToday);
                  const isCurrent = idx === 4;
                  return (
                    <div key={idx} className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{day}</span>
                      <div
                        className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-bold transition-all ${
                          completed
                            ? "bg-orange-500/10 border-orange-500/30 text-orange-500"
                            : isCurrent
                            ? "border-purple-500/50 bg-[var(--card-bg)] text-purple-500 animate-pulse"
                            : "border-[var(--card-border)] bg-slate-100/50 dark:bg-slate-900/40 text-slate-400"
                        }`}
                      >
                        {completed ? "🔥" : idx + 17}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[var(--card-border)] flex items-center justify-between">
                <span className="text-xs text-slate-500">Next bonus payout: <strong className="text-slate-700 dark:text-slate-300">In 2 days (+200 XP)</strong></span>
                <button
                  onClick={handleDailyCheckIn}
                  disabled={checkedInToday}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                    checkedInToday
                      ? "bg-green-500/10 text-green-600 border border-green-500/25 cursor-default"
                      : "bg-orange-500 text-white shadow-md shadow-orange-500/10 hover:bg-orange-600 hover:scale-[1.01]"
                  }`}
                >
                  {checkedInToday ? "Checked In ✓" : "Log Check-in"}
                </button>
              </div>
            </div>

            {/* Top 3 Learners + Competitive Leaderboard */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col space-y-4">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Trophy className="h-4 w-4 text-amber-500" />
                  Top Learners
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Live competitive ranking telemetry</p>
              </div>

              {/* Top 3 spotlight */}
              <div className="space-y-2">
                {top3.map((user, idx) => {
                  const medals = ["🥇", "🥈", "🥉"];
                  const bgColors = [
                    "bg-amber-500/10 border-amber-500/20",
                    "bg-slate-300/10 border-slate-400/20",
                    "bg-orange-400/10 border-orange-400/20"
                  ];
                  return (
                    <div
                      key={user.uid || user.rank}
                      className={`flex items-center justify-between rounded-xl p-2.5 border text-xs ${
                        user.isMe ? "bg-indigo-500/10 border-indigo-500/30 font-extrabold" : bgColors[idx]
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{medals[idx]}</span>
                        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-xs shrink-0">
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white text-[11px]">
                            {user.isMe ? `${user.name} (You)` : user.name}
                          </p>
                          <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
                            <Flame className="h-2.5 w-2.5 text-orange-500" />
                            <span>{user.streak || 0}d streak</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-black text-indigo-500 text-[11px]">{user.xp} XP</p>
                        <p className="text-[9px] text-slate-400">LVL {user.level}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Full leaderboard */}
              <div className="border-t border-[var(--card-border)] pt-3 space-y-2 max-h-[160px] overflow-y-auto">
                {leaderboard.slice(3).map((user) => (
                  <div
                    key={user.uid || user.rank}
                    className={`flex items-center justify-between rounded-xl p-2 text-xs border ${
                      user.isMe
                        ? "bg-indigo-500/10 border-indigo-500/30 font-extrabold"
                        : "bg-[var(--card-bg)] border-[var(--card-border)]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400 w-4">#{user.rank}</span>
                      <div className="flex h-5 w-5 items-center justify-center rounded text-xs">{user.avatar}</div>
                      <p className="font-semibold text-slate-700 dark:text-slate-200 text-[11px]">
                        {user.isMe ? `${user.name} (You)` : user.name}
                      </p>
                    </div>
                    <span className="font-bold text-indigo-400 text-[11px]">{user.xp} XP</span>
                  </div>
                ))}
              </div>

              {/* Motivational notice */}
              <div className="border-t border-[var(--card-border)] pt-3 text-center">
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {nextCompetitorMessage}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════ */}
      {/* CERTIFICATES TAB */}
      {/* ═══════════════════════════════════════════ */}
      {activeLmsTab === "certificates" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
            <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
              Blockchain Verified Certificates
            </h3>
            <span className="text-xs font-bold text-purple-500">
              Enroll + reach 100% to unlock certificate.
            </span>
          </div>

          {/* Only enrolled courses shown in Certificate Hub */}
          {enrolledCourseIds.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center space-y-3">
              <div className="text-4xl">📜</div>
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">No Enrolled Courses</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Go to the Catalog tab and enroll in courses to start earning certificates.
              </p>
              <button
                onClick={() => setActiveLmsTab("catalog")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-bold text-white hover:bg-purple-500 transition-all"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Browse Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {courses.filter((c) => enrolledCourseIds.includes(c.id)).map((course) => {
                const isLocked = course.progress < 100;
                const isSaved = currentUser?.certificates?.some((c) => c.courseId === course.id);
                return (
                  <div
                    key={course.id}
                    className={`glass-card rounded-2xl p-6 relative overflow-hidden border ${
                      isLocked
                        ? "opacity-80 bg-slate-100/10 border-[var(--card-border)]"
                        : "bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-indigo-500/5 border-purple-500/30 shadow-lg"
                    }`}
                  >
                    {!isLocked && (
                      <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-yellow-500/5 blur-xl pointer-events-none" />
                    )}

                    <div className="flex justify-between items-start">
                      <div className="space-y-1 max-w-[80%]">
                        <span
                          className={`rounded px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${
                            isLocked
                              ? "bg-slate-200 text-slate-500 dark:bg-slate-800"
                              : "bg-green-500/10 text-green-500 border border-green-500/20"
                          }`}
                        >
                          {isLocked ? `Locked (${course.progress}% / 100%)` : "Verified Credential"}
                        </span>
                        <h4 className="text-base font-extrabold text-slate-800 dark:text-white mt-2.5">
                          {course.title}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {isLocked
                            ? `Complete ${100 - course.progress}% more to unlock`
                            : isSaved
                            ? "Certificate generated and logged persistently."
                            : "Ready to generate and save credential."}
                        </p>
                      </div>

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl border shrink-0 ${
                          isLocked
                            ? "bg-slate-100 dark:bg-slate-800 border-[var(--card-border)]"
                            : "bg-purple-500/15 border-purple-500/25"
                        }`}
                      >
                        {isLocked ? <Lock className="h-5 w-5 text-slate-400" /> : "📜"}
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            course.progress === 100 ? "bg-green-500" : "bg-purple-500"
                          }`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      {isLocked && (
                        <p className="text-[10px] text-amber-500 font-semibold">
                          {course.progress >= 80
                            ? `🔥 ${course.progress}% complete — almost there!`
                            : course.progress > 0
                            ? `⚡ Complete ${100 - course.progress}% more to unlock your certificate!`
                            : "🎯 Start learning to track progress"}
                        </p>
                      )}
                    </div>

                    {!isLocked && (
                      <div className="mt-6 pt-4 border-t border-[var(--card-border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <span className="text-[10px] font-mono text-slate-400">
                          {isSaved
                            ? `ID: ${currentUser?.certificates?.find((c) => c.courseId === course.id)?.certificateId}`
                            : "Pending Download generation"}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDownloadCertificate(course)}
                            className="flex items-center gap-1 rounded-xl bg-purple-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-purple-500/10 hover:bg-purple-500 transition-all cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download PDF</span>
                          </button>
                          <button
                            onClick={() => {
                              alert("Sharing certificate credential to LinkedIn profile...");
                              addXp(50, "Shared certification to LinkedIn");
                            }}
                            className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                            title="Share on LinkedIn"
                          >
                            <Share2 className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════ */}
      {/* SKILL MAP TAB */}
      {/* ═══════════════════════════════════════════ */}
      {activeLmsTab === "skill-universe" && (
        <div className="glass-panel rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Network className="h-4.5 w-4.5 text-purple-500" />
              Skill Map Universe (Fullstack AI Engineer Path)
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Concentric grid view showing dependent nodes and mastered technologies.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 max-w-xl mx-auto py-4">
            <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-3.5 text-center">
              <span className="text-xl">🎨</span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">CSS & HTML5</h4>
              <p className="text-[10px] text-green-500 font-extrabold uppercase mt-0.5">Mastered</p>
            </div>

            <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-3.5 text-center">
              <span className="text-xl">⚛️</span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">TypeScript Core</h4>
              <p className="text-[10px] text-green-500 font-extrabold uppercase mt-0.5">Mastered</p>
            </div>

            <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-3.5 text-center">
              <span className="text-xl">🌐</span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">React / Next.js</h4>
              <p className="text-[10px] text-purple-500 font-extrabold uppercase mt-0.5">In Progress (85%)</p>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-slate-100/40 dark:bg-slate-900/40 p-3.5 text-center opacity-65">
              <span className="text-xl">💾</span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">Database Queries</h4>
              <p className="text-[10px] text-slate-400 font-extrabold uppercase mt-0.5">Locked (Level 5)</p>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-slate-100/40 dark:bg-slate-900/40 p-3.5 text-center opacity-65">
              <span className="text-xl">⚙️</span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">DevOps Pipeline</h4>
              <p className="text-[10px] text-slate-400 font-extrabold uppercase mt-0.5">Locked (Level 6)</p>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-slate-100/40 dark:bg-slate-900/40 p-3.5 text-center opacity-65">
              <span className="text-xl">🧠</span>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">AI Agent Models</h4>
              <p className="text-[10px] text-slate-400 font-extrabold uppercase mt-0.5">Locked (Level 8)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
