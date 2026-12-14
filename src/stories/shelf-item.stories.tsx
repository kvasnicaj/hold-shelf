import { fn } from "storybook/test";
import { ShelfItem } from "#/components/home/shelf-item";
import { sampleArticle, sampleArticles } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Home/Shelf item",
	component: ShelfItem,
	args: {
		article: sampleArticle,
		onOpenArticle: fn(),
		note: "Unread for 7 days",
	},
	decorators: [
		(Story) => (
			<ul className="w-[min(24rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</ul>
		),
	],
});

export const Unread = meta.story();
export const Read = meta.story({
	args: { article: sampleArticles[1], note: "Saved last month" },
});
export const LongTitle = meta.story({
	args: {
		article: {
			...sampleArticle,
			title:
				"A longer piece about how to build and maintain a thoughtful personal library for a lifetime of learning",
		},
	},
});
