import { Outlet } from "@tanstack/react-router";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

export function AppLayout() {
	return (
		<div className="flex min-h-screen w-full bg-background text-foreground">
			<Sidebar />

			<div className="flex flex-1 flex-col">
				<Navbar />
				<main className="flex-1 p-6">
					<Outlet />
				</main>
			</div>
		</div>
	);
}
