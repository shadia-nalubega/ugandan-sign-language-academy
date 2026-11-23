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
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex" aria-label="Main">
          <Link to="/courses" className="hover:text-foreground">Courses</Link>
          <Link to="/" hash="paths" className="hover:text-foreground">Learning paths</Link>
          <Link to="/" hash="how" className="hover:text-foreground">How it works</Link>
          <Link to="/" hash="pricing" className="hover:text-foreground">Pricing</Link>
          <Link to="/" hash="faq" className="hover:text-foreground">FAQ</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild><Link to={homeFor(user)}>Go to my learning</Link></Button>
          ) : (
            <>
              <Button asChild variant="ghost"><Link to="/login">Log in</Link></Button>
              <Button asChild variant="emphasis"><Link to="/start">Start free</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
