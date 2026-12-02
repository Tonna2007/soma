import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

/**
 * About — what Soma is, who it is for, how accuracy is checked.
 * Plain course names only; no source material named (A5).
 */
export default function AboutPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">About Soma</h1>
      <p className="mt-2 max-w-2xl text-lg text-stone-600">
        Soma is the sum of what campus knows — exam practice built for students
        of the KAAF PharmD programme, free at launch.
      </p>

      <section aria-labelledby="what-heading" className="mt-8 max-w-2xl">
        <h2 id="what-heading" className="font-display text-2xl font-bold text-soma-dark">
          What Soma is
        </h2>
        <p className="mt-2 text-stone-700">
          Soma turns your course banks into practice: pick a programme, a
          level, a semester and a course, then work through real questions in
          Study mode, Test mode, Flashcards or the Study guide — plus the real
          past papers, kept apart from the practice bank. Your best scores and
          your Revenge list (the questions you missed) are kept so you can see
          exactly what to revise next.
        </p>
        <p className="mt-3 text-stone-700">
          Soma is a student-made practice resource. It is not an official
          school product, and it is not affiliated with or endorsed by KAAF
          University College.
        </p>
      </section>

      <section aria-labelledby="who-heading" className="mt-8 max-w-2xl">
        <h2 id="who-heading" className="font-display text-2xl font-bold text-soma-dark">
          Who it is for
        </h2>
        <p className="mt-2 text-stone-700">
          Pharmacy students at KAAF, starting with Level 200 Semester 1. The
          structure is built to grow — more semesters, more courses, more
          programmes — as verified content is ready. Nothing is listed until
          its content is real.
        </p>
      </section>

      <section aria-labelledby="accuracy-heading" className="mt-8 max-w-2xl">
        <h2 id="accuracy-heading" className="font-display text-2xl font-bold text-soma-dark">
          How accuracy is checked
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-stone-700">
          <li>
            Every question and explanation comes from verified course material.
            If a question has no verified explanation, it shows the correct
            answer without an invented one.
          </li>
          <li>
            Counts are real: the number on a course card is the number of
            questions actually in that course&apos;s bank.
          </li>
          <li>
            Students can report a wrong question from any quiz — every report
            goes to a human on the Content Manager for review. See{" "}
            <Link href="/help" className="font-semibold text-soma-green underline-offset-2 hover:underline">
              Help
            </Link>{" "}
            for how to report one.
          </li>
          <li>
            Students can also submit requests and drop their own material for
            routine checking before it ever becomes a question. Unchecked
            material never becomes questions.
          </li>
        </ul>
      </section>

      <section aria-labelledby="free-heading" className="mt-8 max-w-2xl">
        <h2 id="free-heading" className="font-display text-2xl font-bold text-soma-dark">
          Free at launch
        </h2>
        <p className="mt-2 text-stone-700">
          Soma is free at launch — no paid tier, no submission limits, no
          locked content. Accounts (email and password only) arrive in Phase 2
          so your XP, best scores and Revenge list follow you from phone to
          phone. Your username is the only name ever shown — your real name is
          never displayed. See{" "}
          <Link href="/privacy" className="font-semibold text-soma-green underline-offset-2 hover:underline">
            Privacy
          </Link>{" "}
          for exactly what an account holds.
        </p>
        <p className="mt-4">
          <Link
            href="/programmes"
            className="inline-block rounded-full bg-soma-green px-6 py-3 font-bold text-white"
          >
            Start practising →
          </Link>
        </p>
      </section>
    </div>
  );
}
