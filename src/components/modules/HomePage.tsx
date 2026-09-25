"use client";

import React from "react";
import { useApp } from "../../context/AppContext";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  Users, 
  TrendingUp, 
  Zap, 
  Award, 
  ShieldCheck, 
  ChevronRight,
  Star,
  Activity
} from "lucide-react";

export default function HomePage() {
  const { setActiveModule, setActiveCareerTab, xp } = useApp();

  const features = [
    {
      title: "ATS Resume Diagnostic",
      description: "Scan your resume against live ATS algorithms. Identify missing keywords, grammar bugs, and placement scores in seconds.",
      icon: ShieldCheck,
      color: "from-blue-500 to-indigo-500",
      action: () => {
        setActiveModule("career");
        setActiveCareerTab("ats-analyzer");
      }
    },
    {
      title: "Gamified Learning System",
      description: "Earn XP, unlock verified blockchain badges, and maintain streaks as you complete lessons in our integrated YouTube learn lab.",
      icon: Award,
      color: "from-purple-500 to-pink-500",
      action: () => setActiveModule("lms")
    },
    {
      title: "Employee Corporate Hub",
      description: "Manage tasks via Kanban boards, log working hours with our live attendance check-in, and view automated KPI matrices.",
      icon: Activity,
      color: "from-emerald-500 to-teal-500",
      action: () => setActiveModule("employee")
    },
    {
      title: "Interactive Roadmaps",
      description: "Follow customized career trees from Junior to Principal Architect, showing exactly what to study and when.",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
      action: () => {
        setActiveModule("career");
        setActiveCareerTab("roadmap");
      }
    }
  ];

  const testimonials = [
    {
      name: "Marcus Aurelius",
      role: "Lead Software Architect",
      company: "Linear Corp",
      text: "SkillSphere AI completely transformed our internal training. The gap analysis showed us exactly what our junior engineers needed, and the gamified system got them excited to finish courses.",
      rating: 5,
      avatar: "🏛️"
    },
    {
      name: "Sarah Connor",
      role: "Solutions Engineer",
      company: "Cyberdyne Systems",
      text: "Using the ATS analyzer helped me optimize my portfolio. My placement success went from zero to three offers within two weeks. The mock coach feels incredibly smart!",
      rating: 5,
      avatar: "👩‍💻"
    }
  ];

  return (
    <div className="space-y-24 py-6 md:py-10">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center space-y-8 max-w-4xl mx-auto pt-4">
        {/* Animated Badge */}
        <div className="inline-flex items-center space-x-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 animate-float">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          <span>SkillSphere AI v2.0 Platform Launch</span>
        </div>

        {/* Cinematic Headline */}
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-slate-900 dark:text-white leading-[1.1] sm:leading-[1.1]">
          Architect Your Tech Career.
          <span className="block mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-pink-400">
            Powered by Artificial Intelligence.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          The unified SaaS workspace that scans resumes with ATS models, logs corporate tasks and attendance, unlocks gamified learning labs, and builds career paths.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md pt-2">
          <button
            onClick={() => {
              setActiveModule("career");
              setActiveCareerTab("ats-analyzer");
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-size-200 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Get Started Free</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setActiveModule("lms")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-6 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            <span>Explore LMS Catalog</span>
          </button>
        </div>

        {/* High Fidelity SaaS Dashboard Mockup */}
        <div className="relative w-full rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-1.5 shadow-2xl backdrop-blur-xl mt-12 overflow-hidden">
          <div className="rounded-xl border border-[var(--card-border)] bg-slate-950/5 dark:bg-slate-950/60 p-4 sm:p-6 text-left">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs font-semibold text-slate-400">workspace_dashboard.json</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-400">
                <Zap className="h-3.5 w-3.5" />
                <span>AI Agent Active</span>
              </div>
            </div>

            {/* Dashboard Mock Grid */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white/45 dark:bg-slate-900/60 p-4 border border-[var(--card-border)] shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400">ATS Resume Fit</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-800 dark:text-white">88/100</span>
                  <span className="text-xs text-green-500 font-bold">Good</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "88%" }} />
                </div>
              </div>

              <div className="rounded-xl bg-white/45 dark:bg-slate-900/60 p-4 border border-[var(--card-border)] shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400">Learning Progress</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-800 dark:text-white">4 Courses</span>
                  <span className="text-xs text-indigo-500 font-bold">Level 4</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: "42%" }} />
                </div>
              </div>

              <div className="rounded-xl bg-white/45 dark:bg-slate-900/60 p-4 border border-[var(--card-border)] shadow-sm">
                <span className="text-[10px] uppercase font-bold text-slate-400">Corporate Check-in</span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-800 dark:text-white">Active</span>
                  <span className="text-xs text-green-500 font-bold">Clocked In</span>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-ping" />
                  <span>Session in progress</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-[var(--card-border)] bg-gradient-to-r from-slate-100/50 via-slate-50/20 to-slate-100/50 dark:from-slate-950/20 dark:via-slate-900/10 dark:to-slate-950/20 py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 max-w-5xl mx-auto px-4 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">94.8%</p>
            <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">ATS Acceptance Rate</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-purple-600 dark:text-purple-400">150k+</p>
            <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Lessons Completed</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">5 Days</p>
            <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Average User Streak</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">180+</p>
            <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Enterprise Partners</p>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="space-y-12 max-w-6xl mx-auto px-4">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Unified Career & Skill Architecture</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Four specialized modules working in sync. Earn XP, track analytics, and optimize performance across all systems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div 
                key={index}
                onClick={feat.action}
                className="glass-card rounded-2xl p-6 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${feat.color} text-white shadow-md shadow-indigo-500/10 mb-4 group-hover:scale-105 transition-all`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
                
                <div className="mt-6 flex items-center text-xs font-bold text-indigo-500 dark:text-indigo-400 group-hover:translate-x-1.5 transition-transform">
                  <span>Explore module</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-12 max-w-5xl mx-auto px-4">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Endorsed by Top Industry Professionals</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Discover how engineers and leaders are scaling careers with SkillSphere AI.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((test, index) => (
            <div key={index} className="glass-panel rounded-2xl p-6 relative">
              <div className="flex items-center space-x-1 mb-4 text-yellow-500">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-500" />
                ))}
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-xs italic leading-relaxed">
                "{test.text}"
              </p>
              
              <div className="mt-6 flex items-center space-x-3 border-t border-[var(--card-border)] pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-lg">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white">{test.name}</h4>
                  <p className="text-[10px] text-slate-500">{test.role} at <span className="font-semibold text-slate-600 dark:text-slate-400">{test.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="glass-panel rounded-3xl p-8 sm:p-12 text-center max-w-5xl mx-auto relative overflow-hidden bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 border border-indigo-500/20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 blur-3xl opacity-10 animate-pulse-slow" />
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">
            Unleash Your Skill Universe Today
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Optimize your resume for applicant tracking systems, start tracking learning credentials, and log company metrics in one unified corporate platform.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                setActiveModule("career");
                setActiveCareerTab("ats-analyzer");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Build My Career Blueprint</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
