import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/bankx/Shell";
import { AppProvider } from "@/components/bankx/app-context";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <AppProvider>
      <Shell>
        <Outlet />
      </Shell>
    </AppProvider>
  );
}
