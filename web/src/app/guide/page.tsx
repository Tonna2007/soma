// /guide — renders the study guide for one course (or a course picker
// for the Mixed paper). The spec comes from RoundSetup on the Course page:
//   ?course=<slug|mixed>&p=<programme>&l=<level>&s=<semester>
// Every sentence in the guide is verified bank material; a course with
// no guide content shows an honest empty state.
import { Suspense } from "react";
import LoadingState from "@/components/LoadingState";
import GuidePageInner from "@/components/GuidePage";

export default function GuidePage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <GuidePageInner />
    </Suspense>
  );
}
