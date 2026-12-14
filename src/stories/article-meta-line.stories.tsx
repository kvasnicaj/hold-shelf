import { ArticleMetaLine } from "#/components/articles/article-meta-line";
import { sampleTags } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Metadata",
	component: ArticleMetaLine,
	args: {
		hostname: "example.com",
		timeAgo: "Unread for 7 days",
		tags: sampleTags,
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const WithTags = meta.story();
export const WithoutTags = meta.story({ args: { tags: [] } });
export const WithoutHostname = meta.story({ args: { hostname: null } });
