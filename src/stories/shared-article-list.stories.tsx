import { SharedArticleList } from "#/components/shared-tag/shared-article-list";
import { sampleArticles } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Public/Shared article list",
	component: SharedArticleList,
	args: { articles: sampleArticles },
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({ args: { articles: [] } });
