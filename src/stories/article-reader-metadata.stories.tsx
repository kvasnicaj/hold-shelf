import { ArticleReaderMetadata } from "#/components/article-reader/article-reader-metadata";
import { sampleReader } from "#/stories/fixtures";
import preview from "../../.storybook/preview";

const meta = preview.meta({
	title: "Reader/Metadata",
	component: ArticleReaderMetadata,
	args: { payload: sampleReader },
	decorators: [
		(Story) => (
			<div className="w-[min(48rem,calc(100vw-2rem))] space-y-4">
				<Story />
			</div>
		),
	],
});

export const Unread = meta.story();
export const Read = meta.story({
	args: {
		payload: {
			...sampleReader,
			article: { ...sampleReader.article, isRead: true },
		},
	},
});
export const Unavailable = meta.story({
	args: {
		payload: {
			...sampleReader,
			content: { status: "unavailable", reason: "No saved text" },
		},
	},
});
