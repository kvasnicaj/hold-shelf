import { getReadingTimeLabel } from "#/components/article-reader/helpers";
import { ArticleRowMenu } from "#/components/articles/article-row-menu";
import { useArticleMutations } from "#/components/articles/use-article-mutations";
import { useOpenArticle } from "#/components/articles/use-open-article";
import type { Tag } from "#/components/tags/types";
import { getHomeQueue } from "./helpers";
import { Shelf } from "./shelf";
import { ShelfItem } from "./shelf-item";
import type { QueueArticles } from "./types";

type RecentArticlesSectionProps = QueueArticles & {
	leadId?: string;
	availableTags: Tag[];
};
export function RecentArticlesSection({
	leadId,
	availableTags,
	...articles
}: RecentArticlesSectionProps) {
	const { upNext, recent, small } = getHomeQueue(articles, leadId);
	const { handleOpenArticle } = useOpenArticle();
	const {
		handleToggleRead,
		handleToggleFavorite,
		handleAddTag,
		handleRemoveTag,
		handleCreateTag,
		handleDelete,
	} = useArticleMutations();
	const sections = [
		{
			title: "Up next",
			items: upNext,
			linkLabel: "View unread",
			search: { filter: "unread" },
		},
		{
			title: small ? "Your articles" : "Recently saved",
			items: recent,
			linkLabel: small ? undefined : "View library",
			search: {},
		},
	] as const;
	return (
		<>
			{sections.map(
				({ title, items, linkLabel, search }) =>
					items.length > 0 && (
						<Shelf
							key={title}
							title={title}
							href="/app/archive"
							search={search}
							linkLabel={linkLabel}
						>
							{items.map((article) => (
								<ShelfItem
									key={article.id}
									article={article}
									onOpenArticle={handleOpenArticle}
									note={getReadingTimeLabel(article.wordCount ?? undefined)}
									actions={
										<ArticleRowMenu
											article={article}
											triggerSize="icon-touch"
											availableTags={availableTags}
											onAddTag={handleAddTag}
											onRemoveTag={handleRemoveTag}
											onCreateTag={handleCreateTag}
											onToggleRead={handleToggleRead}
											onToggleFavorite={handleToggleFavorite}
											onDelete={(id) => void handleDelete([id])}
										/>
									}
								/>
							))}
						</Shelf>
					),
			)}
		</>
	);
}
