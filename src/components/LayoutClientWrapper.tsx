"use client";

import React from "react";
import { useApp } from "../context/AppContext";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import AiAssistant from "./AiAssistant";
import LoginScreen from "./LoginScreen";
import { Sparkles } from "lucide-react";

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  const { activeModule, xpToast, currentUser, setCurrentUser } = useApp();

  // Route Protection: If not logged in, force LoginScreen exclusively
  if (!currentUser) {
    return (
      <LoginScreen onLoginSuccess={(user) => setCurrentUser(user)} />
    );
  }

  const isInternal = ["career", "lms", "employee"].includes(activeModule);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 flex flex-col">
      {/* Sticky Header */}
      <Navbar />

      <div className="flex flex-1 relative pt-0">
        {/* Module Sidebar (left-anchored) */}
        <Sidebar />

        {/* Main Content Area */}
        <div 
          className={`flex-1 flex flex-col w-full transition-all duration-300 ${
            isInternal ? "lg:pl-64" : "pl-0"
          }`}
        >
          <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 mx-auto max-w-7xl">
            {children}
          </main>
        </div>
      </div>

      {/* Floating Global chatbot */}
      <AiAssistant />

      {/* Gamification XP Earned Toast */}
      {xpToast && xpToast.show && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center space-x-3 rounded-2xl border border-indigo-500/30 bg-slate-900/95 px-4.5 py-3 text-white shadow-2xl shadow-indigo-500/20 backdrop-blur-md animate-bounce">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
            <Sparkles className="h-5 w-5 text-white animate-spin" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black uppercase text-indigo-400">XP Unlocked</span>
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] font-black text-indigo-300 border border-indigo-500/30">
                +{xpToast.amount} XP
              </span>
            </div>
            <p className="text-xs font-bold text-slate-200 mt-0.5">{xpToast.reason}</p>
          </div>
        </div>
      )}
    </div>
  );
}
