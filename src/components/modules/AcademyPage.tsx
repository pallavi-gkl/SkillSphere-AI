"use client";

import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  Video, 
  Code, 
  Laptop, 
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function AcademyPage() {
  const { registeredEvents, toggleRegisterEvent } = useApp();
  const [filterType, setFilterType] = useState<"all" | "hackathon" | "webinar" | "workshop">("all");

  const events = [
    {
      id: "event-1",
      title: "SkillSphere Summer Hackathon 2026",
      description: "Build innovative AI-powered SaaS solutions in 48 hours. Team up with developers worldwide to win $10,000 seed funding.",
      type: "hackathon",
      date: "June 28-30, 2026",
      time: "Starts 06:00 PM EST",
      host: "SkillSphere AI + Vercel",
      attendees: 384,
      location: "Virtual & SF Office",
      icon: Code,
      color: "from-pink-500 to-rose-500"
    },
    {
      id: "event-2",
      title: "Mastering Next.js 15 Server Actions & Hydration",
      description: "Deep-dive workshop with Core Vercel developers. Learn how to securely query databases directly inside React components.",
      type: "workshop",
      date: "July 2, 2026",
      time: "10:00 AM - 01:00 PM EST",
      host: "Vercel Dev Team",
      attendees: 120,
      location: "Live Stream / Zoom",
      icon: Laptop,
      color: "from-indigo-500 to-blue-500"
    },
    {
      id: "event-3",
      title: "AI Agents & Vector Databases in Production",
      description: "Industry panel webinar on utilizing Pinecone, LangChain, and OpenAI to build autonomous self-correcting code engines.",
      type: "webinar",
      date: "July 8, 2026",
      time: "03:00 PM - 04:30 PM EST",
      host: "OpenAI Partnerships",
      attendees: 512,
      location: "Zoom Webinars",
      icon: Video,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const filteredEvents = filterType === "all" 
    ? events 
    : events.filter(e => e.type === filterType);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[var(--card-border)] pb-4">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
          SkillSphere Academy
        </h1>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Participate in group coding hackathons, attend live technical workshops, and earn XP multipliers.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Events" },
          { id: "hackathon", label: "Hackathons" },
          { id: "workshop", label: "Workshops" },
          { id: "webinar", label: "Webinars" }
        ].map((chip) => (
          <button
            key={chip.id}
            onClick={() => setFilterType(chip.id as any)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all border ${
              filterType === chip.id
                ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/10"
                : "bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Grid of Events */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredEvents.map((event) => {
          const isRegistered = registeredEvents.includes(event.id);
          const Icon = event.icon;
          return (
            <div 
              key={event.id}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${event.color} text-white shadow-md shadow-indigo-500/10 shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                    event.type === "hackathon"
                      ? "bg-pink-500/10 text-pink-500 border border-pink-500/20"
                      : event.type === "workshop"
                      ? "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                      : "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                  }`}>
                    {event.type}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-4 space-y-2">
                  <h3 className="text-base font-extrabold text-slate-800 dark:text-white leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Footer details & CTA */}
              <div className="mt-8 pt-4 border-t border-[var(--card-border)] space-y-4">
                <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Calendar className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Clock className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold">
                    <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Users className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                    <span>{event.attendees} Registered</span>
                  </div>
                </div>

                <button
                  onClick={() => toggleRegisterEvent(event.id)}
                  className={`w-full flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs font-bold transition-all cursor-pointer ${
                    isRegistered
                      ? "bg-green-500/10 text-green-600 border border-green-500/25"
                      : "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500 hover:scale-[1.01]"
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>Registered ✓ (+120 XP)</span>
                    </>
                  ) : (
                    <span>Register Now (+120 XP)</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Calendar styled checklist panel */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
          Weekly Live Coding Sessions
        </h3>
        <div className="divide-y divide-[var(--card-border)] text-xs">
          <div className="flex justify-between items-center py-2.5">
            <span className="font-bold text-slate-700 dark:text-slate-300">Mon - React Components Hydration</span>
            <span className="text-slate-400">Completed (Recorded)</span>
          </div>
          <div className="flex justify-between items-center py-2.5">
            <span className="font-bold text-slate-700 dark:text-slate-300">Wed - LLM APIs and Vector Stores</span>
            <span className="text-slate-400">Completed (Recorded)</span>
          </div>
          <div className="flex justify-between items-center py-2.5">
            <span className="font-bold text-slate-700 dark:text-slate-300">Fri - CI/CD Pipelines and Docker Setup</span>
            <span className="text-indigo-500 font-bold">Upcoming (Tomorrow 4PM)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
