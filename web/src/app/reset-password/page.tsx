// /reset-password — complete a password reset (§6.5).
//
// The token comes from the reset email as a ?token= query value. This page
// is a server component that wraps the form in Suspense (useSearchParams
// needs it), so the build stays static.
import { Suspense } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import ResetPasswordForm from "./ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <div>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Sign in", href: "/signin" }, { label: "Reset password" }]} />
      <h1 className="mt-4 font-display text-3xl font-bold text-soma-dark">Choose a new password</h1>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
