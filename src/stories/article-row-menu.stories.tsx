import { ArticleRowMenu } from "#/components/articles/article-row-menu";
import { sampleArticle, sampleArticles } from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Row menu",
	component: ArticleRowMenu,
	args: {
		availableTags: articleActions.availableTags,
		onAddTag: articleActions.onAddTag,
		onRemoveTag: articleActions.onRemoveTag,
		onCreateTag: articleActions.onCreateTag,
		onToggleRead: articleActions.onToggleRead,
		onToggleFavorite: articleActions.onToggleFavorite,
		onDelete: articleActions.onDelete,
		onSelect: articleActions.onSelect,
		article: sampleArticle,
	},
});

export const Unread = meta.story();
export const Read = meta.story({ args: { article: sampleArticles[1] } });
export const Selected = meta.story({ args: { selected: true } });
