/**
 * SkillSphere AI - Firebase Service Emulation Layer
 * 
 * This module emulates the official Firebase Client SDK (Auth and Firestore)
 * using persistent localStorage. It exports functions with standard Firebase
 * signatures, allowing seamless transitions to real Firebase in production
 * while maintaining 100% functionality and zero configuration for offline demo/competition purposes.
 */

// Initial Seed Competitors for the Leaderboard
const SEED_COMPETITORS = [
  { uid: "comp-1", displayName: "Sarah Connor", email: "sarah@cyberdyne.com", xp: 2840, level: 8, avatar: "👩‍💻", streak: 12 },
  { uid: "comp-2", displayName: "David Miller", email: "david@linear.app", xp: 1980, level: 6, avatar: "👨‍💻", streak: 8 },
  { uid: "comp-3", displayName: "Elena Rostova", email: "elena@figma.design", xp: 1650, level: 5, avatar: "👩", streak: 6 },
  { uid: "comp-4", displayName: "Marcus Aurelius", email: "marcus@rome.gov", xp: 1100, level: 3, avatar: "🏛️", streak: 4 }
];

// Helper to access LocalStorage safely in Next.js SSR
const isClient = typeof window !== "undefined";

const getStorageItem = (key: string) => {
  if (!isClient) return null;
  return localStorage.getItem(key);
};

const setStorageItem = (key: string, value: string) => {
  if (!isClient) return;
  localStorage.setItem(key, value);
};

// Initialize DB Collections in localStorage
if (isClient) {
  if (!localStorage.getItem("skillsphere_users")) {
    localStorage.setItem("skillsphere_users", JSON.stringify(SEED_COMPETITORS));
  }
}

// User interfaces
export interface FirebaseUser {
  uid: string;
  displayName: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
  avatar: string;
  completedCourses?: { [courseId: string]: number }; // courseId -> progress (0-100)
  enrolledCourses?: string[]; // list of enrolled courseIds
  tasks?: any[];
  registeredEvents?: string[];
  certificates?: {
    courseId: string;
    certificateId: string;
    downloadTimestamp: string;
  }[];
}

// ==========================================
// AUTHENTICATION API EMULATION
// ==========================================

export const auth = {
  currentUser: null as FirebaseUser | null,
  
  // Get active session
  getCurrentUser: (): FirebaseUser | null => {
    if (!isClient) return null;
    const session = getStorageItem("skillsphere_session");
    if (session) {
      const activeUser = JSON.parse(session);
      // Retrieve latest state from the simulated firestore
      const users = JSON.parse(getStorageItem("skillsphere_users") || "[]");
      const freshUser = users.find((u: any) => u.uid === activeUser.uid);
      return freshUser || activeUser;
    }
    return null;
  },

  // Sign out
  signOut: async (): Promise<void> => {
    return signOut();
  }
};

/**
 * Sign Up a new user
 */
export async function createUserWithEmailAndPassword(name: string, email: string, password: string): Promise<FirebaseUser> {
  // Artificial latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  const users = JSON.parse(getStorageItem("skillsphere_users") || "[]");
  
  // Check if exists
  if (users.some((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("auth/email-already-in-use");
  }

  // Create new user profile
  const newUser: FirebaseUser = {
    uid: `user-${Date.now()}`,
    displayName: name,
    email: email,
    xp: 0,
    level: 1,
    streak: 1,
    avatar: "🚀",
    completedCourses: {
      "course-1": 75, // pre-seed react course at 75% for demo continuity
      "course-2": 30,
      "course-3": 0,
      "course-4": 100 // pre-seed course-4 at 100% to allow immediate certificate preview
    },
    enrolledCourses: ["course-1", "course-2", "course-4"], // enrolled courses for new users
    tasks: [
      { id: "task-1", title: "Refactor global state layout", category: "Core", priority: "High", status: "in-progress", dueDate: "Today" },
      { id: "task-2", title: "Complete employee dashboard mockup", category: "Design", priority: "Medium", status: "todo", dueDate: "Tomorrow" },
      { id: "task-3", title: "Write ATS feedback engine rules", category: "AI Services", priority: "High", status: "done", dueDate: "Yesterday" },
      { id: "task-4", title: "Integrate YouTube player in LMS Tab", category: "LMS", priority: "Low", status: "todo", dueDate: "In 3 Days" }
    ],
    registeredEvents: ["event-1"],
    certificates: []
  };

  // Add password field privately to users table
  const dbUser = { ...newUser, password };
  users.push(dbUser);
  setStorageItem("skillsphere_users", JSON.stringify(users));

  // Save session
  setStorageItem("skillsphere_session", JSON.stringify(newUser));
  auth.currentUser = newUser;

  return newUser;
}

/**
 * Sign In user
 */
export async function signInWithEmailAndPassword(email: string, password: string): Promise<FirebaseUser> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const users = JSON.parse(getStorageItem("skillsphere_users") || "[]");
  const matchedUser = users.find(
    (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!matchedUser) {
    throw new Error("auth/invalid-credential");
  }

  // Strip password before saving session
  const { password: _, ...sessionUser } = matchedUser;
  setStorageItem("skillsphere_session", JSON.stringify(sessionUser));
  auth.currentUser = sessionUser as FirebaseUser;

  return sessionUser as FirebaseUser;
}

/**
 * Sign Out
 */
export async function signOut(): Promise<void> {
  if (!isClient) return;
  localStorage.removeItem("skillsphere_session");
  auth.currentUser = null;
}


// ==========================================
// FIRESTORE API EMULATION
// ==========================================

export const db = {
  /**
   * Save / update a user document
   */
  updateUserDocument: (userId: string, data: Partial<FirebaseUser>): void => {
    if (!isClient) return;
    const users = JSON.parse(getStorageItem("skillsphere_users") || "[]");
    
    const updatedUsers = users.map((u: any) => {
      if (u.uid === userId) {
        return { ...u, ...data };
      }
      return u;
    });

    setStorageItem("skillsphere_users", JSON.stringify(updatedUsers));

    // Update active session if user updates themselves
    const session = getStorageItem("skillsphere_session");
    if (session) {
      const activeUser = JSON.parse(session);
      if (activeUser.uid === userId) {
        const { password: _, ...updatedSession } = updatedUsers.find((u: any) => u.uid === userId);
        setStorageItem("skillsphere_session", JSON.stringify(updatedSession));
      }
    }
  },

  /**
   * Get sorted leaderboard
   */
  getLeaderboard: (): FirebaseUser[] => {
    if (!isClient) return SEED_COMPETITORS as FirebaseUser[];
    const users = JSON.parse(getStorageItem("skillsphere_users") || "[]");
    
    // Sort all registered users (including competitors and user profiles) by total XP descending
    return users
      .map((u: any) => {
        const { password, ...cleanUser } = u;
        return cleanUser;
      })
      .sort((a: any, b: any) => b.xp - a.xp);
  },

  /**
   * Save Certificate log
   */
  saveCertificate: (userId: string, courseId: string, certificateId: string): void => {
    if (!isClient) return;
    const users = JSON.parse(getStorageItem("skillsphere_users") || "[]");
    
    const updatedUsers = users.map((u: any) => {
      if (u.uid === userId) {
        const certList = u.certificates || [];
        // Check if certificate already exists
        if (!certList.some((c: any) => c.courseId === courseId)) {
          certList.push({
            courseId,
            certificateId,
            downloadTimestamp: new Date().toISOString()
          });
        }
        return { ...u, certificates: certList };
      }
      return u;
    });

    setStorageItem("skillsphere_users", JSON.stringify(updatedUsers));
    
    // Update active session
    const session = getStorageItem("skillsphere_session");
    if (session) {
      const activeUser = JSON.parse(session);
      if (activeUser.uid === userId) {
        const { password: _, ...updatedSession } = updatedUsers.find((u: any) => u.uid === userId);
        setStorageItem("skillsphere_session", JSON.stringify(updatedSession));
      }
    }
  }
};
