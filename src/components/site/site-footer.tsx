import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Making Ugandan Sign Language accessible to everyone — built with the Deaf community.
          </p>
        </div>
        {[
          [
            "Learn",
            [
              ["Courses", "/courses"],
              ["Practice", "/practice"],
              ["Dashboard", "/dashboard"],
            ],
          ],
          [
            "For teams",
            [
              ["Instructors", "/instructor"],
              ["Institutions", "/signup"],
              ["Admin", "/admin"],
            ],
          ],
          [
            "Account",
            [
              ["Log in", "/login"],
              ["Create account", "/signup"],
              ["Reset password", "/forgot-password"],
            ],
          ],
        ].map(([title, links]) => (
          <div key={title as string}>
            <h3 className="mb-3 text-sm font-semibold">{title as string}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {(links as string[][]).map(([l, h]) => (
                <li key={l}>
                  <Link to={h as "/"} className="hover:text-foreground">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © 2026 UGSL — Ugandan Sign Language Learning Platform. Kampala, Uganda.
      </p>
    </footer>
  );
}
