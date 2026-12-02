// /forgot-password — ask for a password-reset email (§6.5).
//
// Password reset is the ONE auth flow that needs an email sender, and no
// email-sending code exists in this repo yet: the API answers with an
// honest "not wired yet" until the sender lands, and this page says so
// plainly. It never claims an email was sent before the API answers, and
// it never reveals whether an email address has an account (§7).
"use client";

import { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { ApiError, forgotPassword } from "@/lib/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notWired, setNotWired] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    setNotWired(false);
    try {
      await forgotPassword(email.trim().toLowerCase());
      setSent(true);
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
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Sign in", href: "/signin" }, { label: "Forgot password" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Forgot your password?</h1>
      <p className="mt-2 max-w-xl text-stone-600">
        Enter the email you signed up with. If it has an account, a reset link
        valid for 1 hour will be sent to it.
      </p>

      {notWired && (
        <div
          role="status"
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
        >
          <strong className="text-soma-dark">Password reset is not wired yet.</strong>{" "}
          {error} Reset emails need an email sender, which is not configured
          yet. No email has been sent.
        </div>
      )}
      {!notWired && error && (
        <p role="alert" className="mt-4 max-w-xl rounded-2xl border-2 border-red-800 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}
      {sent && (
        <div
          role="status"
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-green bg-green-50 p-5 text-sm text-stone-700"
        >
          <strong className="text-soma-dark">If that email has an account, a reset link is on its way.</strong>{" "}
          The link works once and expires in 1 hour. Check your inbox — and
          your spam folder.
        </div>
      )}

      <form onSubmit={submit} className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
        <div>
          <label htmlFor="forgot-email" className="text-sm font-bold text-soma-dark">
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="mt-4 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
        >
          {pending ? "Sending — please wait…" : "Send reset link"}
        </button>
        <p className="mt-3 text-sm text-stone-600">
          Remembered it?{" "}
          <Link href="/signin" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Back to sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
