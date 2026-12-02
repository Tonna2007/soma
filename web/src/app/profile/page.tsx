// /profile — Profile & Settings (§6.3, §6.4).
//
// The five profile fields, username change (once per 30 days), programme /
// level change, password change, sign-out, and two-step account deletion.
// The username is the only name ever displayed; the real name and the
// email are private and shown only here, to the owner.
//
// Honest states, never a fake session:
// - No token stored → signed-out state: what the profile will hold, links
//   to sign in / sign up, and the note that progress lives on this device.
// - Token stored but the API answers 501 → "accounts are being wired up"
//   with a working sign-out (clears the local session).
// - Every change waits for the API to answer before it claims success.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { PROGRAMMES } from "@/lib/data";
import {
  ApiError,
  clearTokens,
  deleteMe,
  getMe,
  isSignedIn,
  signOut,
  updateMe,
  type AuthUser,
} from "@/lib/auth";

const LEVELS = [100, 200, 300, 400];
const USERNAME_RE = /^[a-zA-Z][a-zA-Z0-9_]{2,29}$/;
const USERNAME_COOLDOWN_DAYS = 30;

function xpLevel(xp: number): number {
  return Math.floor(Math.max(0, xp) / 200) + 1;
}

function xpToNext(xp: number): number {
  return 200 - (Math.max(0, xp) % 200);
}

/** Days left before the username can change again, 0 when it can change now. */
function usernameCooldownDaysLeft(changedAt: string | null): number {
  if (!changedAt) return 0;
  const changed = new Date(changedAt).getTime();
  if (Number.isNaN(changed)) return 0;
  const next = changed + USERNAME_COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
  const left = Math.ceil((next - Date.now()) / (24 * 60 * 60 * 1000));
  return left > 0 ? left : 0;
}

function programmeName(slug: string): string {
  return PROGRAMMES.find((p) => p.slug === slug)?.name ?? slug;
}

const inputClass = "mt-1 w-full rounded-xl border-2 border-soma-dark/30 bg-white px-3 py-2";
const labelClass = "text-sm font-bold text-soma-dark";

export default function ProfilePage() {
  const [status, setStatus] = useState<"loading" | "signed-out" | "not-wired" | "signed-in">("loading");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Edit forms
  const [newUsername, setNewUsername] = useState("");
  const [newProgramme, setNewProgramme] = useState("");
  const [newLevel, setNewLevel] = useState(200);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  // Deletion: two steps — arm, then confirm with password + typed username.
  const [deleteArmed, setDeleteArmed] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteUsername, setDeleteUsername] = useState("");
  const [deleted, setDeleted] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isSignedIn()) {
      setStatus("signed-out");
      return;
    }
    getMe()
      .then((me) => {
        setUser(me);
        setNewUsername(me.username);
        setNewProgramme(me.programmeSlug);
        setNewLevel(me.level);
        setStatus("signed-in");
      })
      .catch((err) => {
        if (err instanceof ApiError && (err.code === "not_wired" || err.code === "api_unreachable")) {
          setStatus("not-wired");
          setNotice(err.message);
        } else if (err instanceof ApiError && err.status === 401) {
          clearTokens();
          setStatus("signed-out");
        } else {
          setStatus("signed-out");
          setError("Could not load your profile — please sign in again.");
        }
      });
  }, []);

  async function doSignOut() {
    await signOut();
    setUser(null);
    setStatus("signed-out");
  }

  async function saveUsername(event: React.FormEvent) {
    event.preventDefault();
    if (!user || busy) return;
    if (!USERNAME_RE.test(newUsername.trim())) {
      setError("Username must be 3–30 characters, start with a letter, and use letters, numbers and underscore only.");
      return;
    }
    if (newUsername.trim() === user.username) return;
    setBusy(true);
    setError(null);
    try {
      const updated = await updateMe({ username: newUsername.trim() });
      setUser(updated);
      setNotice("Username changed. You can change it again in 30 days.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not change your username — please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function saveProgrammeLevel(event: React.FormEvent) {
    event.preventDefault();
    if (!user || busy) return;
    if (newProgramme === user.programmeSlug && newLevel === user.level) return;
    setBusy(true);
    setError(null);
    try {
      const updated = await updateMe({ programmeSlug: newProgramme, level: newLevel });
      setUser(updated);
      setNotice("Programme and level updated.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not update — please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function savePassword(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await updateMe({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setNotice("Password changed.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not change your password — please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete(event: React.FormEvent) {
    event.preventDefault();
    if (!user || busy) return;
    if (deleteUsername.trim() !== user.username) {
      setError("Type your username exactly as shown to confirm deletion.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await deleteMe(deletePassword, deleteUsername.trim());
      setUser(null);
      setDeleted(true);
      setStatus("signed-out");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not delete your account — please try again.");
    } finally {
      setBusy(false);
    }
  }

  const cooldownLeft = user ? usernameCooldownDaysLeft(user.usernameChangedAt) : 0;

  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Profile" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Profile &amp; settings</h1>

      {notice && (
        <p role="status" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-green bg-green-50 p-4 text-sm font-semibold text-soma-dark">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 max-w-xl rounded-2xl border-2 border-red-800 bg-red-50 p-4 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}

      {status === "loading" && (
        <p className="mt-4 max-w-xl text-sm text-stone-600">Loading your profile…</p>
      )}

      {status === "signed-out" && (
        <div>
          {deleted && (
            <div role="status" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-green bg-green-50 p-5 text-sm text-stone-700">
              <strong className="text-soma-dark">Your account has been deleted.</strong> Your
              profile, attempts, XP and Revenge lists are gone. Your email and
              username are held for 30 days, then freed for re-use.
            </div>
          )}
          <div role="status" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700">
            <strong className="text-soma-dark">You are not signed in.</strong> Sign in to see
            your profile — your XP, best scores and Revenge list follow you
            from phone to phone once you have an account. Until then your
            progress is saved on this device: see{" "}
            <Link href="/progress" className="font-semibold text-soma-green underline-offset-2 hover:underline">
              My progress
            </Link>
            .
            <span className="mt-3 flex flex-wrap gap-3">
              <Link href="/signin" className="rounded-full bg-soma-green px-5 py-2 font-bold text-white">
                Sign in
              </Link>
              <Link href="/signup" className="rounded-full border-2 border-soma-dark px-5 py-2 font-bold text-soma-dark">
                Create a free account
              </Link>
            </span>
          </div>

          <section aria-label="What your profile will hold" className="mt-6 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
            <h2 className="font-display text-xl font-bold text-soma-dark">What your profile holds</h2>
            <ul className="mt-3 space-y-3 text-sm text-stone-700">
              <li>
                <strong className="text-soma-dark">Username — your display name.</strong> The only
                name anyone ever sees. 3–30 characters, starts with a letter,
                letters, numbers and underscore only. Changeable once per 30 days.
              </li>
              <li>
                <strong className="text-soma-dark">Real name — private, never displayed.</strong>{" "}
                Collected for the account only. Never shown on Home, on a player
                card, on a result card, or in any share text.
              </li>
              <li>
                <strong className="text-soma-dark">Email (private — only you see this).</strong>{" "}
                Used for sign-in and password resets only.
              </li>
              <li>
                <strong className="text-soma-dark">Programme — Pharmacy (PharmD, KAAF)</strong> — and{" "}
                <strong className="text-soma-dark">Level</strong> (your academic level, 100 / 200 /
                300 / 400). Both changeable here when you move programme or move up.
                This is the academic level — not your XP level.
              </li>
              <li>
                <strong className="text-soma-dark">XP level</strong> — “Lv 3 · 140 / 200 XP”, computed
                from XP earned (200 XP = one level). Labelled as XP level, never
                confused with your academic Level.
              </li>
            </ul>
          </section>
        </div>
      )}

      {status === "not-wired" && (
        <div
          role="status"
          className="mt-4 max-w-xl rounded-2xl border-2 border-soma-gold bg-amber-50 p-5 text-sm text-stone-700"
        >
          <strong className="text-soma-dark">Accounts are being wired up.</strong>{" "}
          {notice} Your profile cannot be shown yet — nothing here has been
          changed or saved.
          <span className="mt-3 block">
            <button
              type="button"
              onClick={doSignOut}
              className="rounded-full border-2 border-soma-dark px-5 py-2 font-bold text-soma-dark"
            >
              Sign out
            </button>
          </span>
        </div>
      )}

      {status === "signed-in" && user && (
        <div>
          <section aria-label="Your profile" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
            <p className="font-display text-2xl font-bold text-soma-dark">{user.username}</p>
            <p className="mt-1 text-sm text-stone-600">
              Lv {xpLevel(user.xp)} · {user.xp} XP · {xpToNext(user.xp)} XP to the next level
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-soma-dark">Real name</dt>
                <dd className="text-stone-700">{user.name} <span className="text-xs text-stone-500">(private — never displayed)</span></dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-soma-dark">Email</dt>
                <dd className="text-stone-700">{user.email} <span className="text-xs text-stone-500">(private)</span></dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-soma-dark">Programme</dt>
                <dd className="text-stone-700">{programmeName(user.programmeSlug)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-bold text-soma-dark">Level</dt>
                <dd className="text-stone-700">Level {user.level} <span className="text-xs text-stone-500">(academic — not XP level)</span></dd>
              </div>
            </dl>
            <p className="mt-4">
              <Link href="/progress" className="font-semibold text-soma-green underline-offset-2 hover:underline">
                My progress →
              </Link>
            </p>
          </section>

          <section aria-label="Change username" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
            <h2 className="font-display text-xl font-bold text-soma-dark">Change username</h2>
            <p className="mt-1 text-sm text-stone-600">
              {cooldownLeft > 0
                ? `You can change your username again in ${cooldownLeft} day${cooldownLeft === 1 ? "" : "s"} — once per 30 days.`
                : "You can change your username once per 30 days."}
            </p>
            <form onSubmit={saveUsername} className="mt-3">
              <label htmlFor="profile-username" className={labelClass}>
                New username
              </label>
              <input
                id="profile-username"
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                disabled={cooldownLeft > 0}
                required
                minLength={3}
                maxLength={30}
                className={inputClass}
              />
              <button
                type="submit"
                disabled={busy || cooldownLeft > 0}
                className="mt-3 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
              >
                Change username
              </button>
            </form>
          </section>

          <section aria-label="Change programme and level" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
            <h2 className="font-display text-xl font-bold text-soma-dark">Programme &amp; level</h2>
            <p className="mt-1 text-sm text-stone-600">
              Change these when you move programme or move up a level. Soma
              then opens on your new courses.
            </p>
            <form onSubmit={saveProgrammeLevel} className="mt-3">
              <div>
                <label htmlFor="profile-programme" className={labelClass}>
                  Programme
                </label>
                <select
                  id="profile-programme"
                  value={newProgramme}
                  onChange={(e) => setNewProgramme(e.target.value)}
                  className={inputClass}
                >
                  {PROGRAMMES.filter((p) => p.isLive).map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name} ({p.degree}, {p.institution})
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-3">
                <label htmlFor="profile-level" className={labelClass}>
                  Level
                </label>
                <select
                  id="profile-level"
                  value={newLevel}
                  onChange={(e) => setNewLevel(Number(e.target.value))}
                  className={inputClass}
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      Level {l}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="mt-3 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
              >
                Save programme &amp; level
              </button>
            </form>
          </section>

          <section aria-label="Change password" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
            <h2 className="font-display text-xl font-bold text-soma-dark">Change password</h2>
            <form onSubmit={savePassword} className="mt-3">
              <div>
                <label htmlFor="profile-current-password" className={labelClass}>
                  Current password
                </label>
                <input
                  id="profile-current-password"
                  type="password"
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
              <div className="mt-3">
                <label htmlFor="profile-new-password" className={labelClass}>
                  New password
                </label>
                <input
                  id="profile-new-password"
                  type="password"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-stone-500">At least 8 characters.</p>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="mt-3 rounded-full bg-soma-green px-6 py-2.5 font-bold text-white disabled:opacity-50"
              >
                Change password
              </button>
            </form>
          </section>

          <section aria-label="Sign out" className="mt-4 max-w-xl rounded-2xl border-2 border-soma-dark bg-white p-5">
            <h2 className="font-display text-xl font-bold text-soma-dark">Sign out</h2>
            <p className="mt-1 text-sm text-stone-600">
              Your progress stays on your account — sign back in on any device
              to pick it up.
            </p>
            <button
              type="button"
              onClick={doSignOut}
              className="mt-3 rounded-full border-2 border-soma-dark px-6 py-2.5 font-bold text-soma-dark"
            >
              Sign out
            </button>
          </section>

          <section aria-label="Delete my account" className="mt-4 max-w-xl rounded-2xl border-2 border-red-800 bg-white p-5">
            <h2 className="font-display text-xl font-bold text-red-800">Delete my account</h2>
            <p className="mt-2 text-sm text-stone-700">
              Deletion is permanent. It deletes your profile, attempts, XP and
              Revenge lists. Anonymised error reports, if any, are kept — with
              no name or email attached. Your email and username are held for
              30 days, then freed for re-use.
            </p>
            {!deleteArmed ? (
              <button
                type="button"
                onClick={() => setDeleteArmed(true)}
                className="mt-3 rounded-full bg-red-800 px-6 py-2.5 font-bold text-white"
              >
                Delete my account…
              </button>
            ) : (
              <form onSubmit={confirmDelete} className="mt-3">
                <div>
                  <label htmlFor="profile-delete-password" className={labelClass}>
                    Your password
                  </label>
                  <input
                    id="profile-delete-password"
                    type="password"
                    autoComplete="current-password"
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
                <div className="mt-3">
                  <label htmlFor="profile-delete-username" className={labelClass}>
                    Type your username to confirm: {user.username}
                  </label>
                  <input
                    id="profile-delete-username"
                    type="text"
                    autoComplete="off"
                    value={deleteUsername}
                    onChange={(e) => setDeleteUsername(e.target.value)}
                    required
                    placeholder={user.username}
                    className={inputClass}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-full bg-red-800 px-6 py-2.5 font-bold text-white disabled:opacity-50"
                  >
                    {busy ? "Deleting…" : "Yes, delete my account"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteArmed(false);
                      setDeletePassword("");
                      setDeleteUsername("");
                    }}
                    className="rounded-full border-2 border-soma-dark px-6 py-2.5 font-bold text-soma-dark"
                  >
                    Keep my account
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
