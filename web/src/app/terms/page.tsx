import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

/**
 * Terms — plain language. Must exist before public sign-up opens.
 */
export default function TermsPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Terms</h1>
      <p className="mt-2 max-w-2xl text-lg text-stone-600">
        The short version, in plain words. By using Soma you agree to these
        terms.
      </p>

      <section aria-labelledby="use-heading" className="mt-8 max-w-2xl">
        <h2 id="use-heading" className="font-display text-2xl font-bold text-soma-dark">
          Using Soma
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
          <li>Soma is free at launch, for KAAF Pharmacy students.</li>
          <li>
            Soma is a practice tool for revision. It is not an official school
            product, and a Soma score is not a school grade — no result here
            counts toward any course.
          </li>
          <li>
            Questions and explanations are checked against verified course
            material, but Soma cannot guarantee every answer is free of error.
            Where what your course taught differs from a standard text,
            follow what your course taught — and report the question so it can
            be fixed.
          </li>
        </ul>
      </section>

      <section aria-labelledby="account-heading" className="mt-8 max-w-2xl">
        <h2 id="account-heading" className="font-display text-2xl font-bold text-soma-dark">
          Your account (when accounts open)
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
          <li>
            Sign-in is email and password only. You are responsible for
            keeping your password private — do not share your account.
          </li>
          <li>
            Your username is the only name shown to anyone. Choose one you are
            happy to have on a shared result card.
          </li>
          <li>
            You can change your username once every 30 days, and you can
            delete your account at any time from your Profile.
          </li>
        </ul>
      </section>

      <section aria-labelledby="content-heading" className="mt-8 max-w-2xl">
        <h2 id="content-heading" className="font-display text-2xl font-bold text-soma-dark">
          Content and fair use
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
          <li>
            Do not copy Soma&apos;s question banks wholesale or republish them
            elsewhere. Sharing your own result card is fine — that is what it
            is for.
          </li>
          <li>
            Material you submit for checking stays yours. It only becomes a
            question after routine checking, and only if it passes.
          </li>
          <li>
            Do not try to break Soma, scrape its banks, or game scores. An
            account used to do that can be closed.
          </li>
        </ul>
      </section>

      <section aria-labelledby="changes-heading" className="mt-8 max-w-2xl">
        <h2 id="changes-heading" className="font-display text-2xl font-bold text-soma-dark">
          Changes
        </h2>
        <p className="mt-2 text-stone-700">
          These terms can change as Soma grows. If they do, the change is
          stated here first. Continued use after a change means you accept the
          new terms. See also{" "}
          <Link href="/privacy" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Privacy
          </Link>{" "}
          for what Soma holds about you.
        </p>
      </section>
    </div>
  );
}
