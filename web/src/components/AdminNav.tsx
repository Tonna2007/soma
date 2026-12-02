import Link from "next/link";

/**
 * Content Manager navigation. /admin/* is not linked from any public page
 * (header or footer) — editors reach it directly, and it is gated behind
 * editor accounts once the API lands (§7 👑). Until then this banner says
 * so plainly: the pages work on clearly-labelled local draft state only.
 */
export default function AdminNav({ current }: { current: string }) {
  const links = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/courses", label: "Courses" },
    { href: "/admin/banks", label: "Question banks" },
    { href: "/admin/reports", label: "Error reports" },
    { href: "/admin/submissions", label: "Submissions" },
  ];
  return (
    <div>
      <div
        role="status"
        className="rounded-2xl border-2 border-soma-gold bg-amber-50 p-4 text-sm text-stone-700"
      >
        <strong className="text-soma-dark">Content Manager — draft state.</strong>{" "}
        Editor sign-in is not wired yet — these pages are open in this build
        and work on drafts saved on this device only. Nothing here publishes
        — publishing is a deliberate button that only exists once the API
        lands. Gate this behind editor accounts before launch.
      </div>
      <nav aria-label="Content Manager" className="mt-4 flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current === link.href ? "page" : undefined}
            className={
              current === link.href
                ? "rounded-full bg-soma-dark px-4 py-2 text-sm font-bold text-white"
                : "rounded-full border-2 border-soma-dark/30 bg-white px-4 py-2 text-sm font-bold text-soma-dark"
            }
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/"
          className="rounded-full border-2 border-soma-dark/30 bg-white px-4 py-2 text-sm font-bold text-soma-dark"
        >
          ← Back to Soma
        </Link>
      </nav>
    </div>
  );
}
