import { Skeleton } from "#/components/ui/skeleton";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "UI/Skeleton",
	component: Skeleton,
	args: { className: "h-5 w-64" },
});

export const Text = meta.story();
export const Avatar = meta.story({
	args: { className: "size-10 rounded-full" },
});
export const ArticleRow = meta.story({
	render: () => (
		<div className="flex w-80 gap-3">
			<Skeleton className="size-10 shrink-0 rounded-md" />
			<div className="flex-1 space-y-2">
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-2/3" />
			</div>
		</div>
	),
});
