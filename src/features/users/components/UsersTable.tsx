"use client";

import { useState } from "react";
import { useUsers } from "@/api/hooks";
import { ErrorState } from "@/components/error-state";
import { Card, CardContent } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { UsersTableHeader } from "./UsersTableHeader";
import { UsersTableRow } from "./UsersTableRow";

export function UsersTable() {
	const { data: users, isLoading, isError, refetch } = useUsers();
	const [filterCompany, setFilterCompany] = useState("all");
	const [filterCity, setFilterCity] = useState("all");
	const [searchName, setSearchName] = useState("");
	const [selected, setSelected] = useState<number[]>([]);

	const companies = Array.from(new Set(users?.map((u) => u.company.name)));
	const cities = Array.from(new Set(users?.map((u) => u.address.city)));

	let filteredUsers = users ?? [];
	if (filterCompany !== "all") {
		filteredUsers = filteredUsers.filter(
			(u) => u.company.name === filterCompany,
		);
	}
	if (filterCity !== "all") {
		filteredUsers = filteredUsers.filter((u) => u.address.city === filterCity);
	}
	if (searchName.trim()) {
		filteredUsers = filteredUsers.filter((u) =>
			u.name.toLowerCase().includes(searchName.toLowerCase()),
		);
	}

	const toggleSelect = (id: number) => {
		setSelected((prev) =>
			prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
		);
	};

	const resetFilters = () => {
		setFilterCompany("all");
		setFilterCity("all");
		setSearchName("");
	};

	if (isLoading)
		return <p className="text-muted-foreground">Loading users...</p>;

	if (isError) {
		return <ErrorState type="api" onRetry={refetch} />;
	}

	return (
		<Card>
			<CardContent className="p-4 space-y-4">
				<UsersTableHeader
					companies={companies}
					cities={cities}
					filterCompany={filterCompany}
					filterCity={filterCity}
					searchName={searchName}
					onCompanyChange={setFilterCompany}
					onCityChange={setFilterCity}
					onSearchChange={setSearchName}
					resetFilters={resetFilters}
				/>

				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Name</TableHead>
							<TableHead>Email</TableHead>
							<TableHead>City</TableHead>
							<TableHead>Company</TableHead>
							<TableHead>Phone</TableHead>
							<TableHead>Website</TableHead>
							<TableHead className="text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{!filteredUsers ||
							(filteredUsers.length === 0 && (
								<tr>
									<td colSpan={7} className="p-6">
										<ErrorState type="filter" />
									</td>
								</tr>
							))}
						{filteredUsers.map((u) => (
							<UsersTableRow
								key={u.id}
								user={u}
								selected={selected.includes(u.id)}
								onToggle={() => toggleSelect(u.id)}
							/>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
