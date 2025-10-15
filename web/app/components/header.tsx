import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router";

export const Header = ({ maxWidth }: { maxWidth: string }) => {
  const location = useLocation();

  const linkClass = (path: string) =>
    cn(
      "transition-colors hover:text-primary",
      location.pathname === path
        ? "text-primary font-semibold underline underline-offset-4"
        : "text-foreground"
    );

  return (
    <header className="w-full flex items-center justify-center bg-background border-b border-border sticky top-0 z-10">
      <div
        className={cn(
          "flex items-center justify-between px-4 py-4 w-full",
          maxWidth
        )}
      >
        <img
          src="/decision-ledger-icon.png"
          alt="Decision Ledger Icon"
          className="h-16"
        />
        <div className="flex items-center gap-4">
          <Link to="/" className={linkClass("/")}>
            Home
          </Link>
          <Link to="/uploads" className={linkClass("/uploads")}>
            Uploads
          </Link>
          <Link to="/metrics" className={linkClass("/metrics")}>
            Metrics
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
