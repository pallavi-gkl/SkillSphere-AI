"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { 
  Clock, 
  CheckSquare, 
  Activity, 
  Layout, 
  ArrowRight, 
  Plus, 
  Play, 
  Square,
  Award,
  CheckCircle,
  FileText,
  UserCheck
} from "lucide-react";

export default function EmployeePage() {
  const { 
    activeEmployeeTab, 
    setActiveEmployeeTab,
    tasks,
    moveTask,
    addTask,
    isClockedIn,
    elapsedWorkSeconds,
    toggleClockIn,
    attendanceHistory,
    badges
  } = useApp();

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [newTaskCategory, setNewTaskCategory] = useState("General");
  const [showAddTaskForm, setShowAddTaskForm] = useState(false);

  // Sub-tabs for mobile viewport
  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "attendance", label: "Attendance" },
    { id: "tasks", label: "Kanban" },
    { id: "performance", label: "Performance" }
  ];

  // Attendance stopwatch formatting
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [
      hours.toString().padStart(2, "0"),
      minutes.toString().padStart(2, "0"),
      seconds.toString().padStart(2, "0")
    ].join(":");
  };

  const handleAddNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle, newTaskPriority, newTaskCategory);
      setNewTaskTitle("");
      setShowAddTaskForm(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-[var(--card-border)] pb-4">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl flex items-center gap-2">
          <span>Enterprise Portal</span>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-500 border border-emerald-500/20">
            Corporate Sync
          </span>
        </h1>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Manage corporate task logs, track work hours, and review monthly team performance metrics.
        </p>
      </div>

      {/* Mobile sub-tabs selector */}
      <div className="flex border-b border-[var(--card-border)] lg:hidden overflow-x-auto space-x-1.5 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveEmployeeTab(tab.id)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeEmployeeTab === tab.id
                ? "bg-emerald-500 text-white"
                : "bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-[var(--card-border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Tab Content */}
      <div className="mt-4">
        {/* Dashboard Overview */}
        {activeEmployeeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="glass-card rounded-2xl p-5 border-l-4 border-emerald-500">
                <span className="text-[10px] uppercase font-bold text-slate-400">Logged This Week</span>
                <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">26.5 Hours</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Target: 40h (66% achieved)</p>
              </div>

              <div className="glass-card rounded-2xl p-5 border-l-4 border-indigo-500">
                <span className="text-[10px] uppercase font-bold text-slate-400">Task Completion</span>
                <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">3 of 4 Done</p>
                <p className="text-[10px] text-slate-500 mt-0.5">75% Done (Level 4 performance)</p>
              </div>

              <div className="glass-card rounded-2xl p-5 border-l-4 border-purple-500">
                <span className="text-[10px] uppercase font-bold text-slate-400">Manager Evaluation</span>
                <p className="text-2xl font-black text-slate-800 dark:text-white mt-1">4.8 / 5.0</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Highly Exceeds Expectations</p>
              </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Manager feedback / notifications */}
              <div className="lg:col-span-2 glass-panel rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="h-4.5 w-4.5 text-emerald-500" />
                  Corporate Notifications & Feedback
                </h3>

                <div className="divide-y divide-[var(--card-border)] space-y-3.5 text-xs">
                  <div className="pt-2">
                    <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[9px] font-bold text-indigo-500">
                      Performance Review
                    </span>
                    <p className="font-bold text-slate-700 dark:text-slate-200 mt-1.5">
                      “Excellent code structure on the state management models. The UI design fits the Vercel standard perfectly. Recommend closing system design gaps next.”
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">— Sarah Jenkins, Engineering Manager</p>
                  </div>

                  <div className="pt-3.5">
                    <span className="rounded bg-orange-500/10 px-2 py-0.5 text-[9px] font-bold text-orange-500">
                      High Priority Task
                    </span>
                    <p className="font-bold text-slate-700 dark:text-slate-200 mt-1.5">
                      Please audit Next.js 15 routing parameters for production-ready deployment checklist.
                    </p>
                    <p className="text-[10px] text-indigo-500 font-semibold mt-1 cursor-pointer" onClick={() => setActiveEmployeeTab("tasks")}>
                      View in Kanban Board →
                    </p>
                  </div>
                </div>
              </div>

              {/* Badges sidebar summary inside dashboard */}
              <div className="glass-panel rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Award className="h-4.5 w-4.5 text-emerald-500" />
                    Unlocked Credentials
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Corporate badges awarded for milestones.</p>
                </div>

                <div className="flex flex-wrap gap-2 py-2">
                  {badges.filter(b => b.unlockedAt).map((b) => (
                    <div 
                      key={b.id} 
                      className="flex items-center space-x-1.5 rounded-xl border border-green-500/15 bg-green-500/5 px-3 py-1.5 text-xs text-green-600 dark:text-green-400"
                      title={b.description}
                    >
                      <span className="text-sm">{b.icon}</span>
                      <span className="font-bold">{b.name}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[var(--card-border)] pt-3 text-center">
                  <button
                    onClick={() => setActiveEmployeeTab("attendance")}
                    className="w-full flex items-center justify-center gap-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-500 transition-all cursor-pointer"
                  >
                    <span>Check-in Attendance</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Logger */}
        {activeEmployeeTab === "attendance" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Clock Widget */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between items-center text-center space-y-6">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Attendance Clock</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Log working hours for payroll and tracking.</p>
              </div>

              {/* Big running clock UI */}
              <div className="space-y-2 py-2">
                <span className={`text-4xl font-mono font-black ${
                  isClockedIn ? "text-emerald-500 drop-shadow-md" : "text-slate-400"
                }`}>
                  {isClockedIn ? formatTime(elapsedWorkSeconds) : "00:00:00"}
                </span>
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className={`h-2.5 w-2.5 rounded-full ${
                    isClockedIn ? "bg-emerald-500 animate-ping" : "bg-red-500"
                  }`} />
                  <span>{isClockedIn ? "Session Active" : "Inactive"}</span>
                </div>
              </div>

              <button
                onClick={toggleClockIn}
                className={`w-full flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold transition-all cursor-pointer ${
                  isClockedIn
                    ? "bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/10"
                    : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-500/10 hover:scale-[1.01]"
                }`}
              >
                {isClockedIn ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-white text-white" />
                    <span>Clock Out Session (+100 XP)</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-white text-white" />
                    <span>Clock In Daily Work (+50 XP)</span>
                  </>
                )}
              </button>
            </div>

            {/* Attendance Logs */}
            <div className="lg:col-span-2 glass-panel rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="h-4.5 w-4.5 text-emerald-500" />
                Work Attendance Logs
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--card-border)] text-slate-400 font-bold">
                      <th className="py-2.5">Date</th>
                      <th className="py-2.5">Check In</th>
                      <th className="py-2.5">Check Out</th>
                      <th className="py-2.5 text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--card-border)] text-slate-700 dark:text-slate-300 font-medium">
                    {attendanceHistory.map((log, idx) => (
                      <tr key={idx}>
                        <td className="py-3 font-semibold">{log.date}</td>
                        <td className="py-3">{log.checkIn}</td>
                        <td className="py-3">{log.checkOut}</td>
                        <td className="py-3 text-right font-bold text-emerald-500">{log.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Task Kanban Board */}
        {activeEmployeeTab === "tasks" && (
          <div className="space-y-6">
            {/* Quick Actions Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[var(--card-border)] pb-4">
              <span className="text-xs font-bold text-slate-500">
                Manage your sprints. Click status tags on cards to advance columns and collect XP.
              </span>
              <button
                onClick={() => setShowAddTaskForm(!showAddTaskForm)}
                className="flex items-center gap-1 rounded-xl bg-emerald-600 px-4.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-500 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Create Task</span>
              </button>
            </div>

            {/* Quick Task Creation Form */}
            {showAddTaskForm && (
              <form onSubmit={handleAddNewTask} className="glass-panel rounded-2xl p-4 max-w-lg space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Task Name</label>
                    <input
                      type="text"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      placeholder="e.g. Audit security tokens"
                      className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none dark:bg-slate-900/60 dark:text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Category</label>
                    <input
                      type="text"
                      value={newTaskCategory}
                      onChange={(e) => setNewTaskCategory(e.target.value)}
                      placeholder="e.g. Deployment"
                      className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 px-3.5 py-2 text-xs focus:border-emerald-500 focus:outline-none dark:bg-slate-900/60 dark:text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1 space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Priority</label>
                    <div className="flex gap-1.5">
                      {["Low", "Medium", "High"].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setNewTaskPriority(p as any)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all border ${
                            newTaskPriority === p
                              ? "bg-emerald-500 text-white border-emerald-500"
                              : "border-[var(--card-border)] bg-[var(--card-bg)] text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="self-end rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 shadow-md shadow-emerald-500/10 cursor-pointer"
                  >
                    Save Task (+30 XP)
                  </button>
                </div>
              </form>
            )}

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* To Do Column */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b-2 border-slate-300 dark:border-slate-800 pb-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">To Do</h4>
                  <span className="rounded-full bg-slate-200 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-black text-slate-600 dark:text-slate-400">
                    {tasks.filter((t) => t.status === "todo").length}
                  </span>
                </div>
                <div className="space-y-3">
                  {tasks.filter((t) => t.status === "todo").map((task) => (
                    <div key={task.id} className="glass-card rounded-2xl p-4 space-y-3 shadow-sm border border-[var(--card-border)]">
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-black uppercase text-indigo-500 tracking-wider">
                          {task.category}
                        </span>
                        <span className={`rounded px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider ${
                          task.priority === "High" 
                            ? "bg-red-500/10 text-red-500 border border-red-500/20" 
                            : task.priority === "Medium"
                            ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                            : "bg-slate-500/10 text-slate-500 border border-slate-500/20"
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      <h5 className="text-xs font-bold text-slate-800 dark:text-white leading-relaxed">
                        {task.title}
                      </h5>
                      <div className="flex justify-between items-center pt-2 border-t border-dashed border-[var(--card-border)]">
                        <span className="text-[10px] text-slate-400 font-semibold">Due: {task.dueDate}</span>
                        <button
                          onClick={() => moveTask(task.id, "in-progress")}
                          className="rounded bg-indigo-500/10 px-2.5 py-1 text-[9px] font-black text-indigo-500 border border-indigo-500/20 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                        >
                          Start →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* In Progress Column */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b-2 border-indigo-500/50 pb-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">In Progress</h4>
                  <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-black text-indigo-500 border border-indigo-500/20">
                    {tasks.filter((t) => t.status === "in-progress").length}
                  </span>
                </div>
                <div className="space-y-3">
                  {tasks.filter((t) => t.status === "in-progress").map((task) => (
                    <div key={task.id} className="glass-card rounded-2xl p-4 space-y-3 shadow-sm border border-indigo-500/10">
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-black uppercase text-indigo-500 tracking-wider">
                          {task.category}
                        </span>
                        <span className={`rounded px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider ${
                          task.priority === "High" 
                            ? "bg-red-500/10 text-red-500 border border-red-500/20" 
                            : task.priority === "Medium"
                            ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                            : "bg-slate-500/10 text-slate-500 border border-slate-500/20"
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      <h5 className="text-xs font-bold text-slate-800 dark:text-white leading-relaxed">
                        {task.title}
                      </h5>
                      <div className="flex justify-between items-center pt-2 border-t border-dashed border-[var(--card-border)]">
                        <span className="text-[10px] text-slate-400 font-semibold">Due: {task.dueDate}</span>
                        <button
                          onClick={() => moveTask(task.id, "done")}
                          className="rounded bg-green-500/10 px-2.5 py-1 text-[9px] font-black text-green-600 border border-green-500/20 hover:bg-green-500 hover:text-white transition-all cursor-pointer"
                        >
                          Complete ✓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Done Column */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b-2 border-green-500/50 pb-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-wider">Done</h4>
                  <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-black text-green-500 border border-green-500/20">
                    {tasks.filter((t) => t.status === "done").length}
                  </span>
                </div>
                <div className="space-y-3">
                  {tasks.filter((t) => t.status === "done").map((task) => (
                    <div key={task.id} className="glass-card rounded-2xl p-4 space-y-3 shadow-sm border border-green-500/10 opacity-75">
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-black uppercase text-green-500 tracking-wider">
                          {task.category}
                        </span>
                        <span className="rounded px-1.5 py-0.5 text-[8px] font-black bg-slate-100 dark:bg-slate-800 text-slate-400 uppercase tracking-wider">
                          Closed
                        </span>
                      </div>
                      <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 line-through leading-relaxed">
                        {task.title}
                      </h5>
                      <div className="flex justify-between items-center pt-2 border-t border-[var(--card-border)]">
                        <span className="text-[10px] text-green-500 font-bold flex items-center gap-1">
                          <CheckCircle className="h-3.5 w-3.5" />
                          <span>Finished (+100 XP)</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Performance Metrics */}
        {activeEmployeeTab === "performance" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* KPI Progress Bars */}
            <div className="lg:col-span-2 glass-panel rounded-2xl p-5 space-y-6">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">KPI Analytics</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Calculated based on logged attendance hours and Kanban task speeds.</p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Metric 1 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">Coding Standards & Architecture</span>
                    <span className="text-slate-500 font-bold">88% (Excellent)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: "88%" }} />
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">SLA Task Delivery speed</span>
                    <span className="text-slate-500 font-bold">82% (Target Met)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: "82%" }} />
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">Attendance & Clock-in Punctuality</span>
                    <span className="text-slate-500 font-bold">95% (Top Tier)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: "95%" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quality check stats */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between items-center text-center">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Evaluation Score</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Calculated by team audits</p>
              </div>

              <div className="flex flex-col items-center justify-center py-6">
                <span className="text-4xl font-black text-emerald-500">4.8 / 5.0</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mt-1.5">Highly Exceeds</span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-2">
                Your code patterns and punctuality metrics are stellar. We suggest taking additional courses on System Design inside the LMS catalog to qualify for senior development promotions.
              </p>

              <button
                onClick={() => {
                  setActiveEmployeeTab("dashboard");
                }}
                className="w-full mt-4 flex items-center justify-center gap-1 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <span>Back to Overview</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
