"use client";

import React, { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "../lib/firebase";
import { Sparkles, Eye, EyeOff, Mail, Lock, User, RefreshCw, AlertCircle } from "lucide-react";

interface LoginScreenProps {
  onLoginSuccess: (user: any) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      if (isSignUp) {
        // Sign Up Validations
        if (!name.trim()) {
          throw new Error("Please enter your name");
        }
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match");
        }
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters long");
        }
        
        const user = await createUserWithEmailAndPassword(name, email, password);
        onLoginSuccess(user);
      } else {
        // Sign In
        const user = await signInWithEmailAndPassword(email, password);
        onLoginSuccess(user);
      }
    } catch (error: any) {
      console.error(error);
      if (error.message === "auth/email-already-in-use") {
        setErrorMsg("This email address is already in use by another account.");
      } else if (error.message === "auth/invalid-credential") {
        setErrorMsg("Invalid email or password. Please verify and try again.");
      } else {
        setErrorMsg(error.message || "An authentication error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleMockGoogleLogin = () => {
    setErrorMsg("Google Sign-In is configured for production environments. Please use Email/Password for the demo.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4 py-12 relative overflow-hidden transition-colors duration-300">
      {/* Dynamic Background Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-purple-500/10 blur-3xl animate-pulse-slow" />

      {/* Glassmorphic Form Card */}
      <div className="glass-panel w-full max-w-md rounded-3xl p-6 sm:p-8 space-y-6 relative z-10 shadow-2xl">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-blue-500 shadow-lg shadow-indigo-500/20">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h1 className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-2xl font-black tracking-tight text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-pink-400 mt-2">
            SkillSphere AI
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Unlock your tech career potential with AI-powered learning dashboards
          </p>
        </div>

        {/* Tab Swapping */}
        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-900/60 p-1 border border-[var(--card-border)]">
          <button
            onClick={() => {
              setIsSignUp(false);
              setErrorMsg("");
            }}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${
              !isSignUp
                ? "bg-indigo-600 text-white shadow"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => {
              setIsSignUp(true);
              setErrorMsg("");
            }}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${
              isSignUp
                ? "bg-indigo-600 text-white shadow"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error Notification Alert */}
        {errorMsg && (
          <div className="flex items-start gap-2.5 rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-xs text-red-600 dark:text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="font-semibold leading-relaxed">{errorMsg}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleAuthAction} className="space-y-4">
          {/* Full Name (Sign Up only) */}
          {isSignUp && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Johnson"
                  className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 pl-10 pr-4 py-3 text-xs focus:border-indigo-500 focus:outline-none dark:bg-slate-900/40 dark:text-white"
                  required
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@skillsphere.ai"
                className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 pl-10 pr-4 py-3 text-xs focus:border-indigo-500 focus:outline-none dark:bg-slate-900/40 dark:text-white"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 pl-10 pr-10 py-3 text-xs focus:border-indigo-500 focus:outline-none dark:bg-slate-900/40 dark:text-white"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password (Sign Up only) */}
          {isSignUp && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[var(--card-border)] bg-slate-50/50 pl-10 pr-4 py-3 text-xs focus:border-indigo-500 focus:outline-none dark:bg-slate-900/40 dark:text-white"
                  required
                />
              </div>
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-size-200 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-indigo-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:scale-100 cursor-pointer mt-6"
          >
            {loading ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <span>{isSignUp ? "Register Account" : "Access Platform"}</span>
            )}
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[var(--card-border)]"></div>
          <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-bold uppercase">Or Continue With</span>
          <div className="flex-grow border-t border-[var(--card-border)]"></div>
        </div>

        {/* Social Authentication */}
        <button
          onClick={handleMockGoogleLogin}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
        >
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
