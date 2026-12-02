/**
 * The honest "accounts are being wired up" notice. Shown when the API
 * answers 501 not_wired (or is unreachable) while a page needs an account.
 * It never pretends an account was created, a sign-in worked, or anything
 * was saved.
 *
 * Identity verification is DORMANT per Tonna (2 Dec 2026): sign-up and
 * sign-in are email + password, straight in — no email confirmation, no
 * verification link, no OTP.
 */
export default function WiringNotice({ detail }: { detail?: string }) {
  return (
    <div
      role="status"
      className="rounded-2xl border-2 border-soma-gold bg-amber-50 p-5"
    >
      <h2 className="font-display text-lg font-bold text-soma-dark">
        Accounts are being wired up
      </h2>
      <p className="mt-1 text-sm text-stone-700">
        Sign-in and sign-up are built, but the API they call is not wired to
        a database yet — nothing you type anywhere on this page is sent or
        saved. Guest mode stays: browse every course and practise, and your
        progress is saved on this device.
      </p>
      {detail && <p className="mt-2 text-sm text-stone-700">{detail}</p>}
      <p className="mt-2 text-sm text-stone-700">
        When accounts land, sign-up and sign-in are email and password —
        straight in, with no email confirmation step.
      </p>
    </div>
  );
}
