"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { MessageSquare, X, Send, Sparkles, User, ShieldAlert } from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

export default function AiAssistant() {
  const { setActiveModule, setActiveCareerTab, setActiveLmsTab, setActiveEmployeeTab } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Hello! I am your SkillSphere AI Career Mentor. I can guide you through optimizing your resume, planning learning paths, registering for workshops, or logging employee metrics. What would you like to work on today?",
      timestamp: new Date()
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom whenever messages list updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const presetQueries = [
    { label: "Check ATS Score", query: "How do I check my resume ATS score?" },
    { label: "Suggest Web Courses", query: "Recommend some frontend web courses" },
    { label: "Register for Hackathon", query: "How can I register for the upcoming hackathon?" },
    { label: "Check In for Work", query: "Where do I track my attendance and check in?" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = { sender: "user", text: textToSend, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // AI thinking latency simulation
    await new Promise((resolve) => setTimeout(resolve, 1400));

    let aiResponse = "";
    const cleanText = textToSend.toLowerCase();

    // Contextual responses with direct module redirect hooks!
    if (cleanText.includes("ats") || cleanText.includes("resume") || cleanText.includes("analyzer")) {
      aiResponse = "I can definitely help with your resume! Head over to the Career Portal and upload your CV to our ATS Resume Analyzer. It will scan for matching keywords, assign a formatting score, and highlight exactly which technical skills are missing for your target roles.";
      // Auto-trigger navigation after explanation
      setTimeout(() => {
        setActiveModule("career");
        setActiveCareerTab("ats-analyzer");
      }, 3000);
    } else if (cleanText.includes("course") || cleanText.includes("learn") || cleanText.includes("lms") || cleanText.includes("react") || cleanText.includes("next")) {
      aiResponse = "We have high-quality resources available. In our LMS module, I recommend 'Advanced React Patterns' or Vercel's 'Next.js 15 App Router & SEO Mastery'. You can also use our YouTube Learn Lab to write notes and take short quizzes to test your understanding!";
      setTimeout(() => {
        setActiveModule("lms");
        setActiveLmsTab("catalog");
      }, 3000);
    } else if (cleanText.includes("hackathon") || cleanText.includes("event") || cleanText.includes("webinar") || cleanText.includes("academy") || cleanText.includes("workshop")) {
      aiResponse = "Exciting opportunities are lined up in the Academy Portal! You can find the SkillSphere Summer Hackathon and live webinars scheduled on the interactive calendar. Clicking 'Register' will save it to your schedule and earn you +120 XP.";
      setTimeout(() => {
        setActiveModule("academy");
      }, 3000);
    } else if (cleanText.includes("attendance") || cleanText.includes("clock") || cleanText.includes("check in") || cleanText.includes("task") || cleanText.includes("kanban")) {
      aiResponse = "To manage your day-to-day operations, open the Employee Portal. Under 'Attendance Logger', you can clock in to track your work hours. You can also organize your task items on the Kanban Board and review your manager's feedback under Performance Metrics.";
      setTimeout(() => {
        setActiveModule("employee");
        setActiveEmployeeTab("dashboard");
      }, 3000);
    } else if (cleanText.includes("blog") || cleanText.includes("article") || cleanText.includes("news")) {
      aiResponse = "Check out our Blog module for trending tech articles, industry tutorials, and career development posts. You can search by keywords or filter by categories like 'Tech', 'AI', or 'Corporate Tips'!";
      setTimeout(() => {
        setActiveModule("blog");
      }, 3000);
    } else if (cleanText.includes("hello") || cleanText.includes("hi") || cleanText.includes("hey")) {
      aiResponse = "Hello there! I'm here as your AI Career Coach. How is your career preparation going today? We can inspect your ATS resume score, review course guides, or log daily work tasks together.";
    } else {
      aiResponse = "That sounds interesting! As your Career Mentor, I recommend exploring the interactive modules on SkillSphere AI. You can test your resume formatting in the Career Portal, learn web patterns in the LMS, or join our community workshops in the Academy to earn extra XP and badges.";
    }

    // Add navigation warning tip at the end of routing responses
    if (cleanText.includes("ats") || cleanText.includes("course") || cleanText.includes("event") || cleanText.includes("attendance")) {
      aiResponse += " (Navigating you to the section in 3 seconds...)";
    }

    const aiMsg: Message = { sender: "ai", text: aiResponse, timestamp: new Date() };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-indigo-600/30 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6 animate-pulse" />}
        {!isOpen && (
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold animate-bounce text-white">
            1
          </span>
        )}
      </button>

      {/* Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[520px] w-[360px] flex-col rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] shadow-2xl backdrop-blur-xl transition-all duration-300 sm:w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-gradient-to-r from-indigo-500/10 to-purple-500/10 px-4 py-3">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">AI Career Mentor</h3>
                <span className="flex items-center text-[10px] text-green-500 font-bold">
                  <span className="mr-1 h-1.5 w-1.5 rounded-full bg-green-500 animate-ping" />
                  Online & Ready
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg, index) => {
              const isAi = msg.sender === "ai";
              return (
                <div 
                  key={index}
                  className={`flex items-start gap-2.5 ${isAi ? "" : "flex-row-reverse"}`}
                >
                  <div className={`flex h-7 w-7 shrink-0 select-none items-center justify-center rounded-full text-xs ${
                    isAi ? "bg-indigo-600 text-white" : "bg-purple-600 text-white"
                  }`}>
                    {isAi ? "🤖" : <User className="h-3.5 w-3.5" />}
                  </div>
                  <div className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed max-w-[80%] ${
                    isAi 
                      ? "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-[var(--card-border)]"
                      : "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-start gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white text-xs">
                  🤖
                </div>
                <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-[var(--card-border)] px-4 py-3 text-xs text-slate-500">
                  <div className="flex items-center space-x-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="border-t border-[var(--card-border)] p-3">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1.5">
              Ask AI Mentor
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetQueries.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(preset.query)}
                  className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-2.5 py-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-500/20 transition-all"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex items-center gap-2 border-t border-[var(--card-border)] bg-[var(--card-bg)] p-3"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about your career path..."
              className="flex-1 rounded-xl border border-[var(--card-border)] bg-slate-50/50 px-3.5 py-2 text-xs focus:border-indigo-500 focus:outline-none dark:bg-slate-900/60 dark:text-white"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 transition-all"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
