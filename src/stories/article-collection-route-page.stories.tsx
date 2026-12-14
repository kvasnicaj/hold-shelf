import { fn } from "storybook/test";
import { ArticleCollectionRoutePage } from "#/components/articles/article-collection-route-page";
import { sampleArticles, sampleTags } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Collection route page",
	component: ArticleCollectionRoutePage,
	args: {
		initialData: {
			articles: { items: sampleArticles, total: 3 },
			tags: sampleTags,
		},
		search: {},
		navigate: fn(),
		queryKey: "storybook-collection",
		filters: {},
		title: "Your articles",
		searchPlaceholder: "Search articles…",
		emptyStateMessage: "Nothing here yet.",
		filteredEmptyStateMessage: "No articles match.",
		emptyStateHint: "Save a link to get started.",
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Default = meta.story();
