"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-beige-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex flex-col items-center text-center">
          <BrandMark />
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-beige-100 bg-ivory-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-800">
            <ShieldCheck className="h-3.5 w-3.5 text-rose-600" />
            <span>Private Admin Portal</span>
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-xs text-charcoal-800/70">
            Authorized MYRA Educational Services personnel only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal-800/75"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@myraeducationalservices.local"
              className="mt-1.5 w-full rounded-xl border border-beige-100 bg-ivory-50 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal-800/75"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-beige-100 bg-ivory-50 py-2.5 pr-11 pl-4 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-charcoal-800/60 hover:text-charcoal-900"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="font-nav mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-rose-600 disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{loading ? "Signing In..." : "Sign In Securely"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
