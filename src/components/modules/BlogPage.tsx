"use client";

import React, { useState } from "react";
import { Search, Clock, Eye, Heart, BookOpen, X, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function BlogPage() {
  const { addXp } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | "Engineering" | "AI" | "Corporate">("All");
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const [likedArticles, setLikedArticles] = useState<string[]>([]);

  const articles = [
    {
      id: "post-1",
      title: "Optimizing Next.js 15 Rendering for Core Web Vitals",
      excerpt: "An in-depth look at using React Server Components (RSC) and Partial Prerendering (PPR) to achieve sub-second LCP scores.",
      content: `Next.js 15 introduces powerful rendering strategies that bridge the gap between static speed and dynamic requirements. In this article, we deep-dive into:
      
      1. React Server Components (RSC) by Default:
      By default, Next.js page components are rendered on the server. This prevents massive database querying libraries or template rendering scripts from leaking into your client-side JavaScript bundles, optimizing initial load times.
      
      2. Partial Prerendering (PPR):
      Partial Prerendering combines static layouts with dynamic client blocks. The shell of the page (like navigation and footer) is served immediately from the edge cache, while dynamic components (like user indicators or cart tables) hydrate asynchronously.
      
      3. Secure Server Actions:
      Server Actions allow you to mutate database records directly from your component files, removing the overhead of managing boilerplate API endpoints.
      
      Conclusion:
      Leveraging these features keeps client bundles tiny, resulting in flawless 100/100 Lighthouse audits and superior SEO indices.`,
      category: "Engineering",
      readTime: "6 min read",
      date: "June 20, 2026",
      views: "1.2k",
      likes: 142,
      author: {
        name: "David Miller",
        role: "Senior Staff Dev",
        avatar: "👨‍💻"
      },
      image: "🌐"
    },
    {
      id: "post-2",
      title: "How to Build Autonomous AI Coding Assistants",
      excerpt: "A guide to combining LLM APIs, LangChain schemas, and Vector databases to construct self-correcting prompt loops.",
      content: `AI-powered developer agents are moving from simple autocompletes to multi-step engineering assistants. This tutorial walks through constructing one from scratch:
      
      1. Vector Embeddings and RAG:
      Store your codebase documentation in Pinecone or Chroma. When the agent receives a prompt, retrieve relevant files to inject as context.
      
      2. Multi-Agent Workflows (LangGraph):
      Define specialized nodes (e.g. Code Writer, Code Reviewer, Linter, Tester) that communicate sequentially to resolve errors.
      
      3. Feedback and Execution Sandbox:
      Execute code inside sandboxed environments, capturing test results and terminal logs. Feed compilation errors back to the AI model to auto-correct syntax.
      
      Embrace these agentic patterns to build high-performance developer assistants.`,
      category: "AI",
      readTime: "8 min read",
      date: "June 18, 2026",
      views: "2.4k",
      likes: 310,
      author: {
        name: "Sarah Connor",
        role: "AI Architect",
        avatar: "👩‍💻"
      },
      image: "🤖"
    },
    {
      id: "post-3",
      title: "Designing Glassmorphic SaaS Interfaces in Tailwind CSS",
      excerpt: "Best practices for utilizing backdrop-filters, custom borders, and dynamic shadows to make dashboards look modern.",
      content: `Glassmorphism remains a top design trend for SaaS landing pages and telemetry dashboards. Here is how to write clean CSS variables in Tailwind to support it:
      
      1. Backdrop Filters:
      Apply backdrop-blur-md (12px to 16px blur) and translucent backgrounds (rgba white or slate) to allow page elements to bleed through softly.
      
      2. Glowing Borders:
      Use double borders or radial glowing absolute vectors to give card borders a neon gradient appearance without cluttering layout markup.
      
      3. Light & Dark Variables:
      Ensure your translucent colors swap variables cleanly. Dark mode glass panels look best with very dark slate backdrops (0.65 opacity) and subtle white borders (0.07 opacity).`,
      category: "Engineering",
      readTime: "4 min read",
      date: "June 15, 2026",
      views: "940",
      likes: 88,
      author: {
        name: "Elena Rostova",
        role: "Lead UI Designer",
        avatar: "👩‍💼"
      },
      image: "🎨"
    },
    {
      id: "post-4",
      title: "Five Habits for Excelling in Remote Engineering Teams",
      excerpt: "Communication practices and task tracking strategies that separate senior developers from juniors in async workspaces.",
      content: `Excelling as a remote software engineer requires shifts in communication and time management:
      
      1. Over-Communicate Context:
      Write descriptive commit messages, documentation logs, and pull request notes. This helps async team members review code without requiring synchronous meetings.
      
      2. Standardize Sprints:
      Use corporate task Kanban boards to log check-ins, attendance, and task status. This keeps managers updated on task delivery rates without polling.
      
      3. Allocate Dedicated Study Blocks:
      Log streak progress in LMS systems to keep your skills sharp in changing tech landscapes.`,
      category: "Corporate",
      readTime: "5 min read",
      date: "June 12, 2026",
      views: "720",
      likes: 64,
      author: {
        name: "Marcus Aurelius",
        role: "Dev Manager",
        avatar: "🏛️"
      },
      image: "💼"
    }
  ];

  // Filtering logic
  const filteredArticles = articles.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = 
      activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenArticle = (post: any) => {
    setSelectedArticle(post);
    addXp(40, `Read Article: ${post.title}`);
  };

  const handleLikeArticle = (postId: string) => {
    if (!likedArticles.includes(postId)) {
      setLikedArticles((prev) => [...prev, postId]);
      addXp(20, "Liked a blog publication");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[var(--card-border)] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
            SkillSphere Tech Blog
          </h1>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Tutorials, architecture articles, and corporate team-scaling guides published weekly.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search publications..."
            className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 pl-9 pr-4 py-2 text-xs focus:border-indigo-500 focus:outline-none dark:bg-slate-900/60 dark:text-white"
          />
        </div>
      </div>

      {/* Featured / Trending Hero Post */}
      {searchQuery === "" && activeCategory === "All" && articles.length > 0 && (
        <div 
          onClick={() => handleOpenArticle(articles[1])}
          className="glass-card rounded-2xl p-6 flex flex-col md:flex-row gap-6 cursor-pointer border border-indigo-500/10 hover:border-indigo-500/30"
        >
          <div className="flex h-24 w-full md:w-36 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 text-4xl text-white shadow-md shadow-indigo-500/10 shrink-0">
            {articles[1].image}
          </div>
          <div className="space-y-3 flex-1">
            <div className="flex items-center space-x-2">
              <span className="rounded bg-purple-500/15 border border-purple-500/25 px-2 py-0.5 text-[9px] font-black text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                Trending Post
              </span>
              <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {articles[1].readTime}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-slate-800 dark:text-white leading-snug">
              {articles[1].title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {articles[1].excerpt}
            </p>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2">
                <span className="text-base">{articles[1].author.avatar}</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{articles[1].author.name}</span>
              </div>
              <span className="text-xs font-black text-indigo-500 dark:text-indigo-400 flex items-center gap-0.5">
                Read Publication →
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <div className="flex border-b border-[var(--card-border)] pb-2 overflow-x-auto space-x-2">
        {["All", "Engineering", "AI", "Corporate"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeCategory === cat
                ? "bg-indigo-600 text-white"
                : "bg-[var(--card-bg)] text-slate-600 dark:text-slate-300 border border-[var(--card-border)] hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((post) => (
          <div 
            key={post.id}
            onClick={() => handleOpenArticle(post)}
            className="glass-card rounded-2xl p-5 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-2xl border border-indigo-500/20 shrink-0">
                  {post.image}
                </div>
                <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="text-sm font-bold text-slate-800 dark:text-white leading-snug hover:text-indigo-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </div>

            {/* Author / Stats */}
            <div className="mt-6 pt-4 border-t border-[var(--card-border)] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs">{post.author.avatar}</span>
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{post.author.name}</span>
              </div>
              <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold">
                <span className="flex items-center gap-0.5">
                  <Eye className="h-3 w-3" />
                  {post.views}
                </span>
                <span className="flex items-center gap-0.5">
                  <Heart className="h-3 w-3" />
                  {post.likes + (likedArticles.includes(post.id) ? 1 : 0)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Article reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-2xl rounded-2xl p-6 shadow-2xl space-y-5 overflow-y-auto max-h-[85vh] relative animate-float">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Article Header */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="rounded bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 text-[9px] font-bold text-indigo-500 uppercase tracking-wider">
                  {selectedArticle.category}
                </span>
                <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {selectedArticle.readTime}
                </span>
                <span className="text-[10px] text-slate-400 font-bold">• Published {selectedArticle.date}</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {selectedArticle.title}
              </h2>
              
              {/* Author */}
              <div className="flex items-center space-x-3 pt-1">
                <span className="text-2xl">{selectedArticle.author.avatar}</span>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white">{selectedArticle.author.name}</h4>
                  <p className="text-[10px] text-slate-400">{selectedArticle.author.role}</p>
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div className="border-t border-[var(--card-border)] pt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300 space-y-4 font-medium whitespace-pre-line">
              {selectedArticle.content}
            </div>

            {/* Modal Actions */}
            <div className="border-t border-[var(--card-border)] pt-4 flex justify-between items-center">
              <button
                onClick={() => handleLikeArticle(selectedArticle.id)}
                className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${
                  likedArticles.includes(selectedArticle.id)
                    ? "bg-red-500/10 border-red-500/20 text-red-500"
                    : "border-[var(--card-border)] bg-[var(--card-bg)] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Heart className={`h-4 w-4 ${likedArticles.includes(selectedArticle.id) ? "fill-red-500" : ""}`} />
                <span>Like publication ({selectedArticle.likes + (likedArticles.includes(selectedArticle.id) ? 1 : 0)})</span>
              </button>

              <button
                onClick={() => setSelectedArticle(null)}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500"
              >
                Close article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
