import { ArticleCardActions } from "#/components/articles/article-card-actions";
import { sampleArticle } from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Card actions",
	component: ArticleCardActions,
	args: {
		availableTags: articleActions.availableTags,
		onAddTag: articleActions.onAddTag,
		onRemoveTag: articleActions.onRemoveTag,
		onCreateTag: articleActions.onCreateTag,
		onToggleRead: articleActions.onToggleRead,
		onToggleFavorite: articleActions.onToggleFavorite,
		onDelete: articleActions.onDelete,
		articleId: sampleArticle.id,
		isRead: false,
		isFavorite: false,
		tagIds: ["design"],
		className: "flex !opacity-100",
	},
});

export const Unread = meta.story();
export const ReadFavorite = meta.story({
	args: { isRead: true, isFavorite: true },
});
