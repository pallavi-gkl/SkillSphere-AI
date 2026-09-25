"use client";

import React from "react";
import { useApp } from "../context/AppContext";
import { 
  FileText, 
  Map, 
  BarChart2, 
  Briefcase, 
  BookOpen, 
  Play, 
  Flame, 
  Award, 
  Network,
  Layout,
  Clock,
  CheckSquare,
  Activity
} from "lucide-react";

export default function Sidebar() {
  const { 
    activeModule, 
    activeCareerTab, 
    setActiveCareerTab,
    activeLmsTab, 
    setActiveLmsTab,
    activeEmployeeTab, 
    setActiveEmployeeTab
  } = useApp();

  // If we are not in an internal module, do not render a sidebar
  const isInternal = ["career", "lms", "employee"].includes(activeModule);
  if (!isInternal) return null;

  // Sidebar configurations
  const menuConfig: { [key: string]: { id: string; label: string; icon: any }[] } = {
    career: [
      { id: "ats-analyzer", label: "ATS Resume Analyzer", icon: FileText },
      { id: "roadmap", label: "Career Roadmap", icon: Map },
      { id: "skill-gap", label: "Skill Gap Dashboard", icon: BarChart2 },
      { id: "jobs", label: "Job Postings", icon: Briefcase }
    ],
    lms: [
      { id: "catalog", label: "Course Catalog", icon: BookOpen },
      { id: "video-lab", label: "YouTube Learn Lab", icon: Play },
      { id: "progress", label: "Streak & Progress", icon: Flame },
      { id: "certificates", label: "Certificates Hub", icon: Award },
      { id: "skill-universe", label: "Skill Universe Map", icon: Network }
    ],
    employee: [
      { id: "dashboard", label: "Overview Dashboard", icon: Layout },
      { id: "attendance", label: "Attendance Logger", icon: Clock },
      { id: "tasks", label: "Task Kanban Board", icon: CheckSquare },
      { id: "performance", label: "Performance Metrics", icon: Activity }
    ]
  };

  const currentItems = menuConfig[activeModule] || [];

  // Determine current active sub-tab and setter
  let activeTab = "";
  let setActiveTab = (tab: string) => {};

  if (activeModule === "career") {
    activeTab = activeCareerTab;
    setActiveTab = setActiveCareerTab;
  } else if (activeModule === "lms") {
    activeTab = activeLmsTab;
    setActiveTab = setActiveLmsTab;
  } else if (activeModule === "employee") {
    activeTab = activeEmployeeTab;
    setActiveTab = setActiveEmployeeTab;
  }

  return (
    <aside className="fixed bottom-0 left-0 top-16 hidden w-64 border-r border-[var(--card-border)] bg-[var(--sidebar-bg)] p-4 backdrop-blur-md lg:block">
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {activeModule === "career" ? "Career Portal" : activeModule === "lms" ? "Learning System" : "Workspace Hub"}
            </span>
            <div className="mt-2.5 space-y-1">
              {currentItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex w-full items-center space-x-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
                        : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/50 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Tips section at bottom of sidebar */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-3 text-xs">
          <p className="font-bold text-indigo-500 flex items-center gap-1 dark:text-indigo-400">
            <span>💡</span> Pro tip
          </p>
          <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed">
            {activeModule === "career" 
              ? "Keep uploading refined resumes. Matching keywords raises your ATS compatibility score immediately!" 
              : activeModule === "lms"
              ? "Complete lessons & solve quizzes in the YouTube Learn Lab to earn up to +150 XP!"
              : "Clocking in daily logs your working metrics and updates your team status reports."}
          </p>
        </div>
      </div>
    </aside>
  );
}
