// /signup — Sign up (§6.1).
//
// Exactly five fields, in this order: Name → Programme → Level → Email →
// Username → Password. No phone number. After sign-up the student lands
// straight on their programme page — no email confirmation, no
// verification link, no "check your email" step anywhere (identity
// verification is dormant per Tonna, 2 Dec 2026). The username is the only
// name ever displayed; the real name is private and never shown.
// Until the API is wired the page says plainly that accounts are being
// wired up; it never fakes an account and never stores a session.
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import { PROGRAMMES } from "@/lib/data";
import { ApiError, signUp } from "@/lib/auth";

const LEVELS = [100, 200, 300, 400];

const USERNAME_RE = /^[a-zA-Z][a-zA-Z0-9_]{2,29}$/;

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [programmeSlug, setProgrammeSlug] = useState("pharmacy");
  const [level, setLevel] = useState(200);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notWired, setNotWired] = useState(false);

  const liveProgrammes = PROGRAMMES.filter((p) => p.isLive);

  function validate(): string | null {
    if (name.trim().length === 0) return "Please enter your name.";
    if (name.trim().length > 100) return "Your name is too long.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "That email address does not look right.";
    if (!USERNAME_RE.test(username.trim()))
      return "Username must be 3–30 characters, start with a letter, and use letters, numbers and underscore only.";
    if (password.length < 8) return "Password must be at least 8 characters.";
    if (!acceptedTerms) return "Please accept the Terms to create an account.";
    return null;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    const problem = validate();
    if (problem) {
      setError(problem);
      setNotWired(false);
      return;
    }
    setPending(true);
    setError(null);
    setNotWired(false);
    try {
      const user = await signUp({
        name: name.trim(),
        programmeSlug,
        level,
        email: email.trim().toLowerCase(),
        username: username.trim(),
        password,
      });
      router.push(`/programmes/${user.programmeSlug}`);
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
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Create account" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Create a free account</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Five fields, then straight in — no email confirmation step. Your
        username is the only name anyone ever sees; your real name is never
        displayed.
      </p>

      {notWired && (
        <div
          role="status"
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
        >
          <strong className="text-soma-dark">Accounts are being wired up.</strong>{" "}
          {error} Nothing you typed here has been sent or saved — guest mode
          stays until the API lands, and your progress is saved on this device.
        </div>
      )}
      {!notWired && error && (
        <p role="alert" className="mt-4 max-w-xl rounded-2xl border-2 border-red-800 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
        <div>
          <label htmlFor="signup-name" className="text-sm font-bold text-soma-dark">
            Name
          </label>
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            placeholder="Your real name — private, never displayed"
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <div className="mt-3">
          <label htmlFor="signup-programme" className="text-sm font-bold text-soma-dark">
            Programme
          </label>
          <select
            id="signup-programme"
            value={programmeSlug}
            onChange={(e) => setProgrammeSlug(e.target.value)}
            required
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          >
            {liveProgrammes.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} ({p.degree}, {p.institution})
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3">
          <label htmlFor="signup-level" className="text-sm font-bold text-soma-dark">
            Level
          </label>
          <select
            id="signup-level"
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            required
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          >
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                Level {l}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-stone-500">
            Your academic level — not your XP level.
          </p>
        </div>
        <div className="mt-3">
          <label htmlFor="signup-email" className="text-sm font-bold text-soma-dark">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
          <p className="mt-1 text-xs text-stone-500">
            Private — used to sign you in and to reset your password. Never shown to other students.
          </p>
        </div>
        <div className="mt-3">
          <label htmlFor="signup-username" className="text-sm font-bold text-soma-dark">
            Username
          </label>
          <input
            id="signup-username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={3}
            maxLength={30}
            placeholder="The name everyone sees"
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
          <p className="mt-1 text-xs text-stone-500">
            3–30 characters, starts with a letter, letters, numbers and underscore only. Changeable once per 30 days.
          </p>
        </div>
        <div className="mt-3">
          <label htmlFor="signup-password" className="text-sm font-bold text-soma-dark">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
          <p className="mt-1 text-xs text-stone-500">
            At least 8 characters. Stored as a one-way hash — nobody at Soma can read it.
          </p>
        </div>
        <label className="mt-4 flex items-start gap-2 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5"
          />
          <span>
            I accept the{" "}
            <Link href="/terms" className="font-semibold text-soma-green underline-offset-2 hover:underline">
              Terms
            </Link>{" "}
            and the{" "}
            <Link href="/privacy" className="font-semibold text-soma-green underline-offset-2 hover:underline">
              Privacy notice
            </Link>
            .
          </span>
        </label>
        <button
          type="submit"
          disabled={pending}
          className="mt-4 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
        >
          {pending ? "Creating your account — please wait…" : "Create my account"}
        </button>
        <p className="mt-3 text-sm text-stone-600">
          Already have an account?{" "}
          <Link href="/signin" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
