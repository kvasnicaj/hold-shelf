import { ArticleStateMarks } from "#/components/articles/article-state-marks";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/State marks",
	component: ArticleStateMarks,
	args: { isRead: false, isFavorite: false },
});

export const Unread = meta.story();
export const Read = meta.story({ args: { isRead: true } });
export const UnreadFavorite = meta.story({ args: { isFavorite: true } });
export const ReadFavorite = meta.story({
	args: { isRead: true, isFavorite: true },
});
