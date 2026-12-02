"use client";

import { useEffect, useState } from "react";

/**
 * Offline state — a real banner, not a dead page. When the connection drops
 * it says plainly what needs a connection (sign-in, server-scored quizzes)
 * and what still works without one (flashcards and notes already loaded).
 * Hidden while online.
 */
export default function OfflineBanner() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOnline(navigator.onLine);
    const goOffline = () => setOnline(false);
    const goOnline = () => setOnline(true);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (online) return null;

  return (
    <div
      role="status"
      className="bg-soma-gold px-4 py-3 text-sm font-semibold text-soma-dark"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p>
          You&apos;re offline. Flashcards and notes you have already loaded
          still work. Sign-in and server-scored quizzes need a connection — a
          round started now will not be saved to your account.
        </p>
      </div>
    </div>
  );
}
