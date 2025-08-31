import { createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { AppLayout } from "@/components/layout/AppLayout";

export const Route = createRootRoute({
	component: () => (
		<div>
			<AppLayout />
			<TanStackRouterDevtools />
		</div>
	),
});
