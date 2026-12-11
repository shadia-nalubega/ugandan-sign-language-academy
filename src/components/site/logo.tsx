import { Link } from "@tanstack/react-router";
import mark from "@/assets/logo-mark.png";

export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 font-extrabold text-foreground"
      aria-label="UGSL home"
    >
      <img src={mark} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
      <span className="flex flex-col leading-none">
        <span className="text-lg tracking-tight">UGSL</span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Sign Language
        </span>
      </span>
    </Link>
  );
}
