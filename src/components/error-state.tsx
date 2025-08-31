import { RefreshCw, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
	type: "filter" | "api";
	title?: string;
	message?: string;
	onRetry?: () => void;
}

export function ErrorState({ type, title, message, onRetry }: ErrorStateProps) {
	return (
		<div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
			{/* Icon */}
			<div className="p-6 bg-muted rounded-full">
				{type === "api" ? (
					<RefreshCw className="w-12 h-12 text-muted-foreground" />
				) : (
					<SearchX className="w-12 h-12 text-muted-foreground" />
				)}
			</div>

			<h2 className="text-xl font-semibold">
				{title || (type === "api" ? "Connection error" : "No results found")}
			</h2>

			<p className="text-muted-foreground max-w-md">
				{message ||
					(type === "api"
						? "We couldn’t load the data. Please try again."
						: "We couldn’t find any matches for your filters.")}
			</p>

			{type === "api" && onRetry && (
				<Button onClick={onRetry} className="mt-2">
					Refresh this page
				</Button>
			)}
		</div>
	);
}
