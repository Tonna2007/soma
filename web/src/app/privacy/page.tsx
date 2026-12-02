import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

/**
 * Privacy — plain language. Must exist before public sign-up opens.
 * The real name is never displayed — only the username is (§6.1).
 * Today there are no accounts, so nothing leaves the device at all.
 */
export default function PrivacyPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Privacy</h1>
      <p className="mt-2 max-w-2xl text-lg text-stone-600">
        Plain language, no legal fog. This page says what Soma holds about you,
        why, and how you get it deleted.
      </p>

      <section aria-labelledby="today-heading" className="mt-8 max-w-2xl">
        <h2 id="today-heading" className="font-display text-2xl font-bold text-soma-dark">
          Today — no accounts yet
        </h2>
        <p className="mt-2 text-stone-700">
          Soma has no accounts yet, so nothing about you leaves this device.
          Your best scores, your Revenge list and your flashcard marks are
          saved in your browser on this device only, and they are lost if you
          clear your browser data or change phones. When accounts arrive, you
          will be offered a one-time import of what is saved on your device —
          nothing is uploaded without you saying yes.
        </p>
      </section>

      <section aria-labelledby="holds-heading" className="mt-8 max-w-2xl">
        <h2 id="holds-heading" className="font-display text-2xl font-bold text-soma-dark">
          What an account holds (when accounts open)
        </h2>
        <p className="mt-2 text-stone-700">
          An account holds exactly five things you give us, plus your
          progress:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
          <li>
            <strong>Your name</strong> — collected at sign-up, and{" "}
            <strong>never displayed anywhere</strong>. Only your username is
            ever shown — on your player card, your progress and your result
            card.
          </li>
          <li>
            <strong>Your username</strong> — the only name shown on display.
            It must be unique, and you can change it once every 30 days.
          </li>
          <li>
            <strong>Your email</strong> — private. Used only to verify your
            account and to reset your password. It is never shown to other
            students.
          </li>
          <li>
            <strong>Your programme and level</strong> — so Soma opens on your
            courses.
          </li>
          <li>
            <strong>Your progress</strong> — XP, attempts, best scores, your
            Revenge list and your flashcard marks. This is what makes your
            practice follow you from phone to phone.
          </li>
        </ul>
        <p className="mt-3 text-stone-700">
          Your password is stored as a one-way hash, never as plain text —
          nobody at Soma can read it. Soma does not hold your phone number.
        </p>
      </section>

      <section aria-labelledby="why-heading" className="mt-8 max-w-2xl">
        <h2 id="why-heading" className="font-display text-2xl font-bold text-soma-dark">
          Why we hold it, and how long
        </h2>
        <p className="mt-2 text-stone-700">
          Only to run Soma: to sign you in, to save your progress, and to let
          you share a result card that carries your username. Nothing is sold,
          nothing is shared with advertisers, and no tracker identifies a
          student without their consent. Your account data is kept while your
          account is active. If you delete your account, your data is marked
          for deletion immediately and hard-deleted within 30 days.
        </p>
      </section>

      <section aria-labelledby="delete-heading" className="mt-8 max-w-2xl">
        <h2 id="delete-heading" className="font-display text-2xl font-bold text-soma-dark">
          How to have it deleted
        </h2>
        <p className="mt-2 text-stone-700">
          Once accounts open: go to your Profile, choose Delete account, and
          confirm with your password and your username. Until then, everything
          is on your own device — clearing this site&apos;s data in your
          browser removes it. If you ever need help with deletion, use the
          report route on the{" "}
          <Link href="/help" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Help
          </Link>{" "}
          page.
        </p>
      </section>

      <section aria-labelledby="changes-heading" className="mt-8 max-w-2xl">
        <h2 id="changes-heading" className="font-display text-2xl font-bold text-soma-dark">
          If this page changes
        </h2>
        <p className="mt-2 text-stone-700">
          If Soma starts holding anything new, this page is updated first and
          the change is stated here in plain words — never silently.
        </p>
      </section>
    </div>
  );
}
