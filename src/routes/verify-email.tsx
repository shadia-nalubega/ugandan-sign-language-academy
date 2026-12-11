import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { AuthCard } from "@/components/site/auth-card";
import { authApi } from "@/lib/api/services";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/verify-email")({
  validateSearch: (s: Record<string, unknown>) => ({
    email: typeof s["email"] === "string" ? s["email"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Verify your email — UGSL" },
      { name: "description", content: "Confirm your email address to start learning." },
      { property: "og:title", content: "Verify your email — UGSL" },
      { property: "og:description", content: "Confirm your email address to start learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Verify,
});

function Verify() {
  const { email } = Route.useSearch();
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    try {
      const r = await authApi.verifyEmail(email, code);
      setUser(r.user);
      toast.success("Email verified");
      navigate({ to: "/onboarding" });
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthCard
      title="Verify your email"
      subtitle={`Enter the 6-digit code we sent to ${email || "your email"}.`}
    >
      <div className="flex flex-col items-center gap-6">
        <InputOTP maxLength={6} value={code} onChange={setCode} aria-label="Verification code">
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <InputOTPSlot key={i} index={i} className="h-12 w-12 text-lg" />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <Button className="h-11 w-full" disabled={code.length < 6 || busy} onClick={submit}>
          Verify and continue
        </Button>
        <button
          type="button"
          className="text-sm text-primary"
          onClick={() => toast.success("A new code has been sent")}
        >
          Resend code
        </button>
      </div>
    </AuthCard>
  );
}
