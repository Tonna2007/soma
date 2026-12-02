// /past-papers/<paperId> — one fixed paper, written then checked.
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import PaperPlayer from "@/components/PaperPlayer";
import { PAPERS, paperById } from "@/lib/papers";

type PaperPageProps = {
  params: Promise<{ paperId: string }>;
};

export const dynamicParams = false;

export default async function PaperPage({ params }: PaperPageProps) {
  const { paperId } = await params;
  const paper = paperById(paperId);
  if (!paper) notFound();

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Past papers", href: "/past-papers" },
          { label: `${paper.courseName} · ${paper.title}` },
        ]}
      />
      <PaperPlayer paper={paper} />
    </div>
  );
}

/** Every paper URL the app can render. */
export function generateStaticParams() {
  return PAPERS.map((paper) => ({ paperId: paper.id }));
}
