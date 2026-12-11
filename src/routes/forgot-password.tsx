import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/components/site/auth-card";
import { Field } from "@/components/site/field";
import { authApi } from "@/lib/api/services";

const schema = z.object({ email: z.string().trim().email("Enter a valid email") });

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your password — UGSL" },
      { name: "description", content: "Get a link to reset your UGSL password." },
      { property: "og:title", content: "Reset your password — UGSL" },
      { property: "og:description", content: "Get a link to reset your UGSL password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Forgot,
});

function Forgot() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  return (
    <AuthCard
      title="Reset your password"
      subtitle="We'll email you a secure reset link."
      footer={
        <Link to="/login" className="font-semibold text-primary">
          Back to log in
        </Link>
      }
    >
      {sent ? (
        <div role="status" className="rounded-xl bg-secondary p-5 text-center">
          <MailCheck className="mx-auto h-8 w-8 text-primary" />
          <p className="mt-2 font-semibold">Check your inbox</p>
          <p className="text-sm text-muted-foreground">
            If an account exists for that email, a reset link is on its way.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(async ({ email }) => {
            await authApi.forgotPassword(email);
            setSent(true);
          })}
          className="space-y-4"
          noValidate
        >
          <Field
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            reg={register("email")}
            error={errors.email}
          />
          <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
            Send reset link
          </Button>
        </form>
      )}
    </AuthCard>
  );
}
