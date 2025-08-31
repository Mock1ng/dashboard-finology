"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

type UsersTableHeaderProps = {
	companies: string[];
	cities: string[];
	filterCompany: string;
	filterCity: string;
	searchName: string;
	onCompanyChange: (value: string) => void;
	onCityChange: (value: string) => void;
	onSearchChange: (value: string) => void;
	resetFilters: () => void;
};

export function UsersTableHeader({
	companies,
	cities,
	filterCompany,
	filterCity,
	searchName,
	onCompanyChange,
	onCityChange,
	onSearchChange,
	resetFilters,
}: UsersTableHeaderProps) {
	return (
		<div className="flex flex-col md:flex-row md:items-center md:justify-end gap-4">
			<div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
				<Select onValueChange={onCompanyChange} defaultValue={filterCompany}>
					<SelectTrigger className="w-full md:w-[200px]">
						<SelectValue placeholder="Filter by company" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All Companies</SelectItem>
						{companies.map((c) => (
							<SelectItem key={c} value={c}>
								{c}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Select onValueChange={onCityChange} defaultValue={filterCity}>
					<SelectTrigger className="w-full md:w-[200px]">
						<SelectValue placeholder="Filter by city" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All Cities</SelectItem>
						{cities.map((city) => (
							<SelectItem key={city} value={city}>
								{city}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<div className="relative w-full md:w-[240px]">
					<Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
					<Input
						type="text"
						placeholder="Search by name..."
						value={searchName}
						onChange={(e) => onSearchChange(e.target.value)}
						className="pl-8"
					/>
				</div>

				<Button variant="outline" onClick={resetFilters}>
					Reset Filters
				</Button>
			</div>
		</div>
	);
}
