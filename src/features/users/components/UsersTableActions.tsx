import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type UsersTableActionsProps = {
	user: { id: number; name: string };
};

export function UsersTableActions({ user }: UsersTableActionsProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon">
					<MoreHorizontal className="h-4 w-4" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuLabel>Actions</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => alert(`Edit ${user.name}`)}>
					Edit
				</DropdownMenuItem>
				<DropdownMenuItem onClick={() => alert(`View ${user.name}`)}>
					View
				</DropdownMenuItem>
				<DropdownMenuItem
					className="text-red-600"
					onClick={() => alert(`Delete ${user.name}`)}
				>
					Delete
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
