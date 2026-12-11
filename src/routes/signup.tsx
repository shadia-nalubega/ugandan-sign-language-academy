import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/components/site/auth-card";
import { Field } from "@/components/site/field";
import { authApi } from "@/lib/api/services";
import loginPhoto from "@/assets/login-photo.png";

const schema = z
  .object({
    first_name: z.string().trim().min(1, "Required").max(60),
    last_name: z.string().trim().min(1, "Required").max(60),
    email: z.string().trim().email("Enter a valid email").max(255),
    password: z.string().min(8, "At least 8 characters").regex(/[0-9]/, "Include a number"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Passwords don't match" });

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create your account — UGSL" },
      { name: "description", content: "Start learning Ugandan Sign Language for free." },
      { property: "og:title", content: "Create your account — UGSL" },
      { property: "og:description", content: "Start learning Ugandan Sign Language for free." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Signup,
});

function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const onSubmit = handleSubmit(async ({ confirm: _c, ...data }) => {
    try {
      await authApi.register(data);
      toast.success("Check your email for a 6-digit code");
      navigate({ to: "/verify-email", search: { email: data.email } });
    } catch (e) {
      toast.error((e as Error).message);
    }
  });
  return (
    <AuthCard
      leftImage={loginPhoto}
      title="Create your free account"
      subtitle="Your first lesson takes five minutes."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Field
            id="first_name"
            label="First name"
            autoComplete="given-name"
            reg={register("first_name")}
            error={errors.first_name}
          />
          <Field
            id="last_name"
            label="Last name"
            autoComplete="family-name"
            reg={register("last_name")}
            error={errors.last_name}
          />
        </div>
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          reg={register("email")}
          error={errors.email}
        />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          reg={register("password")}
          error={errors.password}
          toggle
        />
        <Field
          id="confirm"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          reg={register("confirm")}
          error={errors.confirm}
          toggle
        />
        <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
