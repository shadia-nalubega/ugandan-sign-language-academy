import type { ReactNode } from "react";
import { Logo } from "./logo";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  leftImage,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  leftImage?: string;
}) {
  return (
    <div className="grid min-h-screen bg-hero lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand-gradient p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        {leftImage && (
          <>
            <img
              src={leftImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-purple-900/35 to-purple-800/10" />
          </>
        )}
        <div className="relative z-10 [&_*]:text-primary-foreground">
          <Logo />
        </div>
        <blockquote className="relative z-10 max-w-md text-2xl font-semibold leading-snug drop-shadow-md">
          “Learning to sign meant my son could finally tell me about his day. UGSL made it possible
          in weeks.”
          <footer className="mt-4 text-base font-normal opacity-90">
            — Esther A., parent, Gulu
          </footer>
        </blockquote>
        <p className="relative z-10 text-sm opacity-90">Learn to Sign. Connect Beyond Words.</p>
      </div>
      <main id="main" className="flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-elevated">
          <div className="mb-6 lg:hidden">
            <Logo />
          </div>
          <h1 className="text-2xl font-extrabold">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
