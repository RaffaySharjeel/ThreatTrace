"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter both email address and password.");
      return;
    }

    setSubmitting(true);

    // UI flow transition until backend authentication is wired up
    setTimeout(() => {
      setSubmitting(false);
      router.push("/dashboard");
    }, 300);
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex flex-col justify-between px-4 py-8">
      {/* Top Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <ShieldCheck size={22} className="text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-wide">
              Threat<span className="text-blue-400">Trace</span>
            </span>
            <p className="text-[9px] tracking-[2px] text-slate-500">
              THREAT INTELLIGENCE
            </p>
          </div>
        </Link>

        <Link
          href="/dashboard"
          className="text-xs sm:text-sm text-slate-400 hover:text-white transition"
        >
          Back to Workspace →
        </Link>
      </div>

      {/* Login Card */}
      <div className="max-w-md w-full mx-auto my-8">
        <div className="surface rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8 shadow-2xl">
          <div className="mb-6">
            <p className="text-xs font-medium tracking-wider uppercase text-blue-400 mb-2">
              Analyst & Admin Portal
            </p>
            <h1 className="text-2xl font-bold text-white">Sign in to ThreatTrace</h1>
            <p className="text-sm text-slate-400 mt-1.5">
              Access threat intelligence, security incidents, and investigations.
            </p>
          </div>

          {error && (
            <div className="mb-5 flex items-center gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-red-400">
              <AlertCircle size={17} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="analyst@threattrace.io"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.rememberMe}
                  onChange={(e) =>
                    setForm({ ...form, rememberMe: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-blue-600"
                />
                <span>Keep me signed in</span>
              </label>

              <span className="text-slate-500">Role-based access</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-60 px-4 py-2.5 text-sm font-medium text-white transition"
            >
              <span>{submitting ? "Signing in..." : "Sign In"}</span>
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-800 text-center text-xs sm:text-sm text-slate-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-blue-400 hover:text-blue-300 font-medium"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="max-w-6xl w-full mx-auto text-center text-xs text-slate-500">
        ThreatTrace Security Operations & Incident Response UI
      </div>
    </div>
  );
}