import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { UsersTableActions } from "./UsersTableActions";

type User = {
	id: number;
	name: string;
	email: string;
	phone: string;
	website: string;
	address: { city: string };
	company: { name: string };
};

type UsersTableRowProps = {
	user: User;
	selected: boolean;
	onToggle: () => void;
};

export function UsersTableRow({ user }: UsersTableRowProps) {
	return (
		<TableRow>
			<TableCell className="font-medium">{user.name}</TableCell>
			<TableCell>{user.email}</TableCell>
			<TableCell>
				<Badge variant="secondary">{user.address.city}</Badge>
			</TableCell>
			<TableCell>{user.company.name}</TableCell>
			<TableCell>{user.phone}</TableCell>
			<TableCell>
				<a
					href={`https://${user.website}`}
					target="_blank"
					rel="noreferrer"
					className="text-blue-600 hover:underline"
				>
					{user.website}
				</a>
			</TableCell>
			<TableCell className="text-right">
				<UsersTableActions user={user} />
			</TableCell>
		</TableRow>
	);
}
