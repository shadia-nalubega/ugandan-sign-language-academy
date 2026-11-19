import { Link } from "@tanstack/react-router";
import { Hand } from "lucide-react";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-extrabold text-foreground" aria-label="UGSL home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-soft">
        <Hand className="h-5 w-5" aria-hidden />
      </span>
      <span className="text-lg tracking-tight">UGSL</span>
    </Link>
  );
}
