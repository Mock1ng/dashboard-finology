import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
	return (
		<header className="flex h-14 items-center justify-between border-b bg-background px-4">
			<h1 className="text-lg font-semibold">Dashboard</h1>
			<div className="flex items-center gap-2">
				<Button variant="ghost" size="icon">
					<Bell className="h-5 w-5" />
				</Button>
				<div className="h-8 w-8 rounded-full bg-muted" />
			</div>
		</header>
	);
}
