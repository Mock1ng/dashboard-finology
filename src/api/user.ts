import { apiFetch } from "./client";

export type User = {
	id: number;
	name: string;
	email: string;
	phone: string;
	website: string;
	company: { name: string };
	address: { city: string };
};

export const getUsers = () => apiFetch<User[]>("/users");
