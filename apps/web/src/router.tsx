import { useQuery } from "@tanstack/react-query";
import { createRootRoute, createRoute, createRouter, Outlet } from "@tanstack/react-router";

function Home() {
  const health = useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const response = await fetch("/api/health");
      if (!response.ok) {
        throw new Error("Health check failed");
      }
      const result: { status: string } = await response.json();
      return result;
    },
    retry: false,
  });

  return (
    <main>
      <h1>Calendar</h1>
      <p role="status">
        {health.isPending
          ? "Checking API"
          : health.isError
            ? "API unavailable"
            : `API: ${health.data.status}`}
      </p>
    </main>
  );
}

const rootRoute = createRootRoute({ component: Outlet });
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: Home });

export const router = createRouter({ routeTree: rootRoute.addChildren([indexRoute]) });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
