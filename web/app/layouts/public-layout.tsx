import { cn } from "@/lib/utils";
import { Outlet } from "react-router";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ErrorBoundary } from "@/components/error-boundary";
import Loading from "../pages/loading";

export const clientLoader = async () => {
  const theme = localStorage.getItem("theme") || "light";

  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme === "dark" ? "dark" : "light");

  return { theme: theme === "dark" ? "dark" : "light" };
};

export function HydrationFallback() {
  return <Loading />;
}

const PublicLayout = () => {
  const MAX_WIDTH = "max-w-[1800px]";
  return (
    <div className="h-full min-h-screen flex flex-col items-center">
      <Header maxWidth={MAX_WIDTH} />
      <main className={cn("p-4 h-full w-full flex-1", MAX_WIDTH)}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer maxWidth={MAX_WIDTH} />
    </div>
  );
};

export default PublicLayout;
