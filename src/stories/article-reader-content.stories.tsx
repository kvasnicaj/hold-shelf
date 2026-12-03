import { ArticleReaderContent } from "#/components/article-reader/article-reader-content";
import { sampleMarkdown } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Content",
	component: ArticleReaderContent,
	args: { markdown: sampleMarkdown },
	decorators: [
		(Story) => (
			<div className="prose prose-hold max-w-[64ch] font-serif">
				<Story />
			</div>
		),
	],
});

export const RichText = meta.story();
export const LongContent = meta.story({
	args: { markdown: sampleMarkdown.repeat(4) },
});
export const Empty = meta.story({ args: { markdown: "" } });
