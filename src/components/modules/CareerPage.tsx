"use client";

import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Map, 
  Briefcase, 
  ArrowRight, 
  RefreshCw, 
  Search,
  Zap,
  Info,
  Clock
} from "lucide-react";

export default function CareerPage() {
  const { 
    activeCareerTab, 
    setActiveCareerTab,
    atsResults,
    analyzeResume,
    resetAts,
    setActiveModule,
    setActiveLmsTab,
    addXp
  } = useApp();

  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);

  // Mobile navigation tabs since sidebar is hidden on small screens
  const tabs = [
    { id: "ats-analyzer", label: "ATS Analyzer" },
    { id: "roadmap", label: "Roadmap" },
    { id: "skill-gap", label: "Skill Gap" },
    { id: "jobs", label: "Job Board" }
  ];

  // Mock jobs list
  const mockJobs = [
    {
      id: "job-1",
      title: "Senior React Developer",
      company: "Linear Corp",
      location: "San Francisco, CA (Remote)",
      salary: "$130k - $160k",
      matchScore: 94,
      skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
      logo: "⚛️"
    },
    {
      id: "job-2",
      title: "Full-Stack AI Engineer",
      company: "SkillSphere Labs",
      location: "New York, NY (Hybrid)",
      salary: "$140k - $175k",
      matchScore: 88,
      skills: ["TypeScript", "Next.js", "Python", "LLM APIs"],
      logo: "🤖"
    },
    {
      id: "job-3",
      title: "Solutions Architect",
      company: "Vercel Inc",
      location: "Remote",
      salary: "$160k - $190k",
      matchScore: 78,
      skills: ["React", "Next.js", "System Design", "CI/CD Pipelines"],
      logo: "🌐"
    }
  ];

  // Handle mock file selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      await runAnalysisSimulation(file.name);
    }
  };

  const runAnalysisSimulation = async (name: string) => {
    setLoading(true);
    
    // Step-by-step diagnostic text stages
    const stages = [
      "Extracting text structures and contact metrics...",
      "Analyzing keyword densities against 12,000+ tech job requirements...",
      "Checking layout headings and parsing standard table formats...",
      "Simulating corporate recruiter screening algorithms...",
      "Finalizing placement readiness dashboard..."
    ];

    for (let i = 0; i < stages.length; i++) {
      setLoadingStage(stages[i]);
      await new Promise((resolve) => setTimeout(resolve, 450));
    }

    await analyzeResume(name);
    setLoading(false);
  };

  const handleApplyJob = (jobId: string, jobTitle: string) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs((prev) => [...prev, jobId]);
      addXp(120, `Applied to Job: ${jobTitle}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-[var(--card-border)] pb-4">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl flex items-center gap-2">
          <span>AI Career Coach</span>
          <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-bold text-indigo-500 border border-indigo-500/20">
            Active
          </span>
        </h1>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          Optimize your resume format, identify critical skill gaps, and explore highly matching technical jobs.
        </p>
      </div>

      {/* Mobile sub-tabs selector */}
      <div className="flex border-b border-[var(--card-border)] lg:hidden overflow-x-auto space-x-1.5 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCareerTab(tab.id)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeCareerTab === tab.id
                ? "bg-indigo-500 text-white"
                : "bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-[var(--card-border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Tab Content */}
      <div className="mt-4">
        {/* ATS Resume Analyzer */}
        {activeCareerTab === "ats-analyzer" && (
          <div className="space-y-6">
            {!atsResults && !loading && (
              <div className="glass-card rounded-2xl p-8 text-center max-w-xl mx-auto space-y-6 py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  <Upload className="h-6 w-6 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">Upload Resume for Diagnostics</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Select a PDF, DOCX, or text file. SkillSphere AI parses content against modern Applicant Tracking Systems instantly.
                  </p>
                </div>
                
                {/* Simulated File Trigger */}
                <div className="pt-2">
                  <label className="relative cursor-pointer rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-500/10 hover:bg-indigo-500 transition-all inline-block">
                    <span>Choose Resume File</span>
                    <input 
                      type="file" 
                      accept=".pdf,.docx,.txt" 
                      className="hidden" 
                      onChange={handleFileChange} 
                    />
                  </label>
                  <button 
                    onClick={() => {
                      setFileName("mock_cv_fullstack.pdf");
                      runAnalysisSimulation("mock_cv_fullstack.pdf");
                    }}
                    className="block text-[11px] font-semibold text-indigo-500 dark:text-indigo-400 hover:underline mx-auto mt-4"
                  >
                    Or use mock template (mock_cv_fullstack.pdf)
                  </button>
                </div>
              </div>
            )}

            {/* Scanning Loader */}
            {loading && (
              <div className="glass-card rounded-2xl p-8 text-center max-w-md mx-auto space-y-6 py-12">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 animate-spin">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">AI Scanner Running</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-mono">
                    {loadingStage}
                  </p>
                </div>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 progress-glow-bar w-3/4 animate-pulse" />
                </div>
              </div>
            )}

            {/* ATS Diagnostics Results */}
            {atsResults && !loading && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Left Panel: Score Dials */}
                <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between items-center text-center space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">ATS Score Match</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Resume: {atsResults.fileName}</p>
                  </div>

                  {/* Visual Ring Chart */}
                  <div className="relative flex items-center justify-center h-36 w-36">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle 
                        cx="50" cy="50" r="40" 
                        stroke="rgba(99, 102, 241, 0.08)" 
                        strokeWidth="8" fill="transparent" 
                      />
                      <circle 
                        cx="50" cy="50" r="40" 
                        stroke="url(#atsGradient)" 
                        strokeWidth="8" fill="transparent" 
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * atsResults.score) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="atsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#ec4899" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-3xl font-black text-slate-900 dark:text-white">{atsResults.score}%</span>
                      <span className="text-[10px] uppercase font-bold text-green-500 mt-0.5">Compatible</span>
                    </div>
                  </div>

                  <div className="w-full space-y-3.5 border-t border-[var(--card-border)] pt-4 text-left">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Keywords Match</span>
                      <span className="font-extrabold text-indigo-500">78%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">Placement Readiness</span>
                      <span className="font-extrabold text-purple-500">{atsResults.readinessScore}%</span>
                    </div>
                  </div>

                  <button 
                    onClick={resetAts}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-all"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Upload New Draft</span>
                  </button>
                </div>

                {/* Right Panel: Keywords & Recommendations */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Keywords Comparison */}
                  <div className="glass-panel rounded-2xl p-6 space-y-4">
                    <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="h-4 w-4 text-indigo-500" />
                      Semantic Keyword Diagnostics
                    </h3>

                    {/* Matched */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-green-500 uppercase tracking-wide">Matched Keywords ({atsResults.keywordsMatched.length})</span>
                      <div className="flex flex-wrap gap-1.5">
                        {atsResults.keywordsMatched.map((k: string, idx: number) => (
                          <span key={idx} className="rounded-full bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 text-xs font-semibold text-green-600 dark:bg-green-500/15 dark:text-green-400">
                            ✓ {k}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[10px] font-bold text-red-500 uppercase tracking-wide">Missing Key Requirements ({atsResults.keywordsMissing.length})</span>
                      <div className="flex flex-wrap gap-1.5">
                        {atsResults.keywordsMissing.map((k: string, idx: number) => (
                          <span key={idx} className="rounded-full bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 text-xs font-semibold text-red-600 dark:bg-red-500/15 dark:text-red-400">
                            ⚡ {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Feedback Checklist */}
                  <div className="glass-panel rounded-2xl p-6 space-y-4">
                    <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Info className="h-4 w-4 text-indigo-500" />
                      ATS Improvement Recommendations
                    </h3>
                    <div className="space-y-2.5">
                      {atsResults.feedback.map((item: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs">
                          <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-[var(--card-border)]">
                      <button
                        onClick={() => {
                          setActiveModule("lms");
                          setActiveLmsTab("catalog");
                        }}
                        className="flex items-center gap-1.5 text-xs font-black text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        <span>Learn missing skills in LMS</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Career Roadmap */}
        {activeCareerTab === "roadmap" && (
          <div className="glass-panel rounded-2xl p-6 space-y-8">
            <div>
              <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Map className="h-4.5 w-4.5 text-indigo-500" />
                Personalized Learning Roadmap
              </h3>
              <p className="text-[11px] text-slate-500 mt-1">Fullstack AI Solutions Engineer path.</p>
            </div>

            {/* Tree Layout */}
            <div className="relative pl-6 space-y-8 border-l border-indigo-500/25 dark:border-indigo-500/15 ml-4 py-2">
              {/* Step 1 */}
              <div className="relative">
                <div className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white text-[11px] font-bold shadow-md shadow-green-500/20">
                  ✓
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-green-500 tracking-wider">Completed</span>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Frontend Essentials (Core Languages)</h4>
                  <p className="text-xs text-slate-500 mt-1">HTML5, Tailwind CSS, TypeScript, and functional JavaScript logic structures.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white text-[11px] font-bold shadow-md shadow-indigo-500/20 animate-pulse">
                  2
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping" />
                    Active Node
                  </span>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Advanced React Frameworks & Architectures</h4>
                  <p className="text-xs text-slate-500 mt-1">Next.js App router routing, React Server Components (RSC), and custom rendering engines.</p>
                  
                  {/* Link action */}
                  <div className="mt-3.5">
                    <button
                      onClick={() => {
                        setActiveModule("lms");
                        setActiveLmsTab("catalog");
                      }}
                      className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all inline-flex items-center gap-1.5"
                    >
                      <span>Study Patterns in LMS</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative opacity-65">
                <div className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 text-[11px] font-bold">
                  3
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Locked</span>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Distributed System Design & APIs</h4>
                  <p className="text-xs text-slate-500 mt-1">Microservices, PostgreSQL databases, caching configurations, and REST/GraphQL interfaces.</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative opacity-65">
                <div className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 text-[11px] font-bold">
                  4
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Locked</span>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Large Language Models & Agentic Apps</h4>
                  <p className="text-xs text-slate-500 mt-1">Prompt engineering, LangChain pipelines, retrieval augmented generation (RAG), and vector stores.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Skill Gap Dashboard */}
        {activeCareerTab === "skill-gap" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Gaps Analytics */}
            <div className="lg:col-span-2 glass-panel rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Skill Gap Assessment</h3>
                <p className="text-[11px] text-slate-500 mt-1">Comparison metrics between your skills and average requirements for Solutions Engineers.</p>
              </div>

              {/* Skill Bars */}
              <div className="space-y-4 pt-2">
                {/* Skill 1 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">React & Next.js Frameworks</span>
                    <span className="text-slate-500 font-semibold">User: <strong className="text-indigo-500">80%</strong> / Job Target: 90%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-slate-400/50 rounded-full" style={{ width: "90%" }} />
                    <div className="absolute left-0 top-0 h-full bg-indigo-500 rounded-full" style={{ width: "80%" }} />
                  </div>
                </div>

                {/* Skill 2 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">TypeScript & JavaScript Standard</span>
                    <span className="text-slate-500 font-semibold">User: <strong className="text-indigo-500">85%</strong> / Job Target: 80%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-slate-400/50 rounded-full" style={{ width: "80%" }} />
                    <div className="absolute left-0 top-0 h-full bg-green-500 rounded-full" style={{ width: "85%" }} />
                  </div>
                </div>

                {/* Skill 3 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">System Architecture & Database</span>
                    <span className="text-slate-500 font-semibold">User: <strong className="text-indigo-500">40%</strong> / Job Target: 80%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-slate-400/50 rounded-full" style={{ width: "80%" }} />
                    <div className="absolute left-0 top-0 h-full bg-red-500 rounded-full" style={{ width: "40%" }} />
                  </div>
                </div>

                {/* Skill 4 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800 dark:text-white">CI/CD & DevOps Containerization</span>
                    <span className="text-slate-500 font-semibold">User: <strong className="text-indigo-500">30%</strong> / Job Target: 70%</span>
                  </div>
                  <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-slate-400/50 rounded-full" style={{ width: "70%" }} />
                    <div className="absolute left-0 top-0 h-full bg-red-500 rounded-full" style={{ width: "30%" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Readiness Card */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between items-center text-center">
              <div>
                <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Placement Score</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Calculated by SkillSphere AI</p>
              </div>

              <div className="flex flex-col items-center justify-center py-6">
                <span className="text-4xl font-black text-indigo-500">76%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mt-1.5">Average Readiness</span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-2">
                Your frontend qualifications are strong. However, microservices and DevOps skills are critical gaps. Resolve these gaps to raise your score to <strong className="text-indigo-500">90%+</strong>.
              </p>

              <button
                onClick={() => {
                  setActiveModule("lms");
                  setActiveLmsTab("catalog");
                }}
                className="w-full mt-4 flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500 transition-all"
              >
                <span>Find Skills Courses</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Recommended Jobs */}
        {activeCareerTab === "jobs" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-3">
              <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
                Matching Job Postings
              </h3>
              <span className="text-xs font-bold text-indigo-500">
                {mockJobs.length} Positions Matched
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {mockJobs.map((job) => {
                const isApplied = appliedJobs.includes(job.id);
                return (
                  <div 
                    key={job.id} 
                    className="glass-card rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-xl border border-indigo-500/20 shrink-0">
                        {job.logo}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-800 dark:text-white">{job.title}</h4>
                          <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-black text-indigo-500 border border-indigo-500/20">
                            {job.matchScore}% Match
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {job.company} — <span className="text-slate-500">{job.location}</span>
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1.5">
                          {job.skills.map((skill, i) => (
                            <span key={i} className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto md:flex-col md:items-end gap-3 shrink-0">
                      <span className="text-xs font-black text-slate-800 dark:text-white">{job.salary}</span>
                      <button
                        onClick={() => handleApplyJob(job.id, job.title)}
                        disabled={isApplied}
                        className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                          isApplied 
                            ? "bg-green-500/10 text-green-600 border border-green-500/25 cursor-default" 
                            : "bg-indigo-600 text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500"
                        }`}
                      >
                        {isApplied ? "Applied ✓" : "One-Click Apply"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
