import { ArticleCollectionPage } from "#/components/articles/article-collection-page";
import { sampleArticle, sampleArticles, sampleTags } from "#/stories/fixtures";
import { collectionActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Collection page",
	component: ArticleCollectionPage,
	args: {
		...collectionActions,
		title: "Unread",
		searchPlaceholder: "Search articles…",
		emptyStateMessage: "No unread articles yet.",
		emptyStateHint: "Save an article to get started.",
		page: 1,
		articles: sampleArticles,
		total: 43,
		totalPages: 3,
		tagList: sampleTags,
		selected: new Set<string>(),
		selectedIds: [],
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Populated = meta.story();
export const Empty = meta.story({
	args: { articles: [], total: 0, totalPages: 0 },
});
export const Selection = meta.story({
	args: {
		selected: new Set([sampleArticle.id]),
		selectedIds: [sampleArticle.id],
	},
});
