// ResetPasswordForm — the client half of /reset-password (§6.5).
//
// Reads ?token= from the URL, takes a new password, calls the API. The
// token is single-use and expires after 1 hour. Until the email sender
// lands the API answers "not wired yet" and the form says so plainly —
// it never claims a password was changed before the API answers.
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ApiError, resetPassword } from "@/lib/auth";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notWired, setNotWired] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirm) {
      setError("The two passwords do not match.");
      return;
    }
    setPending(true);
    setError(null);
    setNotWired(false);
    try {
      await resetPassword(token, newPassword);
      router.push("/signin");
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

  if (!token) {
    return (
      <div
        role="status"
        className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
      >
        <strong className="text-soma-dark">This reset link is missing its token.</strong>{" "}
        Open the link from your reset email again, or{" "}
        <Link href="/forgot-password" className="font-semibold text-soma-green underline-offset-2 hover:underline">
          ask for a new one
        </Link>
        .
      </div>
    );
  }

  return (
    <div>
      <p className="mt-2 max-w-xl text-sm text-stone-600">
        Your new password must be at least 8 characters. The link works once
        and expires 1 hour after it was sent.
      </p>
      {notWired && (
        <div
          role="status"
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
        >
          <strong className="text-soma-dark">Password reset is not wired yet.</strong>{" "}
          {error} Your password has not been changed.
        </div>
      )}
      {!notWired && error && (
        <p role="alert" className="mt-4 max-w-xl rounded-2xl border-2 border-red-800 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}
      <form onSubmit={submit} className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
        <div>
          <label htmlFor="reset-new-password" className="text-sm font-bold text-soma-dark">
            New password
          </label>
          <input
            id="reset-new-password"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={8}
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <div className="mt-3">
          <label htmlFor="reset-confirm-password" className="text-sm font-bold text-soma-dark">
            Type it again
          </label>
          <input
            id="reset-confirm-password"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            minLength={8}
            className="mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="mt-4 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
        >
          {pending ? "Changing password — please wait…" : "Change my password"}
        </button>
      </form>
    </div>
  );
}
