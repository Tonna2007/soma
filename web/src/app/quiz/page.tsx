// /quiz — builds the round from the URL spec and plays it.
// The spec comes from RoundSetup on the Course page:
//   ?course=<slug|mixed>&mode=study|test&topics=<csv>&count=<n|all>
//   &sq=1&so=1&courses=<csv for mixed>&revenge=1
// The attempt is saved on this device (session storage) and the player
// navigates to /results/<attemptId>.
import { Suspense } from "react";
import LoadingState from "@/components/LoadingState";
import QuizPageInner from "@/components/QuizPage";

export default function QuizPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <QuizPageInner />
    </Suspense>
  );
}
