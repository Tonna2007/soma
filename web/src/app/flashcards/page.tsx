// /flashcards — builds the deck from the URL spec and plays it.
// The spec comes from RoundSetup on the Course page:
//   ?course=<slug|mixed>&count=<n|all>&sq=1&courses=<csv for mixed>
//   &p=<programme>&l=<level>&s=<semester>
// Marks (Got it / Again) are saved on this device; they move to the
// account when sign-in arrives in Phase 2.
import { Suspense } from "react";
import LoadingState from "@/components/LoadingState";
import FlashcardsPageInner from "@/components/FlashcardsPage";

export default function FlashcardsPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <FlashcardsPageInner />
    </Suspense>
  );
}
