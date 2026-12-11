import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth, homeFor } from "@/lib/auth";
import { Logo } from "./logo";

export function SiteHeader() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild variant="emphasis"><Link to={homeFor(user)}>My workspace</Link></Button>
          ) : (
            <>
              <Button asChild variant="ghost"><Link to="/login">Log In</Link></Button>
              <Button asChild variant="emphasis"><Link to="/join">Sign Up</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
