"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Flame, 
  Award, 
  Sparkles, 
  ChevronDown, 
  User, 
  Briefcase, 
  BookOpen, 
  Calendar, 
  BarChart2, 
  FileText,
  Home,
  LogOut
} from "lucide-react";

export default function Navbar() {
  const { 
    theme, 
    toggleTheme, 
    activeModule, 
    setActiveModule, 
    xp, 
    level, 
    streak,
    currentUser,
    logoutUser
  } = useApp();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Modules list
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "career", label: "Career Portal", icon: Briefcase },
    { id: "lms", label: "LMS", icon: BookOpen },
    { id: "academy", label: "Academy", icon: Calendar },
    { id: "employee", label: "Employee Portal", icon: BarChart2 },
    { id: "blog", label: "Blog", icon: FileText }
  ];

  // Calculate XP within current level (each level requires 1000 XP)
  const currentLevelXp = xp % 1000;
  const levelProgress = (currentLevelXp / 1000) * 100;

  const handleNavClick = (moduleId: string) => {
    setActiveModule(moduleId);
    setMobileMenuOpen(false);
  };

  const handleSignOut = async () => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    try {
      await logoutUser();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--card-border)] bg-[var(--navbar-bg)] backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          className="flex cursor-pointer items-center space-x-2"
          onClick={() => handleNavClick("home")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-blue-500 shadow-md shadow-indigo-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-xl font-extrabold tracking-tight text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-pink-400">
            SkillSphere AI
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Gamification & Theme Controls */}
        <div className="hidden sm:flex items-center space-x-4">
          {/* Streak */}
          <div 
            className="flex items-center space-x-1 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-600 dark:bg-orange-500/15 dark:text-orange-400 border border-orange-500/20"
            title="Daily Learning Streak"
          >
            <Flame className="h-4 w-4 fill-orange-500 text-orange-500 animate-pulse" />
            <span>{streak} Days</span>
          </div>

          {/* XP Progress */}
          <div className="flex flex-col space-y-1 w-28">
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-0.5">
                <Award className="h-3 w-3 text-indigo-500" />
                LVL {level}
              </span>
              <span>{currentLevelXp}/1000 XP</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 progress-glow-bar" 
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </div>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white border border-[var(--card-border)] bg-[var(--card-bg)] transition-all"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center space-x-1 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] p-1 pr-2.5 transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold text-white">
                {currentUser?.avatar || "🚀"}
              </div>
              <ChevronDown className="h-3 w-3 text-slate-500 dark:text-slate-400" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-1.5 shadow-xl backdrop-blur-lg">
                <div className="border-b border-[var(--card-border)] px-3 py-2.5">
                  <p className="text-xs font-medium text-slate-400">Signed in as</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                    {currentUser?.displayName || "Alex Johnson"}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{currentUser?.email}</p>
                </div>
                <div className="p-1">
                  <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <span>Total XP Accumulation</span>
                    <span className="font-bold text-indigo-500">{xp} XP</span>
                  </div>
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      setActiveModule("employee");
                    }}
                    className="flex w-full items-center space-x-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span>My Employee Dashboard</span>
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center space-x-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-red-500 hover:bg-red-500/5"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center space-x-2">
          {/* Theme icon on mobile */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/80"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[var(--card-border)] bg-[var(--navbar-bg)] px-4 pb-4 pt-2 shadow-inner backdrop-blur-lg">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-l-4 border-indigo-500"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            
            {/* Gamification info for mobile */}
            <div className="mt-4 border-t border-[var(--card-border)] pt-4 px-4 flex flex-col space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Flame className="h-5 w-5 text-orange-500 fill-orange-500" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{streak} Day Streak</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-indigo-500" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">LVL {level} ({xp} XP)</span>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-xs font-bold text-red-500"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
