import { fn } from "storybook/test";
import { ArticleExternalLink } from "#/components/articles/article-external-link";
import { sampleArticle } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Articles/External link",
	component: ArticleExternalLink,
	args: {
		articleId: sampleArticle.id,
		href: sampleArticle.url,
		isRead: false,
		onOpenArticle: fn(),
		children: sampleArticle.title,
	},
});

export const Default = meta.story();
