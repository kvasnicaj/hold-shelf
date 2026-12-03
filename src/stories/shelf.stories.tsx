import { fn } from "storybook/test";
import { Shelf } from "#/components/home/shelf";
import { ShelfItem } from "#/components/home/shelf-item";
import { sampleArticle } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Shelf",
	component: Shelf,
	args: {
		title: "Oldest unread",
		href: "/app/articles",
		linkLabel: "Unread",
		isEmpty: false,
		emptyMessage: "No unread articles right now.",
		children: <ShelfItem article={sampleArticle} onOpenArticle={fn()} />,
	},
	decorators: [
		(Story) => (
			<div className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({ args: { isEmpty: true } });
