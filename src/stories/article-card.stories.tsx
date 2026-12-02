import { expect, userEvent } from "storybook/test";
import { ArticleCard } from "#/components/articles/article-card";
import { sampleArticle, sampleArticles } from "#/stories/fixtures";
import { articleActions } from "#/stories/helpers";
import { useStoryState } from "#/stories/use-story-state";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/Card",
	component: ArticleCard,
	args: { ...articleActions, article: sampleArticle, selected: false },
	render: function Render(initialArgs) {
		const [args, updateArgs] = useStoryState(initialArgs);
		return (
			<ArticleCard
				{...args}
				onSelect={(id, selected) => {
					args.onSelect(id, selected);
					updateArgs({ selected });
				}}
				onToggleRead={(id, isRead) => {
					args.onToggleRead(id, isRead);
					updateArgs({ article: { ...args.article, isRead } });
				}}
				onToggleFavorite={(id, isFavorite) => {
					args.onToggleFavorite(id, isFavorite);
					updateArgs({ article: { ...args.article, isFavorite } });
				}}
			/>
		);
	},
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Unread = meta.story({
	play: async ({ canvas, args }) => {
		await userEvent.tab();
		const selection = canvas.getByRole("checkbox", {
			name: `Select ${sampleArticle.title}`,
		});
		await expect(selection).toHaveFocus();
		await userEvent.keyboard(" ");
		await expect(selection).toBeChecked();
		await expect(args.onOpenArticle).not.toHaveBeenCalled();
		await userEvent.tab();
		await expect(
			canvas.getByRole("link", { name: sampleArticle.title ?? "" }),
		).toHaveFocus();
		await userEvent.keyboard("{Enter}");
		await expect(args.onOpenArticle).toHaveBeenCalledWith(
			sampleArticle.id,
			false,
		);
	},
});
export const Read = meta.story({ args: { article: sampleArticles[1] } });
export const Selected = meta.story({
	args: { selected: true, selectionMode: true },
});
export const WithoutTags = meta.story({
	args: { article: { ...sampleArticle, tags: [] } },
});
