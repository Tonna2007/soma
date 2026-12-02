// Share score dialog (§5.2) — copies ia-pratice's dialog with one change:
// there is NO "Your name" free-text field. The card carries the username
// only, and until accounts land (Phase 2) the card shows NO name at all.
"use client";

import { useRef, useState } from "react";
import { shareMessageDefault, shareText, whatsappShareUrl, type QuizMode } from "@/lib/quiz";
import { formatDate, formatDuration } from "@/lib/format";

type CardStyle = "modern" | "dark" | "fresh" | "pink";
type CardBackground = "forest" | "mint" | "navy" | "black";

const STYLES: Record<CardStyle, { label: string; bg: string; fg: string; accent: string }> = {
  modern: { label: "Modern", bg: "#FFFFFF", fg: "#0B3D26", accent: "#145C38" },
  dark: { label: "Dark", bg: "#0B3D26", fg: "#F6F1E7", accent: "#E3A857" },
  fresh: { label: "Fresh", bg: "#E6F2E6", fg: "#0B3D26", accent: "#145C38" },
  pink: { label: "Pink", bg: "#FCE7F3", fg: "#3B1020", accent: "#BE185D" },
};

const BACKGROUNDS: Record<CardBackground, { label: string; from: string; to: string }> = {
  forest: { label: "Green/Forest", from: "#145C38", to: "#0B3D26" },
  mint: { label: "Mint", from: "#D1E7DD", to: "#A7D8B9" },
  navy: { label: "Navy", from: "#1F3864", to: "#0F2440" },
  black: { label: "Black", from: "#222222", to: "#111111" },
};

interface ShareScoreDialogProps {
  courseName: string;
  mode: QuizMode;
  correct: number;
  total: number;
  timeSec: number;
  dateISO: string;
  isNewBest: boolean;
  onClose: () => void;
}

export default function ShareScoreDialog({
  courseName,
  mode,
  correct,
  total,
  timeSec,
  dateISO,
  isNewBest,
  onClose,
}: ShareScoreDialogProps) {
  const [style, setStyle] = useState<CardStyle>("modern");
  const [background, setBackground] = useState<CardBackground>("forest");
  const [message, setMessage] = useState(() => shareMessageDefault(courseName, correct, total, mode));
  const [copied, setCopied] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const modeName = mode === "study" ? "Study" : "Test";
  const copyText = shareText(courseName, correct, total, mode);
  const paceSec = total === 0 ? 0 : Math.round(timeSec / total);
  const palette = STYLES[style];
  const bg = BACKGROUNDS[background];

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }

  async function shareAnywhere() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ text: copyText, url: window.location.origin });
        return;
      } catch {
        // User cancelled — fall through to copy.
      }
    }
    await copy(copyText, "score");
  }

  function downloadCard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 0, 1350);
    grad.addColorStop(0, bg.from);
    grad.addColorStop(1, bg.to);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.fillStyle = palette.bg;
    ctx.beginPath();
    ctx.roundRect(70, 90, 940, 1170, 48);
    ctx.fill();
    ctx.fillStyle = palette.accent;
    ctx.font = "700 64px Georgia, serif";
    ctx.fillText("Soma", 130, 210);
    ctx.fillStyle = palette.fg;
    ctx.font = "400 34px system-ui, sans-serif";
    ctx.fillText("the sum of what campus knows", 130, 260);
    ctx.font = "700 44px system-ui, sans-serif";
    ctx.fillText(courseName, 130, 380);
    ctx.font = "400 34px system-ui, sans-serif";
    ctx.fillText(`${modeName} mode · ${formatDate(new Date(dateISO))}`, 130, 430);
    ctx.fillStyle = palette.accent;
    ctx.font = "700 260px Georgia, serif";
    ctx.fillText(`${percent}%`, 130, 700);
    ctx.fillStyle = palette.fg;
    ctx.font = "700 56px system-ui, sans-serif";
    ctx.fillText(`${correct}/${total} correct`, 130, 800);
    ctx.font = "400 36px system-ui, sans-serif";
    ctx.fillText(`Time ${formatDuration(timeSec)} · Pace ${paceSec} sec per question`, 130, 870);
    if (isNewBest) {
      ctx.fillStyle = "#E3A857";
      ctx.beginPath();
      ctx.roundRect(130, 930, 260, 70, 35);
      ctx.fill();
      ctx.fillStyle = "#0B3D26";
      ctx.font = "700 36px system-ui, sans-serif";
      ctx.fillText("★ NEW BEST", 155, 978);
    }
    ctx.fillStyle = palette.fg;
    ctx.font = "400 30px system-ui, sans-serif";
    ctx.fillText("Play on Soma.", 130, 1150);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `soma-result-${courseName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    a.click();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label="Share your score">
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl">
        <h2 className="font-display text-2xl font-bold text-soma-dark">🎉 Share your score</h2>

        {/* Preview card */}
        <div
          ref={cardRef}
          className="mt-4 rounded-2xl p-5"
          style={{ background: `linear-gradient(160deg, ${bg.from}, ${bg.to})` }}
        >
          <div className="rounded-2xl p-5" style={{ background: palette.bg, color: palette.fg }}>
            <p className="font-display text-xl font-bold" style={{ color: palette.accent }}>
              Soma
            </p>
            <p className="text-sm">Pharmacy · Level 200 — {courseName}</p>
            {isNewBest && (
              <span className="mt-2 inline-block rounded-full bg-[#E3A857] px-3 py-1 text-xs font-bold text-[#0B3D26]">
                ★ NEW BEST
              </span>
            )}
            <p className="mt-3 font-display text-5xl font-bold" style={{ color: palette.accent }}>
              {percent}%
            </p>
            <p className="font-bold">
              {correct}/{total} correct · {modeName} mode · {formatDate(new Date(dateISO))}
            </p>
            <p className="mt-1 text-sm">
              Time {formatDuration(timeSec)} · Pace {paceSec} sec per question
            </p>
          </div>
        </div>

        {/* Message (optional, editable) */}
        <label className="mt-4 block text-sm font-semibold text-soma-dark" htmlFor="share-message">
          Message (optional)
        </label>
        <textarea
          id="share-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-xl border-2 border-stone-300 px-3 py-2 text-sm text-soma-dark"
        />

        {/* Style + background */}
        <div className="mt-4">
          <p className="text-sm font-semibold text-soma-dark">Style</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {(Object.keys(STYLES) as CardStyle[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                aria-pressed={style === s}
                className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${
                  style === s ? "border-soma-dark bg-soma-green text-white" : "border-stone-300 text-stone-600"
                }`}
              >
                {STYLES[s].label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3">
          <p className="text-sm font-semibold text-soma-dark">Background</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {(Object.keys(BACKGROUNDS) as CardBackground[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBackground(b)}
                aria-pressed={background === b}
                className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${
                  background === b ? "border-soma-dark bg-soma-green text-white" : "border-stone-300 text-stone-600"
                }`}
              >
                {BACKGROUNDS[b].label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs text-stone-500">
          Your best score appears here after a round of 5+ questions. The card shows no name until
          accounts arrive — then it will show your username only, never your real name.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => copy(copyText, "score")} className="rounded-full bg-soma-green px-4 py-2 text-sm font-bold text-white">
            Copy score
          </button>
          <button type="button" onClick={downloadCard} className="rounded-full bg-soma-green px-4 py-2 text-sm font-bold text-white">
            Download card
          </button>
          <button type="button" onClick={() => copy(message, "message")} className="rounded-full border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark">
            Copy message
          </button>
          <a href={whatsappShareUrl(copyText)} target="_blank" rel="noreferrer" className="rounded-full border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark">
            WhatsApp
          </a>
          <button type="button" onClick={shareAnywhere} className="rounded-full border-2 border-soma-dark bg-white px-4 py-2 text-sm font-bold text-soma-dark">
            Share…
          </button>
          <button type="button" onClick={onClose} className="rounded-full border-2 border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-600">
            Close
          </button>
        </div>
        {copied && <p className="mt-2 text-sm font-semibold text-soma-green">Copied {copied} ✓</p>}
      </div>
    </div>
  );
}
