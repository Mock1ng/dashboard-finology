import { createFileRoute } from "@tanstack/react-router";
import { UsersTable } from "@/features/users";

export const Route = createFileRoute("/users")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<h2 className="mb-4 text-xl font-bold">Users</h2>
			<UsersTable />
		</div>
	);
}
