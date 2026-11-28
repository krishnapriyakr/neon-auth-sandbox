"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth";

export default function Home() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch the session from the Neon SDK
    authClient.getSession().then((result) => {
      if (result.data?.session && result.data?.user) {
        setSession(result.data);
      }
      setLoading(false);
    });
  }, []);

  const handleSignOut = async () => {
    await authClient.signOut();
    setSession(null);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  // --- LOGGED IN STATE ---
  if (session) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#f7f8fc] p-6 text-center">
        <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/80">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back!</h1>
          <p className="mt-2 text-slate-500">
            You are successfully logged in as <br />
            <span className="font-semibold text-slate-800">{session.user?.email}</span>
          </p>

          <div className="mt-8 space-y-3">
            <button
              onClick={handleSignOut}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-slate-800"
            >
              Sign Out
            </button>
          </div>
        </div>
      </main>
    );
  }

  // --- LOGGED OUT STATE (LANDING PAGE) ---
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <h1 className="text-4xl font-bold text-gray-900">Neon Auth Practice</h1>

      <p className="mt-3 max-w-sm text-gray-600">
        A simple Next.js  to test Neon Auth with Google sign-in.
      </p>

      <Link
        href="/sign-in"
        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Sign in 
      </Link>
    </main>
  );
}