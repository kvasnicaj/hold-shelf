import { fn } from "storybook/test";
import { ArticleCardContent } from "#/components/articles/article-card-content";
import { sampleArticle, sampleArticles } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Card content",
	component: ArticleCardContent,
	args: {
		article: sampleArticle,
		onOpenArticle: fn(),
		timeAgo: "Unread for 7 days",
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Unread = meta.story();
export const Read = meta.story({ args: { article: sampleArticles[1] } });
export const NoMetadata = meta.story({
	args: {
		article: {
			...sampleArticle,
			title: null,
			description: null,
			hostname: null,
			tags: [],
		},
	},
});
export const LongTitle = meta.story({
	args: {
		article: {
			...sampleArticle,
			title:
				"An unusually long article title about the many small decisions that make a library easier to browse and a reading habit easier to keep over time",
		},
	},
});
