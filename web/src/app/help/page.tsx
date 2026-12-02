import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReportForm from "@/components/ReportForm";

/**
 * Help — how each mode works, what XP and levels mean, what to do when
 * sign-in fails or a reset email does not arrive, and how to report a wrong
 * question. Honest about what exists today: accounts arrive in Phase 2.
 */
export default function HelpPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Help" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Help</h1>
      <p className="mt-2 max-w-2xl text-lg text-stone-600">
        How Soma works, in plain words — and what to do when something goes
        wrong.
      </p>

      <section aria-labelledby="modes-heading" className="mt-8 max-w-2xl">
        <h2 id="modes-heading" className="font-display text-2xl font-bold text-soma-dark">
          How each mode works
        </h2>
        <ul className="mt-2 list-disc space-y-3 pl-5 text-stone-700">
          <li>
            <strong>Study</strong> — answer at your own pace. The explanation
            opens after every question, so a wrong answer teaches you straight
            away.
          </li>
          <li>
            <strong>Test</strong> — no feedback until the end. Answer the full
            paper, then get your score and review. Nothing is revealed while
            you are still answering.
          </li>
          <li>
            <strong>Flashcards</strong> — read the prompt, answer in your head,
            flip the card, then mark it &ldquo;Got it&rdquo; or &ldquo;Again&rdquo;.
            Cards marked Again come back round.
          </li>
          <li>
            <strong>Study guide</strong> — every topic written up as key ideas,
            mix-ups and numbers. Read all at once or one topic at a time.
          </li>
          <li>
            <strong>Past papers</strong> — the real papers you sat, kept apart
            from the practice bank. Section A is checked for you; written
            answers are compared against the model answers.
          </li>
        </ul>
        <p className="mt-3 text-stone-700">
          Scoring is the same everywhere: +1 point for each correct answer, 0
          for a wrong answer, no negative marking. There are no lives and no
          countdown timer — the pace guide (1 minute per question) is a guide,
          not a limit.
        </p>
      </section>

      <section aria-labelledby="xp-heading" className="mt-8 max-w-2xl">
        <h2 id="xp-heading" className="font-display text-2xl font-bold text-soma-dark">
          What XP and levels mean
        </h2>
        <p className="mt-2 text-stone-700">
          Each correct answer earns XP once accounts land. 200 XP makes one XP
          level — so 200 XP is level 2, 400 XP is level 3, and so on. Your XP
          level is a record of how much you have practised, not a grade, and
          it never ends a round or costs you a question. Best scores are saved
          only after rounds of 5 or more questions. Today, without an account,
          your best scores and your Revenge list live on this device only —
          they move to your account when accounts arrive in Phase 2.
        </p>
      </section>

      <section aria-labelledby="signin-heading" className="mt-8 max-w-2xl">
        <h2 id="signin-heading" className="font-display text-2xl font-bold text-soma-dark">
          Sign-in problems
        </h2>
        <p className="mt-2 text-stone-700">
          Sign-in is email and password only — straight in, with no email
          confirmation step and no codes by text message, ever. If sign-in
          fails or a reset email does not arrive:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
          <li>Check the spelling of your email address, then try again once.</li>
          <li>
            Check your spam or junk folder — reset emails sometimes land there.
            (There are no verification emails: Soma never sends one.)
          </li>
          <li>
            Wait a few minutes and ask for a new reset link — only one reset
            link can be sent every 5 minutes, and a used link stops working.
          </li>
          <li>
            If the first load takes a while, wait — the server can take up to
            about 40 seconds to wake up the first time. Do not tap twice.
          </li>
          <li>
            If it still fails, report it with the form below and say exactly
            what you saw on screen.
          </li>
        </ul>
      </section>

      <section aria-labelledby="offline-heading" className="mt-8 max-w-2xl">
        <h2 id="offline-heading" className="font-display text-2xl font-bold text-soma-dark">
          When you are offline
        </h2>
        <p className="mt-2 text-stone-700">
          Soma tells you plainly when you lose connection (a banner appears at
          the top of the page). Flashcards and notes you have already loaded
          keep working offline. Sign-in and server-scored quizzes need a
          connection — a round you start offline is not saved to your account.
        </p>
      </section>

      <section aria-labelledby="report-heading" className="mt-8 max-w-2xl">
        <h2 id="report-heading" className="font-display text-2xl font-bold text-soma-dark">
          Report a wrong question
        </h2>
        <p className="mt-2 text-stone-700">
          Found a question with a wrong answer or a wrong explanation? Tell us
          — every report goes to a human on the Content Manager for review.
          Until the backend lands in Phase 2, your report is saved on this
          device and queued; it is sent for review when accounts and the
          backend arrive. Nothing you report is lost.
        </p>
        <ReportForm />
      </section>

      <section aria-labelledby="more-heading" className="mt-8 max-w-2xl">
        <h2 id="more-heading" className="font-display text-2xl font-bold text-soma-dark">
          More
        </h2>
        <p className="mt-2 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/about" className="text-soma-green underline-offset-2 hover:underline">
            About Soma →
          </Link>
          <Link href="/privacy" className="text-soma-green underline-offset-2 hover:underline">
            Privacy →
          </Link>
          <Link href="/terms" className="text-soma-green underline-offset-2 hover:underline">
            Terms →
          </Link>
          <Link href="/search" className="text-soma-green underline-offset-2 hover:underline">
            Search →
          </Link>
        </p>
      </section>
    </div>
  );
}
