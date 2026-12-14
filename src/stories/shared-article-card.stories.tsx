import { SharedArticleCard } from "#/components/shared-tag/shared-article-card";
import { sampleArticle } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Shared article card",
	component: SharedArticleCard,
	args: { article: sampleArticle },
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
export const UrlOnly = meta.story({
	args: {
		article: {
			...sampleArticle,
			title: null,
			description: null,
			hostname: null,
		},
	},
});
