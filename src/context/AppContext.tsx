"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { auth as firebaseAuth, signOut as firebaseSignOut, db, FirebaseUser } from "../lib/firebase";

// Kanban Task Interface
export interface KanbanTask {
  id: string;
  title: string;
  category: string;
  priority: "Low" | "Medium" | "High";
  status: "todo" | "in-progress" | "done";
  dueDate: string;
}

// Course Interface
export interface Course {
  id: string;
  title: string;
  provider: string;
  duration: string;
  lessons: number;
  progress: number;
  image: string;
  rating: number;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

// Badge Interface
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  xpValue: number;
}

// Leaderboard User Interface
export interface LeaderboardUser {
  rank: number;
  uid?: string;
  displayName?: string;
  name: string;
  xp: number;
  level: number;
  streak: number;
  avatar: string;
  isMe?: boolean;
}

// Attendance entry
export interface AttendanceEntry {
  date: string;
  checkIn: string;
  checkOut: string;
  duration: string;
  sessionSeconds?: number;
}

interface AppContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
  activeModule: string;
  setActiveModule: (module: string) => void;

  // Active sub-views inside sidebars
  activeCareerTab: string;
  setActiveCareerTab: (tab: string) => void;
  activeLmsTab: string;
  setActiveLmsTab: (tab: string) => void;
  activeEmployeeTab: string;
  setActiveEmployeeTab: (tab: string) => void;

  // Authentication State
  currentUser: FirebaseUser | null;
  setCurrentUser: (user: FirebaseUser | null) => void;
  logoutUser: () => Promise<void>;

  // Gamification State
  xp: number;
  level: number;
  streak: number;
  badges: Badge[];
  leaderboard: LeaderboardUser[];
  userRank: number;
  nextCompetitorMessage: string;
  addXp: (amount: number, reason: string) => void;
  unlockBadge: (badgeId: string) => void;
  incrementStreak: () => void;
  xpToast: { show: boolean; amount: number; reason: string } | null;

  // Resume / ATS Analyzer State
  atsResults: {
    score: number;
    fileName: string;
    keywordsMatched: string[];
    keywordsMissing: string[];
    readinessScore: number;
    feedback: string[];
  } | null;
  analyzeResume: (fileName: string) => Promise<void>;
  resetAts: () => void;

  // LMS Courses & Video State
  courses: Course[];
  enrolledCourseIds: string[];
  enrollCourse: (courseId: string) => void;
  unenrollCourse: (courseId: string) => void;
  updateCourseProgress: (courseId: string, progress: number) => void;
  quizCompleted: boolean;
  completeQuiz: () => void;
  savedNotes: string;
  setSavedNotes: (notes: string) => void;
  saveCertificateInfo: (courseId: string, certId: string) => void;

  // Employee State
  tasks: KanbanTask[];
  moveTask: (taskId: string, newStatus: "todo" | "in-progress" | "done") => void;
  addTask: (title: string, priority: "Low" | "Medium" | "High", category: string) => void;
  isClockedIn: boolean;
  clockInTime: Date | null;
  elapsedWorkSeconds: number;
  toggleClockIn: () => void;
  attendanceHistory: AttendanceEntry[];
  todayActiveSeconds: number;
  totalActiveSeconds: number;

  // Academy Events Registration
  registeredEvents: string[]; // event IDs
  toggleRegisterEvent: (eventId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// All available courses in the platform
const ALL_COURSES: Course[] = [
  {
    id: "course-1",
    title: "Advanced React Patterns & Architecture",
    provider: "SkillSphere AI",
    duration: "8 hrs 45 mins",
    lessons: 14,
    progress: 0,
    image: "⚛️",
    rating: 4.8,
    category: "Tech",
    level: "Advanced"
  },
  {
    id: "course-2",
    title: "Introduction to Large Language Models (LLMs)",
    provider: "AI Academy",
    duration: "4 hrs 12 mins",
    lessons: 8,
    progress: 0,
    image: "🤖",
    rating: 4.9,
    category: "AI",
    level: "Beginner"
  },
  {
    id: "course-3",
    title: "UI Design Systems & Micro-Interactions",
    provider: "Figma Masters",
    duration: "6 hrs 30 mins",
    lessons: 11,
    progress: 0,
    image: "🎨",
    rating: 4.7,
    category: "Design",
    level: "Intermediate"
  },
  {
    id: "course-4",
    title: "Next.js 15 App Router & SEO Mastery",
    provider: "Vercel Partners",
    duration: "5 hrs 20 mins",
    lessons: 10,
    progress: 0,
    image: "🌐",
    rating: 4.9,
    category: "Tech",
    level: "Intermediate"
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Global theme
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [activeModule, setActiveModule] = useState<string>("home");

  // Sub-tabs
  const [activeCareerTab, setActiveCareerTab] = useState<string>("ats-analyzer");
  const [activeLmsTab, setActiveLmsTab] = useState<string>("catalog");
  const [activeEmployeeTab, setActiveEmployeeTab] = useState<string>("dashboard");

  // Authentication
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);

  // Gamification state
  const [xp, setXp] = useState<number>(0);
  const [level, setLevel] = useState<number>(1);
  const [streak, setStreak] = useState<number>(1);
  const [xpToast, setXpToast] = useState<{ show: boolean; amount: number; reason: string } | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [userRank, setUserRank] = useState<number>(5);
  const [nextCompetitorMessage, setNextCompetitorMessage] = useState<string>("");

  const [badges, setBadges] = useState<Badge[]>([
    { id: "ats-master", name: "ATS Master", description: "Achieved over 85% ATS Score on Resume", icon: "🎯", xpValue: 200 },
    { id: "daily-learner", name: "Daily Streak", description: "Checked in 5 days consecutively", icon: "🔥", xpValue: 150, unlockedAt: "2026-06-20" },
    { id: "first-clockin", name: "Punctual Professional", description: "Logged attendance for the first time", icon: "⏰", xpValue: 100 },
    { id: "quiz-whiz", name: "Quiz Whiz", description: "Scored 100% on a course module quiz", icon: "🧠", xpValue: 150 },
    { id: "task-crusher", name: "Task Crusher", description: "Completed 5 projects or corporate tasks", icon: "💼", xpValue: 200 }
  ]);

  // ATS State
  const [atsResults, setAtsResults] = useState<any | null>(null);

  // Courses state — starts from ALL_COURSES (progress 0), then overwritten from user profile
  const [courses, setCourses] = useState<Course[]>(ALL_COURSES);

  // Enrollment: which course IDs is this user enrolled in?
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);

  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [savedNotes, setSavedNotes] = useState<string>("");

  // Kanban Tasks
  const [tasks, setTasks] = useState<KanbanTask[]>([]);

  // Attendance
  const [isClockedIn, setIsClockedIn] = useState<boolean>(false);
  const [clockInTime, setClockInTime] = useState<Date | null>(null);
  const [elapsedWorkSeconds, setElapsedWorkSeconds] = useState<number>(0);
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceEntry[]>([
    { date: "June 20, 2026", checkIn: "09:05 AM", checkOut: "05:45 PM", duration: "8h 40m", sessionSeconds: 31200 },
    { date: "June 19, 2026", checkIn: "08:58 AM", checkOut: "06:02 PM", duration: "9h 04m", sessionSeconds: 32640 },
    { date: "June 18, 2026", checkIn: "09:02 AM", checkOut: "05:30 PM", duration: "8h 28m", sessionSeconds: 30480 }
  ]);

  // Track today's session seconds separately (for "Today's active time")
  const [todayActiveSeconds, setTodayActiveSeconds] = useState<number>(0);
  // Track whether we auto-started attendance for this login session
  const autoAttendanceStarted = useRef(false);

  // Academy events registered
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);

  // ─────────────────────────────────────────────────────────────────────────
  // Load User Session & Persistent Profile Data
  // ─────────────────────────────────────────────────────────────────────────
  useEffect(() => {
    const activeUser = firebaseAuth.getCurrentUser();
    if (activeUser) {
      setCurrentUser(activeUser);
      loadUserData(activeUser);
    }
  }, []);

  // When a user logs in: auto-start attendance if not already started today
  useEffect(() => {
    if (currentUser) {
      loadUserData(currentUser);
      if (!autoAttendanceStarted.current) {
        autoAttendanceStarted.current = true;
        handleAutoLoginAttendance();
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  // Recalculate Leaderboard and ranks whenever stats change
  useEffect(() => {
    refreshLeaderboard();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, xp]);

  // ─────────────────────────────────────────────────────────────────────────
  // Auto-start attendance on login (no duplicates on refresh)
  // ─────────────────────────────────────────────────────────────────────────
  const handleAutoLoginAttendance = () => {
    if (typeof window === "undefined") return;

    const todayKey = new Date().toDateString();
    const storageKey = `skillsphere_attendance_auto_${todayKey}`;

    // If we've already auto-started attendance today, don't duplicate
    const alreadyStarted = localStorage.getItem(storageKey);
    if (alreadyStarted) {
      // Restore today's accumulated seconds from storage
      const savedSeconds = parseInt(localStorage.getItem(`skillsphere_today_seconds_${todayKey}`) || "0", 10);
      setTodayActiveSeconds(savedSeconds);
      return;
    }

    // Mark today's login
    localStorage.setItem(storageKey, new Date().toISOString());
    // Start the attendance timer automatically
    setIsClockedIn(true);
    setClockInTime(new Date());
    setElapsedWorkSeconds(0);
  };

  // Helper to load user profile metrics into state
  const loadUserData = (user: FirebaseUser) => {
    setXp(user.xp);
    setLevel(user.level);
    setStreak(user.streak);

    if (user.completedCourses) {
      setCourses(
        ALL_COURSES.map((c) => ({
          ...c,
          progress: user.completedCourses?.[c.id] ?? 0
        }))
      );
    }
    if (user.enrolledCourses) {
      setEnrolledCourseIds(user.enrolledCourses);
    } else {
      // Default enrollment for demo: enroll in courses that have progress > 0
      const defaultEnrolled = ALL_COURSES
        .filter((c) => (user.completedCourses?.[c.id] ?? 0) > 0)
        .map((c) => c.id);
      setEnrolledCourseIds(defaultEnrolled);
    }
    if (user.tasks) {
      setTasks(user.tasks);
    }
    if (user.registeredEvents) {
      setRegisteredEvents(user.registeredEvents);
    }
  };

  // Pull leaderboard records from database
  const refreshLeaderboard = () => {
    const sorted = db.getLeaderboard();
    const formatted: LeaderboardUser[] = sorted.map((u, idx) => ({
      rank: idx + 1,
      uid: u.uid,
      name: u.displayName || "Unknown User",
      xp: u.xp,
      level: u.level,
      streak: u.streak || 0,
      avatar: u.avatar || "🚀",
      isMe: currentUser ? u.uid === currentUser.uid : false
    }));

    setLeaderboard(formatted);

    if (currentUser) {
      const myIndex = formatted.findIndex((u) => u.uid === currentUser.uid);
      if (myIndex !== -1) {
        const myRank = myIndex + 1;
        setUserRank(myRank);

        if (myIndex > 0) {
          const competitorAbove = formatted[myIndex - 1];
          const diff = competitorAbove.xp - xp;
          setNextCompetitorMessage(
            `You are ranked #${myRank}. Only ${diff} XP to reach #${myRank - 1} (${competitorAbove.name})!`
          );
        } else {
          setNextCompetitorMessage("🏆 Amazing! You are ranked #1 on the leaderboard!");
        }
      }
    }
  };

  // Set initial theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Attendance timer — runs whenever clocked in
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isClockedIn) {
      interval = setInterval(() => {
        setElapsedWorkSeconds((prev) => prev + 1);
        setTodayActiveSeconds((prev) => {
          const next = prev + 1;
          // Persist to localStorage
          const todayKey = new Date().toDateString();
          localStorage.setItem(`skillsphere_today_seconds_${todayKey}`, String(next));
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isClockedIn]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const addXp = (amount: number, reason: string) => {
    if (!currentUser) return;

    const nextXp = xp + amount;
    const nextLevel = Math.floor(nextXp / 1000) + 1;

    setXp(nextXp);
    if (nextLevel > level) {
      setLevel(nextLevel);
    }

    // Persist to simulated Firestore
    db.updateUserDocument(currentUser.uid, {
      xp: nextXp,
      level: nextLevel
    });

    // Trigger toast notification
    setXpToast({ show: true, amount, reason });
    setTimeout(() => {
      setXpToast(null);
    }, 4000);
  };

  const unlockBadge = (badgeId: string) => {
    if (!currentUser) return;
    setBadges((prev) =>
      prev.map((badge) => {
        if (badge.id === badgeId && !badge.unlockedAt) {
          setTimeout(() => {
            addXp(badge.xpValue, `Unlocked Badge: ${badge.name}`);
          }, 100);
          return { ...badge, unlockedAt: new Date().toISOString().split("T")[0] };
        }
        return badge;
      })
    );
  };

  const incrementStreak = () => {
    if (!currentUser) return;
    const nextStreak = streak + 1;
    setStreak(nextStreak);

    db.updateUserDocument(currentUser.uid, { streak: nextStreak });
    addXp(50, "Daily Check-in Streak!");
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Course Enrollment
  // ─────────────────────────────────────────────────────────────────────────
  const enrollCourse = (courseId: string) => {
    if (!currentUser) return;
    if (enrolledCourseIds.includes(courseId)) return;

    const updated = [...enrolledCourseIds, courseId];
    setEnrolledCourseIds(updated);
    db.updateUserDocument(currentUser.uid, { enrolledCourses: updated });
    addXp(50, `Enrolled in a new course!`);
  };

  const unenrollCourse = (courseId: string) => {
    if (!currentUser) return;
    const updated = enrolledCourseIds.filter((id) => id !== courseId);
    setEnrolledCourseIds(updated);
    db.updateUserDocument(currentUser.uid, { enrolledCourses: updated });
  };

  // Simulate ATS Analyzer
  const analyzeResume = async (fileName: string) => {
    if (!currentUser) return;
    await new Promise((resolve) => setTimeout(resolve, 2200));

    const mockScore = Math.floor(Math.random() * 15) + 81; // Score between 81 and 95
    const matched = ["TypeScript", "React", "Next.js", "Tailwind CSS", "REST APIs", "Git", "State Management"];
    const missing = ["System Design", "Docker", "GraphQL", "CI/CD Pipelines"];
    const readiness = Math.round(mockScore * 0.98);

    setAtsResults({
      score: mockScore,
      fileName,
      keywordsMatched: matched,
      keywordsMissing: missing,
      readinessScore: readiness,
      feedback: [
        "Include metrics-driven achievements (e.g. 'Improved speed by 35%').",
        "Add Docker and CI/CD terms to align with Senior Fullstack roles.",
        "Ensure your contact details are formatted clearly at the top."
      ]
    });

    addXp(250, "Resume ATS Diagnostics Completed");
    if (mockScore >= 85) {
      unlockBadge("ats-master");
    }
  };

  const resetAts = () => {
    setAtsResults(null);
  };

  const updateCourseProgress = (courseId: string, progress: number) => {
    if (!currentUser) return;
    // Only enrolled courses can track progress
    if (!enrolledCourseIds.includes(courseId)) return;

    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === courseId) {
          const updated = { ...c, progress: Math.min(progress, 100) };
          if (updated.progress === 100 && c.progress < 100) {
            addXp(300, `Completed Course: ${c.title}`);
          }
          return updated;
        }
        return c;
      })
    );

    // Save progress persistently per user
    const updatedCompletedCourses = {
      ...(currentUser.completedCourses || {}),
      [courseId]: Math.min(progress, 100)
    };

    db.updateUserDocument(currentUser.uid, {
      completedCourses: updatedCompletedCourses
    });
  };

  const completeQuiz = () => {
    if (!currentUser || quizCompleted) return;
    setQuizCompleted(true);
    addXp(150, "Scored 100% on React Architecture Quiz");
    unlockBadge("quiz-whiz");
    // Only update progress if enrolled
    if (enrolledCourseIds.includes("course-1")) {
      updateCourseProgress("course-1", 90);
    }
  };

  // Employee Kanban Actions
  const moveTask = (taskId: string, newStatus: "todo" | "in-progress" | "done") => {
    if (!currentUser) return;

    setTasks((prev) => {
      const taskIndex = prev.findIndex((t) => t.id === taskId);
      if (taskIndex === -1) return prev;

      const prevStatus = prev[taskIndex].status;
      if (prevStatus === newStatus) return prev;

      const updated = prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t));

      // Update database persistently
      db.updateUserDocument(currentUser.uid, { tasks: updated });

      if (newStatus === "done") {
        addXp(100, `Task Completed: ${prev[taskIndex].title}`);

        const doneCount = updated.filter((t) => t.status === "done").length;
        if (doneCount >= 5) {
          unlockBadge("task-crusher");
        }
      }
      return updated;
    });
  };

  const addTask = (title: string, priority: "Low" | "Medium" | "High", category: string) => {
    if (!currentUser) return;

    const newTask: KanbanTask = {
      id: `task-${Date.now()}`,
      title,
      category: category || "General",
      priority,
      status: "todo",
      dueDate: "In 2 days"
    };

    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    db.updateUserDocument(currentUser.uid, { tasks: updatedTasks });
    addXp(30, `Added Task: ${title}`);
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Attendance Clock-in Toggler (Manual override — auto handled on login)
  // ─────────────────────────────────────────────────────────────────────────
  const toggleClockIn = () => {
    if (!currentUser) return;
    const now = new Date();
    if (!isClockedIn) {
      setIsClockedIn(true);
      setClockInTime(now);
      setElapsedWorkSeconds(0);
      addXp(50, "Clocked in for work today");
      unlockBadge("first-clockin");
    } else {
      setIsClockedIn(false);
      const hours = Math.floor(elapsedWorkSeconds / 3600);
      const minutes = Math.floor((elapsedWorkSeconds % 3600) / 60);
      const seconds = elapsedWorkSeconds % 60;

      const durationStr = `${hours}h ${minutes}m ${seconds}s`;

      const checkInStr = clockInTime
        ? clockInTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "09:00 AM";
      const checkOutStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      // Only add entry if not already logged today
      const todayStr = now.toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" });
      setAttendanceHistory((prev) => {
        const alreadyToday = prev.some((entry) => entry.date === todayStr);
        const newEntry: AttendanceEntry = {
          date: todayStr,
          checkIn: checkInStr,
          checkOut: checkOutStr,
          duration: durationStr,
          sessionSeconds: elapsedWorkSeconds
        };
        if (alreadyToday) {
          // Update the existing today entry
          return prev.map((entry) =>
            entry.date === todayStr ? { ...entry, checkOut: checkOutStr, duration: durationStr, sessionSeconds: elapsedWorkSeconds } : entry
          );
        }
        return [newEntry, ...prev];
      });
      addXp(100, `Clocked out. Session duration: ${durationStr}`);
      setClockInTime(null);
    }
  };

  // Compute total active seconds from history
  const totalActiveSeconds = attendanceHistory.reduce((sum, e) => sum + (e.sessionSeconds || 0), 0) + (isClockedIn ? elapsedWorkSeconds : 0);

  // Registering Events
  const toggleRegisterEvent = (eventId: string) => {
    if (!currentUser) return;

    setRegisteredEvents((prev) => {
      const isRegistered = prev.includes(eventId);
      let updated: string[];
      if (isRegistered) {
        updated = prev.filter((id) => id !== eventId);
      } else {
        addXp(120, "Registered for event successfully");
        updated = [...prev, eventId];
      }

      db.updateUserDocument(currentUser.uid, { registeredEvents: updated });
      return updated;
    });
  };

  // Save Certificate metadata log to persistent database
  const saveCertificateInfo = (courseId: string, certId: string) => {
    if (!currentUser) return;
    db.saveCertificate(currentUser.uid, courseId, certId);
    // Reload profile
    const freshUser = firebaseAuth.getCurrentUser();
    if (freshUser) {
      setCurrentUser(freshUser);
    }
  };

  const logoutUser = async () => {
    try {
      // Clock out if still clocked in
      if (isClockedIn) {
        toggleClockIn();
      }
      await firebaseSignOut();
      setCurrentUser(null);
      setXp(0);
      setLevel(1);
      setStreak(1);
      setActiveModule("home");
      autoAttendanceStarted.current = false;
      setEnrolledCourseIds([]);
      setCourses(ALL_COURSES);
      setTasks([]);
      setRegisteredEvents([]);
      setAtsResults(null);
      setQuizCompleted(false);
      setSavedNotes("");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        activeModule,
        setActiveModule,
        activeCareerTab,
        setActiveCareerTab,
        activeLmsTab,
        setActiveLmsTab,
        activeEmployeeTab,
        setActiveEmployeeTab,
        currentUser,
        setCurrentUser,
        logoutUser,
        xp,
        level,
        streak,
        badges,
        leaderboard,
        userRank,
        nextCompetitorMessage,
        addXp,
        unlockBadge,
        incrementStreak,
        xpToast,
        atsResults,
        analyzeResume,
        resetAts,
        courses,
        enrolledCourseIds,
        enrollCourse,
        unenrollCourse,
        updateCourseProgress,
        quizCompleted,
        completeQuiz,
        savedNotes,
        setSavedNotes,
        saveCertificateInfo,
        tasks,
        moveTask,
        addTask,
        isClockedIn,
        clockInTime,
        elapsedWorkSeconds,
        toggleClockIn,
        attendanceHistory,
        todayActiveSeconds,
        totalActiveSeconds,
        registeredEvents,
        toggleRegisterEvent
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
