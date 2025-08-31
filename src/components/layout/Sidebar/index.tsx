import { Link } from "@tanstack/react-router";
import { ChevronLeft, Home, Info, Menu, Users } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Sidebar() {
	const [collapsed, setCollapsed] = React.useState(false);

	return (
		<aside
			className={cn(
				"sticky top-0 flex h-screen flex-col border-r bg-card shadow-sm transition-all duration-300",
				collapsed ? "w-16" : "w-64",
			)}
		>
			{/* Header */}
			<div className="flex items-center justify-between px-4 py-3 border-b">
				{!collapsed && <span className="font-bold text-lg">MyApp</span>}
				<Button
					variant="ghost"
					size="icon"
					className="h-8 w-8"
					onClick={() => setCollapsed(!collapsed)}
				>
					{collapsed ? (
						<Menu className="h-5 w-5" />
					) : (
						<ChevronLeft className="h-5 w-5" />
					)}
				</Button>
			</div>

			{/* Navigation */}
			<nav className="flex flex-1 flex-col gap-1 p-2">
				<SidebarLink
					to="/"
					icon={<Home className="h-4 w-4" />}
					label="Home"
					collapsed={collapsed}
				/>
				<SidebarLink
					to="/users"
					icon={<Users className="h-4 w-4" />}
					label="Users"
					collapsed={collapsed}
				/>
				<SidebarLink
					to="/about"
					icon={<Info className="h-4 w-4" />}
					label="About"
					collapsed={collapsed}
				/>
			</nav>
		</aside>
	);
}

function SidebarLink({
	to,
	icon,
	label,
	collapsed,
}: {
	to: string;
	icon: React.ReactNode;
	label: string;
	collapsed: boolean;
}) {
	return (
		<Link
			to={to}
			className={cn(
				"flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-all",
				collapsed && "justify-center gap-0",
			)}
		>
			{icon}
			{!collapsed && <span>{label}</span>}
		</Link>
	);
}
