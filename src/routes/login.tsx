import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/components/site/auth-card";
import { Field } from "@/components/site/field";
import { authApi } from "@/lib/api/services";
import { USE_MOCK } from "@/lib/api/client";
import { useAuth, homeFor } from "@/lib/auth";
import loginPhoto from "@/assets/login-photo.png";

const schema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
});

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — UGSL" },
      { name: "description", content: "Log in to continue learning Ugandan Sign Language." },
      { property: "og:title", content: "Log in — UGSL" },
      { property: "og:description", content: "Log in to continue learning Ugandan Sign Language." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const onSubmit = handleSubmit(async ({ email, password }) => {
    try {
      const r = await authApi.login(email, password);
      setUser(r.user);
      navigate({ to: homeFor(r.user) });
    } catch (e) {
      toast.error((e as Error).message);
    }
  });
  return (
    <AuthCard
      leftImage={loginPhoto}
      title="Welcome back"
      subtitle="Log in to continue your signing journey."
      footer={
        <>
          New to UGSL?{" "}
          <Link to="/signup" className="text-purple-700 font-semibold">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          reg={register("email")}
          error={errors.email}
          className="rounded-full"
        />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          reg={register("password")}
          error={errors.password}
          className="rounded-full"
          toggle
        />
        <div className="text-right text-sm">
          <Link to="/forgot-password" className="text-purple-700 hover:text-purple-900">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="h-11 w-full rounded-full" disabled={isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
      {USE_MOCK && (
        <div className="mt-6 rounded-xl bg-purple-100 border-0 p-4 text-sm">
          <p className="font-semibold text-purple-900">Try a demo account</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["learner", "instructor", "admin"].map((r) => (
              <Button
                key={r}
                type="button"
                size="sm"
                variant="outline"
                className="capitalize rounded-full bg-white text-foreground hover:bg-purple-50"
                onClick={() => {
                  setValue("email", `${r}@ugsl.ug`);
                  setValue("password", "demo1234");
                  void onSubmit();
                }}
              >
                {r}
              </Button>
            ))}
          </div>
        </div>
      )}
    </AuthCard>
  );
}
