// /signin — Sign in (§6.1).
//
// Email + password, straight in. No OTP, no social sign-in, no
// verification step of any kind. The server wakes from sleep on first load
// and can take up to ~40 seconds (§9 #14): the notice below says so, the
// button stays disabled while the request is in flight, and a slow first
// call is retried once by the auth client — do not tap twice.
// Until the API is wired the page says plainly that accounts are being
// wired up; it never fakes a sign-in and never stores a session.
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { ApiError, signIn } from "@/lib/auth";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notWired, setNotWired] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    setNotWired(false);
    try {
      const user = await signIn(email.trim().toLowerCase(), password);
      router.push(user.programmeSlug ? `/programmes/${user.programmeSlug}` : "/programmes");
    } catch (err) {
      if (err instanceof ApiError && (err.code === "not_wired" || err.code === "api_unreachable")) {
        setNotWired(true);
        setError(err.message);
      } else if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Something went wrong — please try again.");
      }
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Sign in" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Sign in</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Email and password — that is all. No code, no confirmation step.
      </p>

      <div
        role="status"
        className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
      >
        <strong className="text-soma-dark">First load can take up to ~40 seconds.</strong> The
        server wakes from sleep, so please wait — do not tap twice. If it
        takes longer, try again once.
      </div>

      {notWired && (
        <div
          role="status"
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
        >
          <strong className="text-soma-dark">Accounts are being wired up.</strong>{" "}
          {error} Your progress is still saved on this device — see{" "}
          <Link href="/progress" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            My progress
          </Link>
          .
        </div>
      )}
      {!notWired && error && (
        <p role="alert" className="mt-4 max-w-xl rounded-2xl border-2 border-red-800 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
        <div>
          <label htmlFor="signin-email" className="text-sm font-bold text-soma-dark">
            Email
          </label>
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <div className="mt-3">
          <label htmlFor="signin-password" className="text-sm font-bold text-soma-dark">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="mt-4 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
        >
          {pending ? "Signing in — please wait…" : "Sign in"}
        </button>
        <p className="mt-3 text-sm">
          <Link href="/forgot-password" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Forgot your password?
          </Link>
        </p>
        <p className="mt-1 text-sm text-stone-600">
          No account yet?{" "}
          <Link href="/signup" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Create a free account
          </Link>
        </p>
      </form>
    </div>
  );
}
